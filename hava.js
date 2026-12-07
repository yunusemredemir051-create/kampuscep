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

  /* KAR BİRİKİMİ: afişin (karşılama kartı) alt kenarında duran kar yığını. Hava durumundan bağımsız, sabit süsleme.
     Site sahibi "sil" diyene kadar açık; kaldırmak için KAR_BIRIKIMI = false yapılır. Hareketsiz olduğu için
     "hareketi azalt" açık cihazlarda da görünür. */
  var KAR_BIRIKIMI = true;
  /* Kar yüzeyi gerçek piksel genişliğinde çizilir (esnetilmez): tümsekler telefonda da bilgisayarda da doğal boyutta.
     Profil = birkaç dalganın toplamı + kenarlarda ve karakterlerin ayağında savrulmuş kar tepecikleri (sabit, her açılışta aynı). */
  function profil(w, H) {
    var p = [], tepeler = [[0.0, 0.05, 1.55], [0.09, 0.05, 0.35], [0.33, 0.09, 0.28], [0.57, 0.04, 0.3], [0.71, 0.05, 0.42], [0.9, 0.04, 0.35], [1.0, 0.05, 1.45]];
    for (var x = 0; x <= w + 4; x += 4) {
      var u = x / w;
      var y = 0.3
        + 0.035 * Math.sin(x / 140 + 0.9) + 0.025 * Math.sin(x / 71 + 2.4)
        + 0.018 * Math.sin(x / 29 + 1.3) * Math.sin(x / 53 + 0.2) + 0.006 * Math.sin(x / 11 + 0.4);
      for (var k = 0; k < tepeler.length; k++) {
        var t = tepeler[k], d = (u - t[0]) / t[1];
        y += 0.42 * t[2] * Math.exp(-d * d);
      }
      p.push([x, H - H * Math.max(0.18, Math.min(0.97, y))]);
    }
    return p;
  }
  function yol(p, H, kay) {
    var d = "M0," + (H + 2) + " L" + p[0][0] + "," + (p[0][1] + kay);
    for (var i = 1; i < p.length; i++) {
      var a = p[i - 1], b = p[i];
      d += " Q" + a[0] + "," + (a[1] + kay) + " " + ((a[0] + b[0]) / 2) + "," + ((a[1] + b[1]) / 2 + kay);
    }
    return d + " L" + p[p.length - 1][0] + "," + (H + 2) + " Z";
  }
  function birikimCiz(afis) {
    var w = Math.round(afis.clientWidth), H = w < 600 ? 38 : 52;
    var p = profil(w, H), ust = "M" + p[0][0] + "," + p[0][1];
    for (var i = 1; i < p.length; i++) ust += " L" + p[i][0] + "," + p[i][1];
    var parilti = "";
    for (var s = 0, n = Math.round(w / 18); s < n; s++) {                 // yüzeye yakın küçük parıltılar (kar kristali)
      var q = p[(s * 37 + 11) % p.length], r = 0.5 + ((s * 7) % 5) * 0.18;
      parilti += '<circle cx="' + q[0] + '" cy="' + (q[1] + 2 + (s * 13 % 7)) + '" r="' + r.toFixed(2) + '" fill="#fff" opacity="' + (0.55 + (s % 4) * 0.12).toFixed(2) + '"/>';
    }
    return '<svg width="' + w + '" height="' + (H + 2) + '" viewBox="0 0 ' + w + " " + (H + 2) + '"><defs>' +
      '<linearGradient id="kb-g" x1="0" y1="0" x2="0" y2="1">' +
        '<stop offset="0" stop-color="#ffffff"/><stop offset=".35" stop-color="#f5f8fd"/>' +
        '<stop offset=".75" stop-color="#e2e9f5"/><stop offset="1" stop-color="#cfd9ec"/></linearGradient>' +
      '<filter id="kb-doku" x="0" y="0" width="100%" height="100%">' +                 // ince kar dokusu
        '<feTurbulence type="fractalNoise" baseFrequency=".75" numOctaves="2" seed="7" result="n"/>' +
        '<feColorMatrix in="n" type="matrix" values="0 0 0 0 .62  0 0 0 0 .69  0 0 0 0 .84  0 0 0 -.9 .42" result="g"/>' +
        '<feComposite in="g" in2="SourceGraphic" operator="in" result="d"/>' +
        '<feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="d"/></feMerge></filter>' +
      '<filter id="kb-bulanik"><feGaussianBlur stdDeviation="1.6"/></filter>' +
      '<filter id="kb-isik" x="0" y="-20%" width="100%" height="140%">' +   // kabarık hacim: kenarlar yuvarlak ışık alır
        '<feGaussianBlur in="SourceAlpha" stdDeviation="3.2" result="y"/>' +
        '<feDiffuseLighting in="y" surfaceScale="5" diffuseConstant="1.18" lighting-color="#ffffff" result="l">' +
          '<feDistantLight azimuth="250" elevation="52"/></feDiffuseLighting>' +
        '<feComposite in="l" in2="SourceGraphic" operator="arithmetic" k1=".92" k2="0" k3=".1" k4=".04" result="m"/>' +
        '<feComposite in="m" in2="SourceAlpha" operator="in"/></filter></defs>' +
      '<path d="' + yol(p, H, 3) + '" fill="#9fb0d3" opacity=".45" filter="url(#kb-bulanik)"/>' +   // altta kalan gölge katmanı
      '<g filter="url(#kb-doku)"><path d="' + yol(p, H, 0) + '" fill="url(#kb-g)" filter="url(#kb-isik)"/></g>' +
      '<path d="' + ust + '" fill="none" stroke="#b9c6e2" stroke-width="1.2" opacity=".55" transform="translate(0 2.2)"/>' + // tepe altındaki kıvrım gölgesi
      '<path d="' + ust + '" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/>' +                         // tepe ışığı
      parilti + "</svg>";
  }
  function birikim() {
    var afis = document.querySelector("#ana .afis");
    if (!afis || afis.querySelector(".kar-birikimi")) return;
    var css = document.createElement("style");
    css.textContent =
      ".kar-birikimi{position:absolute;left:0;right:0;bottom:-2px;z-index:3;pointer-events:none;line-height:0}" +
      ".kar-birikimi svg{display:block;filter:drop-shadow(0 -2px 3px rgba(25,35,80,.22))}";
    document.head.appendChild(css);
    var k = document.createElement("div");
    k.className = "kar-birikimi"; k.setAttribute("aria-hidden", "true");
    k.innerHTML = birikimCiz(afis);
    afis.appendChild(k);
    var son = afis.clientWidth, zam;
    addEventListener("resize", function () {
      clearTimeout(zam);
      zam = setTimeout(function () { if (afis.clientWidth !== son) { son = afis.clientWidth; k.innerHTML = birikimCiz(afis); } }, 150);
    });
  }
  if (KAR_BIRIKIMI) {
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", birikim); else birikim();
  }

  try { if (matchMedia("(prefers-reduced-motion: reduce)").matches) return; } catch (e) {}

  /* önizleme anahtarı */
  var onizleme = null;
  try {
    var q = new URLSearchParams(location.search).get("kar");
    if (q === "kapat") sessionStorage.removeItem("kc-kar-onizleme");
    else if (q === "1" || q === "0") sessionStorage.setItem("kc-kar-onizleme", q);
    onizleme = sessionStorage.getItem("kc-kar-onizleme");
  } catch (e) {}

  function yagdir(not) {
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
      if (karMi(yeni)) yagdir(notu(yeni));
    }).catch(function () {});
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", basla);
  else basla();
})();
