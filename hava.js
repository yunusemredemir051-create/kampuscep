/* KampüsCepte — hava durumuna bağlı kar efekti.
   Elazığ'da kar yağıyorsa ya da son 6 saatte kar yağmışsa ana sayfada hafif kar taneleri düşer.
   Kar kodu gelmese de yağış varken sıcaklık 1 °C ve altındaysa kar sayılır (modelin kodu hafif karı
   "bulutlu" diye verebiliyor). Hava bilgisi Open-Meteo'dan (anahtarsız) alınır, tarayıcıda 20 dakika saklanır.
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
     18 Aralık 2026: site sahibinin isteğiyle düşen kar durduruldu, biriken kar (KAR_BIRIKIMI) ve kardan adam kalıyor.
     Hava sorgusu, "Elazığ'da kar yağıyor" notu ve karda koyu tema çalışmaya devam eder; yalnızca düşen kar taneleri çizilmez.
     Geri açmak için KAR_YAGISI = true yapılır. */
  var KAR_YAGISI = false;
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
  function yol(p, H, kay) {
    var d = "M0," + (H + 14) + " L" + p[0][0] + "," + (p[0][1] + kay);
    for (var i = 1; i < p.length; i++) {
      var a = p[i - 1], b = p[i];
      d += " Q" + a[0] + "," + (a[1] + kay) + " " + ((a[0] + b[0]) / 2) + "," + ((a[1] + b[1]) / 2 + kay);
    }
    return d + " L" + p[p.length - 1][0] + "," + (H + 14) + " Z";   // taban görünen alanın altına uzar: ışık filtresi alt kenarı karartmasın
  }
  var kimlik = 0;
  /* Ortak kar çizimi: p = üst yüzey noktaları, H = tabanın y'si. Aynı katmanlar her yerde: gölge, kabarık gövde, doku, tepe ışığı, parıltı. */
  function karSvg(w, H, p, altYol, ince, pay) {    // pay: yığılan kar için svg'nin üstünde bırakılan boş alan (px)
    pay = pay || 0;
    var n = "kb" + (++kimlik), ust = ustYol(p);
    var parilti = "";
    for (var s = 0, m = Math.round(w / 18); s < m; s++) {
      var q = p[(s * 37 + 11) % p.length], r = 0.5 + ((s * 7) % 5) * 0.18;
      if (q[1] >= H - 1) continue;
      var ofs = Math.min(H - 1, q[1] + 2 + (s * 13 % 5)) - q[1];
      parilti += '<circle data-i="' + ((s * 37 + 11) % p.length) + '" data-o="' + ofs.toFixed(1) + '" cx="' + q[0] + '" cy="' + (q[1] + ofs).toFixed(1) + '" r="' + r.toFixed(2) + '" fill="#fff" opacity="' + (0.55 + (s % 4) * 0.12).toFixed(2) + '"/>';
    }
    var govde = altYol(0), golge = altYol(3);
    return '<svg width="' + w + '" height="' + (H + 2 + pay) + '" viewBox="0 ' + (-pay) + " " + w + " " + (H + 2 + pay) + '"><defs>' +
      '<linearGradient id="' + n + 'g" x1="0" y1="0" x2="0" y2="1">' +
        '<stop offset="0" stop-color="#ffffff"/><stop offset=".35" stop-color="#f5f8fd"/>' +
        (ince ? '<stop offset="1" stop-color="#e9eef8"/>' : '<stop offset=".75" stop-color="#e2e9f5"/><stop offset="1" stop-color="#cfd9ec"/>') + '</linearGradient>' +
      '<filter id="' + n + 'd" x="0" y="0" width="100%" height="100%">' +
        '<feTurbulence type="fractalNoise" baseFrequency=".75" numOctaves="2" seed="7" result="n"/>' +
        '<feColorMatrix in="n" type="matrix" values="0 0 0 0 .62  0 0 0 0 .69  0 0 0 0 .84  0 0 0 -.9 .42" result="g"/>' +
        '<feComposite in="g" in2="SourceGraphic" operator="in" result="d"/>' +
        '<feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="d"/></feMerge></filter>' +
      '<filter id="' + n + 'b"><feGaussianBlur stdDeviation="1.6"/></filter>' +
      '<filter id="' + n + 'i" x="0" y="-20%" width="100%" height="140%">' +
        '<feGaussianBlur in="SourceAlpha" stdDeviation="' + (H < 20 ? 1.8 : 3.2) + '" result="y"/>' +
        '<feDiffuseLighting in="y" surfaceScale="5" diffuseConstant="1.18" lighting-color="#ffffff" result="l">' +
          '<feDistantLight azimuth="250" elevation="52"/></feDiffuseLighting>' +
        '<feComposite in="l" in2="SourceGraphic" operator="arithmetic" k1=".92" k2="0" k3=".1" k4=".04" result="m"/>' +
        '<feComposite in="m" in2="SourceAlpha" operator="in"/></filter></defs>' +
      (ince ? "" : '<path class="kb-golge" d="' + golge + '" fill="#9fb0d3" opacity=".45" filter="url(#' + n + 'b)"/>') +
      '<g filter="url(#' + n + 'd)"><path class="kb-govde" d="' + govde + '" fill="url(#' + n + 'g)" filter="url(#' + n + 'i)"/></g>' +
      '<path class="kb-ust" d="' + ust + '" fill="none" stroke="#b9c6e2" stroke-width="1.2" opacity=".55" transform="translate(0 2.2)"/>' +
      '<path class="kb-ust" d="' + ust + '" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/>' +
      parilti + "</svg>";
  }
  /* Kar yüzeyinin yumuşak üst çizgisi (kırık çizgi değil, eğri) */
  function ustYol(p) {
    var s = "M" + p[0][0].toFixed(1) + "," + p[0][1].toFixed(1);
    for (var i = 1; i < p.length; i++) {
      var a = p[i - 1], b = p[i];
      s += " Q" + a[0].toFixed(1) + "," + a[1].toFixed(1) + " " + ((a[0] + b[0]) / 2).toFixed(1) + "," + ((a[1] + b[1]) / 2).toFixed(1);
    }
    return s + " L" + p[p.length - 1][0].toFixed(1) + "," + p[p.length - 1][1].toFixed(1);
  }
  /* Var olan kar çiziminin yalnızca yollarını günceller (filtreler yeniden kurulmaz; oynarken akıcı kalır).
     Parıltılar karın yüzeyiyle birlikte iner/kalkar, kar çok incelince söner. */
  function yollariGuncelle(svg, p, altYol, kalin) {
    var ust = ustYol(p);
    var g = svg.querySelector(".kb-govde"), s = svg.querySelector(".kb-golge"), u = svg.querySelectorAll(".kb-ust");
    if (g) g.setAttribute("d", altYol(0));
    if (s) s.setAttribute("d", altYol(3));
    for (var k = 0; k < u.length; k++) u[k].setAttribute("d", ust);
    var c = svg.querySelectorAll("circle[data-i]");
    for (var j = 0; j < c.length; j++) {
      var i = +c[j].getAttribute("data-i"), q = p[i]; if (!q) continue;
      c[j].setAttribute("cy", (q[1] + +c[j].getAttribute("data-o")).toFixed(1));
      c[j].style.opacity = kalin && kalin(i) < 4 ? "0" : "";
    }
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
     Şerit karlar (afiş altı, Bugün/Yarın üstü, sayfa altı) tuvale (canvas) çizilir; dokunma için üstünde görünmez bir
     svg yolu durur. Gerçek kara benzemesi için:
     - Tanecikli doku (önceden üretilmiş gürültü deseni), ışık sol üstten: ışığa bakan yüzler parlak, arkası mavimsi gölge.
     - Çukur içleri ve dar yarıklar ortam gölgesiyle mavimsi; sıkışmış kar daha gri ve düz.
     - Üst kenar pürüzlü: karıştırılan (bozuk) yerlerde ufalanmış, düzensiz.
     - Parlak tepe çizgisi, altında ince gölge; ara ara pırıldayan kar kristalleri.
     - Kopan topaklar düzensiz, gölgeli küçük kar parçaları; yağan kar taneleri yumuşak beyaz noktalar. */
  var DOKU = null, RAMPA = {};
  function doku() {
    if (DOKU) return DOKU;
    var c = document.createElement("canvas"); c.width = c.height = 160; var x = c.getContext("2d"), i;
    for (i = 0; i < 2200; i++) { x.fillStyle = "rgba(105,125,180," + (0.025 + Math.random() * 0.075).toFixed(3) + ")"; x.fillRect(Math.random() * 160, Math.random() * 160, 0.8 + Math.random() * 1.2, 0.8 + Math.random() * 1.2); }
    for (i = 0; i < 420; i++) { x.fillStyle = "rgba(255,255,255," + (0.35 + Math.random() * 0.55).toFixed(2) + ")"; x.fillRect(Math.random() * 160, Math.random() * 160, 1, 1); }
    for (i = 0; i < 90; i++) { x.fillStyle = "rgba(90,110,170," + (0.05 + Math.random() * 0.06).toFixed(3) + ")"; x.beginPath(); x.arc(Math.random() * 160, Math.random() * 160, 1 + Math.random() * 2.2, 0, 6.283); x.fill(); }
    return (DOKU = c);
  }
  function rampa(renk) {                                // 1 px genişliğinde, yukarıdan aşağı sönen dikey şerit
    if (RAMPA[renk]) return RAMPA[renk];
    var c = document.createElement("canvas"); c.width = 1; c.height = 32; var x = c.getContext("2d"), g = x.createLinearGradient(0, 0, 0, 32);
    g.addColorStop(0, "rgba(" + renk + ",1)"); g.addColorStop(0.45, "rgba(" + renk + ",.45)"); g.addColorStop(1, "rgba(" + renk + ",0)");
    x.fillStyle = g; x.fillRect(0, 0, 1, 32); return (RAMPA[renk] = c);
  }
  function karTuval(k, w, H, pay, adim, n, ince) {
    var dpr = Math.min(2, window.devicePixelRatio || 1), Ht = H + 2 + pay;
    k.innerHTML = '<canvas class="kar-tuval" width="' + Math.round(w * dpr) + '" height="' + Math.round(Ht * dpr) + '" style="width:' + w + 'px;height:' + Ht + 'px"></canvas>' +
      '<svg class="kar-vur" width="' + w + '" height="' + Ht + '" viewBox="0 ' + (-pay) + " " + w + " " + Ht + '"><path class="kb-govde" fill="#000" fill-opacity="0"/></svg>';
    var cv = k.querySelector("canvas"), cx = cv.getContext("2d"), vur = k.querySelector(".kb-govde"), desen = null;
    var puruz = [], parilti = [], ys = new Array(n), yd = new Array(n), gol = new Array(n), i;
    for (i = 0; i < n; i++) {                           // pürüz: birkaç sütun boyunca yumuşak geçen değer gürültüsü (testere dişi olmasın)
      var b0 = Math.floor(i / 3), u0 = (i % 3) / 3, s0 = (1 - Math.cos(u0 * Math.PI)) / 2;
      var A0 = puruzlu(b0 + 40) - 0.5, B0 = puruzlu(b0 + 41) - 0.5;
      var b1 = Math.floor(i / 8), u1 = (i % 8) / 8, s1 = (1 - Math.cos(u1 * Math.PI)) / 2;
      puruz.push((A0 + (B0 - A0) * s0) * 1.0 + ((puruzlu(b1 + 300) - 0.5) + ((puruzlu(b1 + 301) - 0.5) - (puruzlu(b1 + 300) - 0.5)) * s1) * 0.9 + (puruzlu(i * 3 + 1) - 0.5) * 0.18);
    }
    for (i = 0; i < n; i++) if (puruzlu(i * 7 + 3) < 0.07) parilti.push([i, puruzlu(i * 11 + 5), puruzlu(i * 13 + 2) * 6.283]);
    function topakCiz(q) {
      var j, a, rr, px, py, ca = Math.cos(q.a), sa = Math.sin(q.a);
      cx.beginPath();
      for (j = 0; j < 8; j++) { a = j / 8 * 6.283; rr = q.rad * q.sekil[j]; px = Math.cos(a) * rr; py = Math.sin(a) * rr; var X = q.x + px * ca - py * sa, Y = q.y + px * sa + py * ca; j ? cx.lineTo(X, Y) : cx.moveTo(X, Y); }
      cx.closePath();
      var g = cx.createRadialGradient(q.x - q.rad * 0.35, q.y - q.rad * 0.45, q.rad * 0.1, q.x, q.y, q.rad * 1.2);
      g.addColorStop(0, "#ffffff"); g.addColorStop(0.55, "#eef2fa"); g.addColorStop(1, "#c3cee6");
      cx.fillStyle = g; cx.shadowColor = "rgba(25,35,80,.32)"; cx.shadowBlur = 2.5; cx.shadowOffsetY = 1; cx.fill();
      cx.shadowColor = "transparent"; cx.shadowBlur = 0; cx.shadowOffsetY = 0;
    }
    return function ciz(kalin, ek) {
      var t = performance.now(), bz = ek ? ek.bozuk : null, rr = ek ? ek.r : null, kl, x;
      for (i = 0; i < n; i++) {
        kl = kalin(i);
        yd[i] = H - kl;                                  // pürüzsüz yüzey (ışık hesabı bunun üstünden)
        ys[i] = yd[i] + (kl > 1.2 ? puruz[i] * (0.5 + (bz ? bz[i] : 0) * 1.5) : 0);
        if (ys[i] > H) ys[i] = H;
      }
      var s = "M0," + (H + 14); for (i = 0; i < n; i++) s += " L" + ((i + 0.5) * adim).toFixed(1) + "," + ys[i].toFixed(1);
      vur.setAttribute("d", s + " L" + w + "," + (H + 14) + " Z");
      cx.setTransform(dpr, 0, 0, dpr, 0, pay * dpr); cx.clearRect(0, -pay, w, Ht);
      var ust = new Path2D(); ust.moveTo(0, ys[0]); for (i = 0; i < n; i++) ust.lineTo((i + 0.5) * adim, ys[i]); ust.lineTo(w, ys[n - 1]);
      var govde = new Path2D(ust); govde.lineTo(w, H + 2); govde.lineTo(0, H + 2); govde.closePath();
      var g = cx.createLinearGradient(0, H - H * 1.25, 0, H);
      g.addColorStop(0, "#ffffff"); g.addColorStop(0.5, "#f4f7fc"); g.addColorStop(1, ince ? "#e4eaf6" : "#d8e1f0");
      cx.fillStyle = g; cx.shadowColor = "rgba(20,30,70,.3)"; cx.shadowBlur = 6; cx.shadowOffsetY = -1; cx.fill(govde);
      cx.shadowColor = "transparent"; cx.shadowBlur = 0; cx.shadowOffsetY = 0;
      cx.save(); cx.clip(govde);
      if (!desen) desen = cx.createPattern(doku(), "repeat");
      cx.fillStyle = desen; cx.fillRect(0, -pay, w, Ht);
      for (i = 0; i < n; i++) {                         // ışık: yüzey eğiminden; komşularla yumuşatılır (çizgi çizgi olmasın)
        var e0 = (yd[Math.min(n - 1, i + 2)] - yd[Math.max(0, i - 2)]) / (4 * adim);
        gol[i] = (-0.55 * e0 + 0.835) / Math.sqrt(e0 * e0 + 1);
      }
      /* Işık ve gölge, yüzey boyunca kalın şeritler olarak çizilir (sütun sütun değil): eğimli yerlerde
         merdiven/çizgi deseni oluşmaz. Benzer koyulukta parçalar tek yolda toplanır (az çizim çağrısı). */
      var KAT = 5, katlar = { g: [], l: [], o: [], s: [] }, kk;
      for (kk = 0; kk < KAT; kk++) { katlar.g.push(new Path2D()); katlar.l.push(new Path2D()); katlar.o.push(new Path2D()); katlar.s.push(new Path2D()); }
      var sonKat = { g: -1, l: -1, o: -1, s: -1 };          // aynı koyuluktaki ardışık parçalar tek çizgi olur (üst üste binme boncuk yapmasın)
      function parca(ad, deger, ust1) {
        var kat = katlar[ad];
        if (deger <= 0.02) { sonKat[ad] = -1; return; }
        var b = Math.min(KAT - 1, Math.floor(deger / ust1 * KAT));
        if (sonKat[ad] !== b) kat[b].moveTo(i * adim + adim * 0.5, ys[i]);
        kat[b].lineTo((i + 1) * adim + adim * 0.5, ys[i + 1]); sonKat[ad] = b;
      }
      for (i = 0; i < n - 1; i++) {
        if (H - ys[i] < 0.4 && H - ys[i + 1] < 0.4) continue;
        var d = (gol[Math.max(0, i - 2)] + gol[Math.max(0, i - 1)] * 2 + gol[i] * 3 + gol[i + 1] * 2 + gol[Math.min(n - 1, i + 2)]) / 9;
        parca("g", Math.min(0.5, (0.8 - d) * 1.2), 0.5);
        parca("l", Math.min(0.55, (d - 0.9) * 5), 0.55);
        var c = yd[i] - (yd[Math.max(0, i - 6)] + yd[Math.min(n - 1, i + 6)]) / 2;      // çukur içi: ortam gölgesi
        parca("o", Math.min(0.42, (c - 0.8) * 0.045), 0.42);
        if (rr) parca("s", Math.min(0.38, ((rr[i] + rr[i + 1]) / 2 - 1.03) * 0.9), 0.38);   // sıkışmış kar: gri ve düz
      }
      cx.lineJoin = "round"; cx.lineCap = "butt";
      function boya(kat, renk, ust1, kalinliklar) {
        for (var b = 0; b < KAT; b++) {
          var a = ust1 * (b + 0.5) / KAT;
          for (var z = 0; z < kalinliklar.length; z++) {
            cx.strokeStyle = "rgba(" + renk + "," + (a * kalinliklar[z][1]).toFixed(3) + ")"; cx.lineWidth = kalinliklar[z][0]; cx.stroke(kat[b]);
          }
        }
      }
      boya(katlar.o, "110,130,190", 0.42, [[22, 0.28], [9, 0.32]]);
      boya(katlar.s, "160,172,205", 0.38, [[24, 0.4]]);
      boya(katlar.g, "125,145,200", 0.5, [[16, 0.3], [6, 0.4]]);
      boya(katlar.l, "255,255,255", 0.55, [[11, 0.55], [4, 0.5]]);
      cx.lineCap = "butt";
      cx.globalAlpha = 1;
      cx.restore();
      cx.save(); cx.translate(0, 1.4); cx.strokeStyle = "rgba(140,158,205,.38)"; cx.lineWidth = 1; cx.stroke(ust); cx.restore();
      cx.strokeStyle = "rgba(255,255,255,.96)"; cx.lineWidth = 1.1; cx.stroke(ust);
      for (i = 0; i < parilti.length; i++) {             // pırıldayan kar kristalleri
        var p = parilti[i]; kl = H - ys[p[0]]; if (kl < 4) continue;
        var a = 0.25 + 0.75 * Math.pow(Math.max(0, Math.sin(t * 0.0018 + p[2])), 12);
        var px = (p[0] + 0.5) * adim, py = ys[p[0]] + 2 + p[1] * Math.min(kl * 0.55, 14);
        cx.fillStyle = "rgba(255,255,255," + a.toFixed(2) + ")"; cx.fillRect(px - 0.6, py - 0.6, 1.2, 1.2);
        if (a > 0.75) { cx.fillRect(px - 2.2, py - 0.25, 4.4, 0.5); cx.fillRect(px - 0.25, py - 2.2, 0.5, 4.4); }
      }
      if (ek) {
        for (i = 0; i < ek.topaklar.length; i++) topakCiz(ek.topaklar[i]);
        cx.fillStyle = "rgba(255,255,255,.95)"; cx.strokeStyle = "rgba(110,130,185,.35)"; cx.lineWidth = 0.5;
        for (i = 0; i < ek.yagis.length; i++) { var y = ek.yagis[i]; cx.beginPath(); cx.arc(y.x, y.y, y.b, 0, 6.283); cx.fill(); cx.stroke(); }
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
      w = Math.round(el.clientWidth); H = w < 600 ? kucuk : buyuk;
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
        if (Math.round(el.clientWidth) === Math.round(son)) return;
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
        var dolu = dolu0.slice();
        /* üst yüzey = çatı çizgisi − kalınlık; alt kenar = çatı çizgisi (kar çatının üstüne oturur) */
        var yuzey = function () { return p.map(function (q, k2) { return [q[0], q[1] - dolu[k2]]; }); };
        var d = function (kay) {
          var yuz = yuzey(), s2 = "", acik = false;
          for (var k3 = 0; k3 < p.length; k3++) {
            if (dolu[k3] < 0.6) { if (acik) { s2 += " Z"; acik = false; } continue; }
            if (!acik) { s2 += " M" + p[k3][0].toFixed(1) + "," + (p[k3][1] + 1.5).toFixed(1); acik = true; }
            s2 += " L" + yuz[k3][0].toFixed(1) + "," + (yuz[k3][1] + kay).toFixed(1);
            var son2 = k3 === p.length - 1 || dolu[k3 + 1] < 0.6;
            if (son2) {
              for (var g = k3; g >= 0 && dolu[g] >= 0.6; g--) s2 += " L" + p[g][0].toFixed(1) + "," + (p[g][1] + 1.5).toFixed(1);
              s2 += " Z"; acik = false;
            }
          }
          return s2;
        };
        var kap = document.createElement("span");
        kap.className = "kar-bina"; img.parentNode.insertBefore(kap, img); kap.appendChild(img);
        var k = document.createElement("span");
        k.className = "kar-cati"; k.setAttribute("aria-hidden", "true");
        k.innerHTML = karSvg(Math.round(gw), Math.round(gh), yuzey(), d).replace(/<circle[^>]*>/g, "");
        kap.appendChild(k);
        karMotoru(k, o, function (i) { return ust[i] < 0 ? null : p[i][1]; }, dolu0, kal * 2.8, 14, function (kalin) {
          for (var i5 = 0; i5 < cw; i5++) dolu[i5] = ust[i5] < 0 ? 0 : kalin(i5);
          var svg = k.querySelector("svg"); if (svg) yollariGuncelle(svg, yuzey(), d);
        }, { domTopak: true });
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
      ".kar-serit canvas{position:absolute;left:0;bottom:0;display:block;pointer-events:none}" +
      ".kar-afis{bottom:-2px}" +
      ".kar-ust{bottom:calc(100% - 3px)}" +
      ".gun-sec{position:relative}" +
      ".kar-bina{position:relative;display:inline-block;flex:none;line-height:0}" +
      ".kar-cati{position:absolute;left:0;top:0;pointer-events:none}" +
      ".kar-cati svg{display:block;overflow:visible;filter:drop-shadow(0 1px 1.5px rgba(25,35,80,.25))}" +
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
      ".kar-dolgu{position:absolute;left:0;right:0;top:100%;margin-top:-2px;background:linear-gradient(#e2e9f5,#d7e0ef 120px,#cfd8ea);pointer-events:none}" +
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
  if (KAR_BIRIKIMI) {
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", birikim); else birikim();
  }

  /* BUZ: "her yer buz tutsun" (site sahibinin isteği, 18 Aralık 2026).
     - Kartların (.cam) ve karşılama afişinin alt kenarından buz sarkıtları sarkar, üst köşelerinde kırağı (buz kristali) tutar.
     - Üst çubuğun (telefonda başlık, bilgisayarda menü) altından da buz sarkar.
     Hepsi tıklamayı engellemez (pointer-events: none), içerik okunur kalır. Kapatmak için BUZ = false yapılır.
     "Hareketi azalt" açıksa buz durur ama parlama (ışık oyunu) olmaz. */
  var BUZ = true;
  function buz() {
    var koyu = function () { return document.documentElement.getAttribute("data-tema") === "koyu"; };
    var css = document.createElement("style");
    css.textContent =
      ".buz-katman{position:absolute;left:0;top:0;width:0;height:0;overflow:visible;z-index:3;pointer-events:none}" +
      ".buz-katman>*,.buz-ic>*{position:absolute;pointer-events:none}" +
      ".buz-ic{position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none;overflow:visible;z-index:2}" +
      ".buz-sarkit{display:block;overflow:visible}" +
      ".buz-isik{width:9px;height:9px;margin:-4.5px 0 0 -4.5px;opacity:0;" +
        "background:radial-gradient(circle,#fff 0,rgba(255,255,255,.9) 18%,rgba(200,230,255,0) 62%)}" +
      ".buz-isik.yan{animation:buz-isik .9s ease-out}" +
      "@keyframes buz-isik{0%{opacity:0;transform:scale(.3)}35%{opacity:1;transform:scale(1.25)}100%{opacity:0;transform:scale(.6)}}" +
      "@media print{.buz-katman,.buz-ic{display:none}}";
    document.head.appendChild(css);

    /* tohumlu rastgele: aynı kart her açılışta aynı buzu taşır (titreme olmasın) */
    function tohum(n) { var s = n >>> 0 || 1; return function () { s ^= s << 13; s ^= s >>> 17; s ^= s << 5; return ((s >>> 0) % 100000) / 100000; }; }
    var NS = "http://www.w3.org/2000/svg";
    var sayac = 0;

    /* Buz sarkıtları: kenarda donmuş kalın bir buz dudağı, altında kümeler hâlinde, dibi kalın, ucu yuvarlak,
       yarı saydam sarkıtlar (solda ışık, sağda gölge: hacim hissi) */
    function sarkitlar(w, r, rnd, uzun) {
      var k = koyu(), id = "bz" + (++sayac);
      var bas = Math.min(r * 0.5, 12), son = w - bas, x = bas + rnd() * 6, s = [], H = 0;
      var kume = 0;
      while (x < son - 4) {
        if (kume <= 0) { kume = 2 + Math.floor(rnd() * 5); }          // kümedeki sarkıt sayısı
        var g = 4.5 + rnd() * 6.5, z = rnd(), L;
        L = g * (z < 0.5 ? 1.1 + rnd() * 0.9 : z < 0.85 ? 2 + rnd() * 1.2 : 3 + rnd() * (uzun ? 1.8 : 0.8));
        L = Math.min(L, uzun ? 34 : 20);
        if (x + g > son) break;
        s.push([x, g, L]); H = Math.max(H, L);
        kume--;
        x += kume > 0 ? g * (0.5 + rnd() * 0.45) : g + 10 + rnd() * (w > 300 ? 34 : 16);   // küme içi sık, kümeler arası boşluk
      }
      var svg = document.createElementNS(NS, "svg");
      svg.setAttribute("class", "buz-sarkit"); svg.setAttribute("width", w); svg.setAttribute("height", H + 6);
      svg.setAttribute("viewBox", "0 0 " + w + " " + (H + 6)); svg.setAttribute("aria-hidden", "true");
      svg.style.filter = k ? "drop-shadow(0 1px 1.5px rgba(0,0,0,.35))" : "drop-shadow(0 1px 1.2px rgba(52,86,140,.22))";
      var c = k ? ["rgba(240,248,255,.92)", "rgba(196,224,252,.62)", "rgba(160,204,246,.42)", "rgba(120,170,225,.5)"]
                : ["rgba(255,255,255,.98)", "rgba(214,234,252,.9)", "rgba(178,214,246,.72)", "rgba(118,166,220,.62)"];
      var d = '<defs>' +
        '<linearGradient id="' + id + 'd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + c[0] + '"/><stop offset=".35" stop-color="' + c[1] + '"/><stop offset="1" stop-color="' + c[2] + '"/></linearGradient>' +
        '<linearGradient id="' + id + 'y" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".35" stop-color="#fff" stop-opacity="0"/>' +
          '<stop offset=".7" stop-color="' + c[3] + '" stop-opacity="0"/><stop offset="1" stop-color="' + c[3] + '" stop-opacity=".75"/></linearGradient>' +
        '<linearGradient id="' + id + 'u" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="' + c[1] + '"/></linearGradient></defs>';
      var govde = "", hacim = "", parilti = "";
      for (var i = 0; i < s.length; i++) {
        var a = s[i][0], g2 = s[i][1], L2 = s[i][2];
        var uc = a + g2 * (0.42 + rnd() * 0.16) + (rnd() - 0.5) * 0.8, ucR = 0.55 + g2 * 0.05;
        /* gövde: dibi kalın, ortada hafif boğum (donarken oluşan halka), uca doğru incelir */
        var y1 = L2 * (0.22 + rnd() * 0.08), y2 = L2 * (0.55 + rnd() * 0.1), bo = 0.82 + rnd() * 0.1;
        var p = "M" + a.toFixed(1) + ",2" +
          " C" + (a + g2 * 0.02).toFixed(1) + "," + y1.toFixed(1) + " " + (a + g2 * (1 - bo) * 0.9).toFixed(1) + "," + (y1 + 1).toFixed(1) + " " + (a + g2 * 0.2).toFixed(1) + "," + y2.toFixed(1) +
          " C" + (a + g2 * 0.3).toFixed(1) + "," + (L2 * 0.82).toFixed(1) + " " + (uc - ucR * 1.2).toFixed(1) + "," + (L2 - ucR).toFixed(1) + " " + uc.toFixed(1) + "," + L2.toFixed(1) +
          " C" + (uc + ucR * 1.2).toFixed(1) + "," + (L2 - ucR).toFixed(1) + " " + (a + g2 * 0.72).toFixed(1) + "," + (L2 * 0.82).toFixed(1) + " " + (a + g2 * 0.8).toFixed(1) + "," + y2.toFixed(1) +
          " C" + (a + g2 * (bo + (1 - bo) * 0.1)).toFixed(1) + "," + (y1 + 1).toFixed(1) + " " + (a + g2 * 0.98).toFixed(1) + "," + y1.toFixed(1) + " " + (a + g2).toFixed(1) + ",2 Z";
        govde += '<path d="' + p + '"/>';
        hacim += '<path d="' + p + '"/>';
        if (L2 > 7) parilti += '<path d="M' + (a + g2 * 0.28).toFixed(1) + ",3 C" + (a + g2 * 0.26).toFixed(1) + "," + (L2 * 0.35).toFixed(1) + " " + (a + g2 * 0.34).toFixed(1) + "," + (L2 * 0.6).toFixed(1) + " " + (uc - 0.5).toFixed(1) + "," + (L2 * 0.86).toFixed(1) + '"/>';
        if (L2 > 9) parilti += '<circle cx="' + uc.toFixed(1) + '" cy="' + (L2 - 0.9).toFixed(1) + '" r="' + (0.55 + g2 * 0.04).toFixed(2) + '" fill="#fff" stroke="none"/>';
      }
      /* buz dudağı: kenar boyunca donmuş, kabarık şerit */
      var dudak = "M" + (bas - 3) + ",0 L" + (son + 3) + ",0 L" + (son + 3) + ",2 ";
      for (var sx = son + 3; sx > bas - 3; sx -= 3 + rnd() * 4) dudak += "L" + sx.toFixed(1) + "," + (2.4 + rnd() * 1.8).toFixed(2) + " ";
      dudak += "L" + (bas - 3) + ",2 Z";
      svg.innerHTML = d +
        '<g fill="url(#' + id + 'd)">' + govde + '</g>' +
        '<g fill="url(#' + id + 'y)">' + hacim + '</g>' +
        '<path d="' + dudak + '" fill="url(#' + id + 'u)"/>' +
        '<g fill="none" stroke="#fff" stroke-opacity="' + (k ? ".7" : ".9") + '" stroke-width=".8" stroke-linecap="round">' + parilti + '</g>';
      svg._uclar = s.map(function (q) { return [q[0] + q[1] * 0.5, q[2]]; });
      return svg;
    }

    /* Kırağı: köşeden içeri doğru altıgen düzende dallanan buz kristalleri + hafif buğu */
    function kirag(R, rnd, kose, w, h, r) {
      var dpr = Math.min(2, window.devicePixelRatio || 1);
      var c = document.createElement("canvas");
      c.width = Math.round(R * dpr); c.height = Math.round(R * dpr);
      c.style.width = R + "px"; c.style.height = R + "px";
      var x = c.getContext("2d"); x.scale(dpr, dpr);
      var sag = kose === 1 || kose === 3, alt = kose >= 2;
      /* kartın yuvarlak köşesine kırp */
      var ox = sag ? R - w : 0, oy = alt ? R - h : 0;
      x.beginPath();
      if (x.roundRect) x.roundRect(ox, oy, w, h, r); else x.rect(ox, oy, w, h);
      x.clip();
      var kx = sag ? R : 0, ky = alt ? R : 0, k = koyu();
      var bugu = x.createRadialGradient(kx, ky, 0, kx, ky, R);
      bugu.addColorStop(0, k ? "rgba(225,240,255,.26)" : "rgba(214,234,252,.7)");
      bugu.addColorStop(0.4, k ? "rgba(210,232,255,.08)" : "rgba(214,234,252,.22)");
      bugu.addColorStop(1, "rgba(214,234,252,0)");
      x.fillStyle = bugu; x.fillRect(0, 0, R, R);
      var yon = sag ? Math.PI : 0, isaret = alt ? -1 : 1;   // köşeden içeri bakan açı aralığı
      function dal(px, py, a, L, derin, kal) {
        var adim = 3 + rnd() * 2, yol = 0, nx = px, ny = py;
        x.beginPath(); x.moveTo(px, py);
        var cocuk = [];
        while (yol < L) {
          a += (rnd() - 0.5) * 0.18;
          nx += Math.cos(a) * adim; ny += Math.sin(a) * adim; yol += adim;
          x.lineTo(nx, ny);
          if (derin > 0 && rnd() < 0.34 && yol > 4) cocuk.push([nx, ny, a + (rnd() < 0.5 ? 1 : -1) * (Math.PI / 3) * (0.85 + rnd() * 0.3), (L - yol) * (0.3 + rnd() * 0.3)]);
        }
        var uzak = Math.hypot(px - kx, py - ky) / R;
        var al = Math.max(0, 1 - uzak * 1.05) * (derin === 2 ? 1 : 0.85);
        if (!k) { x.strokeStyle = "rgba(118,163,214," + (0.42 * al).toFixed(3) + ")"; x.lineWidth = kal + 0.6; x.stroke(); }
        x.strokeStyle = (k ? "rgba(214,236,255," : "rgba(255,255,255,") + ((k ? 0.42 : 0.95) * al).toFixed(3) + ")"; x.lineWidth = k ? kal * 0.75 : kal; x.stroke();
        for (var i = 0; i < cocuk.length; i++) dal(cocuk[i][0], cocuk[i][1], cocuk[i][2], cocuk[i][3], derin - 1, Math.max(0.45, kal * 0.7));
      }
      x.lineCap = "round"; x.lineJoin = "round";
      var n = 5 + Math.floor(rnd() * 3);
      for (var i = 0; i < n; i++) {
        /* kırağı kenarlara yapışarak büyür: dalların çoğu üst kenar ve yan kenar boyunca, azı köşegene */
        var t = i % 2 ? rnd() * 0.42 : Math.PI / 2 - rnd() * 0.42;
        if (i === n - 1) t = 0.55 + rnd() * 0.45;
        var a = sag ? Math.PI - t : t;
        if (alt) a = -a;
        dal(kx + (sag ? -1 : 1) * rnd() * 3, ky + isaret * rnd() * 3, a, R * (0.45 + rnd() * 0.5), 2, 1.15);
      }
      /* kristal tozu */
      for (var j = 0; j < 26; j++) {
        var rr = Math.pow(rnd(), 1.6) * R * 0.8, aa = rnd() * Math.PI / 2;
        var px = sag ? R - Math.cos(aa) * rr : Math.cos(aa) * rr, py = alt ? R - Math.sin(aa) * rr : Math.sin(aa) * rr;
        x.fillStyle = "rgba(255,255,255," + (0.5 + rnd() * 0.5) * (1 - rr / R) + ")";
        x.beginPath(); x.arc(px, py, 0.5 + rnd() * 0.9, 0, 7); x.fill();
      }
      return c;
    }

    var katman = document.createElement("div");
    katman.className = "buz-katman"; katman.setAttribute("aria-hidden", "true");
    document.body.appendChild(katman);
    var kayit = [], tumUclar = [];

    function hedefler() {
      var l = [].slice.call(document.querySelectorAll(".cam, #ana .afis, .ust:has(> .logo)"));
      return l.filter(function (e) { return !e.closest(".buz-katman") && !e.classList.contains("tema-ui-x"); });
    }
    function anahtar(el) {
      var s = (el.className || "") + "|" + (el.id || "") + "|" + [].indexOf.call(el.parentNode ? el.parentNode.children : [], el);
      var h = 0; for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0;
      return h;
    }
    function kur(el) {
      var cs = getComputedStyle(el), sabit = cs.position === "fixed" || cs.position === "sticky";
      var o = { el: el, sabit: sabit, w: -1, h: -1, tema: null, parca: [] };
      if (sabit) { o.ic = document.createElement("div"); o.ic.className = "buz-ic"; o.ic.setAttribute("aria-hidden", "true"); el.appendChild(o.ic); }
      kayit.push(o);
      return o;
    }
    function ciz(o, w, h) {
      var kap = o.sabit ? o.ic : katman;
      o.parca.forEach(function (p) { p.remove(); }); o.parca = [];
      var cs = getComputedStyle(o.el), r = parseFloat(cs.borderTopLeftRadius) || 0, rb = parseFloat(cs.borderBottomLeftRadius) || 0;
      var rnd = tohum(anahtar(o.el) ^ Math.round(w));
      var ust = o.el.getBoundingClientRect().top < innerHeight / 2;
      var altBar = o.sabit && !ust;            // telefondaki alt menü: sarkıt yok, yalnız üst köşelerde kırağı
      var kucuk = w < 120 || h < 70;
      var R = Math.round(Math.max(30, Math.min(kucuk ? 40 : 72, w * 0.24, h * 0.6)));
      if (!o.sabit && !o.el.matches(".afis, .ust")) {   // üst/alt çubukta kırağı yok: düğmeler ve yazılar örtülmesin
        [0, 1].forEach(function (kose) {
          var c = kirag(R, rnd, kose, w, h, r);
          c.className = "buz-kirag";
          c.style.left = kose === 1 ? (w - R) + "px" : "0px"; c.style.top = "0px";
          kap.appendChild(c); o.parca.push(c);
        });
      }
      if (!altBar) {
        var s = sarkitlar(w, rb, rnd, !kucuk && !o.sabit);
        s.style.left = "0px"; s.style.top = (h - 1) + "px";
        kap.appendChild(s); o.parca.push(s); o.svg = s;
      } else o.svg = null;
    }
    function yerlestir() {
      hedefler().forEach(function (el) { if (!kayit.some(function (o) { return o.el === el; })) { var o = kur(el); if (ro) ro.observe(el); } });
      var sx = scrollX, sy = scrollY, tema = koyu();
      tumUclar = [];
      kayit.forEach(function (o) {
        var gorunur = o.el.isConnected && o.el.offsetParent !== null || (o.sabit && o.el.isConnected && getComputedStyle(o.el).display !== "none");
        var rc = o.el.getBoundingClientRect(), w = Math.round(rc.width), h = Math.round(rc.height);
        if (!gorunur || w < 40 || h < 30) { o.parca.forEach(function (p) { p.style.display = "none"; }); return; }
        if (w !== o.w || h !== o.h || tema !== o.tema) { o.w = w; o.h = h; o.tema = tema; ciz(o, w, h); }
        o.parca.forEach(function (p) { p.style.display = ""; });
        if (!o.sabit) {
          var L = Math.round(rc.left + sx), T = Math.round(rc.top + sy);
          o.parca.forEach(function (p) { p.style.transform = "translate(" + L + "px," + T + "px)"; });
          if (o.svg) o.svg._uclar.forEach(function (u) { tumUclar.push([L + u[0], T + h - 1 + u[1], u[1]]); });
        }
      });
    }

    var ro = "ResizeObserver" in window ? new ResizeObserver(function () { clearTimeout(bekle); bekle = setTimeout(yerlestir, 80); }) : null;
    var bekle;
    if (ro) ro.observe(document.body);
    addEventListener("resize", function () { clearTimeout(bekle); bekle = setTimeout(yerlestir, 80); });
    addEventListener("load", yerlestir);
    try { new MutationObserver(function () { clearTimeout(bekle); bekle = setTimeout(yerlestir, 30); })
      .observe(document.documentElement, { attributes: true, attributeFilter: ["data-tema"] }); } catch (e) {}
    setInterval(function () { if (!document.hidden) yerlestir(); }, 2000);   // sekme değişince ya da menü sonradan yüklenince
    yerlestir();

    /* ara sıra bir sarkıtın ucunda ışık parlar */
    if (!hareketsiz) {
      var isik = document.createElement("i"); isik.className = "buz-isik"; katman.appendChild(isik);
      setInterval(function () {
        if (document.hidden || !tumUclar.length) return;
        var g = tumUclar.filter(function (u) { return u[2] > 8 && u[1] > scrollY + 60 && u[1] < scrollY + innerHeight - 80; });
        if (!g.length) return;
        var u = g[Math.floor(Math.random() * g.length)];
        isik.classList.remove("yan"); void isik.offsetWidth;
        isik.style.left = u[0] + "px"; isik.style.top = (u[1] - 1) + "px"; isik.classList.add("yan");
      }, 2600);
    }
  }
  if (BUZ) {
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", buz); else buz();
  }


  /* önizleme anahtarı */
  var onizleme = null;
  try {
    var q = new URLSearchParams(location.search).get("kar");
    if (q === "kapat") sessionStorage.removeItem("kc-kar-onizleme");
    else if (q === "1" || q === "0") sessionStorage.setItem("kc-kar-onizleme", q);
    onizleme = sessionStorage.getItem("kc-kar-onizleme");
  } catch (e) {}

  function yagdir(not) {
    if (hareketsiz) return;
    if (document.querySelector(".ozel-sayfa-kar, .hava-kar")) return;   // yılbaşı karı varsa ikinci kat ekleme
    var css = document.createElement("style");
    css.textContent =
      ".hava-kar{position:fixed;inset:0;overflow:hidden;pointer-events:none;z-index:40}" +
      ".hava-kar i{position:absolute;top:-12px;display:block;border-radius:50%;background:#fff;" +
      "box-shadow:0 0 0 .6px rgba(96,112,170,.45),0 1px 4px rgba(70,90,160,.4);animation:hava-kar linear infinite;will-change:transform}" +
      "html[data-tema=\"koyu\"] .hava-kar i{box-shadow:0 0 6px rgba(255,255,255,.55)}" +
      ".hava-not{display:block;margin-top:2px;font-weight:600;color:var(--mavi)}" +
      "@keyframes hava-kar{to{transform:translate(var(--x),105vh)}}" +
      "@media (prefers-reduced-motion:reduce){.hava-kar{display:none}}";
    document.head.appendChild(css);
    if (KAR_YAGISI) {
    var k = document.createElement("div");
    k.className = "hava-kar"; k.setAttribute("aria-hidden", "true");
    var r = function (a, b) { return a + Math.random() * (b - a); };
    var adet = innerWidth < 600 ? 22 : 34;
    for (var i = 0; i < adet; i++) {
      var e = document.createElement("i"), b = r(3, 7);
      e.style.left = r(0, 100) + "vw"; e.style.width = e.style.height = b + "px";
      e.style.opacity = r(.4, .85); e.style.setProperty("--x", r(-30, 40) + "px");
      e.style.animationDuration = r(14, 26) + "s"; e.style.animationDelay = -r(0, 26) + "s";   // yavaş, süzülen kar
      k.appendChild(e);
    }
    document.body.appendChild(k);
    }
    /* afişte tarihin altına kısa not: şu an yağıyorsa "Elazığ'da kar yağıyor", son saatlerde yağdıysa "Elazığ karlı" */
    var t = document.getElementById("tarih");
    if (t && !t.querySelector(".hava-not")) {
      var n = document.createElement("span"); n.className = "hava-not"; n.textContent = not || "Elazığ'da kar yağıyor";
      t.appendChild(n);
    }
  }

  function karMi(h) {
    if (!h) return false;
    return simdiMi(h) || h.son6 > 0;
  }
  function simdiMi(h) {
    return KAR_KODLARI.indexOf(h.kod) !== -1 || h.kar > 0 || (h.yagis > 0 && h.sicaklik <= 1);
  }
  function notu(h) { return simdiMi(h) ? "Elazığ'da kar yağıyor" : "Elazığ karlı"; }

  function basla() {
    if (onizleme === "1") return yagdir();
    if (onizleme === "0") return;
    var h = null;
    try { h = JSON.parse(localStorage.getItem(SAKLA)); } catch (e) {}
    if (h && h.s === 2 && Date.now() - h.t < SURE) { if (karMi(h)) yagdir(notu(h)); return; }   // s:2 = çoklu model sonucu (eski önbellek yok sayılır)
    /* Hafif karı tek bir hava modeli çoğu zaman "bulutlu" diye gösteriyor (11 Aralık sabahı: Elazığ'da kar yağarken
       varsayılan model kapalı/yağışsız dedi; ECMWF ve JMA kar gösterdi). Bu yüzden üç model birlikte sorulur ve
       herhangi biri son 2 saatte kar gösteriyorsa "kar yağıyor" sayılır. */
    var MODELLER = ["best_match", "ecmwf_ifs025", "jma_seamless"];
    var url = "https://api.open-meteo.com/v1/forecast?latitude=" + ENLEM + "&longitude=" + BOYLAM +
      "&current=weather_code,snowfall,precipitation,temperature_2m&hourly=snowfall,weather_code,precipitation,temperature_2m" +
      "&past_hours=6&forecast_hours=1&timezone=Europe%2FIstanbul&models=" + MODELLER.join(",");
    fetch(url).then(function (r) { return r.ok ? r.json() : null; }).then(function (j) {
      if (!j || !j.current) return;
      var c = j.current, s = j.hourly || {};
      var yeni = { s: 2, t: Date.now(), kod: c.weather_code, kar: c.snowfall || 0, son6: 0,
        yagis: c.precipitation || 0, sicaklik: c.temperature_2m == null ? 99 : c.temperature_2m };
      MODELLER.forEach(function (m) {
        var kar = s["snowfall_" + m] || [], kod = s["weather_code_" + m] || [], yag = s["precipitation_" + m] || [], sic = s["temperature_2m_" + m] || [];
        yeni.son6 = Math.max(yeni.son6, kar.reduce(function (a, x) { return a + (x || 0); }, 0));
        for (var i = Math.max(0, kod.length - 2); i < kod.length; i++) {   // son 2 saat (içinde bulunulan saat dahil)
          var karKodu = KAR_KODLARI.indexOf(kod[i]) !== -1, soguktaYagis = (yag[i] || 0) > 0 && sic[i] != null && sic[i] <= 1;
          if (karKodu || (kar[i] || 0) > 0 || soguktaYagis) {
            if (KAR_KODLARI.indexOf(yeni.kod) === -1) yeni.kod = karKodu ? kod[i] : 71;
            yeni.kar = Math.max(yeni.kar, kar[i] || 0);
          }
        }
      });
      try { localStorage.setItem(SAKLA, JSON.stringify(yeni)); } catch (e) {}
      try { dispatchEvent(new CustomEvent("kc-hava", { detail: yeni })); } catch (e) {}   // tema.js: karda koyu tema
      if (karMi(yeni)) yagdir(notu(yeni));
    }).catch(function () {});
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", basla);
  else basla();
})();
