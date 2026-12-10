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
     Site sahibi "sil" diyene kadar açık; kaldırmak için KAR_BIRIKIMI = false yapılır. Hareketsiz olduğu için
     "hareketi azalt" açık cihazlarda da görünür. */
  /* "Hareketi azalt" açıksa kar taneleri ve kar parçaları sıçramaz; hava yine okunur (karda koyu tema için) */
  var hareketsiz = false;
  try { hareketsiz = matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) {}
  var KAR_BIRIKIMI = true;
  /* Kar yüzeyi gerçek piksel genişliğinde çizilir (esnetilmez): tümsekler telefonda da bilgisayarda da doğal boyutta.
     Profil = birkaç dalganın toplamı + savrulmuş kar tepecikleri ([konum 0–1, genişlik, yükseklik]; sabit, her açılışta aynı). */
  var KENAR_TEPELER = [[0.0, 0.05, 1.55], [0.09, 0.05, 0.35], [0.33, 0.09, 0.28], [0.57, 0.04, 0.3], [0.71, 0.05, 0.42], [0.9, 0.04, 0.35], [1.0, 0.05, 1.45]];
  function profil(w, H, tepeler, taban, uclar) {
    var p = [];
    for (var x = 0; x <= w + 4; x += 4) {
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

  /* Kar motoru. kap: svg'yi taşıyan öğe; adim: sütunlar arası px; taban(i): karın oturduğu çizginin svg içindeki y'si
     (o sütunda zemin yoksa null); h0: başlangıç kalınlıkları; enCok: bir sütunda birikebilecek en fazla kar;
     yaricap: küreğin (parmak ucunun) yarı genişliği (px); ciz(kalin): kalin(i) ile o anki kalınlığı okuyup yeniden çizer. */
  function karMotoru(kap, adim, taban, h0, enCok, yaricap, ciz) {
    var n = h0.length, m = h0.slice(), r = h0.map(function () { return 1; });
    var iz = h0.map(function (_, i) { var b = puruzlu(Math.floor(i / 4) + 97), c = puruzlu(Math.floor(i / 4) + 98), u = (i % 4) / 4; return 0.35 * puruzlu(i) + 0.65 * (b + (c - b) * u); }); // küreğin bıraktığı düzensiz iz
    var egim = Math.max(1.1, adim * 1.05);           // taze karın doğal eğimi (komşu sütun farkı, px); kar yapışkandır, sıvı gibi yayılmaz
    var basili = false, aktif = false, birakT = 0, son = null, sonT = 0, yon = 0, hiz = 0;
    var kare = 0, kutle = 0, toplam = 0, once = 0, yuk = 0, atla = false, sonTit = 0;
    function zemin(i) { return i >= 0 && i < n && taban(i) != null; }
    function yuks(i) { return m[i] / r[i]; }
    function kalin(i) { return Math.max(0, m[i] / r[i]); }
    function fark(i) { return yuks(i) - h0[i]; }      // başlangıca göre: + yığın, − açılmış yer
    function svgKutu() { var s = kap.querySelector("svg"); return s ? [s.getBoundingClientRect(), s.viewBox.baseVal.y] : null; }
    function ekran(i, y) { var k = svgKutu(); return k ? [k[0].left + (i + 0.5) * adim, k[0].top + y - k[1]] : [0, 0]; }
    function ekle(j, dm, rho) {                         // j sütununa dm kütle ekle; yoğunluk kütleye göre karışır
      var t = m[j] + dm; if (t <= 0) return;
      r[j] = (m[j] * r[j] + dm * rho) / t; m[j] = t;
    }
    function dok(j, dm, yn) {                           // zemini olmayan yere gelen kar topak topak düşer
      if (dm < 0.12) return;
      var k = Math.max(0, Math.min(n - 1, j)), b = zemin(k) ? taban(k) : 0, e = ekran(j, b - kalin(k));
      for (var s = 0, adet = Math.min(7, Math.ceil(dm / 1.6)); s < adet; s++)
        tane(e[0] + (Math.random() - 0.5) * 4, e[1] + Math.random() * 3, (yn || 0) * (0.3 + Math.random() * 0.7) + (Math.random() - 0.5) * 0.4,
          0.2 + Math.random() * 0.6, Math.min(10, 3 + Math.sqrt(dm / adet) * 2 + Math.random() * 2.5), true);
    }
    function koy(j, dm, rho, yn) {                      // dm kütleyi j'ye bırak; sütun dolarsa ilerideki sütuna taşar
      for (var s = 0; s < 10 && dm > 0.0005; s++, j += yn) {
        if (!zemin(j)) { dok(j, dm, yn); return; }
        var bos = (enCok - yuks(j)) * rho; if (bos <= 0) continue;
        var al = Math.min(dm, bos); ekle(j, al, rho); dm -= al;
      }
      if (dm > 0.0005) dok(j, dm, yn);
    }
    function kure(fx, fy, yn, v) {                      // parmak hizasının üstündeki karı küreğin önüne taşı
      var i0 = fx / adim - 0.5, ri = yaricap / adim, itilen = 0, sol = 0, sag = 0;
      var on = Math.round(i0 + yn * (ri * 0.8 + 1)), savur = Math.min(6, Math.round(v * 4));
      var sik = 0.015 + 0.03 * Math.max(0, 1 - v);    // yavaş itilen kar daha çok sıkışır
      for (var i = Math.max(0, Math.floor(i0 - ri)); i <= Math.min(n - 1, Math.ceil(i0 + ri)); i++) {
        var u = (i - i0) / ri; if (!zemin(i) || Math.abs(u) > 1) continue;
        var izin = Math.max(0, taban(i) - fy) + u * u * yaricap * 0.8 + 0.2 + iz[i] * 2.3;   // ağız yuvarlak; dipte ince, düzensiz kar kalır
        var hi = yuks(i); if (hi <= izin) continue;
        var dm = (hi - izin) * r[i] * (0.55 + 0.25 * Math.min(1, v)); m[i] -= dm; itilen += dm;
        var rho = Math.min(1.3, r[i] + sik);
        if (yn) { koy(on, dm * 0.65, rho, yn); koy(on + yn * savur, dm * 0.35, rho, yn); }
        else if (i < i0) sol += dm; else sag += dm;
      }
      if (!yn && itilen) { koy(Math.floor(i0 - ri) - 1, sol, 1.25, -1); koy(Math.ceil(i0 + ri) + 1, sag, 1.25, 1); }
      if (itilen > 0.35 && !hareketsiz) {               // ince toz: küreğin önünden, hareket yönünde, hızla orantılı
        var adet = Math.min(7, Math.floor(itilen * (0.25 + v) * 0.9 + Math.random() * 1.2));
        for (var t = 0; t < adet; t++) {
          var c = Math.max(0, Math.min(n - 1, on)), e = ekran(c, (zemin(c) ? taban(c) : 0) - kalin(c));
          tane(e[0] + (Math.random() - 0.5) * 6, e[1] + 1, yn * (0.6 + v * 2.4) * Math.random() + (Math.random() - 0.5) * 0.8,
            -(0.6 + v * 2) * (0.4 + Math.random() * 0.7), 1.4 + Math.random() * 2.4, false);
        }
      }
      return itilen;
    }
    function bastir(fx) {                               // tek dokunuş: parmağın altındaki kar sıkışıp çöker, bir miktarı yana kayar
      var i0 = fx / adim - 0.5, ri = yaricap * 0.6 / adim, sol = 0, sag = 0;
      for (var i = Math.max(0, Math.floor(i0 - ri)); i <= Math.min(n - 1, Math.ceil(i0 + ri)); i++) {
        var u = (i - i0) / ri; if (!zemin(i) || Math.abs(u) > 1) continue;
        var w = 1 - u * u;
        r[i] = Math.min(1.9, r[i] * (1 + 0.5 * w));
        var dm = m[i] * 0.14 * w; m[i] -= dm; if (i < i0) sol += dm; else sag += dm;
      }
      koy(Math.floor(i0 - ri) - 1, sol, 1.2, -1); koy(Math.ceil(i0 + ri) + 1, sag, 1.2, 1);
    }
    function yay() {
      var i, a, dm;
      for (i = 1; i < n - 1; i++) {                     // tepeler hafifçe yuvarlanır (kütle korunur)
        if (!zemin(i - 1) || !zemin(i) || !zemin(i + 1)) continue;
        var e = 0.025 * (fark(i - 1) - 2 * fark(i) + fark(i + 1));   // düşük: tepeler su gibi akmasın, yavaşça otursun
        dm = e * r[i];
        if (dm < 0) dm = -Math.min(-dm, m[i]);
        else dm = Math.min(dm, 2 * m[i - 1], 2 * m[i + 1]);
        m[i] += dm; m[i - 1] -= dm / 2; m[i + 1] -= dm / 2;
      }
      for (var t = 0; t < 2; t++) {                     // çığ: doğal eğimi aşan fazla kar komşuya kayar
        var ileri = t % 2 === 0;
        for (a = 0; a < n - 1; a++) {
          i = ileri ? a : n - 2 - a;
          if (!zemin(i) || !zemin(i + 1) || Math.abs(taban(i) - taban(i + 1)) > egim * 3) continue;
          var f = fark(i) - fark(i + 1), sinir = egim * (0.85 + 0.6 * (Math.min(r[i], r[i + 1]) - 1));   // sıkışmış kar daha dik durur
          if (f > sinir) { dm = Math.min((f - sinir) / 2 * r[i], m[i]); m[i] -= dm; ekle(i + 1, dm, r[i]); }
          else if (f < -sinir) { dm = Math.min((-f - sinir) / 2 * r[i + 1], m[i + 1]); m[i + 1] -= dm; ekle(i, dm, r[i + 1]); }
        }
      }
      for (i = 0; i < n; i++) {                         // kenardaki fazla kar dışarı dökülür
        if (!zemin(i)) continue;
        var dis = !zemin(i - 1) ? -1 : !zemin(i + 1) ? 1 : 0; if (!dis) continue;
        var fz = fark(i) - egim * 1.4;
        if (fz > 0.05) { dm = fz * r[i] * 0.35; m[i] -= dm; dok(i + dis, dm, dis); }
      }
    }
    function dondur(f) {                                // kar, yeniden yağıyormuş gibi yavaş ve düzenli doğal hâline döner
      var k = 1 - Math.pow(0.996, f), kalan = false;   // (site sahibinin arkadaşı: "hızlı doluyor, sıvı gibi"; 10 Aralık 2026)
      for (var i = 0; i < n; i++) {
        var d = h0[i] - m[i], adm = Math.min(Math.abs(d), (0.022 + Math.abs(d) * 0.0015) * f);   // saniyede ~1,5 px: çukur karla yavaşça dolar
        m[i] += d > 0 ? adm : -adm; r[i] += (1 - r[i]) * k;
        if (Math.abs(m[i] - h0[i]) > 0.03 || r[i] - 1 > 0.004) kalan = true; else { m[i] = h0[i]; r[i] = 1; }
      }
      return kalan;
    }
    function dongu(zaman) {
      var f = once ? Math.min(3, (zaman - once) / 16.7) : 1; once = zaman;
      yay();
      kutle += (kare - kutle) * 0.3; kare = 0;
      if (basili) {
        hiz *= Math.pow(0.9, f); kurekAyarla(kutle, hiz);
        if (kutle > 1.5 && zaman - sonTit > 110) { sonTit = zaman; titret(Math.min(12, 3 + kutle)); }   // ağır kar itilirken hafif titreşim
      }
      else if (zaman - birakT > 3500 && !dondur(f)) { aktif = false; once = 0; ciz(kalin); return; }
      if (!atla) { var c0 = performance.now(); ciz(kalin); yuk = yuk * 0.9 + (performance.now() - c0) * 0.1; }
      atla = yuk > 7 ? !atla : false;                  // yavaş cihazda çizim her iki karede bir (fizik her karede)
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
      for (var s = 1, adet = Math.max(1, Math.ceil(uz / (adim * 0.6))); s <= adet; s++) {
        var it = kure(son[0] + dx * s / adet, son[1] + dy * s / adet, yon, hiz); kare += it; toplam += it;
      }
      son = p;
    }
    kap.addEventListener("pointerdown", function (ev) {
      if (!ev.target.closest || !ev.target.closest(".kb-govde")) return;
      basili = true; try { ev.target.setPointerCapture(ev.pointerId); } catch (e) {}
      ev.preventDefault(); oynadi();
      son = konum(ev); sonT = ev.timeStamp; hiz = 0; toplam = 0;
      bastir(son[0]); titret(15); sesPatlat(0.18, 800, 200, 0.45); kurekBaslat();
      for (var s = 0; s < 9; s++) tane(ev.clientX + (Math.random() - 0.5) * 16, ev.clientY - 2, (Math.random() - 0.5) * 2, -(0.6 + Math.random() * 1.4), 1.4 + Math.random() * 2.2, false);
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
      basili = false; birakT = performance.now(); kurekDurdur();
      if (toplam > 3) sesPatlat(0.3, 520, 140, Math.min(0.4, 0.08 + toplam * 0.005));   // yığın yerine oturur
      baslat();
    }
    ["pointerup", "pointercancel", "lostpointercapture"].forEach(function (o) { kap.addEventListener(o, birakti); });
    /* Dışarıdan kullanım (kardan adam, ipucu gösterimi): aynı fizikle kar itme ve bastırma */
    return {
      n: n, adim: adim, kalin: kalin,
      kure: function (fx, fy, yn, v) { var it = kure(fx, fy, yn, v); birakT = performance.now(); baslat(); return it; },
      bas: function (fx) { bastir(fx); birakT = performance.now(); baslat(); }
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
      p0 = profil(w, H, ust ? UST_TEPELER : KENAR_TEPELER, taban, ust ? 14 : 0);
      k.innerHTML = karSvg(w, H, p0, function (kay) { return yol(p0, H, kay); }, ust, Math.ceil(H * 1.7));
      api.H = H; api.k = k;
      api.motor = karMotoru(k, 4, function () { return H; }, p0.map(function (q) { return H - q[1]; }), H * 2.6, ust ? 17 : 26,
        function (kalin) {
          var p = p0.map(function (q, i) { return [q[0], H - kalin(i)]; }), svg = k.querySelector("svg");
          if (svg) yollariGuncelle(svg, p, function (kay) { return yol(p, H, kay); }, kalin);
        });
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
        });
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
      ".kar-serit svg{display:block;filter:drop-shadow(0 -2px 3px rgba(25,35,80,.22))}" +
      ".kar-afis{bottom:-2px}" +
      ".kar-ust{bottom:calc(100% - 3px)}.kar-ust svg{filter:drop-shadow(0 1px 1.5px rgba(25,35,80,.16))}" +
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
    if (h && Date.now() - h.t < SURE) { if (karMi(h)) yagdir(notu(h)); return; }
    var url = "https://api.open-meteo.com/v1/forecast?latitude=" + ENLEM + "&longitude=" + BOYLAM +
      "&current=weather_code,snowfall,precipitation,temperature_2m&hourly=snowfall&past_hours=6&forecast_hours=1" +
      "&timezone=Europe%2FIstanbul";
    fetch(url).then(function (r) { return r.ok ? r.json() : null; }).then(function (j) {
      if (!j || !j.current) return;
      var c = j.current, saatlik = (j.hourly && j.hourly.snowfall) || [];
      var son6 = saatlik.reduce(function (a, x) { return a + (x || 0); }, 0);
      var yeni = { t: Date.now(), kod: c.weather_code, kar: c.snowfall || 0, son6: son6,
        yagis: c.precipitation || 0, sicaklik: c.temperature_2m == null ? 99 : c.temperature_2m };
      try { localStorage.setItem(SAKLA, JSON.stringify(yeni)); } catch (e) {}
      try { dispatchEvent(new CustomEvent("kc-hava", { detail: yeni })); } catch (e) {}   // tema.js: karda koyu tema
      if (karMi(yeni)) yagdir(notu(yeni));
    }).catch(function () {});
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", basla);
  else basla();
})();
