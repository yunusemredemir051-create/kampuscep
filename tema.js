/* KampüsCepte koyu mod.
   HERKESE_ACIK = false iken yalnızca önizlemeyi açan görür:
     aç:     herhangi bir sayfaya  ?koyu=onizleme
     kapat:  ?koyu=kapat
   Onaydan sonra HERKESE_ACIK = true yap (ve sayfalardaki tema.js?v= numarasını artır).
   Tercih localStorage "kc-tema" içinde: "acik" | "koyu" | "sistem" (varsayılan: koyu; "sistem" yalnızca kullanıcı seçerse).
   Bu dosya <head> içinde defer OLMADAN yüklenir; böylece sayfa açılırken beyaz parlama olmaz. */
(function () {
  var HERKESE_ACIK = true;

  var kok = document.documentElement;
  function oku(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function yaz(k, v) { try { if (v == null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) {} }
  function stil(css) { var s = document.createElement("style"); s.textContent = css; document.head.appendChild(s); }

  // Tema düğmeleri, özellik açık değilken hiç görünmesin
  stil("html:not(.tema-var) .tema-ui{display:none!important}");

  /* Uygulama modu: Android uygulaması (Capacitor/WebView) siteyi açıyorsa web sitesi gibi görünen öğeler gizlenir,
     metin seçme / bağlantı alt çizgisi / çift dokunuş yakınlaştırma kapatılır. */
  try {
    var uyg = false;
    try { if (/[?&]kaynak=uygulama/.test(location.search) || window.Capacitor) sessionStorage.setItem("kc-uyg", "1"); uyg = sessionStorage.getItem("kc-uyg") === "1"; } catch (e) {}
    if (uyg || window.Capacitor || /; wv\)/.test(navigator.userAgent)) {
      kok.classList.add("uygulama-modu");
      stil("html.uygulama-modu{-webkit-tap-highlight-color:transparent;overscroll-behavior-y:none;touch-action:manipulation}" +
        "html.uygulama-modu body{-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}" +
        "html.uygulama-modu input,html.uygulama-modu textarea,html.uygulama-modu select,html.uygulama-modu [contenteditable]{-webkit-user-select:text;user-select:text}" +
        "html.uygulama-modu a{text-decoration:none!important}" +
        "html.uygulama-modu img{-webkit-user-drag:none;user-drag:none}" +
        "html.uygulama-modu .alt-bilgi,html.uygulama-modu .site-btn,html.uygulama-modu .alt-yazi,html.uygulama-modu footer{display:none!important}" +
        "html.uygulama-modu main,html.uygulama-modu .uygulama{padding-bottom:calc(120px + env(safe-area-inset-bottom,0px))}");
    }
  } catch (e) {}

  /* Genel önizleme: herhangi bir sayfaya ?onizleme=<ad> eklenince bu tarayıcıda <html class="oniz-<ad>"> olur.
     ?onizleme=kapat hepsini kapatır. Sayfalar yeni özelliği bu sınıfa göre gösterir. */
  try {
    var oq = new URLSearchParams(location.search).get("onizleme"), ol = JSON.parse(localStorage.getItem("kc-onizleme") || "[]");
    if (oq === "kapat") ol = []; else if (oq && /^[a-z0-9-]+$/.test(oq) && ol.indexOf(oq) < 0) ol.push(oq);
    if (oq) localStorage.setItem("kc-onizleme", JSON.stringify(ol));
    for (var oi = 0; oi < ol.length; oi++) kok.classList.add("oniz-" + ol[oi]);
  } catch (e) {}

  try {
    var q = new URLSearchParams(location.search).get("koyu");
    if (q === "onizleme") { yaz("kc-koyu-onizleme", "1"); if (!oku("kc-tema")) yaz("kc-tema", "koyu"); }
    else if (q === "kapat") yaz("kc-koyu-onizleme", null);
  } catch (e) {}
  var onizleme = !HERKESE_ACIK && oku("kc-koyu-onizleme") === "1";
  if (!HERKESE_ACIK && !onizleme) return;
  kok.classList.add("tema-var");

  /* ---------- Renk temaları ----------
     Her tema kendi paletini ve atmosferini taşır; açık/koyu moddan bağımsızdır. Tercih localStorage "kc-renk" ("" = Klasik).
       c  : seçim kartı renkleri (takımın gerçek renkleri)
       a  : [açık mod vurgu yazısı/simgesi, koyu mod vurgu]
       d  : [açık mod dolu düğme, üstündeki yazı, koyu mod dolu düğme, üstündeki yazı]
       i  : ikinci renk [açık, koyu]: alt menü çizgisi, gece düğmesi, başlık çizgileri
       m  : alt menüdeki Menü düğmesi [zemin, simge]
       z  : açık mod [zemin, kart, gömük, kenar, yazı, soluk] · zk: koyu mod aynı sıra
       n  : alt menü [zemin, yazı]
       h  : karşılama alanının taban geçişi · s: üstündeki çizim (400x260 SVG, sağa yaslı) · bg: sayfa arka planı (aşağıda, arkaYap) */
  function cok(n, f) { var o = ""; for (var i = 0; i < n; i++) o += f(i); return o; }
  function yol(d, f, o) { return '<path d="' + d + '" fill="' + f + '"' + (o ? ' opacity="' + o + '"' : "") + "/>"; }
  function cizgi(d, r, k, o) { return '<path d="' + d + '" fill="none" stroke="' + r + '" stroke-width="' + k + '"' + (o ? ' opacity="' + o + '"' : "") + "/>"; }
  function daire(x, y, r, f, o) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + f + '"' + (o ? ' opacity="' + o + '"' : "") + "/>"; }
  function kutu(x, y, w, h, f, o) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + f + '"' + (o ? ' opacity="' + o + '"' : "") + "/>"; }
  var RENKLER = [
    { id: "", ad: "Klasik", c: ["#3a65fc", "#8450fb"], a: ["#3251e3", "#8ba3ff"],
      /* mavi-mor alacakaranlık */
      bg: [{ z: ["#f8faff", "#eff2fa", "#e6ebf7"], i: [[108, -6, 95, 44, "58,101,252", 0.17], [-10, 30, 85, 42, "132,80,251", 0.12], [54, 58, 90, 36, "255,255,255", 0.75], [20, 112, 110, 38, "58,101,252", 0.12]] },
           { z: ["#081024", "#05080f", "#04060d"], i: [[98, -8, 95, 46, "58,101,252", 0.36], [-10, 46, 80, 42, "132,80,251", 0.22], [40, 112, 110, 36, "30,60,170", 0.26]] }] },
    { id: "zumrut", ad: "Zümrüt", c: ["#0c8f73", "#7ff0d0"], a: ["#046d59", "#5ff0cb"], d: ["#067a63", "#fff", "#12b893", "#02241c"], i: ["#0a8f86", "#7ff0d0"], m: ["#5ff0cb", "#03362b"],
      z: ["#dff3ee", "#fbfffd", "#e9f6f2", "#c5e4db", "#04241d", "#44645c"], zk: ["#021613", "#06231e", "#0b312a", "#12453b", "#ecfffa", "#afd0c7"], n: ["#03241e", "#8fc7b9"],
      h: "linear-gradient(115deg,#03231d 20%,#066351 70%,#12a585)",
      s: yol("M230 0h170v90L330 60z", "#35d6b0", ".45") + yol("M230 0l100 60-60 70z", "#0fae8b", ".55") + yol("M330 60l70 30v90l-60-30z", "#8ff5da", ".4") + yol("M330 60l10 90-70-20z", "#17c39d", ".5") + yol("M270 130l70 20-40 110h-70z", "#0b8e72", ".6") + yol("M340 150l60 30v80H300z", "#4ee3c0", ".4") + yol("M230 0l40 130-40 130-40-120z", "#077a62", ".5"),
      /* taşın içinden süzülen yeşil ışık */
      bg: [{ z: ["#f5fdfa", "#e7f7f1", "#d2eee4"], i: [[-8, 2, 95, 46, "46,205,160", 0.3], [106, 60, 85, 46, "12,143,115", 0.17], [60, 30, 80, 30, "255,255,255", 0.85]] },
           { z: ["#052a21", "#031510", "#020d0a"], i: [[-8, -6, 100, 50, "28,200,150", 0.36], [106, 72, 90, 48, "8,110,104", 0.42]] }] },
    { id: "gunbatimi", ad: "Gün Batımı", c: ["#ff8a3c", "#c2307a"], a: ["#a83510", "#ffa877"], d: ["#c8430f", "#fff", "#ff8546", "#2c0b12"], i: ["#b3256e", "#ff86b4"], m: ["#e0417f", "#fff"],
      z: ["#ffe9dc", "#fffaf6", "#fff0e6", "#f7d3bf", "#35100f", "#7f5148"], zk: ["#1a0a16", "#291224", "#381a30", "#522744", "#fff2ea", "#d3a4a7"], n: ["#2a0d24", "#d9a0ac"],
      h: "linear-gradient(180deg,#5a1a5e 0,#c2307a 38%,#ff6a3d 72%,#ffb347)",
      s: daire(300, 150, 62, "#ffe2a0", ".95") + daire(300, 150, 92, "#ffd27a", ".3") + yol("M120 190q70-40 140-14t140-20v104H120z", "#8c2160", ".75") + yol("M60 218q90-34 180-8t160-16v66H60z", "#4a1248", ".95") + cok(3, function (i) { return kutu(262 + i * 6, 184 + i * 12, 76 - i * 12, 3, "#ffe2a0", ".5"); }),
      /* ufukta batan güneş */
      bg: [{ z: ["#fff8f1", "#ffeadc", "#ffd8c8"], i: [[50, 110, 140, 50, "255,132,54", 0.36], [108, 22, 90, 44, "236,92,140", 0.2], [-8, -4, 90, 40, "255,214,150", 0.45]] },
           { z: ["#200c28", "#1a0a16", "#260d10"], i: [[50, 112, 140, 52, "255,118,48", 0.44], [104, 64, 80, 40, "224,65,127", 0.26], [0, -8, 95, 40, "104,44,140", 0.42]] }] },
    { id: "okyanus", ad: "Okyanus", c: ["#0891b2", "#0b3a66"], a: ["#0a6484", "#80e0ff"], d: ["#0a6f92", "#fff", "#20b5dd", "#03202e"], i: ["#0b8b96", "#5eead4"], m: ["#4fe0d8", "#04303c"],
      z: ["#dcf0f9", "#fafeff", "#e8f5fb", "#bfe0ef", "#052436", "#425f6f"], zk: ["#02121d", "#06202f", "#0b2d41", "#13425c", "#eaf9ff", "#c0d7e2"], n: ["#03202f", "#86bad0"],
      h: "linear-gradient(180deg,#062b4a,#0a6f92 60%,#18a8c4)",
      s: yol("M0 120q50-26 100 0t100 0 100 0 100 0v140H0z", "#0f8fb4", ".55") + yol("M0 156q50-26 100 0t100 0 100 0 100 0v104H0z", "#2cc3d9", ".5") + yol("M0 196q50-22 100 0t100 0 100 0 100 0v64H0z", "#8ff0ea", ".5") + yol("M0 228q50-18 100 0t100 0 100 0 100 0v32H0z", "#e6fffb", ".55") + daire(330, 50, 8, "#fff", ".25") + daire(352, 80, 5, "#fff", ".25") + daire(310, 86, 4, "#fff", ".25"),
      /* derinlik: yüzeyden süzülen gün ışığı, aşağı indikçe koyulaşan su */
      bg: [{ z: ["#f2fcfe", "#dff4f9", "#bfe3ef"], i: [[34, -10, 95, 44, "255,255,255", 1], [108, 26, 90, 44, "44,206,214", 0.3], [-12, 66, 90, 44, "32,150,206", 0.2], [70, 110, 120, 40, "10,96,150", 0.24]] },
           { z: ["#07324a", "#04192a", "#020b15"], i: [[36, -12, 105, 50, "44,196,212", 0.42], [108, 38, 80, 42, "14,128,150", 0.34], [-14, 78, 80, 40, "12,72,132", 0.36]] }] },
    { id: "lavanta", ad: "Lavanta", c: ["#a78bfa", "#f0b6dc"], a: ["#6543c3", "#cbb8ff"], d: ["#7a56dc", "#fff", "#b79dff", "#22123f"], i: ["#b0469a", "#ffb3e2"], m: ["#ffc6ea", "#5a2b8a"],
      z: ["#f0eafc", "#fefcff", "#f6f1fe", "#dccff4", "#251642", "#645582"], zk: ["#120c21", "#1e1535", "#2a1f48", "#3e2f66", "#f8f3ff", "#b7a6d6"], n: ["#22163c", "#b8a5da"],
      h: "linear-gradient(160deg,#4a2f8f,#8c6be6 60%,#e3a9dd)",
      s: daire(316, 62, 34, "#fff1fb", ".75") + cok(9, function (i) { var x = 150 + i * 32; return cizgi("M" + x + " 260q" + (8 - i * 2) + "-60 " + (14 - i * 3) + "-104", "#5c3fb0", 2.5, ".8") + cok(5, function (j) { return daire(x + 13 - i * 2.6 - j * .5, 160 + j * 11, 5.4, j % 2 ? "#d9c6ff" : "#ffd3f3", ".9"); }); }),
      /* sabah sisi */
      bg: [{ z: ["#fcfaff", "#f4eefd", "#e9defa"], i: [[18, -10, 100, 44, "186,156,255", 0.4], [108, 50, 85, 44, "255,176,224", 0.32], [-6, 102, 95, 42, "146,116,240", 0.22], [56, 34, 70, 26, "255,255,255", 0.7]] },
           { z: ["#1e1439", "#120c21", "#0d0818"], i: [[20, -10, 100, 48, "150,120,255", 0.38], [108, 58, 80, 42, "230,120,200", 0.2], [-6, 102, 90, 42, "104,69,201", 0.36]] }] },
    { id: "turk", ad: "Türk", c: ["#e30a17", "#ffffff"], a: ["#c10814", "#ff8b92"], d: ["#d00a17", "#fff", "#e5202c", "#fff"], i: ["#d00a17", "#ffffff"], m: ["#ffffff", "#d00a17"],
      z: ["#fbe9ea", "#ffffff", "#fdf2f2", "#f2cccf", "#2a0608", "#7a4d50"], zk: ["#160304", "#260709", "#350c0f", "#551519", "#fff5f5", "#d5a3a5"], n: ["#a30610", "#ffc9cc"],
      h: "linear-gradient(115deg,#8f000b,#e30a17 70%)",
      s: yol("M0 60q100-40 200 0t200 0v24q-100 40-200 0T0 84z", "#fff", ".06") + yol("M0 180q100-40 200 0t200 0v24q-100 40-200 0T0 204z", "#000", ".09") + '<g fill="#fff" opacity=".92"><path d="M268 46a62 62 0 1 0 0 124 50 50 0 1 1 0-124z" transform="translate(30 6)"/><path d="M342 86l7 21h22l-18 13 7 22-18-13-18 13 7-22-18-13h22z"/></g>',
      /* tepeden inen al ışık */
      bg: [{ z: ["#fffbfa", "#fdf4f2", "#fae7e4"], i: [[50, -14, 135, 42, "232,38,28", 0.2], [50, 52, 90, 36, "255,255,255", 0.9], [50, 114, 130, 34, "214,22,24", 0.13]] },
           { z: ["#2c0508", "#160304", "#0d0203"], i: [[50, -14, 135, 56, "227,10,23", 0.48], [50, 114, 120, 34, "150,8,18", 0.36]] }] },
    { id: "gs", v: "#ffe3a6", ad: "Galatasaray", c: ["#a90432", "#fdb912"], a: ["#a00230", "#ffc53d"], d: ["#a90432", "#fff", "#c00b3c", "#fff"], i: ["#d98a00", "#fdb912"], m: ["#fdb912", "#7a0022"],
      z: ["#fff3d9", "#fffdf7", "#fff8e8", "#f3dcaa", "#33040f", "#7a5548"], zk: ["#190308", "#2a0710", "#3a0c18", "#5c1526", "#fff6e6", "#d8a99e"], n: ["#5c0019", "#f3b9a5"],
      h: "linear-gradient(105deg,#5c0019,#a90432 62%)",
      s: yol("M250 0h150v260H170z", "#e2571b") + yol("M290 0h110v260H210z", "#f58a12") + yol("M330 0h70v260H250z", "#fdb912"),
      /* altın gün, bordo akşam */
      bg: [{ z: ["#fffcf2", "#fff4de", "#ffe8bd"], i: [[106, -4, 100, 46, "253,185,18", 0.44], [-10, 106, 90, 40, "169,4,50", 0.15], [8, 26, 75, 32, "255,255,255", 0.85]] },
           { z: ["#2c0511", "#190308", "#120206"], i: [[-8, -6, 100, 50, "190,10,60", 0.52], [106, 102, 90, 42, "253,170,18", 0.32], [108, 24, 60, 30, "226,87,27", 0.16]] }] },
    { id: "fb", v: "#ffeb85", ad: "Fenerbahçe", c: ["#0f2a6b", "#ffe000"], a: ["#0f2f7f", "#ffe11a"], d: ["#12337f", "#ffe000", "#ffdf0f", "#0a1c4d"], i: ["#c79a00", "#ffe000"], m: ["#ffe000", "#0c2360"],
      z: ["#fffbe3", "#fffef8", "#fffae0", "#eadf9c", "#081a47", "#56608a"], zk: ["#040d29", "#0a1a45", "#10245c", "#1d3a86", "#fdfbe8", "#bac4e4"], n: ["#0a1f55", "#b9c6ef"],
      h: "linear-gradient(90deg,#0a1f55,#0f2a6b)",
      s: cok(5, function (i) { return kutu(196 + i * 46, 0, 23, 260, "#ffe000", String(.55 + i * .11)); }),
      /* gece maçı: köşelerden vuran sarı projektör ışığı, altında lacivert gökyüzü */
      bg: [{ z: ["#fffdf0", "#fffbe6", "#fdf5cf"], i: [[-6, -6, 105, 48, "255,214,0", 0.42], [108, 12, 70, 34, "255,236,120", 0.5], [58, 48, 90, 34, "255,255,255", 0.85], [104, 104, 95, 38, "255,196,0", 0.24]] },
           { z: ["#0c225c", "#071640", "#040c28"], i: [[104, -8, 78, 34, "255,232,130", 0.3], [-4, -8, 70, 30, "255,232,130", 0.2], [20, 40, 100, 44, "44,92,214", 0.34], [92, 88, 90, 40, "24,62,170", 0.4]] }] },
    { id: "bjk", ad: "Beşiktaş", c: ["#111111", "#ffffff"], a: ["#111111", "#ffffff"], d: ["#141414", "#fff", "#f4f4f4", "#0b0b0b"], i: ["#111111", "#ffffff"], m: ["#ffffff", "#111111"],
      z: ["#ececec", "#ffffff", "#f5f5f5", "#d2d2d2", "#0b0b0b", "#5c5c5c"], zk: ["#050505", "#141414", "#1f1f1f", "#343434", "#ffffff", "#a9a9a9"], n: ["#0a0a0a", "#a6a6a6"],
      h: "linear-gradient(90deg,#0a0a0a,#1a1a1a)",
      s: cok(4, function (i) { return kutu(200 + i * 56, 0, 28, 260, "#f5f5f5", String(.5 + i * .14)); }),
      /* stüdyo ışığı, siyah beyaz */
      bg: [{ z: ["#ffffff", "#f5f5f6", "#e7e7e9"], i: [[84, -8, 95, 46, "255,255,255", 1], [-6, 58, 85, 48, "0,0,0", 0.05], [100, 108, 110, 40, "0,0,0", 0.09]] },
           { z: ["#151515", "#080808", "#030303"], i: [[82, -10, 95, 44, "255,255,255", 0.2], [-10, 62, 80, 40, "255,255,255", 0.075], [60, 114, 100, 28, "255,255,255", 0.06]] }] },
    { id: "ts", ad: "Trabzonspor", c: ["#7d0f35", "#2fa8e6"], a: ["#7d0f35", "#7cc8f5"], d: ["#7d0f35", "#fff", "#9c1846", "#fff"], i: ["#0f7fbe", "#57b8ef"], m: ["#38aeea", "#4a0720"],
      z: ["#dff0fa", "#fbfdff", "#ebf6fc", "#bcdcee", "#2b0514", "#5f5468"], zk: ["#12040c", "#1f0a18", "#2c1024", "#4a1c38", "#f2faff", "#b9a4b8"], n: ["#4a0720", "#a9cbe4"],
      h: "linear-gradient(90deg,#4a0720,#7d0f35)",
      s: kutu(190, 0, 70, 260, "#2fa8e6", ".85") + kutu(330, 0, 70, 260, "#2fa8e6", ".95") + yol("M0 214q50-24 100 0t100 0 100 0 100 0v46H0z", "#0b3f66", ".55") + yol("M0 236q50-18 100 0t100 0 100 0 100 0v24H0z", "#d6f0ff", ".5"),
      /* Karadeniz mavisi ile bordo */
      bg: [{ z: ["#f5fbfe", "#e7f4fb", "#d5ebf6"], i: [[106, 0, 95, 46, "56,174,234", 0.36], [-10, 106, 90, 38, "125,15,53", 0.15], [30, 42, 85, 34, "255,255,255", 0.8]] },
           { z: ["#210716", "#12040c", "#07111b"], i: [[-6, -6, 100, 50, "150,20,70", 0.52], [106, 104, 100, 48, "40,150,215", 0.42]] }] },
    { id: "amed", ad: "Amedspor", c: ["#0f8a3c", "#d3202b"], a: ["#0a6b2d", "#6ee08f"], d: ["#0c7a35", "#fff", "#18a04a", "#04180b"], i: ["#c91b27", "#ff6b73"], m: ["#d3202b", "#fff"],
      z: ["#eef3e4", "#fffffb", "#f5f8ee", "#d5dec4", "#0f1f12", "#556557"], zk: ["#0a0d09", "#151a13", "#1f261c", "#334030", "#f6faf2", "#a9b6a5"], n: ["#10180f", "#a7b7a2"],
      h: "linear-gradient(100deg,#0b1a0e,#0c5a28 55%,#0f8a3c)",
      s: yol("M230 0h60l-70 260h-60z", "#fff", ".9") + yol("M290 0h110v260H220z", "#d3202b") + yol("M0 260v-44h18v-14h16v14h16v-14h16v14h16v-14h16v14h26v-34h12v-14h14v14h14v-14h14v14h14v-14h14v14h12v34h26v-14h16v14h16v-14h16v14h16v-14h16v14h26v-34h12v-14h14v14h14v-14h14v14h14v92z", "#0b0f0a", ".78"),
      /* surların üstünde yeşil, dipte kızıl */
      bg: [{ z: ["#fafdf7", "#f1f8ec", "#e5f0dc"], i: [[-6, -6, 100, 46, "24,160,74", 0.25], [108, 108, 80, 34, "211,32,43", 0.14], [82, 36, 80, 34, "255,255,255", 0.85]] },
           { z: ["#08190d", "#080d08", "#0e0707"], i: [[-6, -6, 100, 48, "20,150,66", 0.42], [108, 106, 85, 38, "211,32,43", 0.4]] }] },
    { id: "erzincan", ad: "Erzincanspor", c: ["#111111", "#d71920"], a: ["#b30f16", "#ff6b70"], d: ["#161616", "#fff", "#e2262d", "#fff"], i: ["#d71920", "#ff4b52"], m: ["#d71920", "#fff"],
      z: ["#fbf6f3", "#ffffff", "#faf3f0", "#ecdcd6", "#120707", "#635856"], zk: ["#080606", "#151010", "#211818", "#3b2727", "#fff6f5", "#b8a3a1"], n: ["#0d0909", "#bba5a3"],
      h: "linear-gradient(180deg,#0d0909,#1d1010)",
      s: cok(5, function (i) { return yol("M" + (150 + i * 14) + " " + (18 + i * 52) + "L400 " + (-22 + i * 52) + "v26L" + (156 + i * 14) + " " + (44 + i * 52) + "z", "#d71920", String(.6 + i * .09)); }),
      /* köz: porselen beyazı üstüne sağ üstten kızıl ışık; koyuda alttan yükselen köz */
      bg: [{ z: ["#fffaf8", "#fcf5f2", "#f7ece8"], i: [[106, -6, 100, 44, "242,84,48", 0.26], [60, -10, 85, 30, "255,176,120", 0.24], [-10, 62, 85, 44, "255,255,255", 0.9], [0, 110, 110, 38, "224,72,48", 0.14]] },
           { z: ["#0b0605", "#080504", "#0d0504"], i: [[82, 106, 100, 52, "214,28,30", 0.46], [104, 98, 62, 28, "255,112,52", 0.3], [4, -8, 95, 40, "128,18,22", 0.42], [40, 46, 70, 30, "64,14,14", 0.22]] }] },
    { id: "elazig", ad: "Elazığspor", c: ["#7a1426", "#ffffff"], a: ["#7a1426", "#f3a3b3"], d: ["#7a1426", "#fff", "#98203a", "#fff"], i: ["#9c4356", "#f7e9ec"], m: ["#fff8f4", "#7a1426"],
      z: ["#f5ebe6", "#fffdfb", "#f9f2ee", "#e3d0c9", "#260a10", "#75575a"], zk: ["#13060a", "#210c12", "#2e131b", "#4b212d", "#fdf4f1", "#c5a6a8"], n: ["#4d0c18", "#e0bfc2"],
      h: "linear-gradient(110deg,#3e0813,#7a1426 65%)",
      s: yol("M176 260L330 0h46L222 260z", "#fff", ".92") + yol("M240 260L394 0h6v14L256 260z", "#fff", ".45") + yol("M0 260v-24l40-8 26-26 30 4 20-20 34 8 22 22 40 10 30 34z", "#22040a", ".5"),
      /* bordo kadife */
      bg: [{ z: ["#fffdfa", "#fbf4ef", "#f2e2db"], i: [[0, -8, 100, 40, "255,232,206", 0.85], [108, 42, 85, 48, "122,20,38", 0.13], [10, 110, 115, 36, "122,20,38", 0.15]] },
           { z: ["#200810", "#13060a", "#0c0406"], i: [[108, 34, 95, 54, "150,28,56", 0.5], [-8, -2, 70, 34, "247,210,200", 0.1], [0, 108, 95, 36, "96,14,32", 0.52]] }] },
    { id: "antep", ad: "Gaziantep FK", c: ["#e1001a", "#111111"], a: ["#bd0016", "#ff7a86"], d: ["#d4001a", "#fff", "#e8112a", "#fff"], i: ["#1a1a1a", "#ffffff"], m: ["#111111", "#ff3347"],
      z: ["#f6ecec", "#ffffff", "#faf4f4", "#e7cfd1", "#1c0306", "#6f5557"], zk: ["#120204", "#200608", "#2f0a0e", "#520f17", "#fff3f3", "#cfa0a4"], n: ["#7c000f", "#f0b3b8"],
      h: "linear-gradient(100deg,#8c0010,#e1001a 65%)",
      s: yol("M250 0h150v260H330z", "#0d0d0d") + cok(3, function (i) { return yol("M" + (176 + i * 44) + " 40q34 70 10 180q46-90 26-190z", "#0d0d0d", ".85"); }) + cok(2, function (i) { return yol("M" + (322 + i * 40) + " 40q28 70 6 170q40-84 22-180z", "#ff2b41", ".9"); }),
      /* şahin kırmızısı, yandan */
      bg: [{ z: ["#fffaf9", "#fdf1ee", "#f8e1dc"], i: [[-10, 32, 85, 52, "232,20,24", 0.16], [106, 102, 90, 40, "255,120,60", 0.22], [82, -4, 85, 34, "255,255,255", 0.9]] },
           { z: ["#180305", "#120204", "#090102"], i: [[-10, 38, 95, 58, "225,0,26", 0.46], [108, 98, 75, 36, "130,0,16", 0.55]] }] },
    { id: "bursa", ad: "Bursaspor", c: ["#0a7a3a", "#ffffff"], a: ["#0a6e35", "#7be3a0"], d: ["#0a7a3a", "#fff", "#17994f", "#fff"], i: ["#0a7a3a", "#ffffff"], m: ["#ffffff", "#0a7a3a"],
      z: ["#eaf4ea", "#ffffff", "#f3f9f3", "#cbe2cc", "#062611", "#4d6853"], zk: ["#041008", "#0a1d10", "#102a18", "#1c4227", "#f4fff6", "#adcab5"], n: ["#04582a", "#b4dcc1"],
      h: "linear-gradient(110deg,#04471f,#0a7a3a 70%)",
      s: cok(5, function (r) { return cok(6, function (k) { return yol("M" + (170 + k * 46 - (r % 2) * 23) + " " + (r * 52 - 4) + "a23 26 0 0 0 46 0v-26h-46z", r % 2 ? "#fff" : "#12a350", r % 2 ? ".85" : ".9"); }); }),
      /* Uludağ yeşili */
      bg: [{ z: ["#fafefb", "#eff9f1", "#dcf0e1"], i: [[50, -14, 135, 42, "23,153,79", 0.24], [108, 86, 90, 44, "110,220,150", 0.32], [-8, 60, 80, 38, "255,255,255", 0.8]] },
           { z: ["#07341c", "#041c0e", "#021008"], i: [[50, -14, 135, 52, "30,180,92", 0.42], [0, 106, 100, 40, "10,122,58", 0.38]] }] },
    { id: "malatya", v: "#ffe493", ad: "Yeni Malatyaspor", c: ["#f5c400", "#111111"], a: ["#795700", "#ffd21f"], d: ["#151515", "#ffd21f", "#f5c400", "#141000"], i: ["#e08a00", "#ff9f2e"], m: ["#f5c400", "#141414"],
      z: ["#fdf0c4", "#fffef8", "#fff7dc", "#ead798", "#1b1500", "#6a5d34"], zk: ["#0d0b02", "#1a1607", "#26200c", "#443814", "#fffbe8", "#c4b583"], n: ["#141205", "#cdbd84"],
      h: "linear-gradient(110deg,#0f0e08,#2b2406 60%,#6b5200)",
      s: '<g transform="translate(320 128)">' + cok(12, function (i) { return '<path d="M-13-250L0-70l13-180z" fill="#f5c400" opacity=".6" transform="rotate(' + i * 30 + ')"/>'; }) + "</g>" + daire(320, 128, 60, "#ff9f2e") + cizgi("M320 68q-26 60 0 120", "#c96a00", 3, ".7") + yol("M320 70q26-34 58-26q-14 32-58 26z", "#5f8f1f"),
      /* kayısı rengi güneş */
      bg: [{ z: ["#fffcee", "#fff6d8", "#ffeab0"], i: [[86, 14, 70, 34, "255,160,40", 0.42], [-8, 94, 95, 44, "245,196,0", 0.28], [10, -6, 85, 34, "255,255,255", 0.9]] },
           { z: ["#161104", "#0d0b02", "#080601"], i: [[86, 10, 80, 42, "255,150,40", 0.32], [-4, 106, 100, 42, "245,196,0", 0.24]] }] },
    { id: "erzurum", ad: "Erzurumspor", c: ["#1b4fd8", "#ffffff"], a: ["#1a45bd", "#9dc0ff"], d: ["#1b4fd8", "#fff", "#2f66f0", "#fff"], i: ["#3b8ee0", "#ffffff"], m: ["#ffffff", "#1b4fd8"],
      z: ["#e6effb", "#ffffff", "#f1f6fd", "#c6d8f2", "#071a45", "#485a82"], zk: ["#040b1c", "#0a1530", "#101f45", "#1d3468", "#f4f8ff", "#a8bce0"], n: ["#0c2c80", "#b4caf6"],
      h: "linear-gradient(180deg,#0c2c80,#1b4fd8 70%,#6fa3ff)",
      s: yol("M100 260L220 96l46 58 52-92 82 118v80z", "#dbe9ff", ".55") + yol("M60 260l116-98 60 52 66-86 98 104v28z", "#fff", ".95") + yol("M176 162l-28 24 18-2 10 14 14-16 16 6zM302 128l-26 34 20-4 10 16 14-20 18 4z", "#a9c8ff") + cok(9, function (i) { return daire(180 + (i * 67) % 210, 16 + (i * 41) % 84, 2.6, "#fff", ".9"); }),
      /* kar aydınlığı, yukarıda ayaz mavisi */
      bg: [{ z: ["#e2edfd", "#f0f6fe", "#fbfdff"], i: [[50, -16, 140, 48, "47,102,240", 0.27], [100, 66, 90, 38, "255,255,255", 0.95], [-10, 100, 90, 36, "140,190,255", 0.26]] },
           { z: ["#0c2260", "#061230", "#040b1c"], i: [[28, -10, 125, 48, "70,130,255", 0.42], [80, 114, 125, 34, "200,220,255", 0.17]] }] },
    { id: "urfa", v: "#f3ec9a", ad: "Şanlıurfaspor", c: ["#1c8a3c", "#f7d000"], a: ["#4a6800", "#f7d92b"], d: ["#2c7a16", "#fff", "#f2cb00", "#1a2400"], i: ["#d9a900", "#f7d000"], m: ["#f7d000", "#235c10"],
      z: ["#f7f4d2", "#fffff6", "#fbf9e2", "#dfdba0", "#182206", "#596137"], zk: ["#0b0f03", "#171d08", "#222a0d", "#3c4a17", "#fbfde8", "#b9c08b"], n: ["#1f4a0d", "#d3dc96"],
      h: "linear-gradient(110deg,#1b430b,#2f8a1c 60%,#8bb312)",
      s: daire(330, 74, 46, "#f7d000", ".95") + cok(3, function (i) { var x = 206 + i * 66, y = 104 + (i % 2) * 22; return yol("M" + x + " " + y + "h56v22h-18v134h-20V" + (y + 22) + "h-18z", i % 2 ? "#ffe45c" : "#f7d000", ".95") + cizgi("M" + (x + 24) + " " + (y + 60) + "h8M" + (x + 24) + " " + (y + 72) + "h8", "#4c6b00", 2.5, ".7"); }),
      /* Harran güneşi, zeytin yeşili */
      bg: [{ z: ["#fffef0", "#f9f8de", "#edf0c2"], i: [[80, -6, 80, 38, "247,208,0", 0.38], [-10, 76, 95, 50, "76,150,30", 0.2], [30, 36, 75, 30, "255,255,255", 0.7]] },
           { z: ["#121d06", "#0b0f03", "#070a02"], i: [[82, -8, 78, 34, "247,208,0", 0.25], [-10, 82, 100, 52, "60,140,30", 0.42]] }] },
    { id: "aydin", ad: "Aydınspor", c: ["#111111", "#e3a91f"], a: ["#6f4c00", "#f3c04a"], d: ["#2a2317", "#f6d07a", "#e3a91f", "#1b1204"], i: ["#a87400", "#ffffff"], m: ["#ffffff", "#8a5f00"],
      z: ["#efe9dc", "#fffdf9", "#f6f2e9", "#dbcfb6", "#1d1609", "#685d4a"], zk: ["#0c0a07", "#191510", "#241f18", "#40372a", "#fdf8ee", "#bcb09a"], n: ["#1c1710", "#c5b79c"],
      h: "linear-gradient(110deg,#14110b,#3a2c10)",
      s: cok(4, function (r) { return cok(5, function (k) { var x = 196 + k * 52, y = 34 + r * 64; return '<path d="M' + x + " " + (y - 30) + "l24 30-24 30-24-30z" + '" fill="' + ((r + k) % 2 ? "#fff" : "#e3a91f") + '" opacity=".9"/><path d="M' + x + " " + (y - 14) + 'l11 14-11 14-11-14z" fill="#14110b"/>'; }); }),
      /* altın varak */
      bg: [{ z: ["#fffdf9", "#f9f3e8", "#efe3ca"], i: [[-4, -6, 95, 42, "227,169,31", 0.3], [106, 78, 95, 46, "184,132,44", 0.16], [76, 30, 80, 32, "255,255,255", 0.8]] },
           { z: ["#18130b", "#0c0a07", "#080604"], i: [[0, 102, 110, 46, "227,169,31", 0.28], [106, -6, 85, 38, "255,238,206", 0.13]] }] },
    { id: "afyon", ad: "Afyonspor", c: ["#5b1f9e", "#ffffff"], a: ["#5b1f9e", "#d5b0ff"], d: ["#5b1f9e", "#fff", "#7a35c4", "#fff"], i: ["#c02b57", "#ffffff"], m: ["#ffffff", "#5b1f9e"],
      z: ["#efedf1", "#ffffff", "#f7f5f8", "#d9d2df", "#1d0a33", "#61576d"], zk: ["#0f0618", "#1c0d2b", "#28153c", "#43265f", "#fbf7ff", "#b9a5cb"], n: ["#32095e", "#cfb6e6"],
      h: "linear-gradient(110deg,#2a0650,#5b1f9e 70%)",
      s: yol("M190 0h210v260H240q-40-70 10-130T190 0z", "#f6f2f8", ".95") + cizgi("M230 0q60 60 20 130t40 130M300 0q-20 70 40 120t20 140M400 40q-70 20-60 90t60 80", "#b69ccb", 2.5, ".75") + cizgi("M270 60q50 10 70 60M320 170q40-10 80 20", "#8d6bab", 1.5, ".7") + daire(346, 96, 26, "#c02b57") + daire(330, 110, 20, "#dc4470") + daire(362, 110, 20, "#dc4470") + daire(346, 108, 8, "#2a0650"),
      /* mor mermer, dipte haşhaş */
      bg: [{ z: ["#fdfbff", "#f5f1fa", "#e9dff3"], i: [[106, 10, 90, 50, "122,53,196", 0.2], [-2, 106, 95, 38, "220,68,112", 0.16], [14, -4, 85, 34, "255,255,255", 0.9]] },
           { z: ["#190929", "#0f0618", "#0a0410"], i: [[106, 14, 95, 54, "122,53,196", 0.52], [-6, 106, 80, 38, "192,43,87", 0.32]] }] }
  ];
  var ozelGun = null;
  function svgUrl(w, h, ic, renk, en) {
    return "url(\"data:image/svg+xml," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + w + " " + h + '" width="' + w + '" height="' + h + '">' + ic.replace(/"R"/g, '"' + renk + '"') + "</svg>") + "\")";
  }
  /* Yazının durduğu yanda (soldan sağa dillerde sol) taban rengine dönen bir perde var: çizim yazının okunmasını bozmaz. */
  function sahneYap(r, ters) {
    var genis = /^(gunbatimi|okyanus|erzurum|turk|lavanta)$/.test(r.id), t = (r.h.match(/#[0-9a-f]{6}/i) || ["#000000"])[0];
    var ic = ters ? '<g transform="translate(400 0) scale(-1 1)">' + r.s + "</g>" : r.s;
    return (genis ? "" : "linear-gradient(" + (ters ? 270 : 90) + "deg," + t + " 30%," + t + "00 66%),") + svgUrl(400, 260, ic, "") + " " + (ters ? "left" : "right") + " center/" + (genis ? "cover" : "auto 100%") + " no-repeat," + r.h;
  }
  /* ARKA PLAN: her temada ve özel günde yumuşak ışıklar; çizgi, bant ya da tekrar eden desen yok.
     bg = [açık, koyu]; her biri { z: [üst, orta, alt renk], i: [[x%, y%, en%, boy%, "r,g,b", güç], …] }.
     Işıklar on iki duraklı, çan eğrisi gibi sönen geçişlerdir (kenar izi kalmaz); üstteki çok ince tanecik bantlaşmayı kırar. */
  function isik(o) {
    var d = [];
    for (var k = 0; k <= 11; k++) { var t = k / 11, a = (Math.exp(-t * t * 4.2) - Math.exp(-4.2)) / (1 - Math.exp(-4.2)); d.push("rgba(" + o[4] + "," + (o[5] * a).toFixed(4) + ") " + (t * 100).toFixed(1) + "%"); }
    return "radial-gradient(" + o[2] + "% " + o[3] + "% at " + o[0] + "% " + o[1] + "%," + d.join(",") + ")";
  }
  function arkaYap(b) { return b.i.map(isik).join(",") + ",linear-gradient(180deg," + b.z[0] + "," + b.z[1] + " 52%," + b.z[2] + ")"; }
  function arkaCss(r, S, K) { return r.bg ? S + "{--arka:" + arkaYap(r.bg[0]) + "}\n" + K + "{--arka:" + arkaYap(r.bg[1]) + "}\n" : ""; }
  var TANECIK = null;
  function tanecik() {                                   // telefonun gerçek pikseli boyutunda, gözle seçilmeyen gürültü
    if (TANECIK) return TANECIK;
    var c = document.createElement("canvas"), N = 256; c.width = c.height = N;
    var x = c.getContext("2d"), r = x.createImageData(N, N), d = r.data;
    for (var i = 0; i < d.length; i += 4) { var v = Math.random() - 0.5; d[i] = d[i + 1] = d[i + 2] = v > 0 ? 255 : 0; d[i + 3] = Math.abs(v) * 11; }
    x.putImageData(r, 0, 0);
    return (TANECIK = "url(" + c.toDataURL() + ") 0 0/" + (N / Math.max(1, window.devicePixelRatio || 1)).toFixed(2) + "px");
  }
  function renkCss(r) {
      if (r.bg) { r.z[0] = r.bg[0].z[1]; r.zk[0] = r.bg[1].z[1]; }   // tek renkli yerler (çubuk, boşluk) arka planın orta tonunu alır
      var css = "";
      var S = 'html[data-renk="' + r.id + '"]', K = S + '[data-tema="koyu"]', z = r.z, k = r.zk;
      var ortak = function (z, a, d, dy, i) {
        return "--zemin:" + z[0] + "!important;--kart:" + z[1] + ";--kart-2:" + z[2] + ";--cam-guclu:" + z[2] + ";--cam-kenar:" + z[3] + ";--cizgi:" + z[3] + ";--yazi:" + z[4] + ";--soluk:" + z[5] +
          ";--mavi:" + a + ";--mor:" + a + ";--mavi-acik:color-mix(in srgb," + a + " 14%," + z[1] + ")!important;--mor-acik:color-mix(in srgb," + a + " 14%," + z[1] + ");--dolgu:" + d + ";--vurgu-yazi:" + dy +
          ";--ikincil:" + i + ";--ikincil-acik:color-mix(in srgb," + i + " 16%," + z[1] + ");--hb-zemin:" + z[1] + ";--hb-zemin-2:" + z[2] + ";--hb-cizgi:" + z[3] + ";--hb-vurgu:" + a + ";--hb-baglanti:" + a + ";--hb-lacivert-yazi:" + a + ";";
      };
      css += '[dir="rtl"]' + S + "{--sahne:" + sahneYap(r, 1) + "!important}\n";
      if (r.v) css += S + ':not([data-tema="koyu"]){--mavi-acik:' + r.v + "!important;--mor-acik:" + r.v + "!important;--ikincil-acik:" + r.v + "!important}\n";
      css += S + "{" + ortak(z, r.a[0], r.d[0], r.d[1], r.i[0]) + "--sahne:" + sahneYap(r) + ";--afis-bg:var(--sahne);--afis-bg-masaustu:var(--sahne);--gece:" + r.n[0] + "!important;--gece-2:rgba(255,255,255,.1);--gece-yazi:" + r.n[1] + "!important;--gece-cizgi:color-mix(in srgb," + r.i[1] + " 30%," + r.n[0] + ");--menu-dolgu:" + r.m[0] + ";--menu-simge:" + r.m[1] + ";--menu-cizgi:" + r.i[1] + ";--hb-lacivert:" + r.n[0] + "}\n" +
        K + "{" + ortak(k, r.a[1], r.d[2], r.d[3], r.i[1]) + "}\n";
      css += arkaCss(r, S, K);
      return css;
  }
  (function () {
    var css = "", sabit = "content:'';position:fixed;left:0;right:0;top:0;height:100vh;height:100lvh;z-index:-1;pointer-events:none;will-change:transform;";
    css += arkaCss(RENKLER[0], "html", 'html[data-tema="koyu"]');
    RENKLER.forEach(function (r) { if (r.id) css += renkCss(r); });
    css += "html[data-renk] body{background:var(--zemin)!important}" +
      /* Katman ekranın en büyük yüksekliğinde sabit durur (adres çubuğu açılıp kapanınca oynamaz) ve kendi katmanında çizilir: kaydırırken yeniden boyanmaz. */
      "html body::before{" + sabit + "background:var(--arka)}html body::after{" + sabit + "background:" + tanecik() + "}" +
      /* telefondaki üst çubuk sayfanın arka planıyla aynı ışığı taşır: altında renk basamağı görünmez */
      "@media (max-width:820px){html body header.mobil-ust.cam{background-color:var(--zemin)!important;background-image:var(--arka)!important;background-size:100vw 100vh!important;background-size:100vw 100lvh!important;background-position:0 calc(-1*var(--ust-pay))!important;background-repeat:no-repeat!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important;border-bottom-color:transparent!important;box-shadow:none!important}}";
    stil(css);
  })();
  function renkOku() { var r = oku("kc-renk") || ""; return RENKLER.some(function (x) { return x.id === r; }) ? r : ""; }
  function renkUygula() {
    var r = ozelGun ? ozelGun.id : renkOku(); /* özel günde o günün kendi paleti kullanılır; seçilen tema ertesi gün geri gelir */
    if (r) kok.setAttribute("data-renk", r); else kok.removeAttribute("data-renk");
    var b = document.querySelectorAll("[data-renk-sec]");
    for (var i = 0; i < b.length; i++) {
      var on = b[i].getAttribute("data-renk-sec") === renkOku();
      b[i].classList.toggle("aktif", on);
      if (on && b[i].parentNode) b[i].parentNode.setAttribute("data-aktif-ad", b[i].getAttribute("title") || ""); b[i].setAttribute("aria-pressed", on ? "true" : "false");
    }
    var m = document.querySelector('meta[name="theme-color"]');
    if (m && kok.getAttribute("data-tema") !== "koyu") {
      var cur = ozelGun || RENKLER.filter(function (x) { return x.id === r; })[0];
      m.setAttribute("content", cur && cur.bg ? cur.bg[0].z[0] : "#eceff6");
    }
  }
  function renkSecicileriKur() {
    document.querySelectorAll(".renk-sec").forEach(function (kutu) {
      if (kutu.getAttribute("data-kuruldu")) return;
      kutu.setAttribute("data-kuruldu", "1");
      kutu.innerHTML = RENKLER.map(function (r) {
        return '<button type="button" class="renk-dugme" data-renk-sec="' + r.id + '" aria-pressed="false" title="' + r.ad + '" aria-label="' + r.ad + '"><span class="rd-on" data-rd="' + r.id + '"><img src="gorseller/tema/' + (r.id || "klasik") + '.webp" alt="" width="48" height="48" loading="lazy"><i class="rd-tik"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.500 4.500L19 7.500"/></svg></i></span><span class="rd-ad">' + r.ad + '</span></button>';
      }).join("");
    });
    document.querySelectorAll("[data-rd]").forEach(function (e) {
      var r = RENKLER.filter(function (x) { return x.id === e.getAttribute("data-rd"); })[0];
      e.style.background = r.id ? sahneYap(r) : "linear-gradient(115deg,#0c1330 20%,#3a65fc 70%,#8450fb)";
    });
    renkUygula();
  }
  /* ozelgun.js buradan o günün paletini verir (RENKLER ile aynı alanlar) */
  function ozelAyarla(r) { stil(renkCss(r)); ozelGun = r; renkUygula(); uygula(); }
  window.kcRenk = { ozel: ozelAyarla, cizim: { cok: cok, yol: yol, cizgi: cizgi, daire: daire, kutu: kutu }, ayarla: function (r) { yaz("kc-renk", r || null); renkUygula(); uygula(); }, liste: RENKLER, aktif: renkOku, yenile: renkUygula };
  renkUygula();
  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest("[data-renk-sec]");
    if (!b) return;
    kcRenk.ayarla(b.getAttribute("data-renk-sec"));
    if (ozelGun && window.kcBildirim) kcBildirim("Bugün özel gün görünümü açık. Seçtiğin tema yarın uygulanacak.", "bilgi");
  });

  var K = 'html[data-tema="koyu"]';
  var kurallar = [
    /* renk değişkenleri */
    ["", "color-scheme:dark;--zemin:#05080f!important;--kart:#0c1224;--kart-2:#141c35;--cam-guclu:#10172d;--cam-kenar:#1b2543;--cizgi:#182140;" +
      "--gece:#070c1b;--gece-2:#16204080;--gece-yazi:#8e9abb;" +
      "--golge:inset 0 1px 0 rgba(255,255,255,.045);--golge-kucuk:inset 0 1px 0 rgba(255,255,255,.06);--golge-ust:inset 0 1px 0 rgba(255,255,255,.08),0 30px 60px -20px #000;--mavi:#8ba3ff;--vurgu-yazi:#ffffff;" +
      "--mavi-acik:color-mix(in srgb,var(--mavi) 16%,#0c1224)!important;--ikincil:#ff7a2b;--ikincil-acik:#2b1a14;--turuncu:#ff8a45;--yesil:#3ecf98;--pembe:#ff6d92;--mor:#a98cff;" +
      "--turuncu-acik:#2b1a14;--yesil-acik:#0d2a26;--pembe-acik:#2f1526;--mor-acik:#1c1a3d;--yazi:#f5f7ff;--soluk:#98a4c4"],
    [":not([data-renk])", "--dolgu:#4059f5"],
    [" body", "background-color:var(--zemin)!important;color:var(--yazi)"],
    [" .isik", "background:radial-gradient(520px 380px at 90% 0%,rgba(255,138,61,.13),transparent 70%)," +
      "radial-gradient(600px 460px at -5% 25%,rgba(90,110,255,.2),transparent 70%)," +
      "radial-gradient(520px 420px at 80% 100%,rgba(40,190,140,.1),transparent 70%),var(--zemin)"],

    /* beyaz kutular, düğmeler, giriş alanları */
    [" .yurt-sec," + K + " .gunler button:not(.aktif)," + K + " .filtre button:not(.aktif)," + K + " .sinif-sekme button:not(.aktif)," +
      K + " input:not([type=checkbox]):not([type=radio]):not([type=range])," + K + " select," + K + " textarea," +
      K + " .btn:not(.ana):not(.yesil):not(.soluk)," + K + " .noktalar button:not(.dogru):not(.yanlis)," + K + " .kelime," +
      K + " .sik:not(.dogru):not(.yanlis)," + K + " .kucuk-btn," + K + " .site-btn," + K + " .kisayol a," + K + " .kart:not(.cam)," +
      K + " .dg-ad," + K + " .dg-form textarea",
      "background:var(--kart)"],
    [" .kart:not(.cam)", "box-shadow:var(--golge)"],
    [" .secici button.aktif," + K + " .sekmeler button.aktif," + K + " .gun-sec button.aktif," + K + " .secim button.aktif",
      "background:var(--dolgu);color:var(--vurgu-yazi);box-shadow:none"],
    [" .secici," + K + " .sekmeler," + K + " .gun-sec," + K + " .secim," + K + " .tatil-bilgi div," + K + " .kopru.notr," +
      K + " .sonuc .satirlar div," + K + " .ilan-bilgi span:not(.yesil):not(.dolu)," + K + " .sik .harf," + K + " .btn.soluk," +
      K + " .ozet span," + K + " .rozet.yakinda," + K + " .sekme:hover", "background:rgba(255,255,255,.06)"],
    [" .cubuk," + K + " .ilerleme", "background:rgba(255,255,255,.08)"],
    [" .alt-menu", "background:var(--kart)"],
    [" .filtre button.aktif", "background:var(--dolgu);border-color:var(--dolgu);color:var(--vurgu-yazi)"],
    [" .toast", "background:#2a3150"],
    [" .vitrin", "border-color:rgba(255,255,255,.15);background:rgba(255,255,255,.03)"],

    /* açık zemine göre seçilmiş koyu yazı renkleri */
    [" .tahmini", "color:#ffc46b;background:rgba(255,170,40,.14)"],
    [" .kopru", "color:#4fd8a4"],
    [" .etiket.turuncu", "color:#ff9d5c"],
    [" .soluk-kart b", "color:var(--soluk)"],
    [" .ok", "color:var(--soluk)"],
    [" .not-kutu", "color:#ffb27a"],
    [" .uyari", "color:#ffae73"],
    [" .ban-uyari", "color:#ff8fae"],
    [" .aciklama.iyi", "color:#5fe0ad"],
    [" .aciklama.kotu", "color:#ff8fae"],
    [" .sik:hover:not([disabled])", "border-color:var(--mavi)"],
    [" .kelime", "border-color:var(--cam-kenar)"],
    [" .bosluk-giris", "border-bottom-color:var(--mavi);background:var(--mavi-acik)"],
    [" .kart:not(.cam) p a," + K + " .kart:not(.cam) li a", "color:var(--mavi)"],
    [" .kart:not(.cam) .soluk", "color:var(--soluk)"],
    [" a.ikincil", "background:var(--mavi-acik);color:var(--mavi)"],

    /* yorumlar, yemek fotoğrafları, sponsor kartı */
    [" .dg-y", "background:rgba(255,255,255,.04)"],
    [" .yf", "box-shadow:0 0 0 2px rgba(255,255,255,.08), var(--golge)"],
    [" .ck", "background:var(--cam);border-color:var(--cam-kenar)"],
    [" .ck-baslik", "color:var(--yazi)"],
    [" .ck-icerik", "color:var(--soluk)"],

    /* Ramazan imsakiyesi */
    [" .rz-dlg", "background:var(--kart);color:var(--yazi)"],
    [" .rz-dlg th", "background:#262d47;color:#d6c58f"],
    [" .rz-dlg th," + K + " .rz-dlg td", "border-bottom-color:rgba(255,255,255,.08)"],
    [" .rz-dlg tr.bugun td", "background:rgba(246,196,83,.16)"]
  ];
  stil(kurallar.map(function (k) { return K + k[0] + "{" + k[1] + "}"; }).join("\n") +
    /* tema seçici ve ana sayfadaki hızlı düğme */
    "\n.secici.uc{grid-template-columns:repeat(3,1fr)}" +
    "\n.tema-dugme{flex:none;width:40px;height:40px;border-radius:50%;display:grid;place-items:center;cursor:pointer;padding:0;color:var(--yazi,#141b34);background:var(--kart,#fff);border:1px solid var(--cam-kenar,#dfe3ea);box-shadow:none}" +
    "\n.tema-sag{display:flex;align-items:center;gap:10px}" +
    "\n.tema-dugme svg{width:20px;height:20px}" +
    "\n.tema-dugme .tema-gunes," + K + " .tema-dugme .tema-ay{display:none}" + K + " .tema-dugme .tema-gunes{display:block}" +
    "\n.yan .tema-dugme{width:32px;height:32px}.yan .tema-dugme svg{width:17px;height:17px}" +
    "\n.tema-onizleme{position:fixed;left:50%;bottom:calc(96px + env(safe-area-inset-bottom,0px));transform:translateX(-50%);z-index:9999;background:#141b34;color:#fff;" +
    "font:700 12px/1.2 system-ui,sans-serif;padding:8px 12px;border-radius:var(--r-hap);opacity:.9;white-space:nowrap;box-shadow:var(--golge)}" +
    "\n.tema-onizleme a{all:unset;cursor:pointer;color:#9fb3ff;margin-left:6px;text-decoration:underline}" +
    "\n" + K + " .tema-onizleme{background:#e7eaf6;color:#141b34}" + K + " .tema-onizleme a{color:#3b5bfd}");

  var mq = window.matchMedia ? matchMedia("(prefers-color-scheme: dark)") : null;
  var meta = document.querySelector('meta[name="theme-color"]');
  var ilkRenk = meta ? meta.getAttribute("content") : "#eceff6";

  /* Elazığ'da kar yağarken (ya da son 6 saatte yağdıysa) tema kendiliğinden koyu açılır.
     Yalnızca kullanıcı henüz bir tema seçmemişse geçerlidir; açık/koyu/sistem seçen herkesin seçimi korunur.
     Hava bilgisi hava.js'nin tarayıcıda sakladığı sonuçtan (kc-hava2) okunur; 3 saatten eskiyse dikkate alınmaz. */
  /* Karda koyu tema: 14 Aralık 2026'da kapatıldı, 16 Aralık 2026'da geri açıldı. Kapatmak için KAR_TEMASI = false. */
  var KAR_TEMASI = true;
  /* Tema seçmemiş kişide açılış teması. 23 Aralık 2026: yeni "sahne" tasarımıyla koyu oldu (önceden açık). */
  var VARSAYILAN = "koyu";
  function karVar() {
    if (!KAR_TEMASI) return false;
    try {
      var h = JSON.parse(oku("kc-hava2"));
      if (!h || Date.now() - h.t > 3 * 3600 * 1000) return false;
      return [71, 73, 75, 77, 85, 86].indexOf(h.kod) !== -1 || h.kar > 0 || h.son6 > 0 || (h.yagis > 0 && h.sicaklik <= 1);
    } catch (e) { return false; }
  }
  /* KARDA HERKESE KOYU (site sahibinin kararı, 8 Aralık 2026): kar yağarken herkes koyu temayla açar, daha önce
     açık seçmiş olanlar da. Kişinin kendi seçimi (kc-tema) silinmez; kar bitince herkes eski seçimine döner.
     Kar sürerken düğmeye basan kişinin seçimi ayrı tutulur (kc-tema-kar) ve kar bitince unutulur.
     Kapatmak için KARDA_HERKESE_KOYU = false: o zaman yalnızca tema seçmemiş kişiler karda koyu görür. */
  var KARDA_HERKESE_KOYU = true;
  function gecerli(t) { return t === "koyu" || t === "sistem" || t === "acik"; }
  function tercih() {
    var t = oku("kc-tema"), kar = karVar();
    if (KARDA_HERKESE_KOYU) {
      var k = oku("kc-tema-kar");
      if (kar) return gecerli(k) ? k : "koyu";
      if (k) yaz("kc-tema-kar", null);
    }
    return gecerli(t) ? t : VARSAYILAN;
  }
  function dugmeler() {
    var t = tercih();
    var b = document.querySelectorAll("[data-tema-sec]");
    for (var i = 0; i < b.length; i++) {
      var secili = b[i].getAttribute("data-tema-sec") === t;
      b[i].classList.toggle("aktif", secili); b[i].setAttribute("aria-pressed", secili ? "true" : "false");
    }
  }
  function uygula() {
    var t = tercih(), koyu = t === "koyu" || (t === "sistem" && !!(mq && mq.matches));
    kok.setAttribute("data-tema", koyu ? "koyu" : "acik");
    var kr = ozelGun || (renkOku() && RENKLER.filter(function (x) { return x.id === renkOku(); })[0]);
    if (meta) meta.setAttribute("content", kr ? (koyu ? kr.zk : kr.z)[0] : koyu ? "#05080f" : ilkRenk);
    try {   // Android uygulamasında durum çubuğu
      var SB = window.Capacitor && Capacitor.Plugins && Capacitor.Plugins.StatusBar;
      if (SB) { SB.setStyle({ style: koyu ? "DARK" : "LIGHT" }); SB.setBackgroundColor({ color: koyu ? "#05080f" : "#eceff6" }); }
    } catch (e) {}
    dugmeler();
  }
  window.kcTema = { ayarla: function (t) { yaz(KARDA_HERKESE_KOYU && karVar() ? "kc-tema-kar" : "kc-tema", t); uygula(); }, tercih: tercih };
  uygula();
  if (mq) { if (mq.addEventListener) mq.addEventListener("change", uygula); else if (mq.addListener) mq.addListener(uygula); }
  addEventListener("kc-hava", function () { if (KARDA_HERKESE_KOYU || !oku("kc-tema")) uygula(); });   // hava.js yeni hava bilgisini aldığında

  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest("[data-tema-sec],[data-tema-degistir]");
    if (!b) return;
    if (b.hasAttribute("data-tema-sec")) kcTema.ayarla(b.getAttribute("data-tema-sec"));
    else kcTema.ayarla(kok.getAttribute("data-tema") === "koyu" ? "acik" : "koyu");
  });
  var DUGME = '<button class="tema-dugme" type="button" data-tema-degistir aria-label="Koyu ve açık mod arasında geç">' +
    '<svg class="tema-ay" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>' +
    '<svg class="tema-gunes" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4.5"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg></button>';
  document.addEventListener("DOMContentLoaded", function () {
    renkSecicileriKur();
    // Diğer sayfalarda üst başlığın sağına düğme ekle (ana sayfada düğme sayfanın içinde zaten var)
    var ust = document.querySelector("header.ust, div.ust");
    if (ust && !document.querySelector(".tema-dugme")) {
      var sag = document.createElement("div"); sag.className = "tema-sag";
      if (ust.children.length > 1) sag.appendChild(ust.lastElementChild);
      sag.insertAdjacentHTML("beforeend", DUGME); ust.appendChild(sag);
    }
    dugmeler();
    if (onizleme) {
      var n = document.createElement("div");
      n.className = "tema-onizleme";
      n.innerHTML = 'Koyu mod önizlemesi <a href="?koyu=kapat">kapat</a>';
      document.body.appendChild(n);
    }
  });
})();

