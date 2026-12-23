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

  /* ---------- Renk temaları (takımlar) ----------
     Açık/Koyu moddan bağımsızdır; yalnızca vurgu rengini, açılış afişini ve arka plan ışımasını değiştirir.
     Tercih localStorage "kc-renk": "" (klasik mavi) | turk | gs | fb | bjk | ts | amed | erzincan | elazig | antep
     a = açık modda vurgu, k = koyu modda vurgu, t = açık vurgu zemini (rgb), h = afiş gradyanı, g1/g2 = ışıma rgb */
  var RENKLER = [
    { id: "zumrut", m: "#0b6b4b", ad: "Zümrüt", c: ["#0e9f6e", "#0b6b4b"], a: "#0e9f6e", k: "#34d399", t: "221,243,232", h: "linear-gradient(120deg,#0e9f6e,#0b6b4b)", g1: "14,159,110", g2: "11,107,75" },
    { id: "gunbatimi", m: "#e5484d", ad: "Gün Batımı", c: ["#ff7a45", "#e5484d"], a: "#ee5a2c", k: "#ff9566", t: "255,229,216", h: "linear-gradient(120deg,#ff7a45,#e5484d)", g1: "255,122,69", g2: "229,72,77" },
    { id: "okyanus", m: "#3b82f6", ad: "Okyanus", c: ["#22d3ee", "#3b82f6"], a: "#1d8fd6", k: "#22d3ee", t: "216,240,252", h: "linear-gradient(120deg,#22d3ee,#3b82f6)", g1: "34,211,238", g2: "59,130,246" },
    { id: "lavanta", m: "#6d4ae0", ad: "Lavanta", c: ["#8b5cf6", "#6d4ae0"], a: "#8b5cf6", k: "#b197fc", t: "235,227,255", h: "linear-gradient(120deg,#8b5cf6,#6d4ae0)", g1: "139,92,246", g2: "109,74,224" },
    { id: "turk", m: "#ff8a93",     ad: "Türk",         c: ["#e30a17", "#ffffff"], a: "#d4081a", k: "#ff5a66", t: "255,222,225", h: "linear-gradient(120deg,#e30a17,#b8000f)", g1: "227,10,23", g2: "255,120,120" },
    { id: "",         ad: "Klasik",       c: ["#3b5bfd", "#8d5cf6"], a: "#3b5bfd", k: "#6b84ff", t: "230,235,255", h: "linear-gradient(120deg,#3a63fd,#8d5cf6)", g1: "90,110,255", g2: "255,138,61" },
    { id: "gs", m: "#fdb912",       ad: "Galatasaray",  c: ["#a90432", "#fdb912"], a: "#a90432", k: "#ff5c7d", t: "255,226,232", h: "linear-gradient(120deg,#a90432,#d9182f 55%,#fdb912)", g1: "169,4,50", g2: "253,185,18" },
    { id: "fb", m: "#ffd800",       ad: "Fenerbahçe",   c: ["#12296b", "#ffd800"], a: "#163a93", k: "#ffd800", t: "224,232,255", h: "linear-gradient(120deg,#0c1d55,#1d3fa6 60%,#ffd800)", g1: "29,63,166", g2: "255,216,0" },
    { id: "bjk", m: "#8a8d93",      ad: "Beşiktaş",     c: ["#111111", "#ffffff"], a: "#1b1b1b", k: "#b9bcc4", t: "232,232,234", h: "linear-gradient(120deg,#0b0b0b,#3b3b3d)", g1: "70,70,75", g2: "150,150,155" },
    { id: "ts", m: "#1294de",       ad: "Trabzonspor",  c: ["#7d0f35", "#1294de"], a: "#7d0f35", k: "#ff6f9b", t: "255,226,236", h: "linear-gradient(120deg,#7d0f35,#a02a63 55%,#1294de)", g1: "125,15,53", g2: "18,148,222" },
    { id: "amed", m: "#0f8a3c",     ad: "Amedspor",     c: ["#d3202b", "#0f8a3c"], a: "#c91b27", k: "#ff6a73", t: "255,228,229", h: "linear-gradient(120deg,#c91b27,#e2a817 52%,#0f8a3c)", g1: "201,27,39", g2: "15,138,60" },
    { id: "erzincan", m: "#7a0f13", ad: "Erzincanspor", c: ["#d71920", "#141414"], a: "#d71920", k: "#ff5d63", t: "255,225,226", h: "linear-gradient(120deg,#151515,#7a0f13 55%,#d71920)", g1: "215,25,32", g2: "40,40,40" },
    { id: "elazig", m: "#c25a6f",   ad: "Elazığspor",   c: ["#7a1426", "#ffffff"], a: "#7a1426", k: "#e5718a", t: "250,226,231", h: "linear-gradient(120deg,#5e0f1d,#8f1b33 65%,#c25a6f)", g1: "122,20,38", g2: "200,100,120" },
    { id: "antep", m: "#8c0010",    ad: "Gaziantep FK", c: ["#e1001a", "#111111"], a: "#d4001a", k: "#ff5565", t: "255,225,228", h: "linear-gradient(120deg,#e1001a,#8c0010 60%,#111111)", g1: "225,0,26", g2: "30,30,30" },
    { id: "bursa", m: "#c9a227", ad: "Bursaspor", c: ["#0a7a3a", "#ffffff"], a: "#0a7a3a", k: "#3ddc84", t: "221,243,230", h: "linear-gradient(120deg,#075d2c,#0a7a3a 60%,#e8efe9)", g1: "10,122,58", g2: "180,200,185" },
    { id: "malatya", m: "#111111", ad: "Yeni Malatyaspor", c: ["#f5c400", "#111111"], a: "#a87f00", k: "#ffd21f", t: "255,243,196", h: "linear-gradient(120deg,#111111,#3a3000 55%,#f5c400)", g1: "245,196,0", g2: "40,40,40" },
    { id: "erzurum", m: "#0d2f9c", ad: "Erzurumspor", c: ["#1b4fd8", "#ffffff"], a: "#1b4fd8", k: "#6f9bff", t: "222,232,255", h: "linear-gradient(120deg,#0d2f9c,#1b4fd8 60%,#7fb0ff)", g1: "27,79,216", g2: "170,205,255" },
    { id: "urfa", m: "#0b6b32", ad: "Şanlıurfaspor", c: ["#0b7a3b", "#f2c400"], a: "#0b7a3b", k: "#3ddc84", t: "221,243,230", h: "linear-gradient(120deg,#075d2c,#0b7a3b 55%,#f2c400)", g1: "11,122,59", g2: "242,196,0" },
    { id: "aydin", m: "#e3a91f", ad: "Aydınspor", c: ["#111111", "#e3a91f"], a: "#1b1b1b", k: "#f0b92a", t: "255,240,200", h: "linear-gradient(120deg,#0b0b0b,#2b2410 55%,#e3a91f)", g1: "227,169,31", g2: "40,40,40" },
    { id: "afyon", m: "#5b2aa8", ad: "Afyonspor", c: ["#6a2fc0", "#ffffff"], a: "#6a2fc0", k: "#b38cff", t: "236,226,255", h: "linear-gradient(120deg,#4a1f8f,#6a2fc0 60%,#b38cff)", g1: "106,47,192", g2: "179,140,255" }
  ];
  (function () {
    var css = "";
    RENKLER.forEach(function (r) {
      if (!r.id) return;
      var S = 'html[data-renk="' + r.id + '"]';
      var isik = { bjk: "#5b5f6a", aydin: "#8a6410", malatya: "#8a6900" }[r.id] || r.a;
      css += S + "{--sahne-renk:" + isik + ";--sahne-renk-2:color-mix(in srgb," + isik + " 80%,#fff);--mavi:" + r.a + ";--mor:" + r.a + ";--mor-acik:rgb(" + r.t + ");--mavi-acik:rgb(" + r.t + ");--afis-bg:" + r.h + ";--afis-bg-masaustu:" + r.h + ";--afis-golge:0 18px 40px -20px " + r.a + "}" +
        S + " .isik{background:radial-gradient(520px 380px at 90% 0%,rgba(" + r.g2 + ",.16),transparent 70%),radial-gradient(600px 460px at -5% 25%,rgba(" + r.g1 + ",.17),transparent 70%),var(--zemin)}" +
        S + '[data-tema="koyu"]{--mavi:' + r.k + ";--mor:" + r.k + ";--mor-acik:color-mix(in srgb," + r.k + " 18%,#0c1224);--mavi-acik:color-mix(in srgb," + r.k + " 18%,#0c1224)!important}" +
        S + '[data-tema="koyu"] .isik{background:radial-gradient(520px 380px at 90% 0%,rgba(' + r.g2 + ',.13),transparent 70%),radial-gradient(600px 460px at -5% 25%,rgba(' + r.g1 + ',.2),transparent 70%),var(--zemin)}' +
        S + "{--dolgu:" + ({ zumrut: "#0b7f58", gunbatimi: "#cf4419", okyanus: "#1573ad", lavanta: "#7446ea", bjk: "#3a3d46", aydin: "#8a6410", malatya: "#8a6900", fb: "#1f4fd0", elazig: "#9c1f38", ts: "#a3174a" }[r.id] || r.a) + "}" + S + '[data-tema="koyu"] .btn.ana,' + S + '[data-tema="koyu"] .filtre button.aktif{color:#fff}\n';
    });
    /* seçici düğmeleri (iki renkli yuvarlak) */
    css += ".renk-sec{display:grid;grid-template-columns:repeat(auto-fill,minmax(66px,1fr));gap:8px 6px}" +
      ".renk-dugme{all:unset;box-sizing:border-box;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:5px;padding:7px 2px;border-radius:var(--r-2);font:700 11px/1.2 var(--font,system-ui);color:var(--soluk,#6b7390);text-align:center}" +
      ".renk-dugme i{display:block;width:34px;height:34px;border-radius:50%;border:2px solid var(--cam-guclu,#fff);box-shadow:0 0 0 1px var(--cizgi,#e6e9f4)}" +
      ".renk-dugme.aktif{background:var(--mavi-acik);color:var(--yazi,#141b34)}.renk-dugme.aktif i{box-shadow:0 0 0 2.5px var(--mavi)}" +
      ".renk-dugme i.renk-img{border:0;box-shadow:none;border-radius:0;background:none;width:46px;height:46px}.renk-img img{width:100%;height:100%;object-fit:contain;display:block}" +
      ".renk-dugme:focus-visible{outline:2px solid var(--mavi);outline-offset:1px}";
    stil(css);
  })();
  var TEMA_IMG = { zumrut: 1, lavanta: 1, gunbatimi: 1, okyanus: 1, turk: 1, klasik: 1, gs: 1, fb: 1, bjk: 1, ts: 1, amed: 1, erzincan: 1, elazig: 1, antep: 1, bursa: 1, malatya: 1, erzurum: 1, urfa: 1, aydin: 1, afyon: 1 };
  function renkOku() { var r = oku("kc-renk") || ""; return RENKLER.some(function (x) { return x.id === r; }) ? r : ""; }
  function renkUygula() {
    var r = kok.classList.contains("ozel-renkli") ? "" : renkOku(); /* özel günde seçilen takım teması geçici olarak devre dışı */
    if (r) kok.setAttribute("data-renk", r); else kok.removeAttribute("data-renk");
    var b = document.querySelectorAll("[data-renk-sec]");
    for (var i = 0; i < b.length; i++) {
      var on = b[i].getAttribute("data-renk-sec") === r;
      b[i].classList.toggle("aktif", on);
      if (on && b[i].parentNode) b[i].parentNode.setAttribute("data-aktif-ad", b[i].getAttribute("title") || ""); b[i].setAttribute("aria-pressed", on ? "true" : "false");
    }
    var m = document.querySelector('meta[name="theme-color"]');
    if (m && kok.getAttribute("data-tema") !== "koyu") {
      var cur = RENKLER.filter(function (x) { return x.id === r; })[0];
      m.setAttribute("content", r && cur ? cur.a : "#eceff6");
    }
  }
  function renkSecicileriKur() {
    document.querySelectorAll(".renk-sec").forEach(function (kutu) {
      if (kutu.getAttribute("data-kuruldu")) return;
      kutu.setAttribute("data-kuruldu", "1");
      kutu.innerHTML = RENKLER.map(function (r) {
        return '<button type="button" class="renk-dugme" data-renk-sec="' + r.id + '" aria-pressed="false" title="' + r.ad + '" aria-label="' + r.ad + '">' + ((TEMA_IMG[r.id || "klasik"]) ? '<i class="renk-img"><img src="gorseller/tema/' + (r.id || "klasik") + '.webp" alt="" width="48" height="48" loading="lazy"></i>' : '<i style="background:linear-gradient(135deg,' +
          r.c[0] + ' 0 50%,' + r.c[1] + ' 50% 100%)"></i>') + '<span>' + r.ad + '</span><b class="ayar-tik">✓</b></button>';
      }).join("");
    });
    renkUygula();
  }
  window.kcRenk = { ayarla: function (r) { yaz("kc-renk", r || null); renkUygula(); }, liste: RENKLER, aktif: renkOku, yenile: renkUygula };
  renkUygula();
  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest("[data-renk-sec]");
    if (b) kcRenk.ayarla(b.getAttribute("data-renk-sec"));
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
      K + " .dg-btn," + K + " .dg-ad," + K + " .dg-form textarea," + K + " .yf-ek button",
      "background:var(--kart)"],
    [" .kart:not(.cam)", "box-shadow:var(--golge)"],
    [" .secici button.aktif," + K + " .sekmeler button.aktif," + K + " .gun-sec button.aktif," + K + " .secim button.aktif",
      "background:var(--dolgu);color:var(--vurgu-yazi);box-shadow:none"],
    [" .secici," + K + " .sekmeler," + K + " .gun-sec," + K + " .secim," + K + " .tatil-bilgi div," + K + " .kopru.notr," +
      K + " .sonuc .satirlar div," + K + " .ilan-bilgi span:not(.yesil):not(.dolu)," + K + " .sik .harf," + K + " .btn.soluk," +
      K + " .ozet span," + K + " .rozet.yakinda," + K + " .sekme:hover", "background:rgba(255,255,255,.06)"],
    [" .cubuk," + K + " .ilerleme", "background:rgba(255,255,255,.08)"],
    [" .alt-menu", "background:var(--kart)"],
    [" .filtre button.aktif", "background:var(--dolgu);border-color:var(--dolgu);color:#fff"],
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
    [" .sik:hover:not([disabled])", "border-color:rgba(107,132,255,.6)"],
    [" .kelime", "border-color:rgba(107,132,255,.4)"],
    [" .bosluk-giris", "border-bottom-color:rgba(107,132,255,.5);background:rgba(107,132,255,.1)"],
    [" .kart:not(.cam) p a," + K + " .kart:not(.cam) li a", "color:#93a5ff"],
    [" .kart:not(.cam) .soluk", "color:var(--soluk)"],
    [" a.ikincil", "background:rgba(107,132,255,.16);color:#a3b3ff"],

    /* yorumlar, yemek fotoğrafları, sponsor kartı */
    [" .dg-btn.secili.iyi", "background:rgba(22,182,122,.16);color:#4fd8a4;border-color:rgba(22,182,122,.35)"],
    [" .dg-btn.secili.kotu", "background:rgba(242,85,127,.16);color:#ff8fae;border-color:rgba(242,85,127,.35)"],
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
    if (meta) meta.setAttribute("content", koyu ? "#05080f" : (renkOku() ? (RENKLER.filter(function (x) { return x.id === renkOku(); })[0] || {}).a || ilkRenk : ilkRenk));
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
   Yönetici banı kaldırırsa, kişi giriş yaptığında kayıt kendiliğinden silinir. */
