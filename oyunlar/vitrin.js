/* Oyunlar sayfasının vitrini: kapaklar yay biçiminde döner, ortadaki oyun öne çıkar.
   Kartlar alttaki düz listeden (.og-l) kurulur; yeni oyun yalnızca listeye eklenir. Zayıf telefonda ve hareketi azaltmayı seçen
   kişide üç boyut kurulmaz, kapaklar yana kaydırılır (.duz). */
(function () {
  "use strict";
  var kok = document.querySelector(".vt"); if (!kok) return;
  var satir = [].slice.call(document.querySelectorAll(".og-l [data-o]")), n = satir.length, ray = kok.querySelector(".vt-ray");
  ray.innerHTML = satir.map(function (s, i) { return '<a class="vt-k" href="' + s.getAttribute("href") + '" data-i="' + i + '" tabindex="-1" draggable="false"><img src="' + s.querySelector("img").getAttribute("src") + '" alt="" width="520" height="780" draggable="false"' + (i > 1 && i < n - 1 ? ' loading="lazy"' : "") + "></a>"; }).join("");
  var kart = [].slice.call(ray.children), ad = kok.querySelector("h2"), alt = kok.querySelector(".vt-p"), oyna = kok.querySelector(".vt-oyna"), orta = -1;
  var az = matchMedia("(prefers-reduced-motion: reduce)").matches, duz = az || (navigator.hardwareConcurrency || 8) <= 2 || (navigator.deviceMemory || 8) <= 2 || /[?&]duz/.test(location.search);
  function sec(i, sessiz) {
    if (i === orta) return; orta = i; var s = satir[i];
    ad.textContent = s.querySelector("b").textContent; alt.textContent = s.querySelector("p").textContent; oyna.href = s.getAttribute("href");
    kart.forEach(function (k, j) { k.classList.toggle("on", j === i); }); if (!sessiz && window.KC_SES) KC_SES.cal("tik");
  }
  /* dil.js listeyi sonradan çevirirse başlık da yenilenir */
  new MutationObserver(function () { var i = orta; if (i < 0) return; orta = -1; sec(i, true); }).observe(document.querySelector(".og-l"), { subtree: true, characterData: true, childList: true });

  if (duz) {
    kok.classList.add("duz"); var bek;
    ray.addEventListener("scroll", function () { clearTimeout(bek); bek = setTimeout(function () {
      var m = ray.getBoundingClientRect(), x = m.left + m.width / 2, en = 0, uz = 1e9; kart.forEach(function (k, j) { var r = k.getBoundingClientRect(), u = Math.abs(r.left + r.width / 2 - x); if (u < uz) { uz = u; en = j; } }); sec(en, true); }, 60); }, { passive: true });
    kok.querySelectorAll("[data-yon]").forEach(function (b) { b.onclick = function () { var j = Math.max(0, Math.min(n - 1, orta + +b.dataset.yon)); kart[j].scrollIntoView({ inline: "center", block: "nearest", behavior: az ? "auto" : "smooth" }); }; });
    sec(0, true); return;
  }

  var yer = -1.4, hedef = 0, hiz = 0, kare = 0, tut = null, W, R, ACI = 32;
  function olc() { W = kart[0].offsetWidth; R = W * 1.62; ciz(); }
  function fark(i, p) { var d = (i - p) % n; if (d < -n / 2) d += n; if (d > n / 2) d -= n; return d; }
  function ciz() {
    kart.forEach(function (k, i) {
      var d = fark(i, yer), u = Math.abs(d);
      if (u > 2.6) { if (k.style.visibility !== "hidden") k.style.visibility = "hidden"; return; }
      k.style.visibility = "visible"; k.style.zIndex = 20 - Math.round(u * 4);
      k.style.transform = "translateZ(" + (-R).toFixed(1) + "px) rotateY(" + (d * ACI).toFixed(2) + "deg) translateZ(" + R.toFixed(1) + "px) scale(" + (1 - Math.min(u, 1) * .1).toFixed(3) + ")";
      k.style.opacity = u > 1.7 ? Math.max(0, (2.6 - u) / .9).toFixed(3) : 1; k.style.setProperty("--k", Math.min(.62, u * .42).toFixed(3));
    });
    sec(((Math.round(yer) % n) + n) % n, !tut && kare < 40);
  }
  var son = 0;
  function dongu(z) {
    var dt = Math.min(.034, (z - (son || z)) / 1000 || .016); son = z; kare++;
    if (!tut) { hiz += ((hedef - yer) * 95 - hiz * 17) * dt; yer += hiz * dt; if (Math.abs(hedef - yer) < .0008 && Math.abs(hiz) < .004) { yer = hedef; hiz = 0; ciz(); son = 0; calis = false; return; } }
    ciz(); requestAnimationFrame(dongu);
  }
  var calis = false; function kos() { if (!calis) { calis = true; son = 0; requestAnimationFrame(dongu); } }
  function git(d) { hedef = Math.round(hedef) + d; kos(); }
  var rtl = document.documentElement.dir === "rtl" ? -1 : 1;

  ray.addEventListener("pointerdown", function (e) { if (e.button) return; tut = { x: e.clientX, y: yer, t: e.timeStamp, sx: e.clientX, v: 0, oynadi: false, id: e.pointerId }; hiz = 0; });
  addEventListener("pointermove", function (e) {
    if (!tut || e.pointerId !== tut.id) return; var dx = e.clientX - tut.x;
    if (!tut.oynadi) { if (Math.abs(dx) < 7) return; tut.oynadi = true; ray.classList.add("tut"); try { ray.setPointerCapture(e.pointerId); } catch (x) {} kos(); }
    var dt = Math.max(1, e.timeStamp - tut.t); tut.v = tut.v * .6 - (e.clientX - tut.sx) / W / dt * 1000 * .4; tut.sx = e.clientX; tut.t = e.timeStamp; yer = tut.y - dx / (W * 1.05);
  });
  function birak(e) {
    if (!tut || e.pointerId !== tut.id) return; var t = tut; tut = null; ray.classList.remove("tut"); if (!t.oynadi) return;
    if (e.timeStamp - t.t > 90) t.v = 0; hiz = t.v; hedef = Math.round(yer + Math.max(-1.6, Math.min(1.6, t.v * .22))); engel = performance.now(); kos();
  }
  var engel = -999; addEventListener("pointerup", birak); addEventListener("pointercancel", birak);
  ray.addEventListener("click", function (e) {
    var k = e.target.closest(".vt-k"); if (!k) return; if (performance.now() - engel < 350) { e.preventDefault(); return; }
    var d = Math.round(fark(+k.dataset.i, Math.round(hedef))); if (d) { e.preventDefault(); git(d); }
  });
  kok.querySelectorAll("[data-yon]").forEach(function (b) { b.onclick = function () { git(+b.dataset.yon * rtl); }; });
  kok.addEventListener("keydown", function (e) { if (e.key === "ArrowLeft" || e.key === "ArrowRight") { e.preventDefault(); git(e.key === "ArrowRight" ? 1 : -1); } });
  addEventListener("resize", olc); olc(); kos();
})();