/* Telefonda sıkıştırarak yakınlaştırma / çift dokunma ile büyütme kapalı (iOS viewport kuralını yok sayar) */
(function () {
  try {
    ["gesturestart", "gesturechange", "gestureend"].forEach(function (o) { document.addEventListener(o, function (e) { e.preventDefault(); }, { passive: false }); });
    var st = document.createElement("style"); st.textContent = "html,body{touch-action:manipulation;-webkit-text-size-adjust:100%}"; document.head.appendChild(st);
  } catch (e) {}
})();

/* Site güncellenince (yeni service worker devreye girince) açık sayfa bir kez kendini yeniler; eski sürüm ekranda kalmaz.
   Kullanıcı bir kutuya yazı yazıyorsa yenilemez, sayfa bir dahaki açılışta zaten güncel gelir. */
(function () {
  try {
    if (!("serviceWorker" in navigator)) return;
    var ilk = !navigator.serviceWorker.controller, yenilendi = false;
    navigator.serviceWorker.addEventListener("controllerchange", function () {
      if (ilk) { ilk = false; return; }
      if (yenilendi) return;
      var a = document.activeElement;
      if (a && /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName)) return;
      yenilendi = true; location.reload();
    });
    /* Sayfa arka plandan geri gelince yeni sürüm var mı diye bak */
    document.addEventListener("visibilitychange", function () {
      if (document.visibilityState === "visible") navigator.serviceWorker.getRegistration().then(function (r) { if (r) r.update(); }).catch(function () {});
    });
  } catch (e) {}
})();

