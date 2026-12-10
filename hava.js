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

  /* ---------------- KARLA OYNAMA ----------------
     Kar, yan yana dar sütunlardan oluşan bir yükseklik haritasıdır. Parmak bir kürek gibi davranır:
     parmağın hizasının üstünde kalan kar sürüklenen yöne itilir ve önünde yığılır; yığın kendi doğal eğimine kadar
     yanlara akar. Kar kaybolmaz, yer değiştirir; kenardan taşan kar dökülür. Tek dokunuşta küçük bir çukur açılır,
     kar iki yana savrulur. Bırakınca birkaç saniye sonra kar yavaşça eski hâline döner.
     Ses: itilen karın yumuşak "hışş" sesi (ne kadar kar ve ne kadar hızlı itilirse o kadar belirgin), dokununca boğuk
     bir "puf". Ses ve titreşim sitenin ses ayarına uyar; hareketi azalt açıksa kar tanesi sıçramaz. */
  var ses = null, gurultu = null, hisirti = null;
  function sesAcik() { try { return localStorage.getItem("kc-ses") !== "0"; } catch (e) { return true; } }
  function sesHazir() {
    if (!sesAcik()) return null;
    try {
      if (!ses) { var AC = window.AudioContext || window.webkitAudioContext; if (!AC) return null; ses = new AC(); }
      if (ses.state === "suspended") ses.resume();
      if (!gurultu) {                                   // 2 sn'lik yumuşatılmış gürültü (döngüde çalınır, dikiş yeri duyulmaz)
        var n = Math.floor(ses.sampleRate * 2), d, son = 0;
        gurultu = ses.createBuffer(1, n, ses.sampleRate); d = gurultu.getChannelData(0);
        for (var i = 0; i < n; i++) { son = son * 0.6 + (Math.random() * 2 - 1) * 0.4; d[i] = son * 1.6; }
        for (var k = 0; k < 2000; k++) { var a = k / 2000; d[k] *= a; d[n - 1 - k] *= a; }
      }
      return ses;
    } catch (e) { return null; }
  }
  function puf() {                                      // dokunuş: boğuk, yumuşak kar sesi
    var c = sesHazir(); if (!c) return;
    try {
      var z = c.currentTime, src = c.createBufferSource(), lp = c.createBiquadFilter(), g = c.createGain();
      src.buffer = gurultu; lp.type = "lowpass"; lp.frequency.setValueAtTime(1400, z); lp.frequency.exponentialRampToValueAtTime(350, z + 0.16);
      g.gain.setValueAtTime(0.0001, z); g.gain.linearRampToValueAtTime(0.5, z + 0.012); g.gain.exponentialRampToValueAtTime(0.0001, z + 0.2);
      src.connect(lp); lp.connect(g); g.connect(c.destination); src.start(z, Math.random(), 0.25);
    } catch (e) {}
  }
  function hisirtiBaslat() {
    var c = sesHazir(); if (!c || hisirti) return;
    try {
      var src = c.createBufferSource(), bp = c.createBiquadFilter(), lp = c.createBiquadFilter(), g = c.createGain();
      src.buffer = gurultu; src.loop = true;
      bp.type = "bandpass"; bp.Q.value = 0.6; bp.frequency.value = 700;
      lp.type = "lowpass"; lp.frequency.value = 2600; g.gain.value = 0.0001;
      src.connect(bp); bp.connect(lp); lp.connect(g); g.connect(c.destination); src.start();
      hisirti = { src: src, bp: bp, g: g };
    } catch (e) {}
  }
  function hisirtiAyarla(hiz, itilen) {                 // hiz: px/ms, itilen: bu adımda yer değiştiren kar miktarı
    if (!hisirti) return;
    var z = ses.currentTime, ses2 = Math.min(0.32, itilen * 0.018 + (itilen > 0.2 ? hiz * 0.05 : 0));
    hisirti.g.gain.setTargetAtTime(Math.max(0.0001, ses2), z, 0.04);
    hisirti.bp.frequency.setTargetAtTime(Math.min(1700, 450 + hiz * 500), z, 0.06);
  }
  function hisirtiDurdur() {
    if (!hisirti) return;
    var h = hisirti; hisirti = null;
    try { h.g.gain.setTargetAtTime(0.0001, ses.currentTime, 0.06); h.src.stop(ses.currentTime + 0.4); } catch (e) {}
  }
  function titret(ms) { if (sesAcik() && navigator.vibrate) try { navigator.vibrate(ms); } catch (e) {} }

  var parcaKatman = null, parcalar = [], parcaDongu = false;
  function karSicrat(cx, cy, adet, yon) {
    if (hareketsiz) return;
    if (!parcaKatman) { parcaKatman = document.createElement("div"); parcaKatman.className = "kar-parca"; parcaKatman.setAttribute("aria-hidden", "true"); document.body.appendChild(parcaKatman); }
    for (var i = 0; i < adet && parcalar.length < 120; i++) {
      var e = document.createElement("i"), b = 2 + Math.random() * 3.5;
      e.style.width = e.style.height = b.toFixed(1) + "px";
      parcaKatman.appendChild(e);
      parcalar.push({ e: e, x: cx + (Math.random() - 0.5) * 8, y: cy, vx: (Math.random() - 0.5) * 2.6 + (yon || 0) * (1 + Math.random() * 1.8),
        vy: -(yon ? 0.8 + Math.random() * 2 : 1.8 + Math.random() * 3), o: 1, t: 0 });
    }
    if (!parcaDongu) { parcaDongu = true; requestAnimationFrame(parcaAdim); }
  }
  function parcaAdim() {
    for (var i = parcalar.length - 1; i >= 0; i--) {
      var q = parcalar[i]; q.t++; q.vy += 0.2; q.vx *= 0.97; q.x += q.vx; q.y += q.vy; q.o = Math.max(0, 1 - q.t / 42);
      q.e.style.transform = "translate(" + q.x.toFixed(1) + "px," + q.y.toFixed(1) + "px)"; q.e.style.opacity = q.o.toFixed(2);
      if (q.o <= 0) { q.e.remove(); parcalar.splice(i, 1); }
    }
    if (parcalar.length) requestAnimationFrame(parcaAdim); else parcaDongu = false;
  }

  /* Kar motoru. kap: svg'yi taşıyan öğe; adim: sütunlar arası px; taban(i): karın oturduğu çizginin svg içindeki y'si
     (o sütunda zemin yoksa null); h0: başlangıç kalınlıkları; enCok: bir sütunda birikebilecek en fazla kar;
     yaricap: küreğin (parmağın) yarı genişliği; ciz(kalin): kalin(i) ile o anki kalınlığı okuyup yeniden çizer. */
  function karMotoru(kap, adim, taban, h0, enCok, yaricap, ciz) {
    var n = h0.length, dev = h0.map(function () { return 0; });   // dev: başlangıca göre fark (+ yığın, − oyuk)
    var egim = Math.max(0.9, adim * 0.6);                           // komşu sütunlar arasındaki en dik fark (karın doğal eğimi)
    var tasinan = 0, basili = false, aktif = false, bosta = 0, son = null, sonT = 0, sinir = null;
    function kal(i) { return Math.max(0, h0[i] + dev[i]); }
    function ekran(i, y) { var s = kap.querySelector("svg"), r = s.getBoundingClientRect(); return [r.left + i * adim, r.top + y - s.viewBox.baseVal.y]; }
    function dus(i, m) {                                             // zemini olmayan yere düşen kar: tane tane dökülür
      if (m < 0.3) return;
      var j = Math.max(0, Math.min(n - 1, i)), b = taban(j), e = ekran(i, (b == null ? 0 : b) - kal(j));
      karSicrat(e[0], e[1], Math.min(8, Math.ceil(m / 1.5)), i < 0 ? -1 : 1);
    }
    function birak(merkez, m) {                                     // m kadar karı merkez sütunun çevresine bırak
      if (m <= 0) return;
      var w = [0.25, 0.5, 0.25], c0 = Math.round(merkez);
      for (var k = -1; k <= 1; k++) {
        var c = c0 + k, pay = m * w[k + 1];
        if (c < 0 || c >= n || taban(c) == null) { dus(c, pay); continue; }
        var bos = enCok - kal(c);
        if (pay > bos) { dev[c] += Math.max(0, bos); dus(c, pay - Math.max(0, bos)); } else dev[c] += pay;
      }
    }
    function yay() {                                                // yığın, doğal eğimine kadar yanlara akar
      for (var y = 1; y < n - 1; y++) {                              // sivri tepeler yuvarlanır (kar miktarı korunur)
        if (taban(y - 1) == null || taban(y) == null || taban(y + 1) == null) continue;
        var e = 0.08 * (dev[y - 1] - 2 * dev[y] + dev[y + 1]);
        if (e < 0) e = -Math.min(-e, kal(y));
        dev[y] += e; dev[y - 1] -= e / 2; dev[y + 1] -= e / 2;
      }
      for (var t = 0; t < 4; t++) {
        var ileri = t % 2 === 0;
        for (var a = 0; a < n - 1; a++) {
          var i = ileri ? a : n - 2 - a;
          if (taban(i) == null || taban(i + 1) == null || Math.abs(taban(i) - taban(i + 1)) > egim * 3) continue;
          var f = dev[i] - dev[i + 1];
          if (f > egim) { var m = Math.min((f - egim) / 2, kal(i)); dev[i] -= m; dev[i + 1] += m; }
          else if (f < -egim) { var m2 = Math.min((-f - egim) / 2, kal(i + 1)); dev[i] += m2; dev[i + 1] -= m2; }
        }
      }
    }
    function kure(fx, fy, yon) {                                    // parmak hizasının üstündeki karı al, öne taşı
      var i0 = fx / adim, ri = yaricap / adim, alinan = 0;
      for (var i = Math.max(0, Math.floor(i0 - ri)); i <= Math.min(n - 1, Math.ceil(i0 + ri)); i++) {
        var b = taban(i), u = (i - i0) / ri; if (b == null || Math.abs(u) > 1) continue;
        var izin = Math.max(0, b - fy) + u * u * yaricap * 0.7;    // küreğin ağzı yuvarlak: ortası parmak hizasında
        var k = kal(i); if (k > izin) { var al = (k - izin) * 0.6; dev[i] -= al; alinan += al; }
      }
      tasinan += alinan;
      if (tasinan > 0.01) {
        var bir = tasinan * (yon ? 0.3 : 0.5);
        tasinan -= bir;
        if (yon) birak(i0 + yon * (ri + 1.5), bir);
        else { birak(i0 - ri - 1.5, bir / 2); birak(i0 + ri + 1.5, bir / 2); }
      }
      return alinan;
    }
    function oy(fx) {                                               // tek dokunuş: ortası çöken küçük çukur, kar iki yana
      var i0 = fx / adim, ri = yaricap * 0.7 / adim, sol = 0, sag = 0;
      for (var i = Math.max(0, Math.floor(i0 - ri)); i <= Math.min(n - 1, Math.ceil(i0 + ri)); i++) {
        var u = (i - i0) / ri; if (taban(i) == null || Math.abs(u) > 1) continue;
        var al = kal(i) * 0.5 * (1 - u * u); dev[i] -= al; if (i < i0) sol += al; else sag += al;
      }
      birak(i0 - ri - 1, sol); birak(i0 + ri + 1, sag);
    }
    function dongu() {
      yay();
      if (!basili && ++bosta > 70) {                               // bıraktıktan ~1 sn sonra kar yavaşça eski hâline döner
        var kalan = false;
        for (var i = 0; i < n; i++) { if (Math.abs(dev[i]) > 0.04) { dev[i] *= 0.976; kalan = true; } else dev[i] = 0; }
        if (!kalan) { aktif = false; ciz(kal); return; }
      }
      ciz(kal); requestAnimationFrame(dongu);
    }
    function baslat() { bosta = 0; if (!aktif) { aktif = true; requestAnimationFrame(dongu); } }
    function konum(ev) { var s = kap.querySelector("svg"), r = s.getBoundingClientRect(); return [ev.clientX - r.left, ev.clientY - r.top + s.viewBox.baseVal.y]; }   // svg içi koordinat
    kap.addEventListener("pointerdown", function (ev) {
      if (!ev.target.closest || !ev.target.closest(".kb-govde")) return;
      basili = true; try { ev.target.setPointerCapture(ev.pointerId); } catch (e) {}
      ev.preventDefault();
      son = konum(ev); sonT = performance.now();
      oy(son[0]); titret(8); puf(); hisirtiBaslat();
      karSicrat(ev.clientX, ev.clientY, 9, 0); baslat();
    });
    kap.addEventListener("pointermove", function (ev) {
      if (!basili) return;
      var p = konum(ev), dx = p[0] - son[0], dy = p[1] - son[1], uz = Math.sqrt(dx * dx + dy * dy);
      if (uz < 0.5) return;
      var yon = dx > 0.3 ? 1 : dx < -0.3 ? -1 : 0, adet = Math.max(1, Math.ceil(uz / (adim * 0.8))), itilen = 0;
      for (var s = 1; s <= adet; s++) itilen += kure(son[0] + dx * s / adet, son[1] + dy * s / adet, yon);
      var simdi = performance.now(), hiz = uz / Math.max(8, simdi - sonT);
      sonT = simdi; son = p;
      hisirtiAyarla(hiz, itilen);
      if (itilen > 1.2 && Math.random() < 0.6) karSicrat(ev.clientX + yon * yaricap, ev.clientY, Math.min(4, Math.ceil(itilen / 3)), yon);
      baslat();
    });
    function birakti() {
      if (!basili) return;
      basili = false; hisirtiDurdur();
      if (tasinan > 0 && son) { birak(son[0] / adim, tasinan); tasinan = 0; }
      baslat();
    }
    ["pointerup", "pointercancel", "lostpointercapture"].forEach(function (o) { kap.addEventListener(o, birakti); });
  }

  /* Bir kutunun kenarına kar şeridi: alt = kutunun içinde alt kenara oturur (afiş), ust = kutunun üstüne yağmış kar (Bugün/Yarın düğmesi) */
  var UST_TEPELER = [[0.12, 0.05, 0.35], [0.36, 0.07, 0.25], [0.55, 0.04, 0.3], [0.8, 0.06, 0.35]];
  function serit(el, sinif, buyuk, kucuk, taban, ust) {
    if (!el || el.querySelector("." + sinif)) return;
    var k = document.createElement("div");
    k.className = "kar-serit " + sinif; k.setAttribute("aria-hidden", "true");
    var w, H, p0;
    function kur() {
      w = Math.round(el.clientWidth); H = w < 600 ? kucuk : buyuk;
      p0 = profil(w, H, ust ? UST_TEPELER : KENAR_TEPELER, taban, ust ? 14 : 0);
      k.innerHTML = karSvg(w, H, p0, function (kay) { return yol(p0, H, kay); }, ust, Math.ceil(H * 0.75));
      karMotoru(k, 4, function () { return H; }, p0.map(function (q) { return H - q[1]; }), H * 1.7, ust ? 13 : 18,
        function (kalin) {
          var p = p0.map(function (q, i) { return [q[0], H - kalin(i)]; }), svg = k.querySelector("svg");
          if (svg) yollariGuncelle(svg, p, function (kay) { return yol(p, H, kay); }, kalin);
        });
    }
    kur();
    el.appendChild(k);
    var son = el.clientWidth, zam;
    addEventListener("resize", function () {
      clearTimeout(zam);
      zam = setTimeout(function () {
        if (el.clientWidth === son) return;
        son = el.clientWidth;
        var yeni = k.cloneNode(false); k.replaceWith(yeni); k = yeni; kur();   // eski dinleyiciler eski öğeyle gider
      }, 150);
    });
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
        var o = gw / cw, kal = Math.max(3.5, gw / 26), p = [], dolu0 = [];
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
        karMotoru(k, o, function (i) { return ust[i] < 0 ? null : p[i][1]; }, dolu0, kal * 2.4, 10, function (kalin) {
          for (var i5 = 0; i5 < cw; i5++) dolu[i5] = ust[i5] < 0 ? 0 : kalin(i5);
          var svg = k.querySelector("svg"); if (svg) yollariGuncelle(svg, yuzey(), d);
        });
      } catch (e) {}
    };
    if (img.complete && img.naturalWidth) calis(); else img.addEventListener("load", calis, { once: true });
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
      ".kar-parca i{position:absolute;left:0;top:0;margin:-3px 0 0 -3px;border-radius:50%;background:#fff;" +
        "box-shadow:0 0 0 .5px rgba(96,112,170,.4),0 1px 3px rgba(60,80,150,.35);will-change:transform,opacity}";
    document.head.appendChild(css);
    serit(document.querySelector("#ana .afis"), "kar-afis", 52, 38, 0.3);       // ana sayfa: karşılama kartının alt kenarı
    serit(document.querySelector(".gun-sec"), "kar-ust", 20, 16, 0.48, true);          // yurt sayfaları: Bugün/Yarın düğmesinin üstü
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
      e.style.animationDuration = r(9, 18) + "s"; e.style.animationDelay = -r(0, 18) + "s";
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