(function () {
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
      '<p style="margin:0;font-size:13px;opacity:.6;font-weight:600">Bir hata olduğunu düşünüyorsan:<br><a href="mailto:iletisim@kampuscepte.com.tr?subject=Engel%20itiraz%C4%B1" style="color:inherit">iletisim@kampuscepte.com.tr</a></p></div>';
    d.style.cssText = "position:fixed;inset:0;z-index:2147483647;display:flex;align-items:center;justify-content:center;padding:28px;" +
      "background:var(--zemin,#eceff6);color:var(--yazi,#111);font-family:var(--font,system-ui,sans-serif)";
    (document.body || document.documentElement).appendChild(d);
    try { document.documentElement.style.overflow = "hidden"; } catch (e) {}
  }
  window.kcEngel = function (var_) {
    try { if (var_) localStorage.setItem("kc-engel", "1"); else localStorage.removeItem("kc-engel"); } catch (e) {}
    if (var_) goster(); else { var x = document.getElementById("kc-engel"); if (x) { x.remove(); document.documentElement.style.overflow = ""; } }
  };
  var var_ = false; try { var_ = localStorage.getItem("kc-engel") === "1"; } catch (e) {}
  if (!var_) return;
  if (document.body) goster(); else document.addEventListener("DOMContentLoaded", goster);
})();
