/* Hafıza Kartları: sitedeki yemek fotoğraflarıyla eş bulma. Puan = eş puanı − fazladan hamle − süre. */
(function () {
  "use strict";
  var K = KC_OYUN, Y = [["yurt-simit", "Simit"], ["unievi-baklava", "Baklava"], ["yurt-cay", "Çay"], ["unievi-elma", "Elma"], ["yurt-karisik-pizza", "Karışık pizza"], ["yurt-karisik-salata", "Karışık salata"], ["yurt-haslanmis-yumurta", "Haşlanmış yumurta"], ["yurt-zeytin", "Zeytin"], ["yurt-tulumba", "Tulumba"],
    ["yurt-cikolatali-kek", "Çikolatalı kek"], ["yurt-domates-salatalik", "Domates salatalık"], ["yurt-tavuk-cop-sis", "Tavuk çöp şiş"], ["yurt-beyaz-peynir", "Beyaz peynir"], ["yurt-etsiz-kuru-fasulye", "Kuru fasulye"], ["yurt-ekmek-arasi-kofte", "Ekmek arası köfte"], ["yurt-patates-kizartma", "Patates kızartma"], ["yurt-sekerpare", "Şekerpare"], ["unievi-mercimek-corbasi", "Mercimek çorbası"], ["yurt-karisik-kizartma", "Karışık kızartma"], ["yurt-yogurt", "Yoğurt"]];
  var SEV = KC_KURAL.hafiza.SEV, sevi, kayit, s, kart, acik, hamle, bulunan, saat, tik, kilit;
  var oyun = K.kur({
    id: "hafiza", ad: "Hafıza Kartları",
    anlat: ["İki kart çevir, aynı yemeği bul.", "Az hamle ve kısa süre daha çok puan getirir."],
    seviyeler: [["kolay", "Kolay"], ["orta", "Orta"], ["zor", "Zor"]],
    basla: basla, dur: function () { saat.dur(); }, surdur: function () { saat.git(); }
  });
  function basla(sev) {
    s = SEV[sev]; sevi = sev; kayit = []; kart = KC_KURAL.hafiza.kur(oyun.rnd, sev).map(function (i) { return Y[i]; }); acik = []; hamle = 0; bulunan = 0; kilit = false; saat = K.saat(); saat.git();
    oyun.alan.innerHTML = '<div class="hf" dir="ltr" data-ceviri-yok style="--s:' + s[0] + ";--r:" + s[1] + '">' + kart.map(function (k, i) { return '<button type="button" data-i="' + i + '" aria-label="Kapalı kart ' + (i + 1) + '" style="--g:' + i * 18 + 'ms"><span><i></i><em><img src="/yunusemredemir051-create/kampuscep/onizleme-not-final-1/gorseller/yemek/k/' + k[0] + '.webp" alt="" draggable="false"></em></span></button>'; }).join("") + "</div>";
    oyun.alt.innerHTML = '<p class="hf-ad" aria-live="polite">&nbsp;</p>'; clearInterval(tik); tik = setInterval(yaz, 500); yaz();
  }
  function yaz() { if (oyun.oynuyor()) oyun.cubuk([["Süre", K.sure(saat.sn())], ["Hamle", hamle], ["Eş", bulunan + "/" + kart.length / 2]]); }
  oyun.alan.addEventListener("click", function (e) {
    var b = e.target.closest("[data-i]"); if (!b || kilit || !oyun.oynuyor() || b.classList.contains("acik")) return;
    b.classList.add("acik"); b.setAttribute("aria-label", kart[b.dataset.i][1]); acik.push(b); kayit.push(+b.dataset.i); K.ses("tik"); K.titret(5);
    if (acik.length < 2) return; hamle++; var a = acik[0], c = acik[1], ad = kart[a.dataset.i]; acik = [];
    if (ad === kart[c.dataset.i]) {
      bulunan++; setTimeout(function () { a.classList.add("es"); c.classList.add("es"); K.ses("sekme"); K.titret(14); oyun.alt.querySelector(".hf-ad").textContent = ad[1]; }, 260);
      if (bulunan === kart.length / 2) son();
    } else { kilit = true; setTimeout(function () { a.classList.add("yok"); c.classList.add("yok"); }, 330); setTimeout(function () { [a, c].forEach(function (x) { x.classList.remove("acik", "yok"); x.setAttribute("aria-label", "Kapalı kart " + (+x.dataset.i + 1)); }); kilit = false; }, 880); }
    yaz();
  });
  function son() {
    saat.dur(); clearInterval(tik); var sn = Math.round(saat.sn()), p = KC_KURAL.hafiza.puan(sevi, hamle, sn); yaz();
    oyun.bitir({ puan: p, kayit: { h: kayit, sn: sn }, baslik: "Hepsini buldun", satirlar: [["Süre", K.sure(sn)], ["Hamle", hamle]], bekle: 1000 });
  }
  window.__hf = function () { return kart.map(function (k) { return k[0]; }); };
})();