/* Banlanan hesap: bu cihazda site/uygulama tamamen kapanır.
   Ban, Google hesabı Firestore'daki engelliler listesinde görülünce (yorum.js / yol-arkadasi) "kc-engel" olarak bu cihaza yazılır.
   Yönetici banı kaldırırsa kayıt kendiliğinden silinir: engel ekranı açılınca yorum.js hemen yüklenir (puan kutusunun
   görünmesi beklenmez, çünkü ekran kilitliyken sayfa kaydırılamaz) ve hesabın güncel durumu sorulur. */
(function () {
  function denetimYukle() {
    var ayar = window.FIREBASE_AYAR ? Promise.resolve() : new Promise(function (tamam, olmadi) {
      var s = document.createElement("script"); s.src = "/yunusemredemir051-create/kampuscep/onizleme-not-final-1/firebase-ayar.js?v=2"; s.onload = tamam; s.onerror = olmadi; document.head.appendChild(s);
    });
    return ayar.then(function () { return import("/yunusemredemir051-create/kampuscep/onizleme-not-final-1/yorum.js?v=40"); });
  }
  function yenidenBak(b) {
    var y = document.getElementById("kc-engel-yazi"), son = function (m) { y.textContent = m; b.disabled = false; };
    b.disabled = true; y.textContent = "Kontrol ediliyor…";
    denetimYukle().then(function () { return window.kcEngelBak(); }).then(function (d) {
      if (d === "acik") return;
      son(d === "engelli" ? "Bu hesabın engeli sürüyor." : d === "giris" ? "Kontrol için Google hesabınla giriş yapmalısın." : "Şu an kontrol edilemedi. İnternetini kontrol edip tekrar dene.");
    }).catch(function () { son("Şu an kontrol edilemedi. İnternetini kontrol edip tekrar dene."); });
  }
  function goster() {
    if (document.getElementById("kc-engel")) return;
    var d = document.createElement("div");
    d.id = "kc-engel";
    d.setAttribute("role", "alertdialog");
    d.innerHTML = '<div style="max-width:360px;text-align:center">' +
      '<div style="width:64px;height:64px;margin:0 auto 18px;border-radius:20px;display:grid;place-items:center;background:rgba(220,38,38,.12);color:#dc2626">' +
      '<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M5.6 5.6l12.8 12.8"/></svg></div>' +
      '<h2 style="margin:0 0 8px;font-size:22px;letter-spacing:-.4px">Hesabın engellendi</h2>' +
      '<p style="margin:0 0 18px;line-height:1.6;opacity:.75;font-weight:600;font-size:14.5px">Topluluk kurallarına aykırı paylaşımların nedeniyle KampüsCepte\'yi bu cihazda artık kullanamazsın.</p>' +
      '<button type="button" style="width:100%;min-height:48px;border:0;border-radius:14px;background:#4353ff;color:#fff;font:inherit;font-weight:700;font-size:15px;cursor:pointer">Yeniden kontrol et</button>' +
      '<p id="kc-engel-yazi" role="status" style="margin:10px 0 18px;min-height:20px;font-size:13.5px;font-weight:600"></p>' +
      '<p style="margin:0;font-size:13px;opacity:.6;font-weight:600">Bir hata olduğunu düşünüyorsan:<br><a href="mailto:iletisim@kampuscepte.com.tr?subject=Engel%20itiraz%C4%B1" style="color:inherit">iletisim@kampuscepte.com.tr</a></p></div>';
    d.style.cssText = "position:fixed;inset:0;z-index:2147483647;display:flex;align-items:center;justify-content:center;padding:28px;" +
      "background:var(--zemin,#eceff6);color:var(--yazi,#111);font-family:var(--font,system-ui,sans-serif)";
    (document.body || document.documentElement).appendChild(d);
    var b = d.querySelector("button"); b.onclick = function () { yenidenBak(b); };
    try { document.documentElement.style.overflow = "hidden"; } catch (e) {}
  }
  window.kcEngel = function (var_) {
    try { if (var_) localStorage.setItem("kc-engel", "1"); else localStorage.removeItem("kc-engel"); } catch (e) {}
    if (var_) goster(); else { var x = document.getElementById("kc-engel"); if (x) { x.remove(); document.documentElement.style.overflow = ""; } }
  };
  var var_ = false; try { var_ = localStorage.getItem("kc-engel") === "1"; } catch (e) {}
  if (!var_) return;
  var ac = function () { goster(); denetimYukle().catch(function () {}); };
  if (document.readyState !== "loading") ac(); else document.addEventListener("DOMContentLoaded", ac);
})();
