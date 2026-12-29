/* KampüsCepte — gelecek günlerin menüsü.
   Kural: seçilen günün ve öğünün BÜTÜN yemekleri tek telefon ekranına sığar, aşağı kaydırma yoktur.
   Satır yüksekliği yemek sayısına göre kendiliğinden küçülür. Günler yana kaydırarak ya da üstteki gün şeridinden değişir.
   Pencere kabuğu index.html'deki #aylik-modal'dır; kapatma ve geri tuşu ana.js / index.html'deki eski yolla çalışır. */
(function () {
  "use strict";
  var K_GUN = ["Paz", "Pzt", "Sal", "Çar", "Per", "Cum", "Cmt"];
  var govde = document.getElementById("aylik-modal-icerik"), baslik = document.getElementById("aylik-modal-baslik"), alt = document.getElementById("aylik-modal-alt"), modal = document.getElementById("aylik-modal");
  if (!govde || !modal) return;
  var tirnak = function (s) { return String(s).replace(/"/g, "&quot;"); };

  function yemekler(liste, kaynak) {
    return liste.map(function (y) {
      var p = window.KC_FOTO ? KC_FOTO.ayir(y) : [y], r = [];
      if (window.KC_FOTO) p.forEach(function (x) { (KC_FOTO.hepsi(x, kaynak) || []).forEach(function (f) { r.push([x, f]); }); });
      var im = r.slice(0, 2).map(function (x) { return '<img src="' + KC_FOTO.src(x[1]) + '" alt=""' + (KC_FOTO.gercekMi(x[1]) ? ' data-buyut="' + x[1] + '" data-ad="' + tirnak(x[0]) + '"' : "") + ">"; }).join("");
      return '<li><span class="gm-im n' + Math.min(r.length, 2) + '">' + im + '</span><span class="gm-ad">' + p.map(function (x) { return "<span>" + x + "</span>"; }).join(" ") + "</span></li>";
    });
  }
  /* gunler: [{ d: Date, liste: [...], bos: "metin", not: "metin" }] */
  function ciz(gunler, kaynak, ogunler, ogun, ogunSec, ilk) {
    var h = ogunler ? '<div class="gm-ogun" role="group">' + ogunler.map(function (o) { return '<button type="button" data-o="' + o[0] + '"' + (o[0] === ogun ? ' class="aktif" aria-pressed="true"' : ' aria-pressed="false"') + ">" + o[1] + "</button>"; }).join("") + "</div>" : "";
    h += '<div class="gm-gunler">' + gunler.map(function (g, i) { var f = fark(bugun, g.d); return '<button type="button" data-i="' + i + '"><small>' + (f === 0 ? "Bugün" : f === 1 ? "Yarın" : K_GUN[g.d.getDay()]) + "</small><b>" + g.d.getDate() + "</b></button>"; }).join("") + "</div>";
    h += '<div class="gm-iz" tabindex="0">' + gunler.map(function (g) {
      var y = g.liste && g.liste.length ? yemekler(g.liste, kaynak) : null;
      return '<section class="gm-sayfa"><h4>' + g.d.toLocaleDateString("tr-TR", { day: "numeric", month: "long", weekday: "long" }) + "</h4>" +
        (y ? '<ul style="--n:' + y.length + '">' + y.join("") + "</ul>" : '<div class="gm-bos">' + g.bos + "</div>") + (g.not ? '<p class="gm-not">' + g.not + "</p>" : "") + "</section>";
    }).join("") + "</div>";
    govde.className = "modal-icerik gm"; govde.innerHTML = h;
    var iz = govde.querySelector(".gm-iz"), serit = govde.querySelector(".gm-gunler"), dg = [].slice.call(serit.children), akt = -1, n = gunler.length;
    var yon = function () { return getComputedStyle(iz).direction === "rtl" ? -1 : 1; };
    function guncelle() {
      var i = Math.max(0, Math.min(n - 1, Math.round(Math.abs(iz.scrollLeft) / (iz.clientWidth || 1)))); if (i === akt) return; akt = i;
      dg.forEach(function (b, j) { b.classList.toggle("aktif", j === i); b.setAttribute("aria-pressed", j === i); });
      serit.scrollTo({ left: dg[i].offsetLeft - serit.clientWidth / 2 + dg[i].clientWidth / 2, behavior: "smooth" });
    }
    function git(i, yumusak) { i = Math.max(0, Math.min(n - 1, i)); iz.scrollTo({ left: yon() * i * iz.clientWidth, behavior: yumusak ? "smooth" : "auto" }); }
    dg.forEach(function (b) { b.onclick = function () { git(+b.dataset.i, Math.abs(+b.dataset.i - akt) < 3); }; });
    iz.addEventListener("scroll", guncelle, { passive: true });
    iz.onkeydown = function (e) { if (e.key === "ArrowRight") git(akt + yon(), true); if (e.key === "ArrowLeft") git(akt - yon(), true); };
    govde.querySelectorAll(".gm-ogun button").forEach(function (b) { b.onclick = function () { ogunSec(b.dataset.o, akt); }; });
    git(ilk || 0); guncelle(); requestAnimationFrame(function () { git(ilk || 0); guncelle(); });
  }
  function bosYaz(m) { govde.className = "modal-icerik gm"; govde.innerHTML = '<div class="gm-bos">' + m + "</div>"; }
  function ac() { modal.classList.add("aktif"); document.body.style.overflow = "hidden"; }

  window.aylikMenuAc = function (yurtId, secOgun, ilkGun) {
    if (window.KC_SES) KC_SES.cal("menu");
    var y = yurtlar.find(function (x) { return x.id === yurtId; }), ym = yurtMenuleri[yurtId], bs = tarihAnahtar(bugun);
    baslik.textContent = y ? y.ad : "Yurt"; alt.textContent = "Gelecek günlerin menüsü"; ac();
    if (!ym) return bosYaz("Bu yurdun menüsü henüz eklenmedi.");
    var t = Object.keys(ym).filter(function (k) { return /^\d{4}-\d{2}-\d{2}$/.test(k) && k > bs; }).sort();
    if (!t.length) return bosYaz("Bu ay için kalan başka menü bulunmuyor.");
    (function yaz(o, i) {
      ciz(t.map(function (k) { return { d: T(k), liste: ym[k][o], bos: "Bu öğünün menüsü henüz eklenmedi.", not: o === "aksam" ? ym[k].aksamNotu : "" }; }), "yurt", [["kahvalti", "Kahvaltı"], ["aksam", "Akşam yemeği"]], o, yaz, i);
    })(secOgun === "kahvalti" ? "kahvalti" : "aksam", Math.max(0, t.indexOf(ilkGun)));
  };
  window.uniEviHaftaAc = function (ilkGun) {
    var bs = tarihAnahtar(bugun), kapali = typeof uniEviKapali !== "undefined" ? uniEviKapali : {};
    baslik.textContent = "Üniversite Evi"; alt.textContent = "Öğle yemeği menüsü"; ac();
    var t = Array.from(new Set(Object.keys(uniEviMenuleri).concat(Object.keys(kapali)))).filter(function (k) { return /^\d{4}-\d{2}-\d{2}$/.test(k) && k >= bs; }).sort();
    if (!t.length) return bosYaz("Bu hafta için menü henüz yayımlanmadı.");
    ciz(t.map(function (k) { return { d: T(k), liste: uniEviMenuleri[k], bos: "Yemekhane kapalı" + (kapali[k] ? " · " + kapali[k] : "") }; }), "unievi", null, "", null, Math.max(0, t.indexOf(ilkGun)));
  };
})();
