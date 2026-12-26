/* KampüsCepte — hava durumuna bağlı kar efekti.
   Yalnızca Elazığ'da ŞU AN kar yağıyorsa kar taneleri düşer: içinde bulunulan saatte üç hava modelinden en az ikisi
   kar göstermeli. Son 6 saatte yağıp durduysa tane düşmez, afişte yalnızca "Elazığ karlı" yazar.
   Hava bilgisi Open-Meteo'dan (anahtarsız) alınır, tarayıcıda 20 dakika saklanır.
   ÖNİZLEME: ?kar=1 ile kar her durumda görünür, ?kar=0 ile o sekmede kapanır (?kar=kapat önizlemeyi bitirir).
   Hareketi azalt (prefers-reduced-motion) açık olan cihazlarda ve yılbaşı teması zaten kar yağdırırken çalışmaz. */
(function () {
  "use strict";
  var ENLEM = 38.67, BOYLAM = 39.22;                       // Elazığ merkez
  var KAR_KODLARI = [71, 73, 75, 77, 85, 86];              // WMO hava kodları: kar yağışı, kar taneleri, kar sağanağı
  var SAKLA = "kc-hava2", SURE = 20 * 60 * 1000;   // "kc-hava2": eski önbellekteki "kar yok" sonucu kullanılmasın

  /* KAR BİRİKİMİ: ana sayfada karşılama kartının alt kenarında, yurt sayfalarında bina çatısında ve Bugün/Yarın
     düğmesinin üstünde duran kar. Hava durumundan bağımsız, sabit süsleme.
     14 Aralık 2026'da kapatıldı, 16 Aralık 2026'da site sahibinin isteğiyle geri açıldı. Kapatmak için KAR_BIRIKIMI = false yapılır. Hareketsiz olduğu için
     "hareketi azalt" açık cihazlarda da görünür. */
  /* "Hareketi azalt" açıksa kar taneleri ve kar parçaları sıçramaz; hava yine okunur (karda koyu tema için) */
  var hareketsiz = false;
  try { hareketsiz = matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) {}
  var KAR_BIRIKIMI = true;
  /* KAR YAĞIŞI: hava durumuna bağlı düşen kar ve afişteki "Elazığ'da kar yağıyor" notu.
     18 Aralık 2026'da durdurulmuştu; 23 Aralık 2026'da site sahibinin isteğiyle gerçekçi hâliyle yeniden açıldı.
     Yalnızca Elazığ'da kar varken yağar. Kapatmak için KAR_YAGISI = false yapılır. */
  var KAR_YAGISI = true;
  /* Kar yüzeyi gerçek piksel genişliğinde çizilir (esnetilmez): tümsekler telefonda da bilgisayarda da doğal boyutta.
     Profil = birkaç dalganın toplamı + savrulmuş kar tepecikleri ([konum 0–1, genişlik, yükseklik]; sabit, her açılışta aynı). */
  var KENAR_TEPELER = [[0.0, 0.05, 1.55], [0.09, 0.05, 0.35], [0.33, 0.09, 0.28], [0.57, 0.04, 0.3], [0.71, 0.05, 0.42], [0.9, 0.04, 0.35], [1.0, 0.05, 1.45]];
  function profil(w, H, tepeler, taban, uclar, adim) {
    var p = [];
    adim = adim || 4;
    for (var sx = 0, sn = Math.ceil(w / adim); sx < sn; sx++) {
      var x = (sx + 0.5) * adim;
      var u = x / w;
      var y = taban
        + 0.035 * Math.sin(x / 140 + 0.9) + 0.025 * Math.sin(x / 71 + 2.4)
        + 0.018 * Math.sin(x / 29 + 1.3) * Math.sin(x / 53 + 0.2) + 0.006 * Math.sin(x / 11 + 0.4);
      for (var k = 0; k < tepeler.length; k++) {
        var t = tepeler[k], d = (u - t[0]) / t[1];
        y += 0.42 * t[2] * Math.exp(-d * d);
      }
      if (uclar) {                                   // uçlarda kar incelip kenarın yuvarlağına iner (düğme üstü)
        var e = Math.min(1, x / uclar, (w - x) / uclar); y = 0.05 + (y - 0.05) * Math.max(0, e * (2 - e));
      }
      p.push([x, H - H * Math.max(uclar ? 0 : 0.12, Math.min(0.97, y))]);
    }
    return p;
  }
  /* ---------------- KARLA OYNAMA: FİZİK TABANLI KAR ----------------
     Kar, yan yana dar sütunlardan oluşur. Her sütunun bir kütlesi (m) ve yoğunluğu (r) vardır; görünen yükseklik m / r.
     - Parmak yuvarlak uçlu bir kürektir: parmak hizasının üstünde kalan kar, küreğin hemen önündeki sütunlara taşınır.
       Kar hiçbir zaman ortadan kalkmaz; yalnızca yer değiştirir ya da kenardan topak topak dökülür.
     - İtilen kar sıkışır (yoğunluğu artar): aynı kar daha az yer kaplar ve daha dik durabilir. Yavaş itilen kar daha çok
       sıkışır, hızlı itilen kar biraz daha ileri savrulur ve havaya ince kar tozu kalkar.
     - Her karede çığ kuralı uygulanır: iki komşu sütun arasındaki fark karın doğal eğimini aşarsa fazlası aşağı kayar.
       Böylece yığın kendi ağırlığıyla yanlara yayılır; tepeler hafifçe yuvarlanır.
     - Küreğin geçtiği yerde düzensiz, ince bir kar tabakası kalır (zemin yer yer görünür, kenarlar dümdüz olmaz).
     - Kenara ya da zemini olmayan yere (afiş kenarı, çatı kenarı) gelen kar topaklar hâlinde aşağı düşer.
     - Tek dokunuşta parmağın altındaki kar sıkışıp çöker, biraz kar iki yana kayar; kısa titreşim.
     - Parmak kalkınca kar yaklaşık 1 sn bekler, sonra yavaşça doğal hâline döner.
     Ses: sürüklerken iki katmanlı, yumuşak ve boğuk kürek sesi (sürtünme + kar kütlesinin tok sesi); şiddeti itilen kar
     miktarına ve hıza bağlı, kesintisiz döngü. Dokununca boğuk bir bastırma sesi, bırakınca kısa yerleşme sesi.
     Ses ve titreşim sitenin ses ayarına uyar; hareketi azalt açıksa havaya kar tanesi kalkmaz. */
  var ses = null, gurultu = null, kurek = null;
  function sesAcik() { try { return localStorage.getItem("kc-ses") !== "0"; } catch (e) { return true; } }
  function sesHazir() {
    if (!sesAcik()) return null;
    try {
      if (!ses) { var AC = window.AudioContext || window.webkitAudioContext; if (!AC) return null; ses = new AC(); }
      if (ses.state === "suspended") ses.resume();
      if (!gurultu) {                                   // 3 sn'lik yumuşak (kahverengiye yakın) gürültü; uçları yumuşatılır, döngüde dikiş duyulmaz
        var n = Math.floor(ses.sampleRate * 3), d, a = 0, b = 0;
        gurultu = ses.createBuffer(1, n, ses.sampleRate); d = gurultu.getChannelData(0);
        for (var i = 0; i < n; i++) { var w = Math.random() * 2 - 1; a = a * 0.86 + w * 0.14; b = b * 0.5 + w * 0.5; d[i] = a * 2.6 + b * 0.18; }
        for (var k = 0; k < 4000; k++) { var y = k / 4000; d[k] *= y; d[n - 1 - k] *= y; }
      }
      return ses;
    } catch (e) { return null; }
  }
  function sesPatlat(sure, f0, f1, guc) {              // kısa, boğuk kar sesi (dokunma ve yerleşme için)
    var c = sesHazir(); if (!c) return;
    try {
      var z = c.currentTime, src = c.createBufferSource(), lp = c.createBiquadFilter(), g = c.createGain();
      src.buffer = gurultu; lp.type = "lowpass"; lp.Q.value = 0.4;
      lp.frequency.setValueAtTime(f0, z); lp.frequency.exponentialRampToValueAtTime(f1, z + sure);
      g.gain.setValueAtTime(0.0001, z); g.gain.linearRampToValueAtTime(guc, z + 0.025); g.gain.setTargetAtTime(0.0001, z + 0.04, sure / 3.5);
      src.connect(lp); lp.connect(g); g.connect(c.destination); src.start(z, Math.random() * 2, sure + 0.3);
    } catch (e) {}
  }
  function kurekBaslat() {
    var c = sesHazir(); if (!c || kurek) return;
    try {
      var src = c.createBufferSource(), bp = c.createBiquadFilter(), lp = c.createBiquadFilter(), g1 = c.createGain(),
          lp2 = c.createBiquadFilter(), g2 = c.createGain();
      src.buffer = gurultu; src.loop = true;
      bp.type = "bandpass"; bp.Q.value = 0.55; bp.frequency.value = 520;           // sürtünme katmanı: yumuşak "hışş"
      lp.type = "lowpass"; lp.frequency.value = 1700; g1.gain.value = 0.0001;
      lp2.type = "lowpass"; lp2.frequency.value = 230; lp2.Q.value = 0.3; g2.gain.value = 0.0001; // kütle katmanı: tok, boğuk
      src.connect(bp); bp.connect(lp); lp.connect(g1); g1.connect(c.destination);
      src.connect(lp2); lp2.connect(g2); g2.connect(c.destination);
      src.start(c.currentTime, Math.random() * 2.5);
      kurek = { src: src, bp: bp, g1: g1, g2: g2 };
    } catch (e) {}
  }
  function kurekAyarla(kutle, hiz) {                   // kutle: karede itilen kar (yumuşatılmış), hiz: px/ms
    if (!kurek) return;
    var z = ses.currentTime, km = Math.min(1, Math.sqrt(kutle) / 2.6), hz = Math.min(1, hiz);
    kurek.g1.gain.setTargetAtTime(0.0001 + km * (0.16 + 0.32 * hz), z, 0.06);
    kurek.g2.gain.setTargetAtTime(0.0001 + km * 0.6, z, 0.09);
    kurek.bp.frequency.setTargetAtTime(380 + hz * 520 + km * 120, z, 0.1);
  }
  function kurekDurdur() {
    if (!kurek) return;
    var h = kurek; kurek = null;
    try { var z = ses.currentTime; h.g1.gain.setTargetAtTime(0.0001, z, 0.07); h.g2.gain.setTargetAtTime(0.0001, z, 0.09); h.src.stop(z + 0.6); } catch (e) {}
  }
  function titret(ms) { if (sesAcik() && navigator.vibrate) try { navigator.vibrate(ms); } catch (e) {} }

  /* Kar taneleri: iki tür. toz = ince kar tozu (hafif, hava direnci yüksek, süzülür); topak = kenardan düşen kar parçası
     (ağır, yerçekimiyle düşer). Hepsi tek katmanda, transform ile taşınır (yeniden yerleşim yok). */
  var parcaKatman = null, parcalar = [], parcaDongu = false, parcaOnce = 0;
  function tane(x, y, vx, vy, boy, topak) {
    if (hareketsiz || parcalar.length >= 240) return;
    if (!parcaKatman) { parcaKatman = document.createElement("div"); parcaKatman.className = "kar-parca"; parcaKatman.setAttribute("aria-hidden", "true"); document.body.appendChild(parcaKatman); }
    var e = document.createElement("i");
    e.style.width = e.style.height = boy.toFixed(1) + "px";
    if (topak) e.className = "tp";
    parcaKatman.appendChild(e);
    parcalar.push({ e: e, x: x, y: y, vx: vx, vy: vy, t: 0, om: topak ? 70 : 34 + Math.random() * 26, tp: topak, s: Math.random() * 6 });
    if (!parcaDongu) { parcaDongu = true; parcaOnce = 0; requestAnimationFrame(parcaAdim); }
  }
  function parcaAdim(zaman) {
    var f = parcaOnce ? Math.min(3, (zaman - parcaOnce) / 16.7) : 1; parcaOnce = zaman;
    for (var i = parcalar.length - 1; i >= 0; i--) {
      var q = parcalar[i], o; q.t += f;
      if (q.tp) { q.vy += 0.34 * f; q.vx *= Math.pow(0.99, f); o = q.t > q.om - 12 ? (q.om - q.t) / 12 : 1; }
      else {                                           // toz: hava direnci, hafif salınım, yavaş çöküş
        var dr = Math.pow(0.93, f); q.vx = q.vx * dr + Math.sin(q.t / 7 + q.s) * 0.02 * f; q.vy = q.vy * dr + 0.05 * f;
        o = 0.8 * Math.max(0, 1 - q.t / q.om);
      }
      q.x += q.vx * f; q.y += q.vy * f;
      q.e.style.transform = "translate(" + q.x.toFixed(1) + "px," + q.y.toFixed(1) + "px)"; q.e.style.opacity = Math.max(0, o).toFixed(2);
      if (q.t >= q.om || q.y > innerHeight + 20) { q.e.remove(); parcalar.splice(i, 1); }
    }
    if (parcalar.length) requestAnimationFrame(parcaAdim); else parcaDongu = false;
  }

  function puruzlu(i) { var x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }   // sütuna özgü sabit rastgele sayı

  /* Kar motoru. kap: dokunma yüzeyini (svg) taşıyan öğe; adim: sütunlar arası px; taban(i): karın oturduğu çizginin
     svg içindeki y'si (o sütunda zemin yoksa null); h0: başlangıç kalınlıkları; enCok: bir sütunda birikebilecek en fazla
     kar; yaricap: küreğin (parmak ucunun) yarı genişliği (px); ciz(kalin, ek): yeniden çizer.
     secenek.domTopak: kopan topaklar sahnede yuvarlanmak yerine sayfaya düşer (çatı gibi dar yerler için).

     Gerçek kar hissi için:
     - Kar yapışkandır: komşu sütunlar arasında oldukça dik fark taşıyabilir (yaklaşık 60°). Sıvı gibi yayılmaz.
       Bu sınır aşılınca fazlası akmaz, topak olarak kopar.
     - Kürek (parmak) karı önüne yığar. Yığının bir kısmı topak topak kopar; topaklar yerçekimiyle uçar, sekip yuvarlanır,
       durunca düştüğü yerde karla birleşip küçük bir tümsek bırakır. Kenardan çıkan topak sayfaya düşer.
     - Kürek geçen yerde pürüzlü, düzensiz kenarlı bir iz kalır (bozuk[i]: o sütunun ne kadar karıştırıldığı).
     - Bırakınca 3,5 sn sonra çukurların üstüne gerçekten kar taneleri yağar; her tane düştüğü yere kar ekler.
       Yığınlar yavaşça sıkışıp oturur. */
  function karMotoru(kap, adim, taban, h0, enCok, yaricap, ciz, secenek) {
    secenek = secenek || {};
    var n = h0.length, m = h0.slice(), r = h0.map(function () { return 1; }), bozuk = h0.map(function () { return 0; });
    var iz = h0.map(function (_, i) { var b = puruzlu(Math.floor(i / 4) + 97), c = puruzlu(Math.floor(i / 4) + 98), u = (i % 4) / 4; return 0.35 * puruzlu(i) + 0.65 * (b + (c - b) * u); });
    var tutunma = Math.max(2, adim * 1.5);            // yapışkan kar: komşu sütun farkı bu kadara kadar dik durur (~50°)
    var topaklar = [], yagis = [], kopacak = 0, kopEsik = 20, sonOn = 0, sonYn = 1;
    var basili = false, aktif = false, birakT = -1e9, son = null, sonT = 0, yon = 0, hiz = 0;
    var kare = 0, kutle = 0, toplam = 0, once = 0, yuk = 0, atla = false, sonTit = 0, sonDus = 0;
    var tabanEnAlt = 0; for (var q0 = 0; q0 < n; q0++) if (taban(q0) != null) tabanEnAlt = Math.max(tabanEnAlt, taban(q0));
    var ek = { topaklar: topaklar, yagis: yagis, bozuk: bozuk, r: r };
    function zemin(i) { return i >= 0 && i < n && taban(i) != null; }
    function yuks(i) { return m[i] / r[i]; }
    function kalin(i) { return Math.max(0, m[i] / r[i]); }
    function fark(i) { return yuks(i) - h0[i]; }      // başlangıca göre: + yığın, − açılmış yer
    function yuzeyY(x) {                                // x noktasındaki kar yüzeyinin y'si (sütunlar arası ara değer); zemin yoksa null
      var c = x / adim - 0.5, a = Math.floor(c), t = c - a;
      var A = zemin(a) ? taban(a) - kalin(a) : null, B = zemin(a + 1) ? taban(a + 1) - kalin(a + 1) : null;
      if (A == null && B == null) return null; if (A == null) return B; if (B == null) return A;
      return A + (B - A) * t;
    }
    function svgKutu() { var s = kap.querySelector("svg"); return s ? [s.getBoundingClientRect(), s.viewBox.baseVal.y] : null; }
    function ekranXY(x, y) { var k = svgKutu(); return k ? [k[0].left + x, k[0].top + y - k[1]] : [0, 0]; }
    function ekran(i, y) { return ekranXY((i + 0.5) * adim, y); }
    function ekle(j, dm, rho) {                         // j sütununa dm kütle ekle; yoğunluk kütleye göre karışır
      var t = m[j] + dm; if (t <= 0) return;
      r[j] = (m[j] * r[j] + dm * rho) / t; m[j] = t;
    }
    function dok(j, dm, yn) {                           // zemini olmayan yere gelen kar topak topak sayfaya düşer
      if (dm < 0.12) return;
      var k = Math.max(0, Math.min(n - 1, j)), b = zemin(k) ? taban(k) : tabanEnAlt, e = ekran(j, b - kalin(k));
      for (var s = 0, adet = Math.min(6, Math.ceil(dm / 2.5)); s < adet; s++)
        tane(e[0] + (Math.random() - 0.5) * 4, e[1] + Math.random() * 3, (yn || 0) * (0.3 + Math.random() * 0.7) + (Math.random() - 0.5) * 0.4,
          0.2 + Math.random() * 0.6, Math.min(10, 3 + Math.sqrt(dm / adet) * 1.8 + Math.random() * 2), true);
    }
    function koy(j, dm, rho, yn) {                      // dm kütleyi j'ye bırak; sütun dolarsa ilerideki sütuna taşar
      for (var s = 0; s < 10 && dm > 0.0005; s++, j += yn) {
        if (!zemin(j)) { dok(j, dm, yn); return; }
        var bos = (enCok - yuks(j)) * rho; if (bos <= 0) continue;
        var al = Math.min(dm, bos); ekle(j, al, rho); dm -= al; bozuk[j] = 1;
      }
      if (dm > 0.0005) dok(j, dm, yn);
    }
    function topakEkle(x, y, vx, vy, dm) {              // sahneye bir kar topağı koy (ya da çatıda sayfaya düşür)
      if (dm <= 0.05) return;
      if (secenek.domTopak || topaklar.length > 26) {
        var c = Math.round(x / adim - 0.5);
        if (secenek.domTopak) { dok(c < 0 ? -1 : c >= n ? n : c, dm, vx > 0 ? 1 : -1); return; }
        if (zemin(c)) { ekle(c, dm, 1.1); bozuk[c] = 1; } return;
      }
      var rad = Math.max(1.6, Math.sqrt(dm * adim / Math.PI) * 1.15), sekil = [];
      for (var j = 0; j < 8; j++) sekil.push(0.78 + Math.random() * 0.34);
      topaklar.push({ x: x, y: y, vx: vx, vy: vy, m: dm, rad: rad, a: Math.random() * 6.28, va: (vx >= 0 ? 1 : -1) * (0.04 + Math.random() * 0.1),
        sek: 0, t: 0, sekil: sekil });
    }
    function topakAt(col, yn, v, dm) {                  // küreğin önündeki yığından kopan topak(lar)
      var parca = dm > 60 ? 3 : dm > 28 ? 2 : 1, sp = Math.min(5, v * 16.7);
      for (var p = 0; p < parca; p++) {
        var c = Math.max(0, Math.min(n - 1, col + yn * (p + 2))), x = (c + 0.5) * adim + (Math.random() - 0.5) * adim * 2;
        var ys = yuzeyY(x); if (ys == null) ys = tabanEnAlt;
        topakEkle(x, ys - 1.5, yn * (0.9 + sp * (0.75 + Math.random() * 0.5)), -(0.6 + Math.random() * 1.3 + sp * 0.35), dm / parca * (0.7 + Math.random() * 0.6));
      }
      var simdi = performance.now();
      if (basili && simdi - sonTit > 120) { sonTit = simdi; titret(4); }
    }
    function kure(fx, fy, yn, v) {                      // parmak hizasının üstündeki karı küreğin önüne taşı
      var i0 = fx / adim - 0.5, ri = yaricap / adim, itilen = 0, sol = 0, sag = 0;
      var on = Math.round(i0 + yn * (ri * 0.75 + 1)), savur = Math.min(6, Math.round(v * 4));
      var sik = 0.02 + 0.04 * Math.max(0, 1 - v);     // yavaş itilen kar daha çok sıkışır
      for (var i = Math.max(0, Math.floor(i0 - ri)); i <= Math.min(n - 1, Math.ceil(i0 + ri)); i++) {
        var u = (i - i0) / ri; if (!zemin(i) || Math.abs(u) > 1) continue;
        var izin = Math.max(0, taban(i) - fy) + u * u * yaricap * 0.8 + 0.25 + iz[i] * 2.4;   // ağız yuvarlak; dipte ince, düzensiz kar kalır
        var hi = yuks(i); if (hi <= izin) continue;
        var dm = (hi - izin) * r[i] * (Math.abs(u) < 0.7 ? 1 : 0.6 + 0.3 * Math.min(1, v)); m[i] -= dm; itilen += dm; bozuk[i] = 1;   // küreğin ortası karı tamamen alır: iz tabanı düzgün
        var rho = Math.min(1.35, r[i] + sik);
        if (yn) {
          dm *= 0.78;                                    // karın bir kısmı küreğin iki yanına (ekranın derinliğine) açılır; yalnızca önüne yığılan görünür
          var kop = dm * (0.18 + 0.22 * Math.min(1, v)); kopacak += kop; dm -= kop;   // hızlı itince daha çok topak kopar
          koy(on, dm * 0.7, rho, yn); koy(on + yn * savur, dm * 0.3, rho, yn);
        }
        else if (i < i0) sol += dm; else sag += dm;
      }
      if (!yn && itilen) { koy(Math.floor(i0 - ri) - 1, sol, 1.25, -1); koy(Math.ceil(i0 + ri) + 1, sag, 1.25, 1); }
      if (yn) { sonOn = on; sonYn = yn; }
      if (kopacak > kopEsik) { topakAt(on, yn || sonYn, v, kopacak); kopacak = 0; kopEsik = 12 + Math.random() * 34; }
      if (itilen > 0.5 && !hareketsiz && Math.random() < 0.5) {   // ince toz: az ve yalnızca kar gerçekten itilince
        var adet = Math.min(3, Math.floor(itilen * (0.2 + v) * 0.35 + Math.random()));
        for (var t = 0; t < adet; t++) {
          var c = Math.max(0, Math.min(n - 1, on)), e = ekran(c, (zemin(c) ? taban(c) : 0) - kalin(c));
          tane(e[0] + (Math.random() - 0.5) * 6, e[1] + 1, yn * (0.4 + v * 1.8) * Math.random() + (Math.random() - 0.5) * 0.6,
            -(0.4 + v * 1.4) * (0.4 + Math.random() * 0.7), 1.1 + Math.random() * 1.6, false);
        }
      }
      return itilen;
    }
    function kopanlariBirak() {                         // parmak kalkınca henüz kopmamış kar küreğin önüne bırakılır
      if (kopacak > 0) { koy(sonOn, kopacak, 1.2, sonYn); kopacak = 0; }
    }
    function bastir(fx) {                               // tek dokunuş: parmağın altındaki kar sıkışıp çöker, bir miktarı yana kayar
      var i0 = fx / adim - 0.5, ri = yaricap * 0.6 / adim, sol = 0, sag = 0;
      for (var i = Math.max(0, Math.floor(i0 - ri)); i <= Math.min(n - 1, Math.ceil(i0 + ri)); i++) {
        var u = (i - i0) / ri; if (!zemin(i) || Math.abs(u) > 1) continue;
        var w = 1 - u * u;
        r[i] = Math.min(1.9, r[i] * (1 + 0.5 * w)); bozuk[i] = Math.max(bozuk[i], 0.6);
        var dm = m[i] * 0.12 * w; m[i] -= dm; if (i < i0) sol += dm; else sag += dm;
      }
      koy(Math.floor(i0 - ri) - 1, sol, 1.2, -1); koy(Math.ceil(i0 + ri) + 1, sag, 1.2, 1);
    }
    function ufala() {                                  // fazla dik yer akmaz, ufalanır: küçük fazlalık komşuya kayar, büyüğü topak olur
      for (var t = 0; t < 2; t++) {
        var ileri = t % 2 === 0;
        for (var a = 0; a < n - 1; a++) {
          var i = ileri ? a : n - 2 - a;
          if (!zemin(i) || !zemin(i + 1) || Math.abs(taban(i) - taban(i + 1)) > adim * 4) continue;
          var f = fark(i) - fark(i + 1), sinir = tutunma * (1 + 0.5 * (Math.min(r[i], r[i + 1]) - 1));   // sıkışmış kar daha dik durur
          if (Math.abs(f) <= sinir) continue;
          var ust = f > 0 ? i : i + 1, alt = f > 0 ? i + 1 : i, dm = Math.min((Math.abs(f) - sinir) / 2 * r[ust], m[ust]);
          m[ust] -= dm; bozuk[ust] = Math.max(bozuk[ust], 0.5);
          if (dm > 3 && Math.random() < 0.18) {              // arada bir küçük bir parça ufalanıp yuvarlanır
            var x = (ust + 0.5) * adim, ys = taban(ust) - kalin(ust), dt = Math.min(dm, 5);
            topakEkle(x, ys - 1, (alt - ust) * (0.5 + Math.random() * 0.7), -0.3 - Math.random() * 0.5, dt);
            if (dm > dt) ekle(alt, dm - dt, r[ust]);
          } else ekle(alt, dm, r[ust]);
        }
      }
      for (var y2 = 1; y2 < n - 1; y2++) {               // sivri tepeler hafifçe yuvarlanır (yalnızca tepe; yamaçlar akmaz)
        if (!zemin(y2 - 1) || !zemin(y2) || !zemin(y2 + 1)) continue;
        var tf = fark(y2) - (fark(y2 - 1) + fark(y2 + 1)) / 2 - tutunma * 0.15;
        if (tf > 0.05) { var td = Math.min(tf * 0.4 * r[y2], m[y2]); m[y2] -= td; ekle(y2 - 1, td / 2, r[y2]); ekle(y2 + 1, td / 2, r[y2]); }
      }
      for (var k = 0; k < n; k++) {                     // kenardaki fazla kar dışarı dökülür
        if (!zemin(k)) continue;
        var dis = !zemin(k - 1) ? -1 : !zemin(k + 1) ? 1 : 0; if (!dis) continue;
        var fz = fark(k) - tutunma * 1.2;
        if (fz > 0.3) { var d2 = fz * r[k] * 0.4; m[k] -= d2; dok(k + dis, d2, dis); }
      }
    }
    function dusSes(q) {
      var simdi = performance.now(); if (simdi - sonDus < 70) return; sonDus = simdi;
      sesPatlat(0.1, 520, 160, Math.min(0.16, 0.03 + q.m * 0.0025));
    }
    function otur(q) {                                  // yere oturan topak karla birleşir: düştüğü yerde küçük bir tümsek bırakır
      var c = q.x / adim - 0.5, gen = Math.max(1.5, q.rad * 2.2 / adim), ag = [], top = 0, j;   // yayvan oturur: sivri tepe olmaz
      for (j = Math.floor(c - gen); j <= Math.ceil(c + gen); j++) { var u = (j - c) / gen, w = Math.abs(u) < 1 ? Math.pow(Math.cos(u * Math.PI / 2), 2) : 0; if (w > 0) { ag.push([j, w]); top += w; } }
      for (j = 0; j < ag.length; j++) {
        var cc = ag[j][0], pay = q.m * ag[j][1] / top;
        if (zemin(cc)) { ekle(cc, pay, 1.12); bozuk[cc] = 1; } else dok(cc, pay, q.vx > 0 ? 1 : -1);
      }
    }
    function topakAdim(f) {
      for (var k = topaklar.length - 1; k >= 0; k--) {
        var q = topaklar[k]; q.t += f;
        q.vy += 0.32 * f; q.x += q.vx * f; q.y += q.vy * f; q.a += q.va * f;
        var col = Math.floor(q.x / adim);
        if (col < 0 || col >= n) {                      // sahnenin dışına çıktı: sayfaya düşer
          var e = ekranXY(q.x, q.y); tane(e[0], e[1], q.vx, Math.max(0, q.vy), Math.min(10, q.rad * 2), true);
          topaklar.splice(k, 1); continue;
        }
        var ys = yuzeyY(q.x);
        if (ys == null) { if (q.y > tabanEnAlt + 30) { var e2 = ekranXY(q.x, q.y); tane(e2[0], e2[1], q.vx, q.vy, Math.min(10, q.rad * 2), true); topaklar.splice(k, 1); } continue; }
        var alt = q.y + q.rad * 0.6;
        if (alt >= ys) {
          q.y = ys - q.rad * 0.6;
          if (q.vy > 1.3 && q.sek < 2) {               // sert iniş: hafifçe seker
            q.vy *= -0.28; q.vx *= 0.62; q.va *= 0.6; q.sek++; dusSes(q);
            if (!hareketsiz && q.m > 6 && Math.random() < 0.6) { var e3 = ekranXY(q.x, q.y + q.rad * 0.5); tane(e3[0], e3[1], (Math.random() - 0.5) * 1.2, -0.4 - Math.random() * 0.6, 1 + Math.random() * 1.2, false); }
          } else {                                      // yuvarlanır: yüzeyin eğimine göre hızlanır, sürtünmeyle durur
            q.vy = 0;
            var sa = yuzeyY(q.x + adim * 2), so = yuzeyY(q.x - adim * 2), eg = sa != null && so != null ? (sa - so) / (4 * adim) : 0;
            q.vx += eg * 0.32 * f; q.vx *= Math.pow(0.85, f); q.va = q.vx / Math.max(1.5, q.rad);
            if (Math.abs(q.vx) < 0.22 || q.t > 75) { otur(q); dusSes(q); topaklar.splice(k, 1); }
          }
        }
      }
    }
    function yagisAdim(f) {                             // yağan kar taneleri düştükleri yere kar ekler
      for (var k = yagis.length - 1; k >= 0; k--) {
        var q = yagis[k]; q.t += f;
        q.y += q.vy * f; q.x += (q.vx + Math.sin(q.t * 0.05 + q.s * 9) * 0.18) * f;
        var ys = yuzeyY(q.x);
        if (ys == null) { if (q.t > 400) yagis.splice(k, 1); continue; }
        if (q.y >= ys - 0.5) {
          var c = Math.round(q.x / adim - 0.5);
          for (var j = -2; j <= 2; j++) { var cc = c + j, pw = [0.12, 0.22, 0.32, 0.22, 0.12][j + 2]; if (zemin(cc) && yuks(cc) < h0[cc]) ekle(cc, Math.min(q.m * pw, (h0[cc] - yuks(cc)) * r[cc]), 1); }
          yagis.splice(k, 1);
        }
      }
    }
    function dondur(f) {                                // çukurlara kar yağar, yığınlar yavaşça sıkışıp oturur
      var kalan = false, ustY = svgKutu() ? svgKutu()[1] : -40;
      for (var i = 0; i < n; i++) {
        if (!zemin(i)) continue;
        var d = h0[i] - yuks(i);
        if (d > 0.04) {
          kalan = true;
          if (hareketsiz) { m[i] += Math.min(d, 0.025 * f) * r[i]; }
          else if (yagis.length < 120 && Math.random() < 0.011 * f * Math.min(1, 0.35 + d / 4)) {   // seyrek, ince kar yağışı
            var ys0 = taban(i) - kalin(i);
            yagis.push({ x: (i + Math.random()) * adim, y: Math.max(ustY, ys0 - 26 - Math.random() * 34), vy: 0.32 + Math.random() * 0.3,
              vx: (Math.random() - 0.5) * 0.15, m: 1.5 + Math.random() * 1.1, s: Math.random(), t: 0, b: 0.6 + Math.random() * 0.7 });
          }
        } else if (d < -0.04) {
          kalan = true;
          var in_ = Math.min(-d, (0.012 + -d * 0.0025) * f); m[i] -= in_ * r[i];
        } else if (Math.abs(d) <= 0.04) { m[i] = h0[i] * r[i]; }
        if (r[i] > 1.001) { r[i] += (1 - r[i]) * 0.004 * f; kalan = true; } else r[i] = 1;
        if (bozuk[i] > 0.01) { bozuk[i] *= Math.pow(d > 0.04 ? 0.999 : 0.985, f); kalan = true; } else bozuk[i] = 0;
      }
      if (!kalan) for (var j = 0; j < n; j++) { m[j] = h0[j]; r[j] = 1; bozuk[j] = 0; }
      return kalan || yagis.length > 0 || topaklar.length > 0;
    }
    function dongu(zaman) {
      var f = once ? Math.min(3, (zaman - once) / 16.7) : 1; once = zaman;
      ufala(); topakAdim(f); yagisAdim(f);
      kutle += (kare - kutle) * 0.3; kare = 0;
      if (basili) {
        hiz *= Math.pow(0.9, f); kurekAyarla(kutle, hiz);
        if (kutle > 2 && zaman - sonTit > 140) { sonTit = zaman; titret(Math.min(10, 3 + kutle * 0.6)); }   // ağır kar itilirken hafif titreşim
      }
      else {
        if (kopacak > 0 && zaman - birakT > 250) kopanlariBirak();   // kardan adam/ipucu itmeyi bitirdi: bekleyen kar yerine konur
        if (zaman - birakT > 3500 && !dondur(f)) { aktif = false; once = 0; ciz(kalin, ek); return; }
      }
      if (!atla) { var c0 = performance.now(); ciz(kalin, ek); yuk = yuk * 0.9 + (performance.now() - c0) * 0.1; }
      atla = yuk > 8 ? !atla : false;                  // yavaş cihazda çizim her iki karede bir (fizik her karede)
      requestAnimationFrame(dongu);
    }
    function baslat() { if (!aktif) { aktif = true; once = 0; requestAnimationFrame(dongu); } }
    function konum(ev) { var k = svgKutu(); return [ev.clientX - k[0].left, ev.clientY - k[0].top + k[1]]; }   // svg içi koordinat
    function tasi(p, t) {
      var dx = p[0] - son[0], dy = p[1] - son[1], uz = Math.sqrt(dx * dx + dy * dy);
      if (uz < 0.3) return;
      var v = uz / Math.max(4, t - sonT); sonT = t;
      hiz = hiz * 0.6 + Math.min(3, v) * 0.4;
      yon = Math.abs(dx) < Math.abs(dy) * 0.35 ? 0 : dx > 0 ? 1 : -1;
      for (var s = 1, adet = Math.max(1, Math.ceil(uz / (adim * 0.8))); s <= adet; s++) {
        var it = kure(son[0] + dx * s / adet, son[1] + dy * s / adet, yon, hiz); kare += it; toplam += it;
      }
      son = p;
    }
    kap.addEventListener("pointerdown", function (ev) {
      if (!ev.target.closest || !ev.target.closest(".kb-govde")) return;
      basili = true; try { ev.target.setPointerCapture(ev.pointerId); } catch (e) {}
      ev.preventDefault(); oynadi();
      son = konum(ev); sonT = ev.timeStamp; hiz = 0; toplam = 0;
      bastir(son[0]); titret(12); sesPatlat(0.16, 700, 190, 0.38); kurekBaslat();
      for (var s = 0; s < 4; s++) tane(ev.clientX + (Math.random() - 0.5) * 12, ev.clientY - 2, (Math.random() - 0.5) * 1.4, -(0.4 + Math.random() * 0.9), 1.2 + Math.random() * 1.6, false);
      baslat();
    });
    kap.addEventListener("pointermove", function (ev) {
      if (!basili) return;
      var liste = ev.getCoalescedEvents ? ev.getCoalescedEvents() : null;   // parmağın ara konumları: hassas takip
      if (!liste || !liste.length) liste = [ev];
      for (var i = 0; i < liste.length; i++) tasi(konum(liste[i]), liste[i].timeStamp || ev.timeStamp);
      baslat();
    });
    function birakti() {
      if (!basili) return;
      basili = false; birakT = performance.now(); kurekDurdur(); kopanlariBirak();
      if (toplam > 3) sesPatlat(0.3, 480, 130, Math.min(0.32, 0.06 + toplam * 0.004));   // yığın yerine oturur
      baslat();
    }
    ["pointerup", "pointercancel", "lostpointercapture"].forEach(function (o) { kap.addEventListener(o, birakti); });
    /* Dışarıdan kullanım (kardan adam, ipucu gösterimi): aynı fizikle kar itme ve bastırma */
    return {
      n: n, adim: adim, kalin: kalin, ek: ek,
      kure: function (fx, fy, yn, v) { var it = kure(fx, fy, yn, v); birakT = performance.now(); baslat(); return it; },
      bitir: function () { kopanlariBirak(); birakT = performance.now(); baslat(); },
      bas: function (fx) { bastir(fx); birakT = performance.now(); baslat(); }
    };
  }

  /* ---------------- KARIN GÖRÜNTÜSÜ (tuval) ----------------
     Biriken kar (afiş altı, Bugün/Yarın üstü, bina çatısı, sayfa altı) tuvale piksel piksel çizilir; dokunma için üstünde
     görünmez bir svg yolu durur. Her pikselin ışığı ayrı hesaplanır:
     - Yüzey yastık gibi yuvarlanır: üst kenar gökyüzünden ışık alır, öne dönen yüz yumuşakça mavimsi gölgeye geçer.
     - Işık sol üstten gelir; tümseklerin ışığa bakan yanı parlak, arkası hafif gölgelidir (tabii tümsek dokusu: NOKTA).
     - Kenar keskin kesilmez: birkaç piksellik yumuşak geçiş ve ince pürüz vardır; karın arkasına hafif gölge düşer.
     - Düğme üstünde ve çatıda karın alt kenarı da düzensizdir: kenardan birkaç piksel sarkar, altına gölge bırakır. */
  var NOKTA = null;
  function nokta() {                                    // 256×256, kenarları birbirini tutan tümsek dokusu: eğim (x, y) ve ince tanecik
    if (NOKTA) return NOKTA;
    var N = 256, h = new Float32Array(N * N), gx = new Float32Array(N * N), gy = new Float32Array(N * N), tn = new Float32Array(N * N), x, y;
    [[6, 1], [13, 0.6], [27, 0.2], [70, 0.05]].forEach(function (o, k) {
      var c = o[0], izg = []; for (var i = 0; i < c * c; i++) izg.push(puruzlu(i * 3.7 + k * 911 + 13));
      for (y = 0; y < N; y++) for (x = 0; x < N; x++) {
        var fx = x / N * c, fy = y / N * c, ix = Math.floor(fx), iy = Math.floor(fy), tx = fx - ix, ty = fy - iy;
        tx = tx * tx * (3 - 2 * tx); ty = ty * ty * (3 - 2 * ty);
        var x1 = (ix + 1) % c, y1 = (iy + 1) % c, A = izg[iy * c + ix], B = izg[iy * c + x1], C = izg[y1 * c + ix], D = izg[y1 * c + x1];
        h[y * N + x] += o[1] * (A + (B - A) * tx + (C - A) * ty + (A - B - C + D) * tx * ty);
      }
    });
    for (y = 0; y < N; y++) for (x = 0; x < N; x++) {
      gx[y * N + x] = h[y * N + (x + 1) % N] - h[y * N + (x + N - 1) % N]; gy[y * N + x] = h[((y + 1) % N) * N + x] - h[((y + N - 1) % N) * N + x];
      tn[y * N + x] = Math.random() - 0.5;
    }
    return (NOKTA = { gx: gx, gy: gy, tn: tn });
  }
  /* alt(i): sütunun oturduğu çizgi (yoksa null). sarkan: alt kenar düzensiz sarksın mı (düğme üstü, çatı) */
  function karTuval(k, w, H, pay, adim, n, sarkan, alt) {
    var dpr = Math.min(2, window.devicePixelRatio || 1), sark = sarkan ? 5 : 0, Ht = H + 2 + pay + sark, W = Math.round(w * dpr), HT = Math.round(Ht * dpr);
    var yer = "position:absolute;left:0;" + (alt ? "top:" + (-pay) + "px" : "bottom:" + (-sark) + "px") + ";width:" + w + "px;height:" + Ht + "px";
    k.innerHTML = '<canvas class="kar-tuval" width="' + W + '" height="' + HT + '" style="' + yer + '"></canvas>' +
      '<svg class="kar-vur" width="' + w + '" height="' + (H + 2 + pay) + '" viewBox="0 ' + (-pay) + " " + w + " " + (H + 2 + pay) + '"' + (alt ? ' style="position:absolute;left:0;top:' + (-pay) + 'px"' : "") + '><path class="kb-govde" fill="#000" fill-opacity="0"/></svg>';
    var cx = k.querySelector("canvas").getContext("2d"), vur = k.querySelector(".kb-govde"), D = nokta(), i;
    var res = cx.createImageData(W, HT), px = res.data, U = new Float32Array(W), A = new Float32Array(W), E = new Float32Array(W), BZ = new Float32Array(W);
    var ys = new Array(n), yb = new Array(n);
    for (i = 0; i < n; i++) yb[i] = alt ? alt(i) : H + 3;
    function topakCiz(q) {
      var j, a, rr, X0, Y0, ca = Math.cos(q.a), sa = Math.sin(q.a);
      cx.beginPath();
      for (j = 0; j < 8; j++) { a = j / 8 * 6.283; rr = q.rad * q.sekil[j]; X0 = Math.cos(a) * rr; Y0 = Math.sin(a) * rr; var X = q.x + X0 * ca - Y0 * sa, Y = q.y + X0 * sa + Y0 * ca; j ? cx.lineTo(X, Y) : cx.moveTo(X, Y); }
      cx.closePath();
      var g = cx.createRadialGradient(q.x - q.rad * 0.35, q.y - q.rad * 0.45, q.rad * 0.1, q.x, q.y, q.rad * 1.2);
      g.addColorStop(0, "#ffffff"); g.addColorStop(0.55, "#eef2fa"); g.addColorStop(1, "#c3cee6");
      cx.fillStyle = g; cx.shadowColor = "rgba(25,35,80,.32)"; cx.shadowBlur = 2.5; cx.shadowOffsetY = 1; cx.fill();
      cx.shadowColor = "transparent"; cx.shadowBlur = 0; cx.shadowOffsetY = 0;
    }
    return function ciz(kalin, ek) {
      var bz = ek ? ek.bozuk : null, x, y, s = "", acik = false;
      for (i = 0; i < n; i++) {
        var kl = yb[i] == null ? 0 : kalin(i); ys[i] = yb[i] == null ? null : (alt ? yb[i] : H) - kl;
        if (kl > 0.6) { s += (acik ? " L" : " M" + (i * adim).toFixed(1) + "," + (alt ? yb[i] : H + 14).toFixed(1) + " L") + ((i + 0.5) * adim).toFixed(1) + "," + ys[i].toFixed(1); acik = true; }
        if (acik && (kl <= 0.6 || i === n - 1)) { var g0 = kl <= 0.6 ? i - 1 : i; s += " L" + ((g0 + 1) * adim).toFixed(1) + "," + (alt ? yb[g0] : H + 14).toFixed(1); if (alt) for (; g0 >= 0 && yb[g0] != null && yb[g0] - ys[g0] > 0.6; g0--) s += " L" + (g0 * adim).toFixed(1) + "," + yb[g0].toFixed(1); s += " Z"; acik = false; }
      }
      vur.setAttribute("d", s || "M0,0");
      /* sütunlardan piksel sütunlarına: yüzey, taban ve yumuşatılmış eğim */
      for (x = 0; x < W; x++) {
        var c = x / dpr / adim - 0.5, a0 = Math.max(0, Math.min(n - 1, Math.floor(c))), a1 = Math.min(n - 1, a0 + 1), t = Math.max(0, Math.min(1, c - a0));
        if (ys[a0] == null || ys[a1] == null || Math.abs(yb[a0] - yb[a1]) > 7) { if (t > 0.5) a0 = a1; else a1 = a0; }
        if (ys[a0] == null) { U[x] = 1e6; continue; }
        t = t * t * (3 - 2 * t);
        U[x] = ys[a0] + (ys[a1] - ys[a0]) * t; A[x] = yb[a0] + (yb[a1] - yb[a0]) * t; BZ[x] = bz ? Math.max(bz[a0], bz[a1]) : 0;
        if (sarkan) { var kk = A[x] - U[x], qx = x / dpr; A[x] += (alt ? 0.25 : 1) * Math.min(1, kk / 6) * (1.6 + 1.5 * Math.sin(qx / 9.3 + 1) * Math.sin(qx / 23 + 0.4) + 0.9 * Math.sin(qx / 4.1)); }
      }
      var R = Math.round(3.5 * dpr);
      for (x = 0; x < W; x++) {
        var l = Math.max(0, x - R), r = Math.min(W - 1, x + R); if (U[l] > 1e5) l = x; if (U[r] > 1e5) r = x;
        E[x] = r > l ? Math.max(-1.4, Math.min(1.4, (U[r] - U[l]) / (r - l) * dpr)) : 0;
      }
      px.fill(0);
      for (x = 0; x < W; x++) {
        if (U[x] > 1e5) continue;
        var kln = A[x] - U[x]; if (kln < 0.7) continue;
        var ince = Math.min(1, kln / 7), yv = 3 + Math.min(11, kln * 0.42), xi = x & 255, eg = E[x];
        var pz = D.gx[(90 << 8) + xi] * (3 + 10 * BZ[x]) + D.gy[(37 << 8) + (x * 2 & 255)] * 2;      // kenar pürüzü
        var y0 = Math.max(0, Math.floor((U[x] + pay - 6) * dpr)), y1 = Math.min(HT - 1, Math.ceil((A[x] + pay + 4) * dpr));
        for (y = y0; y <= y1; y++) {
          var d = y / dpr - pay - U[x] + pz, o = (y * W + x) * 4, q = ((y * 1.35 | 0) & 255) << 8 | xi, asag = A[x] - (y / dpr - pay);
          var ka = d < -0.9 ? 0 : d > 1.3 ? 1 : (d + 0.9) / 2.2; ka = ka * ka * (3 - 2 * ka);
          if (sarkan) { var kb = asag < -0.7 ? 0 : asag > 0.8 ? 1 : (asag + 0.7) / 1.5; ka *= kb; }
          var gl = 0;                                       // karın çevresine düşen hafif gölge
          if (d < 0.5) { gl = Math.max(0, 1 + d / 6); gl = 0.17 * gl * gl * ince; }
          else if (sarkan && asag < 0.6) { gl = Math.max(0, 1 + asag / 4); gl = 0.3 * gl * gl * ince; }
          if (ka <= 0) { px[o] = 22; px[o + 1] = 34; px[o + 2] = 78; px[o + 3] = gl * 255; continue; }
          var yuv = Math.exp(-Math.max(0, d) / yv);        // 1: gökyüzüne bakan üst yüz, 0: öne bakan yüz
          var isik = 0.68 + 0.36 * yuv - eg * (0.1 + 0.26 * yuv) - (D.gx[q] * 0.75 + D.gy[q] * 0.6) * (0.55 + 1.1 * (1 - yuv)) * ince;
          isik -= sarkan ? 0.2 * Math.max(0, 1 - asag / (2 + kln * 0.3)) : 0.1 * Math.min(1, d / 40);
          isik += D.tn[(y * 7 & 255) << 8 | (x * 5 & 255)] * 0.055;
          if (isik < 0.2) isik = 0.2; else if (isik > 1) isik = 1;
          var m = isik < 0.7 ? (isik - 0.2) / 0.5 : 1, z = isik < 0.7 ? 0 : (isik - 0.7) / 0.3;     // gölge → ara ton → beyaz
          px[o] = 168 + 58 * m + 29 * z; px[o + 1] = 188 + 46 * m + 21 * z; px[o + 2] = 224 + 24 * m + 7 * z;
          px[o + 3] = 255 * (ka + (1 - ka) * gl);
        }
      }
      cx.setTransform(1, 0, 0, 1, 0, 0); cx.putImageData(res, 0, 0);
      if (ek && (ek.topaklar.length || ek.yagis.length)) {
        cx.setTransform(dpr, 0, 0, dpr, 0, pay * dpr);
        for (i = 0; i < ek.topaklar.length; i++) topakCiz(ek.topaklar[i]);
        cx.fillStyle = "rgba(255,255,255,.95)"; cx.strokeStyle = "rgba(110,130,185,.35)"; cx.lineWidth = 0.5;
        for (i = 0; i < ek.yagis.length; i++) { var yg = ek.yagis[i]; cx.beginPath(); cx.arc(yg.x, yg.y, yg.b, 0, 6.283); cx.fill(); cx.stroke(); }
      }
    };
  }

  /* Bir kutunun kenarına kar şeridi: alt = kutunun içinde alt kenara oturur (afiş), ust = kutunun üstüne yağmış kar (Bugün/Yarın düğmesi) */
  var UST_TEPELER = [[0.12, 0.05, 0.35], [0.36, 0.07, 0.25], [0.55, 0.04, 0.3], [0.8, 0.06, 0.35]];
  function serit(el, sinif, buyuk, kucuk, taban, ust) {
    if (!el || el.querySelector("." + sinif)) return null;
    var k = document.createElement("div");
    k.className = "kar-serit " + sinif; k.setAttribute("aria-hidden", "true");
    var w, H, p0, api = { el: el };
    function kur() {
      w = Math.max(40, Math.round(el.clientWidth)); H = w < 600 ? kucuk : buyuk;
      var ad = w > 900 ? 3 : 2;                         // sütun genişliği: ince sütunlar = ufalanan, pürüzlü kenar
      p0 = profil(w, H, ust ? UST_TEPELER : KENAR_TEPELER, taban, ust ? 14 : 0, ad);
      var cizici = karTuval(k, w, H, Math.ceil(H * 1.7), ad, p0.length, ust);
      api.H = H; api.k = k;
      api.motor = karMotoru(k, ad, function () { return H; }, p0.map(function (q) { return H - q[1]; }), H * 1.9, ust ? 17 : 26, cizici);
      cizici(api.motor.kalin, api.motor.ek);
    }
    kur();
    el.appendChild(k);
    /* Kutunun genişliği değişince (yazı tipi/CSS geç yüklendi, ekran döndü, pencere büyüdü) kar yeniden kurulur;
       böylece kar hiçbir zaman kutudan kısa ya da taşkın kalmaz. */
    var son = el.clientWidth, zam;
    function olc() {
      clearTimeout(zam);
      zam = setTimeout(function () {
        if (!el.clientWidth || Math.round(el.clientWidth) === Math.round(son)) return;      // 0: sayfa gizli (başka bölüme geçildi)
        son = el.clientWidth;
        var yeni = k.cloneNode(false); k.replaceWith(yeni); k = yeni; kur();   // eski dinleyiciler eski öğeyle gider
        if (api.yenilendi) api.yenilendi();
      }, 120);
    }
    if ("ResizeObserver" in window) new ResizeObserver(olc).observe(el); else addEventListener("resize", olc);
    addEventListener("load", olc);
    return api;
  }
  /* Bina çatısına kar: görselin saydam olmayan ilk pikselleri sütun sütun okunur (çatı, kule, ağaç tepeleri);
     kar yalnızca yatay ya da az eğimli yüzeylerde tutunur, dik duvarlarda incelir. */
  function cati(img) {
    if (img.closest(".kar-bina")) return;
    var calis = function () {
      try {
        var gw = img.clientWidth, gh = img.clientHeight; if (!gw || !gh) return;
        var c = document.createElement("canvas"), cw = 240, ch = Math.round(cw * img.naturalHeight / img.naturalWidth);
        c.width = cw; c.height = ch;
        var x = c.getContext("2d", { willReadFrequently: true }); x.drawImage(img, 0, 0, cw, ch);
        var v = x.getImageData(0, 0, cw, ch).data, ust = [];
        for (var i = 0; i < cw; i++) {
          var y = -1;
          for (var j = 0; j < ch; j++) if (v[(j * cw + i) * 4 + 3] > 120) { y = j; break; }
          ust.push(y);
        }
        var o = gw / cw, kal = Math.max(5, gw / 17), p = [], dolu0 = [];
        for (var i2 = 0; i2 < cw; i2++) {
          var y0 = ust[i2]; if (y0 < 0) { dolu0.push(0); p.push([i2 * o, 0]); continue; }
          var e = Math.abs((ust[Math.min(cw - 1, i2 + 1)] < 0 ? y0 : ust[Math.min(cw - 1, i2 + 1)]) - (ust[Math.max(0, i2 - 1)] < 0 ? y0 : ust[Math.max(0, i2 - 1)]));
          var t = kal * Math.max(0, 1 - e / 6) * (0.75 + 0.25 * Math.sin(i2 / 3.1) * Math.sin(i2 / 7.3 + 1));
          dolu0.push(t); p.push([i2 * o, y0 * o]);
        }
        for (var tur = 0; tur < 2; tur++) dolu0 = dolu0.map(function (v0, i3) {   // kalınlık komşularıyla yumuşar: basamak basamak durmaz
          if (ust[i3] < 0) return 0; var top = 0, ag = 0;
          for (var u = -3; u <= 3; u++) { var i4 = i3 + u; if (i4 < 0 || i4 >= cw || ust[i4] < 0 || Math.abs(ust[i4] - ust[i3]) > 9) continue; top += dolu0[i4]; ag++; }
          return top / ag;
        });
        var kap = document.createElement("span");
        kap.className = "kar-bina"; img.parentNode.insertBefore(kap, img); kap.appendChild(img);
        var k = document.createElement("span");
        k.className = "kar-cati"; k.setAttribute("aria-hidden", "true"); kap.appendChild(k);
        var taban = function (i5) { return ust[i5] < 0 ? null : p[i5][1] + 0.6; };
        var cizici = karTuval(k, Math.round(gw), Math.round(gh), Math.ceil(kal * 2), o, cw, true, taban);
        var motor = karMotoru(k, o, function (i6) { return ust[i6] < 0 ? null : p[i6][1]; }, dolu0, kal * 2.8, 14, cizici, { domTopak: true });
        cizici(motor.kalin, motor.ek);
      } catch (e) {}
    };
    if (img.complete && img.naturalWidth) calis(); else img.addEventListener("load", calis, { once: true });
  }
  /* ---------------- OYUN İPUCU ----------------
     Kullanıcı karla oynanabildiğini bilmeyebilir. Kar ilk kez ekrana girince kısa bir gösterim yapılır:
     küçük bir el işareti kara basar ve karı gerçekten iter (aynı fizik), yanında "Kara dokun, sürükle" yazısı çıkar.
     En fazla 3 açılışta gösterilir; kullanıcı karla ya da kardan adamla bir kez oynayınca bir daha gösterilmez.
     Hareketi azalt açıksa el hareketi yapılmaz, yalnızca yazı görünür. */
  var IPUCU = "kc-kar-oyun";                          // "1": kullanıcı karla ya da kardan adamla oynadı
  function oynadi() {
    try { localStorage.setItem(IPUCU, "1"); } catch (e) {}
    var h = document.querySelectorAll(".kar-ipucu,.kar-el,.ka-balon");
    for (var i = 0; i < h.length; i++) h[i].classList.add("gizle");
  }
  function ipucuHakki(sayac) {                         // sayac: bu ipucunun kaç kez gösterildiği (en fazla 3)
    try {
      if (localStorage.getItem(IPUCU) === "1") return false;
      var g = +localStorage.getItem(sayac) || 0; if (g >= 3) return false;
      localStorage.setItem(sayac, String(g + 1));
    } catch (e) {}
    return true;
  }
  function gorununce(el, esik, fn) {                  // öğe ekranda yeterince göründüğünde bir kez çalıştır
    if (!("IntersectionObserver" in window)) return setTimeout(fn, 1200);
    var io = new IntersectionObserver(function (g) {
      if (g[0].isIntersecting && g[0].intersectionRatio >= esik) { io.disconnect(); setTimeout(fn, 700); }
    }, { threshold: [esik] });
    io.observe(el);
  }
  var EL_SVG = '<svg viewBox="0 0 24 24" width="34" height="34" fill="#fff" stroke="#232845" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">' +
    '<path d="M9 11V5.5a1.5 1.5 0 0 1 3 0V10m0-.5v-1a1.5 1.5 0 0 1 3 0V11m0-1a1.5 1.5 0 0 1 3 0v4.5a6 6 0 0 1-6 6h-1.2a5 5 0 0 1-3.9-1.9L4.6 15.8a1.6 1.6 0 0 1 2.4-2.1L9 15.5"/></svg>';
  function ipucu(api, yazi) {
    if (!api || !api.motor) return;
    gorununce(api.el, 0.6, function () {
      if (!ipucuHakki("kc-kar-ipucu")) return;
      var el = api.el, w = el.clientWidth, H = api.H;
      var er = el.getBoundingClientRect(), kr = api.k.getBoundingClientRect(), ob = er.bottom - kr.bottom + 2;   // kar tabanının kutu altına uzaklığı
      var not = document.createElement("div");
      not.className = "kar-ipucu"; not.textContent = yazi;
      not.style.bottom = (ob + H + 10) + "px"; el.appendChild(not);
      var nr = not.getBoundingClientRect(), ck = el.querySelector(".afis-chips");      // geri sayım varsa üstünü örtmez, onun üstüne çıkar
      if (ck && (ck = ck.getBoundingClientRect()).height && [].some.call(el.querySelectorAll(".afis-chips span"), function (s) { s = s.getBoundingClientRect(); return s.right > nr.left && s.left < nr.right && s.bottom > nr.top && s.top < nr.bottom + 4; })) not.style.bottom = (er.bottom - ck.top + 8) + "px";
      requestAnimationFrame(function () { not.classList.add("acik"); });
      setTimeout(function () { not.classList.add("gizle"); setTimeout(function () { not.remove(); }, 400); }, 4600);
      if (hareketsiz) return;
      var el2 = document.createElement("div");
      el2.className = "kar-el"; el2.setAttribute("aria-hidden", "true"); el2.innerHTML = EL_SVG; el.appendChild(el2);
      var x0 = w * 0.16, x1 = w * 0.52, bas = 0, sonX = x0;
      var m = api.motor;
      function yuzeyY(x) { var i = Math.max(0, Math.min(m.n - 1, Math.round(x / m.adim))); return m.kalin(i); }
      function kare(z) {
        if (el2.classList.contains("gizle")) { el2.remove(); return; }
        if (!bas) bas = z;
        var t = (z - bas) / 1000, x = x0, basik = false, o = 1;
        if (t < 0.35) { o = t / 0.35; }
        else if (t < 0.55) { basik = true; }
        else if (t < 1.75) { basik = true; var u = (t - 0.55) / 1.2; u = u * u * (3 - 2 * u); x = x0 + (x1 - x0) * u; }
        else { x = x1; o = Math.max(0, 1 - (t - 1.75) / 0.45); }
        if (t >= 0.55 && t < 1.75) {                    // el karı gerçekten iter
          var fy = H - yuzeyY(x) * 0.35;
          for (var s = sonX; s < x; s += m.adim * 0.6) m.kure(s, fy, 1, 0.45);
          sonX = x;
        }
        var y = ob + Math.max(22, yuzeyY(x) * 0.6);       // parmak ucu kar yüzeyinin biraz içinde
        el2.style.opacity = o.toFixed(2);
        el2.style.transform = "translate(" + (x - 14).toFixed(1) + "px," + (28 - y).toFixed(1) + "px) scale(" + (basik ? 0.9 : 1) + ")";
        if (t < 2.25) requestAnimationFrame(kare); else el2.remove();
      }
      requestAnimationFrame(kare);
    });
  }

  /* ---------------- KARDAN ADAM ----------------
     Sayfanın en altındaki kar zemininde durur.
     - Dokununca zıplar, inerken karı bastırır, kar tozu kalkar; kolunu sallar.
     - Şapkasına dokununca şapka havaya fırlar, dönerek başına geri oturur.
     - Sürükleyince kar üstünde kayar: önündeki karı iter (aynı kar fiziği), hıza göre geriye yaslanır,
       bırakınca sallanarak doğrulur. Tabanı her zaman o noktadaki kar yüzeyine oturur.
     - Arada bir göz kırpar ve el sallar (ekrandayken; hareketi azalt açıksa yapmaz).
     - Klavyeyle: odaklanıp Enter/Boşluk ile zıplar. */
  var ADAM_SVG = '<svg viewBox="-44 -122 88 126" width="88" height="126">' +
    '<defs><radialGradient id="ka-kar" cx=".36" cy=".3" r=".78"><stop offset="0" stop-color="#fff"/><stop offset=".55" stop-color="#f1f5fc"/><stop offset="1" stop-color="#c6d2e8"/></radialGradient>' +
    '<linearGradient id="ka-atki" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#c3283a"/><stop offset=".5" stop-color="#e2434f"/><stop offset="1" stop-color="#b02234"/></linearGradient></defs>' +
    '<g class="ka-kol ka-kol-sol"><path d="M-13-58 L-35-72 M-28-68 L-31-79 M-31-70 L-40-69" stroke="#6b4a2f" stroke-width="2.6" stroke-linecap="round" fill="none"/></g>' +
    '<g class="ka-kol ka-kol-sag"><path d="M13-58 L35-71 M28-67 L31-78 M31-69 L40-67" stroke="#6b4a2f" stroke-width="2.6" stroke-linecap="round" fill="none"/></g>' +
    '<ellipse cx="0" cy="-2" rx="19" ry="3.2" fill="#8193bd" opacity=".35"/>' +
    '<circle cx="0" cy="-22" r="22" fill="url(#ka-kar)"/>' +
    '<circle cx="0" cy="-55" r="15.5" fill="url(#ka-kar)"/>' +
    '<circle cx="0" cy="-60" r="1.9" fill="#2b2f3a"/><circle cx="0" cy="-51" r="1.9" fill="#2b2f3a"/><circle cx="0" cy="-30" r="2.1" fill="#2b2f3a"/>' +
    '<circle cx="0" cy="-82" r="12" fill="url(#ka-kar)"/>' +
    '<path d="M-12-71 Q0-64 12-71 L12-66 Q0-59-12-66Z" fill="url(#ka-atki)"/><path d="M5-67 L10-50 L4-49 L1-65Z" fill="#c3283a"/>' +
    '<path d="M6-56 L10-50 M3-55 L5-49" stroke="#8f1a28" stroke-width=".8"/>' +
    '<g class="ka-goz"><circle cx="-4.2" cy="-85" r="1.7" fill="#1f2330"/><circle cx="4.2" cy="-85" r="1.7" fill="#1f2330"/></g>' +
    '<path d="M0-82 L14-79.5 L0-79Z" fill="#f08a24"/><path d="M0-82 L14-79.5" stroke="#c96a12" stroke-width=".6"/>' +
    '<g fill="#2b2f3a"><circle cx="-5" cy="-76.5" r=".9"/><circle cx="-2.5" cy="-75" r=".9"/><circle cx="0.3" cy="-74.6" r=".9"/><circle cx="3" cy="-75.2" r=".9"/></g>' +
    '<g class="ka-sapka"><rect x="-14" y="-95" width="28" height="3.4" rx="1.4" fill="#1f2330"/>' +
    '<rect x="-9" y="-112" width="18" height="18" rx="1.5" fill="#262a36"/><rect x="-9" y="-99" width="18" height="3.4" fill="#c3283a"/></g>' +
    '</svg>';
  function kardanAdam(z, s) {
    var el = document.createElement("div");
    el.className = "kardan-adam"; el.tabIndex = 0;
    el.setAttribute("role", "button"); el.setAttribute("aria-label", "Kardan adam. Dokun zıplasın, sürükle kaysın.");
    el.innerHTML = ADAM_SVG;
    z.appendChild(el);
    var sapka = el.querySelector(".ka-sapka"), kolSag = el.querySelector(".ka-kol-sag"), kolSol = el.querySelector(".ka-kol-sol"), goz = el.querySelector(".ka-goz");
    var x = -1, vx = 0, aci = 0, va = 0, y = 0, vy = 0, ez = 0, sY = 0, sV = 0, sA = 0, sVA = 0, havada = false;
    var kolT = -1, gozT = -1, tut = null, aktif = false, once = 0, kutle = 0, gorunur = false;
    function W() { return z.clientWidth; }
    function sinirla(v) { return Math.max(30, Math.min(W() - 30, v)); }
    function m() { return s.motor; }
    function sutun(px) { return Math.max(0, Math.min(m().n - 1, Math.round(px / m().adim))); }
    function yuzey(px) { return z.clientHeight - 2 - m().kalin(sutun(px)); }     // zemin içinde kar yüzeyinin y'si
    function ciz() {
      var taban = yuzey(x) + 6;                                  // tabanı kara hafifçe gömülü
      el.style.transform = "translate(" + (x - 44).toFixed(1) + "px," + (taban - 126 + y).toFixed(1) + "px) rotate(" + aci.toFixed(2) + "deg) scale(" +
        (1 + ez * 0.1).toFixed(3) + "," + (1 - ez * 0.14).toFixed(3) + ")";
      sapka.setAttribute("transform", "translate(0 " + sY.toFixed(1) + ") rotate(" + sA.toFixed(1) + " 0 -100)");
      var dalga = kolT >= 0 ? Math.sin(kolT * 9) * 32 * Math.sin(Math.min(1, kolT / 1.3) * Math.PI) : 0;
      kolSag.setAttribute("transform", "rotate(" + (-dalga - vx * 2.5).toFixed(1) + " 13 -58)");
      kolSol.setAttribute("transform", "rotate(" + (vx * 2.5 + (havada ? -18 : 0)).toFixed(1) + " -13 -58)");
      var g = gozT >= 0 ? Math.max(0.12, Math.abs(1 - gozT / 0.07)) : 1;
      goz.setAttribute("transform", "translate(0 " + (-85 * (1 - g)).toFixed(2) + ") scale(1 " + g.toFixed(2) + ")");
    }
    function inis(hiz) {
      ez = Math.min(1, hiz / 9);
      m().bas(x);
      if (!hareketsiz) for (var i = 0; i < 10; i++) {
        var r = z.getBoundingClientRect(), sx = r.left + x + (Math.random() - 0.5) * 40, sy = r.top + yuzey(x);
        tane(sx, sy, (sx - r.left - x) * 0.06 + (Math.random() - 0.5), -(0.6 + Math.random() * 1.6), 1.4 + Math.random() * 2.2, false);
      }
      sesPatlat(0.24, 650, 140, Math.min(0.45, 0.15 + hiz * 0.03)); titret(12);
    }
    function dongu(zaman) {
      var f = once ? Math.min(3, (zaman - once) / 16.7) : 1, dt = f / 60; once = zaman;
      var eski = x;
      if (tut) { var hedef = sinirla(tut.px - tut.dx); vx = vx * 0.5 + (hedef - x) * 0.3; }
      else vx *= Math.pow(havada ? 0.99 : 0.88, f);
      x = sinirla(x + vx * f);
      if ((x <= 30 || x >= W() - 30) && !tut) vx *= -0.3;          // kenara çarpınca hafif sekme
      var hedefAci = havada ? vx * 1.5 : Math.max(-24, Math.min(24, -vx * 2.6));   // kayarken geriye yaslanır
      va += (hedefAci - aci) * 0.14 * f; va *= Math.pow(0.84, f); aci += va * f;
      if (havada) { vy += 0.55 * f; y += vy * f; if (y >= 0) { havada = false; y = 0; inis(vy); vy = 0; } }
      ez *= Math.pow(0.82, f);
      if (sY < 0 || sV < 0) { sV += 0.5 * f; sY += sV * f; sA += sVA * f; if (sY >= 0) { sY = 0; sV = 0; sVA = 0; sA = ((sA % 360) + 540) % 360 - 180; } }
      else if (Math.abs(sA) > 0.3) sA *= Math.pow(0.8, f); else sA = 0;     // şapka başına oturup düzelir
      if (kolT >= 0) { kolT += dt; if (kolT > 1.3) kolT = -1; }
      if (gozT >= 0) { gozT += dt; if (gozT > 0.14) gozT = -1; }
      var yol = x - eski;
      if (Math.abs(yol) > 0.25 && !havada) {                        // kayarken önündeki karı iter
        var yn = yol > 0 ? 1 : -1, H = s.H, k = m().kalin(sutun(x + yn * 10)), it = 0;
        for (var p = 1, adet = Math.max(1, Math.ceil(Math.abs(yol) / (m().adim * 0.6))); p <= adet; p++)
          it += m().kure(eski + yol * p / adet + yn * 10, H - k * 0.45, yn, Math.min(2, Math.abs(yol) / 16));
        kutle += (it - kutle) * 0.3;
      } else kutle *= 0.8;
      if (tut) kurekAyarla(kutle, Math.abs(vx) / 16);
      ciz();
      var dur = !tut && !havada && Math.abs(vx) < 0.05 && Math.abs(va) < 0.02 && Math.abs(aci) < 0.15 && ez < 0.01 && sY === 0 && sA === 0 && kolT < 0 && gozT < 0;
      if (dur) { aktif = false; once = 0; aci = 0; vx = 0; ciz(); return; }
      requestAnimationFrame(dongu);
    }
    function calis() { if (!aktif) { aktif = true; once = 0; requestAnimationFrame(dongu); } }
    function zipla() { if (havada) return; havada = true; vy = -8.5; kolT = 0; puf(); calis(); }
    function puf() { sesPatlat(0.16, 900, 260, 0.3); titret(10); }
    function sapkaAt() { if (sY < 0) return; sV = -7.5; sVA = (Math.random() < 0.5 ? -1 : 1) * (14 + Math.random() * 6); sesPatlat(0.12, 1300, 400, 0.22); titret(8); calis(); }
    el.addEventListener("pointerdown", function (ev) {
      oynadi(); ev.preventDefault();
      try { el.setPointerCapture(ev.pointerId); } catch (e) {}
      var r = z.getBoundingClientRect(), px = ev.clientX - r.left;
      tut = { px: px, dx: px - x, bx: ev.clientX, by: ev.clientY, hareket: false, sapka: !!(ev.target.closest && ev.target.closest(".ka-sapka")) };
      el.classList.add("tutuldu"); calis();
    });
    el.addEventListener("pointermove", function (ev) {
      if (!tut) return;
      tut.px = ev.clientX - z.getBoundingClientRect().left;
      if (!tut.hareket && Math.abs(ev.clientX - tut.bx) + Math.abs(ev.clientY - tut.by) > 7) { tut.hareket = true; kurekBaslat(); }
      calis();
    });
    function birak() {
      if (!tut) return;
      var t = tut; tut = null; el.classList.remove("tutuldu"); kurekDurdur();
      if (!t.hareket) { if (t.sapka) sapkaAt(); else zipla(); }
      calis();
    }
    el.addEventListener("pointerup", birak); el.addEventListener("pointercancel", birak); el.addEventListener("lostpointercapture", birak);
    el.addEventListener("keydown", function (ev) { if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); oynadi(); zipla(); } });
    function yerlestir() { x = sinirla(W() * 0.78); ciz(); }
    yerlestir();
    addEventListener("resize", function () { x = sinirla(x); ciz(); });
    /* Ekrandayken arada bir göz kırpar ve el sallar; ilk görünüşünde "Beni sürükle!" der */
    if ("IntersectionObserver" in window) new IntersectionObserver(function (g) { gorunur = g[0].isIntersecting; }).observe(el);
    if (!hareketsiz) (function zamanla() {
      setTimeout(function () {
        if (gorunur && !tut && !document.hidden) { if (Math.random() < 0.35) kolT = 0; gozT = 0; calis(); }
        zamanla();
      }, 2600 + Math.random() * 3200);
    })();
    gorununce(el, 0.8, function () {
      if (!ipucuHakki("kc-ka-ipucu")) return;
      var b = document.createElement("div");
      b.className = "ka-balon"; b.textContent = "Beni sürükle!";
      z.appendChild(b);
      var konum = function () { b.style.left = Math.min(W() - 70, Math.max(70, x)) + "px"; b.style.bottom = (z.clientHeight - yuzey(x) + 118) + "px"; };
      konum(); requestAnimationFrame(function () { b.classList.add("acik"); });
      kolT = 0; calis();
      setTimeout(function () { b.classList.add("gizle"); setTimeout(function () { b.remove(); }, 400); }, 4200);
    });
  }
  function zemin(sonra) {                               // sayfanın en altı: kar zemini + kardan adam
    if (!sonra || document.querySelector(".kar-zemin")) return;
    /* Dış kutu sayfa akışında yer tutar ama genişliği kapsayıcıya bağlıdır (sayfayı genişletmez).
       Kar, kardan adam ve dolgu iç katmandadır; iç katman mutlak konumludur ve ekranın iki ucuna uzanır.
       Mutlak konumlu öğe kapsayıcının boyut hesabına girmediği için sayfa hiçbir durumda yana taşmaz. */
    var dis = document.createElement("div");
    dis.className = "kar-zemin";
    var z = document.createElement("div");
    z.className = "kar-zemin-ic";
    dis.appendChild(z);
    sonra.parentNode.insertBefore(dis, sonra.nextSibling);
    var dolgu = document.createElement("div");          // şeridin altından sayfanın en dibine kadar kar
    dolgu.className = "kar-dolgu"; dolgu.setAttribute("aria-hidden", "true");
    z.appendChild(dolgu);
    function yerlestir() {
      var vw = document.documentElement.clientWidth, r = dis.getBoundingClientRect();
      z.style.left = (-r.left) + "px"; z.style.width = vw + "px";
      dolgu.style.height = "0px";
      var alt = r.bottom + scrollY;
      var dip = Math.max(document.documentElement.scrollHeight, document.body.scrollHeight);
      dolgu.style.height = Math.max(0, Math.ceil(dip - alt)) + "px";
    }
    yerlestir();
    var bekle;
    function yeniden() { clearTimeout(bekle); bekle = setTimeout(yerlestir, 60); }
    if ("ResizeObserver" in window) { var ro = new ResizeObserver(yeniden); ro.observe(dis); ro.observe(document.body); }
    addEventListener("resize", yeniden); addEventListener("load", yeniden);
    var s = serit(z, "kar-taban", 60, 46, 0.5);
    if (s) kardanAdam(z, s);
  }

  function birikim() {
    var css = document.createElement("style");
    css.textContent =
      ".kar-serit{position:absolute;left:0;right:0;z-index:3;pointer-events:none;line-height:0}" +
      ".kar-serit svg{display:block;position:relative}" +
      ".kar-serit canvas,.kar-cati canvas{display:block;pointer-events:none}" +
      ".kar-afis{bottom:-2px}" +
      ".kar-ust{bottom:calc(100% - 4px)}" +
      ".gun-sec{position:relative}" +
      ".kar-bina{position:relative;display:inline-block;flex:none;line-height:0}" +
      ".kar-cati{position:absolute;left:0;top:0;pointer-events:none}" +
      ".kar-cati svg{display:block;overflow:visible}" +
      ".kar-serit svg,.kar-cati svg{pointer-events:none}" +
      ".kb-govde{pointer-events:visiblePainted;cursor:pointer;touch-action:none;-webkit-tap-highlight-color:transparent}" +   // yalnızca karın kendisi dokunulabilir
      ".kar-parca{position:fixed;left:0;top:0;width:0;height:0;z-index:60;pointer-events:none}" +
      ".kar-parca i{position:absolute;left:0;top:0;margin:-1px 0 0 -1px;border-radius:50%;background:#fff;" +   // ince kar tozu
        "box-shadow:0 0 0 .5px rgba(96,112,170,.28),0 0 2px rgba(60,80,150,.25);will-change:transform,opacity}" +
      ".kar-parca i.tp{margin:-3px 0 0 -3px;border-radius:46% 54% 50% 48%;" +                                   // düşen kar topağı
        "background:radial-gradient(circle at 36% 30%,#fff 0,#f3f6fc 45%,#d5deef 100%);box-shadow:0 1px 2px rgba(40,55,110,.35)}" +
      /* sayfa altı kar zemini ve kardan adam */
      ".kar-zemin{position:relative;height:178px;margin-top:8px;min-width:0}" +
      ".kar-zemin-ic{position:absolute;top:0;left:0;width:100%;height:100%}" +
      ".kar-taban{bottom:0}" +
      ".kar-dolgu{position:absolute;left:0;right:0;top:100%;margin-top:-2px;background:linear-gradient(#dbe5f6,#d2def1 90px,#cbd8ee);pointer-events:none}" +
      ".kardan-adam{position:absolute;left:0;top:0;width:88px;height:126px;z-index:4;transform-origin:50% 100%;cursor:grab;" +
        "touch-action:none;-webkit-tap-highlight-color:transparent;will-change:transform;filter:drop-shadow(0 2px 3px rgba(25,35,80,.22))}" +
      ".kardan-adam svg{display:block;overflow:visible}.kardan-adam.tutuldu{cursor:grabbing}" +
      ".kardan-adam:focus-visible{outline:2px solid var(--mavi);outline-offset:4px;border-radius:12px}" +
      /* ipucu: yazı, el işareti, kardan adamın balonu */
      ".kar-ipucu,.ka-balon{position:absolute;z-index:4;pointer-events:none;font:700 12.5px/1 var(--font);letter-spacing:.01em;" +
        "padding:7px 11px;border-radius:var(--r-hap,999px);background:var(--kart);color:var(--yazi);box-shadow:var(--golge-kucuk);" +
        "opacity:0;transform:translateY(4px);transition:opacity .22s ease,transform .22s ease;white-space:nowrap}" +
      ".kar-ipucu{right:14px}" +
      ".ka-balon{transform:translate(-50%,4px)}.ka-balon::after{content:\"\";position:absolute;left:50%;bottom:-5px;width:10px;height:10px;margin-left:-5px;" +
        "background:inherit;transform:rotate(45deg);border-radius:2px}" +
      ".kar-ipucu.acik{opacity:1;transform:none}.ka-balon.acik{opacity:1;transform:translate(-50%,0)}" +
      ".kar-ipucu.gizle,.ka-balon.gizle{opacity:0}" +
      ".kar-el{position:absolute;left:0;bottom:0;z-index:5;width:34px;height:34px;pointer-events:none;color:#fff;" +
        "filter:drop-shadow(0 1px 2px rgba(15,20,50,.55));transition:scale .12s}" +
      ".kar-el.gizle{display:none}";
    document.head.appendChild(css);
    var afis = serit(document.querySelector("#ana .afis"), "kar-afis", 64, 48, 0.3);   // ana sayfa: karşılama kartının alt kenarı
    var gun = serit(document.querySelector(".gun-sec"), "kar-ust", 26, 21, 0.48, true);   // yurt sayfaları: Bugün/Yarın düğmesinin üstü
    ipucu(afis || gun, "Kara dokun, sürükle");
    zemin(document.querySelector("main .alt-bilgi") || document.querySelector("main > footer"));   // sayfanın en altı: kar ve kardan adam
    var bina = document.querySelector(".baslik-g img.yurt-b");                   // yurt sayfaları: bina çatısı
    if (bina) cati(bina);
  }
  /* Özel günlerin çoğunda (anma günleri, bayramlar, kandiller) kar süsü çizilmez; o günün kendi görünümü vardır. */
  if (KAR_BIRIKIMI && !document.documentElement.classList.contains("ozel-karsiz")) {
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", birikim); else birikim();
  }


  /* önizleme anahtarı */
  var onizleme = null;
  try {
    var q = new URLSearchParams(location.search).get("kar");
    if (q === "kapat") sessionStorage.removeItem("kc-kar-onizleme");
    else if (q === "1" || q === "0") sessionStorage.setItem("kc-kar-onizleme", q);
    onizleme = sessionStorage.getItem("kc-kar-onizleme");
  } catch (e) {}

  /* DÜŞEN KAR: tek tuval, üç derinlik katmanı. Uzaktaki taneler küçük, soluk ve yavaş; yakındakiler büyük, hafif bulanık ve hızlı.
     Rüzgâr ortaktır ve yavaş yavaş değişir (esinti); her tane ayrıca kendi salınımıyla süzülür.
     Pil: saniyede 30 kare; sekme gizliyken, "hareketi azalt" açıkken ve şarj %15'in altındayken durur; telefon zorlanırsa tane sayısı yarıya iner. */
  function karYagisi() {
    var cv = document.createElement("canvas"), cx = cv.getContext("2d"), dpr = Math.min(1.5, window.devicePixelRatio || 1), W, H, taneler = [], dur = false, id = 0;
    cv.className = "hava-kar"; cv.setAttribute("aria-hidden", "true"); document.body.appendChild(cv);
    function resim(R, bulanik) {                         // önceden çizilen tane: birkaç üst üste yumuşak leke (tam yuvarlak olmaz)
      var c = document.createElement("canvas"), b = Math.ceil(R * 2 + 8), x = c.getContext("2d"), i; c.width = c.height = b * 2; x.translate(b, b);
      var leke = function (px, py, r, renk, a, ic) { var g = x.createRadialGradient(px, py, r * ic, px, py, r); g.addColorStop(0, "rgba(" + renk + "," + a + ")"); g.addColorStop(1, "rgba(" + renk + ",0)"); x.fillStyle = g; x.beginPath(); x.arc(px, py, r, 0, 6.283); x.fill(); };
      leke(R * 0.1, R * 0.3, R * 1.5, "58,80,140", bulanik ? 0.16 : 0.34, 0.1);                       // ince gölge: açık zeminde de seçilsin
      for (i = 0; i < 5; i++) { var a = i * 1.256 + Math.random(), u = R * (0.18 + Math.random() * 0.24); leke(Math.cos(a) * u, Math.sin(a) * u, R * (0.6 + Math.random() * 0.25), "255,255,255", bulanik ? 0.5 : 0.95, bulanik ? 0.05 : 0.45); }
      return c;
    }
    var KAT = [                                          // pay, boy (px), düşüş (px/sn), rüzgâr payı, görünürlük
      { p: 0.56, b: [1, 1.9], v: [20, 34], r: 0.45, o: [0.5, 0.8], s: [0, 1, 2].map(function () { return resim(8, false); }) },
      { p: 0.34, b: [2, 3.4], v: [40, 62], r: 0.8, o: [0.7, 0.92], s: [0, 1, 2].map(function () { return resim(12, false); }) },
      { p: 0.1, b: [5, 9], v: [82, 120], r: 1.35, o: [0.3, 0.46], s: [0, 1, 2].map(function () { return resim(20, true); }) }
    ];
    function ara(a) { return a[0] + Math.random() * (a[1] - a[0]); }
    function yeni(k, y) { var u = Math.random(), b = k.b[0] + u * (k.b[1] - k.b[0]); return { k: k, x: Math.random() * (W + 80) - 40, y: y, b: b, v: (k.v[0] + u * (k.v[1] - k.v[0])) * (0.85 + Math.random() * 0.3), o: ara(k.o), g: k.s[Math.floor(Math.random() * 3)], f: 0.5 + Math.random() * 1.1, s: Math.random() * 6.283, w: 5 + Math.random() * 13, a: Math.random() * 6.283, d: (Math.random() - 0.5) * 0.9 }; }
    function boyut() {
      W = innerWidth; H = innerHeight; cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
      var adet = Math.min(190, Math.round(W * H / 3600)), t = [];
      KAT.forEach(function (k) { for (var i = Math.round(adet * k.p); i > 0; i--) t.push(yeni(k, Math.random() * H)); });
      taneler = t;
    }
    var once = 0, zaman = 0, yuk = 0, say = 0;
    function kare(z) {
      id = 0; if (dur || document.hidden) return;
      id = requestAnimationFrame(kare);
      if (z - once < 30) return;
      var dt = Math.min(0.06, (z - once) / 1000), bas = performance.now(); once = z; zaman += dt;
      var ruzgar = 9 + 13 * Math.sin(zaman * 0.11) + 9 * Math.sin(zaman * 0.29 + 1.7) + 5 * Math.sin(zaman * 0.83 + 0.4);
      var acikMod = document.documentElement.getAttribute("data-tema") !== "koyu";              // açık modda tane koyu yazının üstünde daha saydam
      cx.setTransform(1, 0, 0, 1, 0, 0); cx.clearRect(0, 0, cv.width, cv.height);
      for (var i = 0; i < taneler.length; i++) {
        var q = taneler[i], k = q.k, sal = Math.sin(zaman * q.f + q.s);
        q.y += q.v * (0.9 + 0.16 * Math.cos(zaman * q.f * 1.7 + q.s)) * dt;                    // süzülürken hafifçe yavaşlar, hızlanır
        q.x += (ruzgar * k.r + sal * q.w * k.r) * dt; q.a += q.d * dt;
        if (q.y > H + 14) { taneler[i] = q = yeni(k, -14); }
        if (q.x > W + 40) q.x -= W + 80; else if (q.x < -40) q.x += W + 80;
        var c = Math.cos(q.a) * dpr, s = Math.sin(q.a) * dpr, r = q.b * 2;
        cx.setTransform(c, s, -s, c, q.x * dpr, q.y * dpr); cx.globalAlpha = q.o * (acikMod ? 0.72 : 1); cx.drawImage(q.g, -r, -r, r * 2, r * 2);
      }
      yuk += performance.now() - bas; if (++say === 60) { if (yuk / 60 > 7 && taneler.length > 24) taneler = taneler.filter(function (_, j) { return j % 2; }); yuk = say = 0; }
    }
    function calis() { if (!id && !dur && !document.hidden) { once = performance.now(); id = requestAnimationFrame(kare); } }
    function durdur(d) { dur = d; if (d) { if (id) cancelAnimationFrame(id); id = 0; cv.style.display = "none"; } else { cv.style.display = ""; calis(); } }
    boyut(); calis();
    var gen = innerWidth;
    addEventListener("resize", function () { if (innerWidth !== gen) { gen = innerWidth; boyut(); } });   // yalnızca adres çubuğu gizlenince kar baştan başlamasın
    document.addEventListener("visibilitychange", calis);
    try { var mm = matchMedia("(prefers-reduced-motion: reduce)"); mm.addEventListener("change", function () { durdur(mm.matches); }); } catch (e) {}
    try { if (navigator.getBattery) navigator.getBattery().then(function (b) { var bak = function () { durdur(hareketsiz || (!b.charging && b.level <= 0.15)); }; bak(); b.addEventListener("levelchange", bak); b.addEventListener("chargingchange", bak); }); } catch (e) {}
  }

  function yagdir(not, dusmesin) {
    if (document.querySelector(".ozel-sayfa-kar, .hava-kar")) return;   // yılbaşı karı varsa ikinci kat ekleme
    var css = document.createElement("style");
    css.textContent =
      ".hava-kar{position:fixed;left:0;top:0;width:100vw;height:100vh;pointer-events:none;z-index:40}" +
      ".hava-not{display:block;margin-top:2px;font-weight:600;color:inherit;opacity:.9}";
    document.head.appendChild(css);
    if (KAR_YAGISI && !dusmesin && !hareketsiz && !document.documentElement.classList.contains("ozel-karsiz")) karYagisi();
    /* afişte tarihin altına kısa not: şu an yağıyorsa "Elazığ'da kar yağıyor", son saatlerde yağdıysa "Elazığ karlı" */
    var t = document.getElementById("tarih");
    if (t && !t.querySelector(".hava-not")) {
      var n = document.createElement("span"); n.className = "hava-not"; n.textContent = not || "Elazığ'da kar yağıyor";
      t.appendChild(n);
    }
  }

  /* Tek modelin bir saatteki verisi kar mı? Çisenti ve yağmur kodları (51–67, 80–82) soğukta da olsa kar sayılmaz;
     "bulutlu" kodunda ise ölçülebilir yağış (en az 0,1 mm) ve 1 °C altı aranır. 3 °C'nin üstünde kar sayılmaz. */
  function saatKarli(kod, kar, yagis, sicaklik) {
    if (sicaklik == null || sicaklik > 3) return false;
    if (KAR_KODLARI.indexOf(kod) !== -1 || kar > 0) return true;
    return !(kod >= 51) && yagis >= 0.1 && sicaklik <= 1;
  }
  function goster(h) { if (h.yagiyor) yagdir("Elazığ'da kar yağıyor"); else if (h.son6 > 0) yagdir("Elazığ karlı", true); }

  function basla() {
    if (onizleme === "1") return yagdir();
    if (onizleme === "0") return;
    var h = null;
    try { h = JSON.parse(localStorage.getItem(SAKLA)); } catch (e) {}
    if (h && h.s === 3 && Date.now() - h.t < SURE) { goster(h); return; }   // s:3 = en az iki model kuralı (eski önbellek yok sayılır)
    /* Hafif karı tek bir hava modeli çoğu zaman "bulutlu" diye gösteriyor (11 Aralık sabahı: Elazığ'da kar yağarken
       varsayılan model kapalı/yağışsız dedi; ECMWF ve JMA kar gösterdi). Bu yüzden üç model birlikte sorulur.
       25 Aralık 2026: tek modelin işareti yetince 5 °C'de 0,03 mm çisenti "kar" sayılmıştı; artık en az iki model gerekir. */
    var MODELLER = ["best_match", "ecmwf_ifs025", "jma_seamless"];
    var url = "https://api.open-meteo.com/v1/forecast?latitude=" + ENLEM + "&longitude=" + BOYLAM +
      "&current=weather_code,snowfall,precipitation,temperature_2m&hourly=snowfall,weather_code,precipitation,temperature_2m" +
      "&past_hours=6&forecast_hours=1&timezone=Europe%2FIstanbul&models=" + MODELLER.join(",");
    fetch(url).then(function (r) { return r.ok ? r.json() : null; }).then(function (j) {
      if (!j || !j.current) return;
      var c = j.current, s = j.hourly || {};
      var oy = 0, toplam = [];
      MODELLER.forEach(function (m) {
        var kar = s["snowfall_" + m] || [], kod = s["weather_code_" + m] || [], yag = s["precipitation_" + m] || [], sic = s["temperature_2m_" + m] || [], i = kod.length - 1;
        if (i >= 0 && saatKarli(kod[i], kar[i] || 0, yag[i] || 0, sic[i])) oy++;
        toplam.push(kar.reduce(function (a, x) { return a + (x || 0); }, 0));
      });
      var yagiyor = oy >= 2 && !(c.temperature_2m > 3);
      toplam.sort(function (a, b) { return b - a; });
      /* kod, kar, yagis, son6: tema.js de okur (karda koyu tema); kar yoksa orada da kar sayılmayacak değerler yazılır */
      var yeni = { s: 3, t: Date.now(), yagiyor: yagiyor, kod: yagiyor ? 71 : KAR_KODLARI.indexOf(c.weather_code) !== -1 ? 3 : c.weather_code,
        kar: 0, yagis: 0, son6: toplam[1] || 0, sicaklik: c.temperature_2m == null ? 99 : c.temperature_2m };
      try { localStorage.setItem(SAKLA, JSON.stringify(yeni)); } catch (e) {}
      try { dispatchEvent(new CustomEvent("kc-hava", { detail: yeni })); } catch (e) {}   // tema.js: karda koyu tema
      goster(yeni);
    }).catch(function () {});
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", basla);
  else basla();
})();
