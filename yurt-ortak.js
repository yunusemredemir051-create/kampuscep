/* Yurt sayfaları ile ana sayfadaki yurt kartının ortak kodu: saat, öğün durumu, manzara, yemek arama, sevdiklerim.
   Deneme: ?saat=18.40 (günün saati), ?gun=2026-12-29 */
(function () {
  "use strict";
  var q = new URLSearchParams(location.search), h = document.documentElement, azalt = matchMedia("(prefers-reduced-motion: reduce)").matches;
  function simdi() {
    var d = new Date(), g = /^(\d{4})-(\d\d)-(\d\d)$/.exec(q.get("gun") || ""), s = /^(\d{1,2})[.:](\d\d)$/.exec(q.get("saat") || "");
    if (g) d.setFullYear(+g[1], g[2] - 1, +g[3]); if (s) d.setHours(+s[1], +s[2], 0, 0); return d;
  }
  var anahtar = function (d) { return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); };
  var haftaSonu = function (d) { return d.getDay() === 0 || d.getDay() === 6; };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  var tarihYaz = function (d) { return d.toLocaleDateString("tr-TR", { day: "numeric", month: "long", weekday: "long" }); };
  var ikon = function (y) { return '<svg class="yh-i" viewBox="0 0 24 24" aria-hidden="true">' + y.split("|").map(function (p) { return '<path d="' + p + '"/>'; }).join("") + "</svg>"; };
  var foto = function (ad, yer) { return window.KC_FOTO ? KC_FOTO.src(KC_FOTO.bul(ad, yer)) : ""; }, ayir = function (y) { return window.KC_FOTO ? KC_FOTO.ayir(y) : [y]; };
  function satir(f, ad, alt, k, simdiki, ek) { return '<button type="button" class="yh-gun" data-k="' + k + '"' + (ek || "") + (simdiki ? ' aria-current="true"' : "") + '><img src="' + f + '" alt=""><span><b>' + esc(ad) + "</b><small>" + alt + "</small></span></button>"; }

  /* günün hangi saati: manzara görselleri gorseller/manzara/<vakit>-dar|genis.webp (yurt sayfasında başta, sayfanın içinde seçilir) */
  function vakit() { var d = simdi(), t = d.getHours() + d.getMinutes() / 60; return t >= 5.5 && t < 9 ? "sabah" : t >= 9 && t < 15.5 ? "gunduz" : t >= 15.5 && t < 18 ? "aksam" : "gece"; }
  if (!h.dataset.vakit) h.dataset.vakit = vakit();

  /* öğün durumu: açık mı, ne kadar kaldı */
  function durum(e) {
    function ciz() {
      var d = simdi(), m = d.getHours() * 60 + d.getMinutes(), kb = haftaSonu(d) ? 750 : 720;
      var x = m < 390 ? ["Kahvaltı 06.30’da", 390 - m] : m < kb ? ["Kahvaltı açık", kb - m, 1] : m < 960 ? ["Akşam yemeği 16.00’da", 960 - m] : m < 1320 ? ["Akşam yemeği açık", 1320 - m, 1] : ["Yarın kahvaltı 06.30’da", 1830 - m];
      var s = Math.floor(x[1] / 60), k = x[1] % 60; e.classList.toggle("acik", !!x[2]);
      e.innerHTML = "<b>" + x[0] + "</b> <span>" + [s ? s + " saat" : "", k || !s ? k + " dakika" : ""].filter(Boolean).join(" ") + (x[2] ? " kaldı" : " sonra") + "</span>";
    }
    ciz(); setInterval(ciz, 20000);
  }

  /* yemek arama ve sevdiklerim (yalnızca bu telefonda saklanır). o: { girdi, liste, yurt(): kimlik, sec(gün, öğün, yer) } */
  var SEV = "kc-sevdigim-yemek", sev = []; try { sev = JSON.parse(localStorage.getItem(SEV) || "[]"); if (!Array.isArray(sev)) sev = []; } catch (e) {}
  var kucuk = function (s) { return String(s).toLocaleLowerCase("tr-TR"); }, KALP = "M12 20S4 15 4 9.300A4.300 4.300 0 0 1 12 7a4.300 4.300 0 0 1 8 2.300C20 15 12 20 12 20z";
  function arama(o) {
    var ara = o.girdi, bul = o.liste;
    /* büyüteç düğmesi arama alanını açar, kapatır (telefonda menüye yer kalsın diye alan başta kapalıdır) */
    function ac(x) { if (!o.dugme) return; o.alan.hidden = !x; o.dugme.setAttribute("aria-expanded", x); if (x) ara.focus(); else { ara.value = ""; bul.innerHTML = ""; } }
    if (o.dugme) o.dugme.onclick = function () { ac(o.alan.hidden); };
    function ciz() {
      var s = kucuk(ara.value.trim()), r = [], bs = anahtar(simdi()), ym = (typeof yurtMenuleri !== "undefined" && yurtMenuleri[o.yurt()]) || {}, evi = typeof uniEviMenuleri !== "undefined" ? uniEviMenuleri : {};
      if (!s && !(document.activeElement === ara && sev.length)) { bul.innerHTML = ""; return; }
      var bak = function (k, liste, ogun, yer) { (liste || []).forEach(function (y) { ayir(y).forEach(function (a) { if (s ? kucuk(a).indexOf(s) >= 0 : sev.indexOf(kucuk(a)) >= 0) r.push([k, a, ogun, yer]); }); }); };
      Array.from(new Set(Object.keys(ym).concat(Object.keys(evi)))).filter(function (k) { return /^\d{4}-\d\d-\d\d$/.test(k) && k >= bs; }).sort().forEach(function (k) { if (ym[k]) { bak(k, ym[k].kahvalti, "Kahvaltı", "yurt"); bak(k, ym[k].aksam, "Akşam yemeği", "yurt"); } bak(k, evi[k], "Üniversite Evi", "unievi"); });
      bul.innerHTML = r.length ? r.slice(0, 8).map(function (x) { return "<li>" + satir(foto(x[1], x[3]), x[1], "<span>" + tarihYaz(new Date(x[0] + "T12:00:00")) + "</span> · <span>" + x[2] + "</span>", x[0], false, ' data-o="' + (x[2] === "Kahvaltı" ? "kahvalti" : "aksam") + '" data-yer="' + x[3] + '"') + '<button type="button" class="yh-kalp" data-ad="' + esc(kucuk(x[1])) + '" aria-pressed="' + (sev.indexOf(kucuk(x[1])) >= 0) + '" aria-label="Sevdiklerime ekle">' + ikon(KALP) + "</button></li>"; }).join("")
        : '<li class="bos">' + (s ? "Yayımlanan menülerde bu yemek yok." : "Sevdiğin yemekler yakında çıkmıyor.") + "</li>";
    }
    ara.addEventListener("input", ciz); ara.addEventListener("focus", ciz);
    document.addEventListener("pointerdown", function (e) { if (!ara.value && !ara.closest("label").contains(e.target) && !bul.contains(e.target)) bul.innerHTML = ""; });
    bul.onclick = function (e) {
      var kalp = e.target.closest(".yh-kalp"), b = e.target.closest("[data-k]");
      if (kalp) { var a = kalp.dataset.ad, i = sev.indexOf(a); if (i < 0) sev.push(a); else sev.splice(i, 1); bul.querySelectorAll(".yh-kalp").forEach(function (x) { x.setAttribute("aria-pressed", sev.indexOf(x.dataset.ad) >= 0); }); try { localStorage.setItem(SEV, JSON.stringify(sev)); } catch (x) {} }
      else if (b) { var k = b.dataset.k, og = b.dataset.o, yer = b.dataset.yer; ara.value = ""; bul.innerHTML = ""; ara.blur(); ac(false); o.sec(k, og, yer); }
    };
  }

  /* ---- karşılamada hafif kar. Kar süsü kaldırılınca hava.js'teki KAR_BIRIKIMI ile birlikte bu da false yapılır ---- */
  var KAR = true;
  function kar(el) {
    if (!KAR || azalt || !el || document.documentElement.classList.contains("ozel-karsiz")) return;
    var c = document.createElement("canvas"), x = c.getContext("2d"), en, boy, o = Math.min(devicePixelRatio || 1, 2), P = [], gor = false, son = 0; el.appendChild(c);
    var olc = function () { en = c.clientWidth; boy = c.clientHeight; c.width = en * o; c.height = boy * o; }; olc(); addEventListener("resize", olc);
    for (var i = 0; i < (en > 900 ? 60 : 26); i++) { var z = Math.random(); P.push([Math.random() * en, Math.random() * boy, z, Math.random() * 7]); }
    function ciz(t) {
      if (!gor || document.hidden) { son = 0; return; } var dt = Math.min(0.05, son ? (t - son) / 1000 : 0.016); son = t; x.setTransform(o, 0, 0, o, 0, 0); x.clearRect(0, 0, en, boy); x.fillStyle = "#fff";
      P.forEach(function (p) { p[3] += dt; p[0] += (Math.sin(p[3] * 0.9) * 9 * p[2] + 5) * dt; p[1] += (14 + p[2] * 32) * dt; if (p[1] > boy) { p[1] = -4; p[0] = Math.random() * en; } if (p[0] > en + 4) p[0] = -4; x.globalAlpha = 0.35 + 0.55 * p[2]; x.beginPath(); x.arc(p[0], p[1], 0.7 + p[2] * p[2] * 2.1, 0, 7); x.fill(); }); requestAnimationFrame(ciz);
    }
    new IntersectionObserver(function (e) { var y = e[0].isIntersecting; if (y && !gor) { gor = y; requestAnimationFrame(ciz); } gor = y; }).observe(c); document.addEventListener("visibilitychange", function () { if (!document.hidden && gor) requestAnimationFrame(ciz); });
  }

  window.KC_YURT = { simdi: simdi, anahtar: anahtar, haftaSonu: haftaSonu, esc: esc, tarihYaz: tarihYaz, ikon: ikon, foto: foto, ayir: ayir, satir: satir, durum: durum, arama: arama, kar: kar };

  /* ---- ana sayfa: yurt kartında durum ve arama; Yurtlar bölümündeki yurt sayfasında manzara ve bina ---- */
  var GECE = ["ahmet-kabakli"], sahne = document.querySelector("#yurt-detay .yh-sahne"), kart = document.querySelector("#ana .yurt-kart");   /* GECE: pencereleri yanan gece görseli olan yurtlar */
  if (sahne) {
    var acildi = false;
    window.KC_YURT.detay = function (id) {
      var v = h.dataset.vakit, g = v === "gece" && GECE.indexOf(id) >= 0, b = document.getElementById("detay-gorsel"), r = sahne.querySelector(".yh-resim");
      b.src = "/gorseller/yurtlar/" + (g ? "gece/" : "") + id + ".webp"; if (g) delete b.dataset.gunduz; else b.dataset.gunduz = "";
      if (acildi) return; acildi = true;
      r.innerHTML = '<picture><source media="(min-width:760px)" srcset="/gorseller/manzara/' + v + '-genis.webp"><img src="/gorseller/manzara/' + v + '-dar.webp" alt=""></picture>'; durum(document.getElementById("detay-durum")); kar(r);
    };
  }
  if (kart) {
    var sec = document.getElementById("ana-yurt"), sira = function () { var d = simdi(), m = d.getHours() * 60 + d.getMinutes(); kart.parentNode.classList.toggle("yurt-once", m < 630 || m >= 990); }; sira(); document.addEventListener("visibilitychange", sira);
    durum(kart.querySelector(".yh-durum"));
    arama({ girdi: document.getElementById("ana-yemek-ara"), liste: document.getElementById("ana-yemek-bul"), dugme: document.getElementById("ana-ara-ac"), alan: kart.querySelector(".yk-ara"), yurt: function () { return sec.value; }, sec: function (k, og, yer) {
      if (yer === "unievi") return uniEviHaftaAc(k);
      if (k === anahtar(simdi())) { var b = document.querySelector('#ana-secici [data-ogun="' + og + '"]'); if (b) b.click(); return; }
      aylikMenuAc(sec.value, og, k);
    } });
  }
})();
