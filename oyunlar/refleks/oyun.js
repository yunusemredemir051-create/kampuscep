/* Refleks Testi: ekran yeşile dönünce dokun. Beş turun ortalaması alınır; düşük olan iyidir.
   Süre, yeşilin ekrana geldiği kareden dokunuşun zaman damgasına kadar ölçülür. */
(function () {
  "use strict";
  var K = KC_OYUN, TUR = 5, p, asama, sureler, zaman, bas, yanlis;
  var oyun = K.kur({
    id: "refleks", ad: "Refleks Testi", ters: true, yaz: function (x) { return Math.round(x) + " ms"; },
    anlat: ["Ekran yeşile dönünce hemen dokun.", "Erken dokunursan o tur yeniden başlar.", "Beş turun ortalaması puanındır."],
    basla: basla, dur: function () { clearTimeout(zaman); }, surdur: function () { bekle(); }
  });
  function basla() {
    sureler = []; yanlis = 0; oyun.alan.innerHTML = '<button type="button" class="rf"><span class="rf-h"></span><b></b><small></small></button>'; oyun.alt.innerHTML = '<ol class="rf-l" dir="ltr" data-ceviri-yok>' + "<li>–</li>".repeat(TUR) + "</ol>"; p = oyun.alan.firstChild;
    p.addEventListener("pointerdown", dokun); bekle();
  }
  function yaz(a, b, c) { asama = a; p.className = "rf " + a; p.querySelector("b").textContent = b; p.querySelector("small").textContent = c; cubuk(); }
  function cubuk() { var o = sureler.length ? sureler.reduce(function (a, b) { return a + b; }, 0) / sureler.length : null; oyun.cubuk([["Tur", Math.min(TUR, sureler.length + 1) + "/" + TUR], ["Ortalama", o == null ? "–" : Math.round(o) + " ms"], ["Rekor", oyun.rekor() == null ? "–" : Math.round(oyun.rekor()) + " ms"]]); }
  function bekle() { clearTimeout(zaman); yaz("bekle", "Bekle", "Yeşil olunca dokun"); zaman = setTimeout(function () { yaz("simdi", "Dokun!", ""); K.titret(0); requestAnimationFrame(function (z) { bas = z; }); bas = performance.now(); }, KC_KURAL.refleks.bekle(oyun.rnd)); }
  function dokun(e) {
    e.preventDefault(); if (!oyun.oynuyor()) return;
    if (asama === "bekle") { clearTimeout(zaman); yanlis++; K.ses("hata"); K.titret(40); yaz("erken", "Erken bastın", "Yeniden denemek için dokun"); return; }
    if (asama === "simdi") {
      var t = Math.max(1, (e.timeStamp > 0 ? e.timeStamp : performance.now()) - bas); sureler.push(t); K.ses("sekme"); K.titret(8);
      var li = oyun.alt.querySelectorAll("li"), en = Math.min.apply(null, sureler); sureler.forEach(function (x, i) { li[i].textContent = Math.round(x); li[i].className = x === en ? "en" : "ok"; });
      if (sureler.length === TUR) { yaz("sonuc", Math.round(t) + " ms", ""); var o = sureler.reduce(function (a, b) { return a + b; }, 0) / TUR; oyun.bitir({ puan: Math.round(o), kayit: { s: sureler }, baslik: o < 230 ? "Şimşek gibisin" : o < 300 ? "Hızlısın" : o < 400 ? "Fena değil" : "Biraz uykulusun", satirlar: [["En hızlı", Math.round(en) + " ms"], ["Erken basış", yanlis]], bekle: 700 }); }
      else yaz("sonuc", Math.round(t) + " ms", "Sıradaki tur için dokun"); return;
    }
    if (asama === "sonuc" || asama === "erken") bekle();
  }
  addEventListener("keydown", function (e) { if ((e.key === " " || e.key === "Enter") && oyun.oynuyor() && p) dokun(e); });
})();
