/* KampüsCepte — ana sayfanın düzeni (index.html #ana).
   Bölümlerin sırasını ve gizlenenleri bu cihazda tutar ("kc-ana-duzen": { sira: [...], gizli: [...] }), "Ana sayfayı düzenle" penceresini açar.
   Bilgisayarda kartları iki sütuna, aralarında boşluk kalmayacak biçimde dizer: her kart kendi yüksekliği kadar 1 piksellik satır kaplar.
   Afiş, kısayollar ve maç skorları hep üstte, reklam alanı hep en alttadır. */
(function () {
  "use strict";
  var ana = document.getElementById("ana"); if (!ana) return;
  var ONCE = ["menu", "devam", "donem", "arac", "oyun", "haber", "rehber"];
  var AD = { menu: "Yemek menüleri", devam: "Kaldığın ders notu", donem: "Dönem, sınav ve ders programı", arac: "Araçlar", oyun: "Oyunlar", haber: "Kampüsten haberler", rehber: "Öğrenci Rehberi" };
  var SEC = { menu: ".menu-grid", devam: "#ad-devam", donem: "#kc-program, #kc-vize, #ana-durum", arac: "#ad-arac", oyun: ".kc-oyun", haber: ".kc-haber", rehber: ".kc-rehber" };
  var GENIS = { haber: 1, rehber: 1 };
  var S = function (d) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + "</svg>"; };
  var ogeler = function (k) { return [].filter.call(ana.querySelectorAll(SEC[k]), function (x) { return x.parentNode === ana; }); };

  var D = { sira: ONCE.slice(), gizli: [] };
  try {
    var k = JSON.parse(localStorage.getItem("kc-ana-duzen")) || {}, bilinen = function (l) { return (Array.isArray(l) ? l : []).filter(function (x, i, t) { return ONCE.indexOf(x) >= 0 && t.indexOf(x) === i; }); };
    var s = bilinen(k.sira); ONCE.forEach(function (x) { if (s.indexOf(x) < 0) s.push(x); });   /* sonradan eklenen bölüm sona gelir */
    D = { sira: s, gizli: bilinen(k.gizli) };
  } catch (e) {}
  function yaz() { try { localStorage.setItem("kc-ana-duzen", JSON.stringify(D)); } catch (e) {} }

  /* ---- içerik: kaldığın ders notu ve en çok kullanılan araçlar ---- */
  function doldur() {
    var d = document.getElementById("ad-devam"), h = window.KC_DEVAM ? KC_DEVAM() : ""; if (d.innerHTML !== h) d.innerHTML = h; d.hidden = !h;
    if (window.KC_ARACLAR) document.getElementById("ad-arac-l").innerHTML = KC_ARACLAR.kisa(3);
  }
  document.getElementById("ad-arac-l").addEventListener("click", function (e) { var b = e.target.closest("[data-arac]"); if (b) { sayfaAc("araclar"); KC_ARACLAR.ac(b.dataset.arac); } });

  /* ---- bilgisayarda iki sütun ---- */
  var mq = matchMedia("(min-width: 960px)"), gorulen = [], ro = window.ResizeObserver ? new ResizeObserver(function () { diz(); }) : null, imza = "";
  function kartlar() {
    var l = [];
    D.sira.forEach(function (k) { ogeler(k).forEach(function (x) { if (k === "menu") [].forEach.call(x.children, function (y, i) { l.push([y, i ? 1 : 2]); }); else l.push([x, GENIS[k] ? 0 : 3]); }); });
    return l;
  }
  function boy(x) { if (!x.offsetHeight) return 0; var c = getComputedStyle(x); return Math.ceil(x.getBoundingClientRect().height + parseFloat(c.marginTop) + parseFloat(c.marginBottom)); }
  function diz() {
    var iki = ro && mq.matches && document.documentElement.classList.contains("web"), hepsi = kartlar(), sabit = [].filter.call(ana.children, function (x) { return !x.classList.contains("menu-grid") && !hepsi.some(function (y) { return y[0] === x; }); });
    ana.classList.toggle("ad-iki", !!iki);
    if (!iki) { hepsi.map(function (x) { return x[0]; }).concat(sabit).forEach(function (x) { x.style.gridRow = x.style.gridColumn = ""; }); imza = ""; return; }
    if (!ana.offsetHeight) return;
    var b = hepsi.map(function (x) { return boy(x[0]); });
    /* Sütun yalnızca hangi kartların göründüğü ya da sıraları değişince yeniden seçilir: okurken kart yer değiştirmesin */
    var yeni = hepsi.map(function (x, i) { return b[i] ? x[0].id || x[0].className : "-"; }).join("|"), ayni = yeni === imza, h = [0, 0, 0]; imza = yeni;
    hepsi.forEach(function (x, i) {
      var e = x[0], t = x[1], n = b[i];
      if (!ayni) {
        if (t === 0) { h[1] = h[2] = Math.max(h[1], h[2]) + n; e.style.gridColumn = "1 / -1"; }
        else { var c = t === 3 ? (h[1] <= h[2] ? 1 : 2) : t; h[c] += n; e.style.gridColumn = String(c); }
      }
      e.style.gridRow = n ? "auto / span " + n : "";
    });
    sabit.forEach(function (x) { var n = boy(x); x.style.gridColumn = "1 / -1"; x.style.gridRow = n ? "auto / span " + n : ""; });
  }
  function uygula() {
    D.sira.forEach(function (k, i) { ogeler(k).forEach(function (x) { x.style.setProperty("--ad-s", 10 + i); x.classList.add("ad-oge"); x.classList.toggle("ad-yok", D.gizli.indexOf(k) >= 0); }); });
    if (ro) [].concat.apply([], [].map.call(ana.children, function (x) { return x.classList.contains("menu-grid") ? [].slice.call(x.children) : [x]; })).forEach(function (x) { if (gorulen.indexOf(x) < 0) { gorulen.push(x); ro.observe(x); } });
    diz();
  }

  /* ---- düzenleme penceresi ---- */
  var p = null, eski = null;
  function kapat() { if (!p) return; p.remove(); p = null; document.body.style.overflow = ""; removeEventListener("keydown", tus, true); try { eski && eski.focus({ preventScroll: true }); } catch (e) {} }
  function tus(e) {
    if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); return kapat(); }
    if (e.key !== "Tab") return;
    var l = p.querySelectorAll("button:not(:disabled)"), i = [].indexOf.call(l, document.activeElement);
    if (i < 0 || (e.shiftKey ? i === 0 : i === l.length - 1)) { e.preventDefault(); l[e.shiftKey ? l.length - 1 : 0].focus(); }
  }
  function ciz(odak) {
    p.querySelector(".ad-l").innerHTML = D.sira.map(function (k, i) {
      var acik = D.gizli.indexOf(k) < 0;
      return '<li class="ad-s' + (acik ? "" : " kapali") + '" data-k="' + k + '"><b id="ad-' + k + '">' + AD[k] + '</b><button type="button" data-i="yukari" aria-label="Yukarı taşı" aria-describedby="ad-' + k + '"' + (i ? "" : " disabled") + ">" + S('<path d="M6 15l6-6 6 6"/>') + '</button><button type="button" data-i="asagi" aria-label="Aşağı taşı" aria-describedby="ad-' + k + '"' + (i < D.sira.length - 1 ? "" : " disabled") + ">" + S('<path d="M6 9l6 6 6-6"/>') + '</button><button type="button" class="ad-a" role="switch" data-i="goster" aria-checked="' + acik + '" aria-labelledby="ad-' + k + '"><i></i></button></li>';
    }).join("");
    if (!odak) return;
    var s = p.querySelector('[data-k="' + odak[0] + '"]'), b = s.querySelector('[data-i="' + odak[1] + '"]'); (b.disabled ? s.querySelector("button:not(:disabled)") : b).focus();
  }
  function ac() {
    kapat(); eski = document.activeElement;
    p = document.createElement("div"); p.className = "sc-perde ad-perde";
    p.innerHTML = '<div class="sc" role="dialog" aria-modal="true" aria-labelledby="ad-b"><div class="sc-ust"><h3 id="ad-b">Ana sayfayı düzenle</h3><button type="button" class="sc-x" aria-label="Kapat">' + S('<path d="M6 6l12 12M18 6L6 18"/>') + '</button></div><div class="ad-ic"><p>Bölümleri istediğin sıraya koy, kullanmadığını kapat.</p><ul class="ad-l"></ul><button type="button" class="kd" data-i="tamam">Tamam</button><button type="button" class="kd ikincil" data-i="ilk">İlk düzene dön</button></div></div>';
    document.body.appendChild(p); document.body.style.overflow = "hidden"; ciz();
    p.addEventListener("click", function (e) {
      if (e.target === p || e.target.closest(".sc-x")) return kapat();
      var b = e.target.closest("[data-i]"); if (!b) return; var i = b.dataset.i, s = b.closest("[data-k]"), k = s && s.dataset.k, n = D.sira.indexOf(k);
      if (i === "tamam") return kapat();
      if (i === "ilk") D = { sira: ONCE.slice(), gizli: [] };
      else if (i === "goster") D.gizli = D.gizli.indexOf(k) >= 0 ? D.gizli.filter(function (x) { return x !== k; }) : D.gizli.concat(k);
      else { D.sira.splice(n, 1); D.sira.splice(n + (i === "yukari" ? -1 : 1), 0, k); }
      yaz(); uygula(); ciz(k && [k, i]);
    });
    addEventListener("keydown", tus, true); p.querySelector(".sc-x").focus({ preventScroll: true });
  }
  document.getElementById("ad-duzenle").addEventListener("click", ac);
  window.KC_ANASAYFA = { ac: ac, kapat: kapat, acik: function () { return !!p; } };

  document.documentElement.classList.remove("ana-bekle");   /* index.html: menü dolana kadar bekletilen bölümler açılır */
  doldur(); uygula();
  document.addEventListener("DOMContentLoaded", function () { doldur(); imza = ""; diz(); });    /* notlar.js ve araclar.js bu dosyadan sonra gelir; kartlar dolunca sütunlar bir kez daha seçilir */
  mq.addEventListener ? mq.addEventListener("change", diz) : mq.addListener(diz);
  new MutationObserver(uygula).observe(ana, { childList: true });                               /* ders programı, sınav ve skor kartı sonradan gelir */
  new MutationObserver(function () { if (ana.classList.contains("aktif") && !ana._ad) doldur(); ana._ad = ana.classList.contains("aktif"); }).observe(ana, { attributes: true, attributeFilter: ["class"] });
  ana._ad = ana.classList.contains("aktif");
  addEventListener("pageshow", function (e) { if (e.persisted) doldur(); });
})();
