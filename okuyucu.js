/* KampüsCepte — site içi PDF okuyucu (ders.html).
   Bu dosya ve PDF kitaplığı (kitaplik/pdf-…, Mozilla pdf.js) yalnızca öğrenci bir not açınca iner; sw.js listelerine eklenmez.
   Telefon yavaşlamasın diye yalnızca ekrandaki sayfa ile komşuları çizilir, uzaktakiler bellekten silinir.
   Kullanım: KC_OKUYUCU.ac({ url, ad, alt, yol, belge, indir, hata, sayfa, geri })  ·  KC_OKUYUCU.kapat()
   Kayıt (yalnızca bu cihazda):  kc-oku:<ders>:<belge> → { s: sayfa, y: sayfanın neresi, n: toplam }   kc-yer:<ders>:<belge> → [yer imi konan sayfalar]   kc-oku-gece → "1" | "0"   kc-oku-z → yakınlık */
(function () {
  "use strict";
  var KITAP = "/yunusemredemir051-create/kampuscep/onizleme-not-final-1/kitaplik/pdf-6.5.438/", kitap = null;
  var S = function (d) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + "</svg>"; };
  var IK = {
    geri: S('<path d="M15 5l-7 7 7 7"/>'), gece: S('<path d="M20 14.5A8.5 8.5 0 0 1 9.500 4 8.500 8.500 0 1 0 20 14.500z"/>'),
    im: S('<path d="M7 4h10a1 1 0 0 1 1 1v15l-6-4-6 4V5a1 1 0 0 1 1-1z"/>'), indir: S('<path d="M12 4v11M7.500 11l4.500 4.500 4.500-4.500M5 20h14"/>'),
    liste: S('<path d="M4 7h16M4 12h16M4 17h10"/>'), arti: S('<path d="M12 6v12M6 12h12"/>'), eksi: S('<path d="M6 12h12"/>'), x: S('<path d="M6 6l12 12M18 6L6 18"/>'),
    uyari: S('<path d="M12 4l9 16H3zM12 10v4M12 17h.01"/>')
  };
  var oku = function (k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } };
  var yaz = function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  var sinirla = function (x, a, b) { return Math.min(b, Math.max(a, x)); };

  var el = null, o = null, doc = null, gorev = null, no = 0;            // no: her açılışta artar; geç kalan işler bununla elenir
  var sayfalar = [], toplam = 0, simdi = 1, z = 1, imler = [], kayitZ = 0, cizZ = 0, eskiOdak = null;
  var $ = function (s) { return el.querySelector(s); };

  function kitapYukle() {
    return kitap || (kitap = import(KITAP + "pdf.min.mjs").then(function (m) { m.GlobalWorkerOptions.workerSrc = KITAP + "pdf.worker.min.mjs"; return m; }, function (e) { kitap = null; throw e; }));
  }

  function kur() {
    el = document.createElement("div"); el.className = "ok"; el.setAttribute("role", "dialog"); el.setAttribute("aria-modal", "true"); el.setAttribute("aria-labelledby", "ok-baslik"); el.hidden = true;
    el.innerHTML = '<header class="ok-ust"><button type="button" class="ok-d ok-geri" data-i="geri" aria-label="Okuyucuyu kapat">' + IK.geri + '</button><div class="ok-ad"><b id="ok-baslik" data-ceviri-yok></b><small></small></div>' +
      '<button type="button" class="ok-d" data-i="gece" aria-label="Gece okuma" aria-pressed="false">' + IK.gece + '</button><button type="button" class="ok-d" data-i="im" aria-label="Bu sayfaya yer imi koy" aria-pressed="false">' + IK.im + '</button><button type="button" class="ok-d" data-i="indir" aria-label="PDF indir">' + IK.indir + '</button></header>' +
      '<div class="ok-govde" tabindex="0" aria-label="Not sayfaları"><div class="ok-sayfalar"></div></div><div class="ok-durum" role="status"></div>' +
      '<footer class="ok-alt"><button type="button" class="ok-d" data-i="liste" aria-label="Yer imlerin" aria-expanded="false">' + IK.liste + '</button><input type="range" min="1" max="1" value="1" aria-label="Sayfaya git"><output data-ceviri-yok></output>' +
      '<button type="button" class="ok-d ok-z" data-i="eksi" aria-label="Uzaklaştır">' + IK.eksi + '</button><button type="button" class="ok-d ok-z" data-i="arti" aria-label="Yakınlaştır">' + IK.arti + "</button></footer>" +
      '<section class="ok-panel" hidden><div class="ok-pb"><h3>Yer imlerin</h3><button type="button" class="ok-d" data-i="liste" aria-label="Kapat">' + IK.x + '</button></div><div class="ok-im"></div><button type="button" class="ok-hata" data-i="hata">' + IK.uyari + "<span>Bu sayfada hata bildir</span></button></section>";
    document.body.appendChild(el);
    el.addEventListener("click", tikla);
    var g = $(".ok-govde"), r = $("input"), bekle = 0;
    g.addEventListener("scroll", function () { if (!bekle) bekle = requestAnimationFrame(function () { bekle = 0; kaydi(); }); }, { passive: true });
    r.addEventListener("input", function () { git(+r.value); });
    g.addEventListener("dblclick", function (e) { var k = g.getBoundingClientRect(); buyut(z > 1.05 ? 1 : 2, e.clientX - k.left, e.clientY - k.top); });
    g.addEventListener("wheel", function (e) { if (!e.ctrlKey) return; e.preventDefault(); var k = g.getBoundingClientRect(); buyut(z * (e.deltaY < 0 ? 1.15 : .87), e.clientX - k.left, e.clientY - k.top); }, { passive: false });
    parmak(g);
    addEventListener("resize", function () { if (acik()) { var s = simdi, y = oran(); olcu(); git(s, y); } });
    document.addEventListener("keydown", tus, true);
    document.addEventListener("visibilitychange", function () { if (acik() && document.hidden) kaydet(); });
  }
  function tus(e) {
    if (!acik() || document.querySelector(".ni-perde")) return;
    if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); if (!$(".ok-panel").hidden) panel(false); else o.geri(); }
    else if (e.key === "+" || e.key === "=") buyut(z * 1.25); else if (e.key === "-") buyut(z / 1.25);
    else if (e.key === "Tab") {                                          // odak okuyucunun dışına çıkmasın
      var l = [].filter.call(el.querySelectorAll("button,input,a[href],[tabindex='0']"), function (x) { return x.offsetParent !== null; }), i = l.indexOf(document.activeElement);
      if (i < 0 || (e.shiftKey ? i === 0 : i === l.length - 1)) { e.preventDefault(); (e.shiftKey ? l[l.length - 1] : l[0]).focus(); }
    }
  }
  function tikla(e) {
    var s = e.target.closest("[data-s]"), b = e.target.closest("[data-i]");
    if (s) { panel(false); git(+s.dataset.s); return; }
    if (!b) return;
    var i = b.dataset.i;
    if (i === "geri") o.geri();
    else if (i === "gece") { var g = !el.classList.contains("gece"); gece(g); try { localStorage.setItem("kc-oku-gece", g ? "1" : "0"); } catch (x) {} }
    else if (i === "im") imKoy(simdi);
    else if (i === "indir") o.indir();
    else if (i === "liste") panel($(".ok-panel").hidden);
    else if (i === "arti") buyut(z * 1.25); else if (i === "eksi") buyut(z / 1.25);
    else if (i === "hata") { panel(false); o.hata(simdi); }
    else if (i === "sil") imKoy(+b.dataset.n);
    else if (i === "yine") yukle();
  }
  function gece(a) { el.classList.toggle("gece", a); $("[data-i=gece]").setAttribute("aria-pressed", a); }
  function panel(a) { $(".ok-panel").hidden = !a; $(".ok-alt [data-i=liste]").setAttribute("aria-expanded", a); if (a) { imCiz(); $(".ok-pb button").focus(); } }

  /* ---------- Yer imleri ---------- */
  function imKoy(s) { if (!toplam) return; var i = imler.indexOf(s); if (i < 0) imler.push(s); else imler.splice(i, 1); imler.sort(function (a, b) { return a - b; }); yaz("kc-yer:" + o.yol + ":" + o.belge, imler); imCiz(); isaret(); }
  function imCiz() {
    $(".ok-im").innerHTML = imler.length ? imler.map(function (s) { return '<div><button type="button" data-s="' + s + '">Sayfa ' + s + '</button><button type="button" class="ok-d" data-i="sil" data-n="' + s + '" aria-label="Yer imini kaldır">' + IK.x + "</button></div>"; }).join("") : "<p>Yukarıdaki şerit simgesine dokununca bulunduğun sayfa buraya eklenir.</p>";
  }
  function isaret() { var v = imler.indexOf(simdi) >= 0, b = $("[data-i=im]"); b.setAttribute("aria-pressed", v); sayfalar.forEach(function (p) { p.el.classList.toggle("imli", imler.indexOf(p.n) >= 0); }); }

  /* ---------- Yerleşim, kaydırma, yakınlaştırma ---------- */
  function olcu() { var g = $(".ok-govde"); el.style.setProperty("--ok-en", Math.min(g.clientWidth, 920) * z + "px"); el.style.setProperty("--ok-z", z); clearTimeout(cizZ); cizZ = setTimeout(ciz, 60); }
  function oran() { var p = sayfalar[simdi - 1]; return p && p.el.offsetHeight ? sinirla(($(".ok-govde").scrollTop - p.el.offsetTop) / p.el.offsetHeight, 0, 1) : 0; }
  function git(s, y) { var p = sayfalar[sinirla(s, 1, toplam) - 1]; if (p) { $(".ok-govde").scrollTop = p.el.offsetTop + (y ? y * p.el.offsetHeight : -8); kaydi(); } }
  function kaydi() {
    if (!toplam) return;
    var g = $(".ok-govde"), orta = g.scrollTop + g.clientHeight * .4, s = 1;
    for (var i = 0; i < toplam; i++) if (sayfalar[i].el.offsetTop <= orta) s = i + 1;
    if (g.scrollTop + g.clientHeight >= g.scrollHeight - 4 && z < 1.05) s = toplam;
    if (s !== simdi) { simdi = s; isaret(); }
    $("input").value = s; $("output").textContent = s + " / " + toplam;
    clearTimeout(cizZ); cizZ = setTimeout(ciz, 60); clearTimeout(kayitZ); kayitZ = setTimeout(kaydet, 500);
  }
  function kaydet() { clearTimeout(kayitZ); if (!toplam || !o) return; yaz("kc-oku:" + o.yol + ":" + o.belge, { s: simdi, y: Math.round(oran() * 100) / 100, n: toplam }); o.sayfa(simdi, toplam); }
  function buyut(yeni, x, y) {
    if (!toplam) return;
    var g = $(".ok-govde"); yeni = sinirla(yeni, 1, 4); if (Math.abs(yeni - z) < .01) return;
    if (x == null) { x = g.clientWidth / 2; y = g.clientHeight / 2; }
    var ic = $(".ok-sayfalar"), a = ic.getBoundingClientRect(), k = g.getBoundingClientRect(), fx = (x + k.left - a.left) / a.width, fy = (y + k.top - a.top) / a.height;
    z = yeni; yaz("kc-oku-z", Math.round(z * 100) / 100); olcu();
    a = ic.getBoundingClientRect(); g.scrollLeft += a.left + fx * a.width - (x + k.left); g.scrollTop += a.top + fy * a.height - (y + k.top); kaydi();
  }
  /* İki parmakla yakınlaştırma: hareket sırasında yalnızca büyütülür, bırakınca keskin çizilir */
  function parmak(g) {
    var b = null, uz = function (t) { return Math.hypot(t[0].clientX - t[1].clientX, t[0].clientY - t[1].clientY); };
    g.addEventListener("touchstart", function (e) {
      if (e.touches.length !== 2 || !toplam) return;
      var t = e.touches, ic = $(".ok-sayfalar"), a = ic.getBoundingClientRect(), k = g.getBoundingClientRect(), x = (t[0].clientX + t[1].clientX) / 2, y = (t[0].clientY + t[1].clientY) / 2;
      b = { d: uz(t), k: 1, x: x - k.left, y: y - k.top, ic: ic }; ic.style.transformOrigin = (x - a.left) + "px " + (y - a.top) + "px";
    }, { passive: true });
    g.addEventListener("touchmove", function (e) { if (!b || e.touches.length !== 2) return; e.preventDefault(); b.k = sinirla(uz(e.touches) / b.d, 1 / z, 4 / z); b.ic.style.transform = "scale(" + b.k + ")"; }, { passive: false });
    var bit = function () { if (!b) return; var x = b; b = null; x.ic.style.transform = ""; buyut(z * x.k, x.x, x.y); };
    g.addEventListener("touchend", bit); g.addEventListener("touchcancel", bit);
  }

  /* ---------- Çizim ---------- */
  function bosalt(p) { if (p.is) { p.is.cancel(); p.is = null; } if (p.t) { p.t.width = p.t.height = 0; p.t.remove(); p.t = null; } p.en = 0; }
  function ciz() {
    if (!doc) return;
    var g = $(".ok-govde"), ust = g.scrollTop - g.clientHeight * .7, alt = g.scrollTop + g.clientHeight * 1.7;
    var yakin = sayfalar.filter(function (p) { var a = p.el.offsetTop, v = a < alt && a + p.el.offsetHeight > ust; if (!v && Math.abs(p.n - simdi) > 2) bosalt(p); return v; });
    yakin.sort(function (a, b) { return Math.abs(a.n - simdi) - Math.abs(b.n - simdi); }).forEach(sayfaCiz);
  }
  function sayfaCiz(p) {
    var en = Math.round(p.el.clientWidth); if (!en || p.en === en) return;
    p.en = en; if (p.is) { p.is.cancel(); p.is = null; }
    var ben = no;
    doc.getPage(p.n).then(function (s) {
      if (ben !== no || p.en !== en) return;
      var v = s.getViewport({ scale: 1 }); p.el.style.aspectRatio = v.width + " / " + v.height;
      var olcek = en / v.width * Math.min(window.devicePixelRatio || 1, 2.5), cok = v.width * v.height * olcek * olcek; if (cok > 9e6) olcek *= Math.sqrt(9e6 / cok);
      v = s.getViewport({ scale: olcek });
      var t = document.createElement("canvas"); t.width = Math.floor(v.width); t.height = Math.floor(v.height); t.setAttribute("role", "img"); t.setAttribute("aria-label", "Sayfa " + p.n);
      p.is = s.render({ canvas: t, viewport: v });
      return p.is.promise.then(function () { if (ben !== no || p.en !== en) { t.width = t.height = 0; return; } p.is = null; if (p.t) { p.t.width = p.t.height = 0; p.t.remove(); } p.t = t; p.el.appendChild(t); });
    }).catch(function (e) { if (e && e.name !== "RenderingCancelledException" && p.en === en) p.en = 0; });
  }

  /* ---------- Açma, yükleme, kapatma ---------- */
  function durum(h) { var d = $(".ok-durum"); d.innerHTML = h; d.hidden = !h; }
  function sayfaKur(n, en, boy) {
    toplam = n; $(".ok-sayfalar").innerHTML = ""; sayfalar = [];
    for (var i = 1; i <= n; i++) { var e = document.createElement("div"); e.className = "ok-s"; e.style.aspectRatio = en + " / " + boy; $(".ok-sayfalar").appendChild(e); sayfalar.push({ n: i, el: e, t: null, is: null, en: 0 }); }
    $("input").max = n; $("input").disabled = n < 2; olcu(); isaret(); durum("");
    var k = oku("kc-oku:" + o.yol + ":" + o.belge); simdi = 0;
    if (k && k.s > 1 || k && k.y) git(k.s, k.y); else { $(".ok-govde").scrollTop = 0; kaydi(); }
    if (z > 1) { var g = $(".ok-govde"); g.scrollLeft = (g.scrollWidth - g.clientWidth) / 2; }
  }
  function yukle() {
    var ben = ++no; toplam = 0; doc = null; durum('<p>Not açılıyor…</p><i class="ok-yol"><u></u></i>');
    /* 204: bilgisayardaki indirme programı (ör. IDM) dosyayı tarayıcıdan önce kapmış demektir */
    var olmadi = function (h) { if (ben !== no) return; durum('<h3>Not açılamadı</h3><p>' + (h && h.status === 204 ? "Bilgisayarındaki indirme programı (örneğin IDM) PDF\'yi kendine aldı. Programın ayarlarında bu siteyi hariç tut ya da PDF\'yi ayrı aç." : "İnternetini kontrol edip yeniden dene ya da PDF\'yi ayrı aç.") + '</p><button type="button" class="kd" data-i="yine">Yeniden dene</button><a class="kd ikincil" target="_blank" rel="noopener">PDF\'yi ayrı aç</a>'); $(".ok-durum a").href = o.url; };
    if (!/\.pdf(\?|$)/i.test(o.url)) {                                  // eski çıkmış soruların bir kısmı görsel
      var r = new Image(); r.onload = function () { if (ben !== no) return; sayfaKur(1, r.naturalWidth, r.naturalHeight); r.alt = "Sayfa 1"; sayfalar[0].el.appendChild(r); }; r.onerror = olmadi; r.src = o.url; return;
    }
    kitapYukle().then(function (m) {
      if (ben !== no) return;
      gorev = m.getDocument({ url: new URL(o.url, location.href).href, disableRange: true, isEvalSupported: false, useWasm: false, standardFontDataUrl: KITAP + "yazitipi/" });
      gorev.onProgress = function (x) { var u = ben === no && $(".ok-yol u"); if (u && x.total) u.style.width = Math.min(100, x.loaded / x.total * 100) + "%"; };
      return gorev.promise.then(function (d) { return d.getPage(1).then(function (s) { if (ben !== no) return; doc = d; var v = s.getViewport({ scale: 1 }); sayfaKur(d.numPages, v.width, v.height); }); });
    }).catch(function (e) { console.warn("Okuyucu", e && e.message); olmadi(e); });
  }
  function acik() { return !!el && !el.hidden; }
  function ac(x) {
    if (!el) kur(); if (acik()) kapat();
    o = x; z = sinirla(+oku("kc-oku-z") || 1, 1, 4); eskiOdak = document.activeElement; imler = oku("kc-yer:" + o.yol + ":" + o.belge) || [];
    $(".ok-ad b").textContent = o.ad; $(".ok-ad small").textContent = o.alt || ""; $("output").textContent = ""; $(".ok-sayfalar").innerHTML = ""; panel(false);
    var g = null; try { g = localStorage.getItem("kc-oku-gece"); } catch (e) {} gece(g ? g === "1" : document.documentElement.getAttribute("data-tema") === "koyu");
    el.hidden = false; document.documentElement.classList.add("ok-acik"); $(".ok-govde").focus({ preventScroll: true }); yukle();
  }
  function kapat() {
    if (!acik()) return; kaydet(); no++; clearTimeout(cizZ); sayfalar.forEach(bosalt); sayfalar = []; toplam = 0; doc = null;
    if (gorev) { gorev.destroy(); gorev = null; } $(".ok-sayfalar").innerHTML = "";
    el.hidden = true; document.documentElement.classList.remove("ok-acik"); try { eskiOdak && eskiOdak.focus({ preventScroll: true }); } catch (e) {}
  }
  window.KC_OKUYUCU = { ac: ac, kapat: kapat, acik: acik };
})();
