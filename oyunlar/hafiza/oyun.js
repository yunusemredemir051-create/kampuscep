/* Hafıza Kartları: antika dükkânındaki nesnelerle eş bulma. Puan = eş puanı − fazladan hamle − süre. */
(function () {
  "use strict";
  var K = KC_OYUN, Y = [["anahtar", "Anahtar"], ["kabuk", "Deniz kabuğu"], ["saat", "Cep saati"], ["kus", "Porselen kuş"], ["cay", "Çay"], ["topac", "Topaç"], ["cezve", "Cezve"], ["elma", "Elma"], ["pusula", "Pusula"], ["eldiven", "Eldiven"], ["mum", "Mum"], ["araba", "Araba"], ["kamera", "Fotoğraf makinesi"], ["at", "Satranç atı"], ["keman", "Keman"], ["fener", "Fener"], ["kozalak", "Kozalak"], ["nar", "Nar"], ["can", "Çan"], ["mercek", "Büyüteç"]];
  var SEV = KC_KURAL.hafiza.SEV, sevi, kayit, s, kart, acik, hamle, bulunan, saat, tik, kilit;
  var oyun = K.kur({
    id: "hafiza", ad: "Hafıza Kartları",
    anlat: ["İki kart çevir, aynı nesneyi bul.", "Az hamle ve kısa süre daha çok puan getirir."],
    seviyeler: [["kolay", "Kolay"], ["orta", "Orta"], ["zor", "Zor"]],
    basla: basla, dur: function () { saat.dur(); }, surdur: function () { saat.git(); }, karsi: karsi, karsiAnlat: "Sırayla iki kart açılır. Eşi bulan bir daha oynar.", bolum: { gorev: gorev, basla: bolumBasla }
  });
  /* bölümler: iki ya da üç kartlı takımlar, sayılı açış, süre ve yer değiştiren kartlar (oyunlar/bolumler.js) */
  var B, bul, yan, acis;
  function gorev(n) {
    var b = KC_BOLUM.hafiza(n), m = b.s * b.r / b.grup, l = [b.grup === 3 ? m + " üçlüyü bul" : m + " çifti bul"]; if (b.hak) l.push(b.grup === 3 ? "En çok " + b.hak + " kez üç kart aç" : "En çok " + b.hak + " kez iki kart aç"); if (b.sure) l.push(b.sure + " saniyen var"); if (b.degis) l.push("Her " + b.degis + " yanlışta kapalı kartlar yer değiştirir"); return l;
  }
  function bolumBasla(n) {
    B = KC_BOLUM.hafiza(n); bul = {}; yan = 0; acis = 0; acik = []; kilit = false; saat = K.saat(); saat.git(); kart = KC_BOLUM.hafizaKur(B, oyun.rnd).map(function (i) { return Y[i]; });
    oyun.alan.innerHTML = '<div class="hf' + (B.r > 5 ? " sik" : "") + '" dir="ltr" data-ceviri-yok style="--s:' + B.s + ";--r:" + B.r + '">' + kart.map(function (k, i) { return '<button type="button" data-i="' + i + '" aria-label="Kapalı kart ' + (i + 1) + '" style="--g:' + i * 14 + 'ms"><span><i></i><em><img src="/gorseller/oyun/nesne/' + k[0] + '.webp?v=1" alt="" draggable="false"></em></span></button>'; }).join("") + "</div>";
    oyun.alt.innerHTML = '<p class="hf-ad" aria-live="polite">&nbsp;</p>'; clearInterval(tik); tik = setInterval(bolumYaz, 250); bolumYaz();
  }
  function bolumYaz() {
    if (oyun.bolum == null) return clearInterval(tik); if (!oyun.oynuyor()) return; var kal = B.sure - saat.sn(), l = []; if (B.hak) l.push(["Kalan hak", B.hak - acis]); if (B.sure) l.push(["Süre", K.sure(Math.ceil(kal))]); l.push([B.grup === 3 ? "Üçlü" : "Eş", Object.keys(bul).length / B.grup + "/" + kart.length / B.grup]); oyun.cubuk(l);
    if (B.sure && kal <= 0) bolumSon(false, "Süre doldu");
  }
  function bolumSon(g, m) { bolumYaz.son = true; saat.dur(); clearInterval(tik); kilit = true; var sn = saat.sn(); oyun.bolumBitir({ gecti: g, yildiz: g ? KC_BOLUM.hafizaYildiz(B, acis, sn) : 0, baslik: m, satirlar: [["Süre", K.sure(sn)], ["Açış", acis]], bekle: g ? 900 : 700 }); }
  function bolumTik(b) {
    var W = oyun.alan.querySelectorAll("[data-i]"), i = +b.dataset.i; b.classList.add("acik"); b.setAttribute("aria-label", kart[i][1]); acik.push(b); K.ses("tik", "cevir"); K.titret(5); if (acik.length < B.grup) return;
    var l = acik, ad = kart[l[0].dataset.i]; acik = []; acis++;
    if (l.every(function (x) { return kart[x.dataset.i] === ad; })) { l.forEach(function (x) { bul[x.dataset.i] = 1; }); setTimeout(function () { l.forEach(function (x) { x.classList.add("es"); }); K.ses("sekme", "es"); K.titret(14); var p = oyun.alt.querySelector(".hf-ad"); if (p) p.textContent = ad[1]; }, 260); bolumYaz(); if (Object.keys(bul).length === kart.length) return bolumSon(true); if (B.hak && acis >= B.hak) bolumSon(false, "Hakkın bitti"); return; }
    kilit = true; yan++; bolumYaz(); setTimeout(function () { l.forEach(function (x) { x.classList.add("yok"); }); }, 330); if (B.hak && acis >= B.hak) return bolumSon(false, "Hakkın bitti");
    setTimeout(function () { l.forEach(function (x) { x.classList.remove("acik", "yok"); x.setAttribute("aria-label", "Kapalı kart " + (+x.dataset.i + 1)); }); if (!B.degis || yan % B.degis) { kilit = false; return; } setTimeout(function () { degis(W); }, 380); }, B.grup === 3 ? 1150 : 880);
  }
  /* kapalı iki kart gözün önünde yer değiştirir: içerik değişir, kartlar birbirinin yerinden kayarak gelir */
  function degis(W) {
    if (!W[0].isConnected) return; K.ses("menu"); var p = oyun.alt.querySelector(".hf-ad"); if (p) p.textContent = "Kartlar yer değiştirdi";
    KC_BOLUM.hafizaDegis(B, bul, oyun.rnd).forEach(function (c) { var a = W[c[0]], b = W[c[1]], x = a.getBoundingClientRect(), y = b.getBoundingClientRect(), t = kart[c[0]], dx = y.left - x.left, dy = y.top - x.top; kart[c[0]] = kart[c[1]]; kart[c[1]] = t; c.forEach(function (i) { W[i].querySelector("img").src = "/gorseller/oyun/nesne/" + kart[i][0] + ".webp?v=1"; });
      [[a, dx, dy, 1.06], [b, -dx, -dy, 0.94]].forEach(function (z) { if (z[0].animate) z[0].animate([{ transform: "translate(" + z[1] + "px," + z[2] + "px) scale(1)", zIndex: 3 }, { transform: "translate(" + z[1] / 2 + "px," + z[2] / 2 + "px) scale(" + z[3] + ")", zIndex: 3, offset: 0.5 }, { transform: "none", zIndex: 3 }], { duration: 850, easing: "ease-in-out" }); }); });
    setTimeout(function () { kilit = false; }, 870);
  }
  /* karşılıklı: sırayla iki kart açılır, eşi bulan bir daha oynar. Kapalı kartın ne olduğunu sayfa bilmez; açılınca sunucu söyler */
  function karsi(m) {
    var n = m.s.boy[0] * m.s.boy[1], sira, bz, W, resim = {}; clearInterval(tik); kilit = false;
    oyun.alan.innerHTML = '<div class="hf" dir="ltr" data-ceviri-yok style="--s:' + m.s.boy[0] + ";--r:" + m.s.boy[1] + '">' + "x".repeat(n).split("").map(function (_, i) { return '<button type="button" data-i="' + i + '" aria-label="Kapalı kart ' + (i + 1) + '" style="--g:' + i * 14 + 'ms"><span><i></i><em><img alt="" draggable="false"></em></span></button>'; }).join("") + "</div>";
    oyun.alt.innerHTML = '<div class="kr-t"><i></i></div><p class="hf-ad" aria-live="polite"></p>'; W = oyun.alan.querySelectorAll("[data-i]"); Y.forEach(function (y, i) { resim[i] = new Image(); resim[i].src = "/gorseller/oyun/nesne/" + y[0] + ".webp?v=1"; });
    var ac = function (i, t) { var b = W[i]; b.querySelector("img").src = resim[t].src; b.classList.add("acik"); b.setAttribute("aria-label", Y[t][1]); }, es = function (i, k) { W[i].classList.add("es"); if (k !== m.ben) W[i].classList.add("onun"); }, siraYaz = function (k, kal) { sira = k; bz = false; oyun.siraYaz(k); oyun.alt.querySelector(".hf-ad").textContent = k === m.ben ? "Sıra sende" : "Sıra rakibinde"; var t = oyun.alt.querySelector(".kr-t i"); t.style.animation = "none"; void t.offsetWidth; t.style.animation = "krSure 12s linear " + (kal - 12000) + "ms both"; oyun.alan.firstChild.classList.toggle("bekle", k !== m.ben); };
    m.s.bul.forEach(function (x) { ac(x[0], x[1]); es(x[0], x[2]); }); m.s.ac.forEach(function (x) { ac(x[0], x[1]); }); siraYaz(m.s.sira, m.s.kal || 12000);
    m.dokun = function (b) { if (sira !== m.ben || bz || b.classList.contains("acik") || b.classList.contains("sor")) return; if (oyun.alan.querySelectorAll(".sor, .acik:not(.es)").length > 1) return; b.classList.add("sor"); m.yolla({ t: "ac", i: +b.dataset.i }); K.titret(5); };
    return function (e) {
      if (e.t === "ac") { W[e.i].classList.remove("sor"); ac(e.i, e.n); K.ses("tik", "cevir"); } else if (e.t === "sira") siraYaz(e.kim, e.kal);
      else if (e.t === "es") { bz = true; e.i.forEach(function (i) { es(i, e.kim); }); K.ses("sekme", "es"); if (e.kim === m.ben) K.titret(14); }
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
    var b = e.target.closest("[data-i]"); if (!b || !oyun.oynuyor()) return; if (oyun.mac) return oyun.mac.dokun(b); if (kilit || b.classList.contains("acik")) return; if (oyun.bolum != null) return bolumTik(b);
    b.classList.add("acik"); b.setAttribute("aria-label", kart[b.dataset.i][1]); acik.push(b); kayit.push(+b.dataset.i); K.ses("tik", "cevir"); K.titret(5);
    if (acik.length < 2) return; hamle++; var a = acik[0], c = acik[1], ad = kart[a.dataset.i]; acik = [];
    if (ad === kart[c.dataset.i]) {
      bulunan++; setTimeout(function () { a.classList.add("es"); c.classList.add("es"); K.ses("sekme", "es"); K.titret(14); oyun.alt.querySelector(".hf-ad").textContent = ad[1]; }, 260);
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
