/* Refleks Testi: ekran yeşile dönünce dokun. Beş turun ortalaması alınır; düşük olan iyidir.
   Süre, yeşilin ekrana geldiği kareden dokunuşun zaman damgasına kadar ölçülür. */
(function () {
  "use strict";
  var K = KC_OYUN, B = null, TUR = 5, p, asama, sureler, zaman, bas, yanlis;
  var oyun = K.kur({
    id: "refleks", ad: "Refleks Testi", ters: true, yaz: function (x) { return Math.round(x) + " ms"; },
    anlat: ["Ekran yeşile dönünce hemen dokun.", "Erken dokunursan o tur yeniden başlar.", "Beş turun ortalaması puanındır."],
    basla: basla, dur: function () { clearTimeout(zaman); if (oyun.bolum != null) B.dur(); }, surdur: function () { if (oyun.bolum != null) B.surdur(); else bekle(); }, karsi: karsi, karsiAnlat: "Yeşile önce dokunan turu alır, üç turu alan kazanır.",
    bolum: { gorev: function (n) { return KC_BOLUM.refleks(n).map(B_().gorev); }, basla: function (n) { clearTimeout(zaman); p = null; B_().basla(n); } }
  });
  function B_() { return B || (B = KC_REFLEKS_BOLUM(oyun)); }
  /* karşılıklı: yeşilin ne zaman yanacağını yalnızca sunucu bilir. Süreyi bu telefon ölçer, sunucu imkânsız olanı kabul etmez */
  function karsi(m) {
    var a = "", c, koy = function (cls, b, s) { p.className = "rf " + cls; p.querySelector("b").textContent = b; p.querySelector("small").textContent = s; }; clearTimeout(zaman);
    oyun.alan.innerHTML = '<button type="button" class="rf"><span class="rf-h"></span><b></b><small></small></button>'; oyun.alt.innerHTML = '<p class="kr-n">Üç turu alan kazanır</p>'; p = oyun.alan.firstChild; koy("bekle", "Bekle", "Yeşil olunca dokun"); a = m.s.tur ? "ara" : "";
    p.addEventListener("pointerdown", dokun); m.dokun = function (e) {
      if (a === "bekle") { a = "ara"; m.yolla({ t: "erken" }); K.ses("hata", "erken"); K.titret(40); koy("erken", "Erken bastın", "Bu tur rakibinin"); }
      else if (a === "yan") { a = "ara"; c = Math.round(Math.max(1, (e.timeStamp > 0 ? e.timeStamp : performance.now()) - bas)); m.yolla({ t: "bas", ms: c }); K.ses("sekme", "isabet"); K.titret(8); koy("sonuc", c + " ms", "Rakibin bekleniyor"); }
    };
    return function (e) {
      if (e.t === "tur") { a = "bekle"; koy("bekle", "Bekle", "Yeşil olunca dokun"); }
      else if (e.t === "yan") { if (a !== "bekle") return; a = "yan"; koy("simdi", "Dokun!", ""); bas = performance.now(); requestAnimationFrame(function (z) { if (a === "yan") bas = z; }); }
      else if (e.t === "tursonu") { a = "ara"; var y = e.ms[m.ben], r = e.ms[1 - m.ben], ben = e.kim === m.ben; koy(e.kim < 0 ? "bekle" : ben ? "sonuc" : "erken", e.kim < 0 ? "Berabere" : ben ? "Bu tur senin" : "Bu tur rakibinin", e.erken === m.ben ? "Erken bastın" : e.erken >= 0 ? "Rakibin erken bastı" : ""); if (e.erken < 0) { var s = p.querySelector("small"); s.innerHTML = "<span>Sen</span> <i data-ceviri-yok>" + (y == null ? "–" : +y + " ms") + "</i> · <span>Rakibin</span> <i data-ceviri-yok>" + (r == null ? "–" : +r + " ms") + "</i>"; } if (ben) K.ses("basari"); }
    };
  }
  function basla() {
    sureler = []; yanlis = 0; oyun.alan.innerHTML = '<button type="button" class="rf"><span class="rf-h"></span><b></b><small></small></button>'; oyun.alt.innerHTML = '<ol class="rf-l" dir="ltr" data-ceviri-yok>' + "<li>–</li>".repeat(TUR) + "</ol>"; p = oyun.alan.firstChild;
    p.addEventListener("pointerdown", dokun); bekle();
  }
  function yaz(a, b, c) { asama = a; p.className = "rf " + a; p.querySelector("b").textContent = b; p.querySelector("small").textContent = c; cubuk(); }
  function cubuk() { var o = sureler.length ? sureler.reduce(function (a, b) { return a + b; }, 0) / sureler.length : null; oyun.cubuk([["Tur", Math.min(TUR, sureler.length + 1) + "/" + TUR], ["Ortalama", o == null ? "–" : Math.round(o) + " ms"], ["Rekor", oyun.rekor() == null ? "–" : Math.round(oyun.rekor()) + " ms"]]); }
  function bekle() { clearTimeout(zaman); yaz("bekle", "Bekle", "Yeşil olunca dokun"); zaman = setTimeout(function () { yaz("simdi", "Dokun!", ""); K.titret(0); requestAnimationFrame(function (z) { bas = z; }); bas = performance.now(); }, KC_KURAL.refleks.bekle(oyun.rnd)); }
  function dokun(e) {
    e.preventDefault(); if (!oyun.oynuyor()) return; if (oyun.mac) return oyun.mac.dokun(e);
    if (asama === "bekle") { clearTimeout(zaman); yanlis++; K.ses("hata", "erken"); K.titret(40); yaz("erken", "Erken bastın", "Yeniden denemek için dokun"); return; }
    if (asama === "simdi") {
      var t = Math.max(1, (e.timeStamp > 0 ? e.timeStamp : performance.now()) - bas); sureler.push(t); K.ses("sekme", "isabet"); K.titret(8);
      var li = oyun.alt.querySelectorAll("li"), en = Math.min.apply(null, sureler); sureler.forEach(function (x, i) { li[i].textContent = Math.round(x); li[i].className = x === en ? "en" : "ok"; });
      if (sureler.length === TUR) { yaz("sonuc", Math.round(t) + " ms", ""); var o = sureler.reduce(function (a, b) { return a + b; }, 0) / TUR; oyun.bitir({ puan: Math.round(o), kayit: { s: sureler }, baslik: o < 230 ? "Şimşek gibisin" : o < 300 ? "Hızlısın" : o < 400 ? "Fena değil" : "Biraz uykulusun", satirlar: [["En hızlı", Math.round(en) + " ms"], ["Erken basış", yanlis]], bekle: 700 }); }
      else yaz("sonuc", Math.round(t) + " ms", "Sıradaki tur için dokun"); return;
    }
    if (asama === "sonuc" || asama === "erken") bekle();
  }
  addEventListener("keydown", function (e) { if ((e.key === " " || e.key === "Enter") && oyun.bolum == null && oyun.oynuyor() && p) dokun(e); });
})();
