/* KampüsCepte — akademik takvim sayfası (5. kuşak, 23 Aralık 2026).
   Üstte tek bakışta: bugün, sıradaki sınav ve kalan gün. Altında iki görünüm: Liste ve Ay.
   veri.js içindeki `takvim` dizisini okur; yeni veri tutmaz. Bölüm değişince program.js zamanCiz() çağırır, sayfa yeniden çizilir. */
(function () {
  "use strict";
  var kok = document.getElementById("tk"); if (!kok || typeof takvim === "undefined") return;
  var S = function (d) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + "</svg>"; };
  var TUR = {
    sinav: ["Sınav", S('<path d="M7 3h7l5 5v13H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z"/><path d="M14 3v5h5M9 14.5l2 2 4-4.5"/>')],
    tatil: ["Tatil", S('<circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.4M12 19.1v2.4M4.9 4.9l1.7 1.7M17.4 17.4l1.7 1.7M2.5 12h2.4M19.1 12h2.4M4.9 19.1l1.7-1.7M17.4 6.6l1.7-1.7"/>')],
    kayit: ["Kayıt ve başvuru", S('<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13 7l4 4"/>')],
    donem: ["Dönem", S('<path d="M5 21V4M5 4h12l-2.5 4L17 12H5"/>')]
  };
  var OK = { geri: S('<path d="M15 5l-7 7 7 7"/>'), ileri: S('<path d="M9 5l7 7-7 7"/>') };
  var GUNLER = ["Pzt", "Sal", "Çar", "Per", "Cum", "Cmt", "Paz"];
  var bg = new Date(); bg.setHours(0, 0, 0, 0);
  var gorunum = "liste", tur = "hepsi", gecmis = false, secili = new Date(bg), ay = new Date(bg.getFullYear(), bg.getMonth(), 1);
  var e = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  var bit = function (o) { return T(o.bit || o.bas); }, ayni = function (a, b) { return +a === +b; };

  function kalan(o) { var b = T(o.bas); if (bg >= b && bg <= bit(o)) return "Şu an"; var g = fark(bg, b); return g < 0 ? "Geçti" : g === 1 ? "Yarın" : g + " gün"; }
  function ozet() {
    var ge = takvim.filter(function (o) { return bit(o) >= bg && !/mazeret/i.test(o.ad); });
    var o = ge.find(function (x) { return x.tur === "sinav"; }) || ge[0], d = durumHesapla(), h = "";
    if (o) {
      var b = T(o.bas), g = fark(bg, b), su = bg >= b;
      h = '<p class="tk-ne">' + (su ? "Şu an" : "Sıradaki sınav") + '</p><p class="tk-say">' + (su ? "" : "<b>" + g + "</b> <span>gün</span>") + '</p><p class="tk-ad">' + e(o.ad) + '</p><p class="tk-ta">' + e(aralik(o)) + (o.tahmini ? " · tahmini" : "") + "</p>";
      if (o.tur !== "sinav" && !su) h = h.replace("Sıradaki sınav", "Sıradaki tarih");
    }
    return '<header class="kh kh-takvim"><div class="kh-yazi"><small>' + bg.toLocaleDateString("tr-TR", { day: "numeric", month: "long", weekday: "long" }) + "</small><h1>Takvim</h1>" + h + '</div><img src="/gorseller/sayfa/takvim.webp?v=1" alt="" loading="lazy" width="800" height="819"></header>' +
      '<div class="tk-donem"><div><b>' + e(d.baslik) + "</b>" + (d.konu ? "<span>" + e(d.konu) + "</span><br>" : "") + "<span>" + (d.hafta ? "<span>" + e(d.hafta) + "</span> · " : "") + "<span>" + e(d.alt) + "</span></span></div>" + (d.yuzde !== undefined ? '<i><u style="width:' + d.yuzde + '%"></u></i>' : "") + "</div>";
  }
  function tatilNotu(o) {
    if (o.tur !== "tatil") return "";
    var a = tatilAnaliz(o), t = function (n) { return sayiYaz(n) + " gün"; };
    return '<div class="tk-det"><p><span>Resmî tatil</span><b>' + t(a.resmi) + "</b></p><p><span>Ders yapılmayan gün</span><b>" + t(a.dersKaybi) + "</b></p>" +
      "<em>" + (a.kopru ? "Araya kalan " + a.kopru.gunler + (a.kopru.gunler.indexOf(" ve ") > 0 ? " günlerini" : " gününü") + " de tatil yaparsan, hafta sonuyla birlikte toplam " + sayiYaz(a.kopru.toplam) + " gün tatil olur."
        : a.donemDisi ? (haftaSonu(T(o.bas)) && !o.bit ? "Hafta sonuna denk geliyor; derslere etkisi yok." : "Dersler yokken geliyor; derslere etkisi yok.")
        : "Hafta sonuyla birleşince toplam " + sayiYaz(a.birlesik) + " gün tatil olur.") + "</em></div>";
  }
  function satir(o) {
    var g = bit(o) < bg, b = T(o.bas), k = kalan(o), d = tatilNotu(o);
    var ic = '<span class="tk-ik ' + o.tur + '">' + TUR[o.tur][1] + '</span><span class="tk-or"><b>' + e(o.ad) + "</b><small>" + e(aralik(o)) + (o.tahmini ? " · tahmini" : "") + '</small></span><span class="tk-ka' + (k === "Şu an" || k === "Yarın" ? " v" : "") + '">' + k + "</span>";
    return d ? '<details class="tk-s' + (g ? " g" : "") + '"><summary>' + ic + "</summary>" + d + "</details>" : '<div class="tk-s' + (g ? " g" : "") + '">' + ic + "</div>";
  }
  function liste() {
    var hepsi = takvim.filter(function (o) { return tur === "hepsi" || o.tur === tur; }), ge = hepsi.filter(function (o) { return bit(o) >= bg; }), gc = hepsi.filter(function (o) { return bit(o) < bg; });
    var grupla = function (l) {
      var h = "", son = "";
      l.forEach(function (o) { var a = T(o.bas).toLocaleDateString("tr-TR", { month: "long", year: "numeric" }); if (a !== son) { h += (son ? "</div>" : "") + '<h2 class="tk-ay">' + a + '</h2><div class="tk-kart">'; son = a; } h += satir(o); });
      return h + (son ? "</div>" : "");
    };
    return '<div class="kf" role="group" aria-label="Tarih türü">' + [["hepsi", "Hepsi"], ["sinav", "Sınavlar"], ["tatil", "Tatiller"], ["kayit", "Kayıt"], ["donem", "Dönem"]].map(function (x) { return '<button type="button" data-tur="' + x[0] + '" aria-pressed="' + (x[0] === tur) + '"' + (x[0] === tur ? ' class="aktif"' : "") + ">" + x[1] + "</button>"; }).join("") + "</div>" +
      (grupla(ge) || '<div class="kb"><p>Bu türde yaklaşan tarih yok.</p></div>') +
      (gc.length ? '<button type="button" class="kd ikincil" data-gecmis>' + (gecmis ? "Geçen tarihleri gizle" : "Geçen tarihleri göster") + "</button>" + (gecmis ? grupla(gc.slice().reverse()) : "") : "");
  }
  function ayGor() {
    var bas = null, son = null; takvim.forEach(function (o) { var b = T(o.bas), x = bit(o); if (!bas || b < bas) bas = b; if (!son || x > son) son = x; });
    bas = new Date((bas || bg).getFullYear(), (bas || bg).getMonth(), 1); son = new Date((son || bg).getFullYear(), (son || bg).getMonth(), 1);
    if (ay < bas) ay = bas; if (ay > son) ay = son;
    var ilk = ekle(ay, -((ay.getDay() + 6) % 7)), sg = new Date(ay.getFullYear(), ay.getMonth() + 1, 0), hf = Math.ceil((((ay.getDay() + 6) % 7) + sg.getDate()) / 7);
    var gunun = function (d) { return takvim.filter(function (o) { return T(o.bas) <= d && d <= bit(o); }); };
    var h = '<div class="tk-aykart"><div class="tk-ayust"><h2>' + ay.toLocaleDateString("tr-TR", { month: "long", year: "numeric" }) + '</h2><button type="button" data-ay="-1" aria-label="Önceki ay"' + (+ay <= +bas ? " disabled" : "") + ">" + OK.geri + '</button><button type="button" data-ay="1" aria-label="Sonraki ay"' + (+ay >= +son ? " disabled" : "") + ">" + OK.ileri + '</button></div><div class="tk-iz">' + GUNLER.map(function (g) { return "<span>" + g + "</span>"; }).join("");
    for (var i = 0; i < hf * 7; i++) {
      var d = ekle(ilk, i), ol = gunun(d), t = []; ol.forEach(function (o) { if (t.indexOf(o.tur) < 0) t.push(o.tur); });
      h += '<button type="button" data-gun="' + tarihAnahtar(d) + '" class="' + (d.getMonth() !== ay.getMonth() ? "dis " : "") + (ayni(d, bg) ? "bugun " : "") + (ayni(d, secili) ? "secili" : "") + '" aria-label="' + e(d.toLocaleDateString("tr-TR", { day: "numeric", month: "long" }) + (ol.length ? ": " + ol.map(function (o) { return o.ad; }).join(", ") : "")) + '"><b>' + d.getDate() + "</b><i>" + t.slice(0, 3).map(function (x) { return '<u class="' + x + '"></u>'; }).join("") + "</i></button>";
    }
    var so = gunun(secili);
    return h + '</div><div class="tk-lej">' + Object.keys(TUR).map(function (k) { return '<span><u class="' + k + '"></u>' + (k === "kayit" ? "Kayıt" : TUR[k][0]) + "</span>"; }).join("") + '</div></div><h2 class="tk-ay">' + secili.toLocaleDateString("tr-TR", { day: "numeric", month: "long", weekday: "long" }) + '</h2><div class="tk-kart">' + (so.length ? so.map(satir).join("") : '<p class="tk-yok">Bu gün için takvimde kayıt yok.</p>') + "</div>";
  }
  function ciz() {
    kok.innerHTML = ozet() + '<div class="ks" role="group" aria-label="Görünüm"><button type="button" data-gor="liste" aria-pressed="' + (gorunum === "liste") + '"' + (gorunum === "liste" ? ' class="aktif"' : "") + '>Liste</button><button type="button" data-gor="ay" aria-pressed="' + (gorunum === "ay") + '"' + (gorunum === "ay" ? ' class="aktif"' : "") + ">Ay</button></div>" + (gorunum === "liste" ? liste() : ayGor());
  }
  kok.addEventListener("click", function (ev) {
    var b = ev.target.closest("button"); if (!b || b.disabled) return; var d = b.dataset;
    if (d.gor) gorunum = d.gor; else if (d.tur) tur = d.tur; else if ("gecmis" in d) gecmis = !gecmis; else if (d.ay) ay = new Date(ay.getFullYear(), ay.getMonth() + +d.ay, 1);
    else if (d.gun) { secili = T(d.gun); if (secili.getMonth() !== ay.getMonth()) ay = new Date(secili.getFullYear(), secili.getMonth(), 1); } else return;
    ciz();
  });
  window.zamanCiz = ciz; ciz();
})();
