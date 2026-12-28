/* Hafıza Kartları: antika dükkânındaki nesnelerle eş bulma. Puan = eş puanı − fazladan hamle − süre. */
(function () {
  "use strict";
  var K = KC_OYUN, Y = [["anahtar", "Anahtar"], ["kabuk", "Deniz kabuğu"], ["saat", "Cep saati"], ["kus", "Porselen kuş"], ["cay", "Çay"], ["topac", "Topaç"], ["cezve", "Cezve"], ["elma", "Elma"], ["pusula", "Pusula"], ["eldiven", "Eldiven"], ["mum", "Mum"], ["araba", "Araba"], ["kamera", "Fotoğraf makinesi"], ["at", "Satranç atı"], ["keman", "Keman"], ["fener", "Fener"], ["kozalak", "Kozalak"], ["nar", "Nar"], ["can", "Çan"], ["mercek", "Büyüteç"]];
  var SEV = KC_KURAL.hafiza.SEV, sevi, kayit, s, kart, acik, hamle, bulunan, saat, tik, kilit;
  var oyun = K.kur({
    id: "hafiza", ad: "Hafıza Kartları",
    anlat: ["İki kart çevir, aynı nesneyi bul.", "Az hamle ve kısa süre daha çok puan getirir."],
    seviyeler: [["kolay", "Kolay"], ["orta", "Orta"], ["zor", "Zor"]],
    basla: basla, dur: function () { saat.dur(); }, surdur: function () { saat.git(); }, karsi: karsi
  });
  /* karşılıklı: sırayla iki kart açılır, eşi bulan bir daha oynar. Kapalı kartın ne olduğunu sayfa bilmez; açılınca sunucu söyler */
  function karsi(m) {
    var n = m.s.boy[0] * m.s.boy[1], sira, bz, W, resim = {}; clearInterval(tik); kilit = false;
    oyun.alan.innerHTML = '<div class="hf" dir="ltr" data-ceviri-yok style="--s:' + m.s.boy[0] + ";--r:" + m.s.boy[1] + '">' + "x".repeat(n).split("").map(function (_, i) { return '<button type="button" data-i="' + i + '" aria-label="Kapalı kart ' + (i + 1) + '" style="--g:' + i * 14 + 'ms"><span><i></i><em><img alt="" draggable="false"></em></span></button>'; }).join("") + "</div>";
    oyun.alt.innerHTML = '<div class="kr-t"><i></i></div><p class="hf-ad" aria-live="polite"></p>'; W = oyun.alan.querySelectorAll("[data-i]"); Y.forEach(function (y, i) { resim[i] = new Image(); resim[i].src = "/gorseller/oyun/nesne/" + y[0] + ".webp?v=1"; });
    var ac = function (i, t) { var b = W[i]; b.querySelector("img").src = resim[t].src; b.classList.add("acik"); b.setAttribute("aria-label", Y[t][1]); }, es = function (i, k) { W[i].classList.add("es"); if (k !== m.ben) W[i].classList.add("onun"); }, siraYaz = function (k, kal) { sira = k; bz = false; oyun.siraYaz(k); oyun.alt.querySelector(".hf-ad").textContent = k === m.ben ? "Sıra sende" : "Sıra rakibinde"; var t = oyun.alt.querySelector(".kr-t i"); t.style.animation = "none"; void t.offsetWidth; t.style.animation = "krSure 12s linear " + (kal - 12000) + "ms both"; oyun.alan.firstChild.classList.toggle("bekle", k !== m.ben); };
    m.s.bul.forEach(function (x) { ac(x[0], x[1]); es(x[0], x[2]); }); m.s.ac.forEach(function (x) { ac(x[0], x[1]); }); siraYaz(m.s.sira, m.s.kal || 12000);
    m.dokun = function (b) { if (sira !== m.ben || bz || b.classList.contains("acik") || b.classList.contains("sor")) return; if (oyun.alan.querySelectorAll(".sor, .acik:not(.es)").length > 1) return; b.classList.add("sor"); m.yolla({ t: "ac", i: +b.dataset.i }); K.titret(5); };
    return function (e) {
      if (e.t === "ac") { W[e.i].classList.remove("sor"); ac(e.i, e.n); K.ses("tik"); } else if (e.t === "sira") siraYaz(e.kim, e.kal);
      else if (e.t === "es") { bz = true; e.i.forEach(function (i) { es(i, e.kim); }); K.ses("sekme"); if (e.kim === m.ben) K.titret(14); }
      else if (e.t === "kapa") { oyun.alan.querySelectorAll(".sor").forEach(function (b) { b.classList.remove("sor"); }); e.i.forEach(function (i) { W[i].classList.remove("acik"); W[i].setAttribute("aria-label", "Kapalı kart " + (i + 1)); }); }
    };
  }
  function basla(sev) {
    s = SEV[sev]; sevi = sev; kayit = []; kart = KC_KURAL.hafiza.kur(oyun.rnd, sev).map(function (i) { return Y[i]; }); acik = []; hamle = 0; bulunan = 0; kilit = false; saat = K.saat(); saat.git();
    oyun.alan.innerHTML = '<div class="hf" dir="ltr" data-ceviri-yok style="--s:' + s[0] + ";--r:" + s[1] + '">' + kart.map(function (k, i) { return '<button type="button" data-i="' + i + '" aria-label="Kapalı kart ' + (i + 1) + '" style="--g:' + i * 18 + 'ms"><span><i></i><em><img src="/gorseller/oyun/nesne/' + k[0] + '.webp?v=1" alt="" draggable="false"></em></span></button>'; }).join("") + "</div>";
    oyun.alt.innerHTML = '<p class="hf-ad" aria-live="polite">&nbsp;</p>'; clearInterval(tik); tik = setInterval(yaz, 500); yaz();
  }
  function yaz() { if (oyun.oynuyor()) oyun.cubuk([["Süre", K.sure(saat.sn())], ["Hamle", hamle], ["Eş", bulunan + "/" + kart.length / 2]]); }
  oyun.alan.addEventListener("click", function (e) {
    var b = e.target.closest("[data-i]"); if (!b || !oyun.oynuyor()) return; if (oyun.mac) return oyun.mac.dokun(b); if (kilit || b.classList.contains("acik")) return;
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
