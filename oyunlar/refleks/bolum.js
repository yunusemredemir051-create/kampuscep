/* Refleks bölümlerinin aşamaları: yeşil, ses, şekil, yazı, sıra ve sayı. Sınırlar oyunlar/bolumler.js'dedir; süreler ekranın ve hoparlörün gecikmesi düşülerek ölçülür.
   window.KC_REFLEKS_BOLUM(oyun) → { basla(n), dur(), surdur(), gorev(aşama) } */
window.KC_REFLEKS_BOLUM = function (oyun) {
  "use strict";
  var K = KC_OYUN, B = KC_BOLUM, L, i, puan, sira = 0, z = [], isle = null, dokun = null;
  /* renk ayırt edemeyen de oynayabilsin diye her rengin kendi şekli vardır */
  var SEK = [["mavi", "daire", "#4aa8ff"], ["kırmızı", "kare", "#ff5a4d"], ["sarı", "üçgen", "#ffd23f"], ["yeşil", "altıgen", "#3ddc84"], ["mor", "yıldız", "#b98cff"], ["turuncu", "baklava", "#ff9a3c"]], YAZI = ["MAVİ", "KIRMIZI", "SARI", "YEŞİL", "MOR"], RENK = ["#4aa8ff", "#ff5a4d", "#ffd23f", "#3ddc84", "#b98cff"];
  var HEDEF = ["Yalnızca mavi daireye dokun", "Yalnızca kırmızı kareye dokun", "Yalnızca sarı üçgene dokun", "Yalnızca yeşil altıgene dokun", "Yalnızca mor yıldıza dokun", "Yalnızca turuncu baklavaya dokun"];
  function gorev(a) {
    return a.t === "yesil" ? "Yeşil yanınca dokun: ortalama " + a.ms + " ms ya da daha hızlı" : a.t === "ses" ? "Tiz sesi duyunca dokun: ortalama " + a.ms + " ms ya da daha hızlı" : a.t === "renk" ? "Yalnızca istenen şekle dokun, " + a.say + " şekil geçecek" : a.t === "yazi" ? "Yazı ile rengi aynıysa dokun, " + a.say + " yazı geçecek" : a.t === "sira" ? (a.ters ? a.uz + " kutuyu yandığının tersi sırayla bas" : a.uz + " kutuyu yandığı sırayla bas") : "1’den başlayıp " + a.say + " sayıya sırayla dokun, " + a.sn + " saniyen var";
  }
  function sonra(ms, f) { var t = setTimeout(function () { z.splice(z.indexOf(t), 1); f(); }, ms); z.push(t); return t; }
  function sil() { z.forEach(clearTimeout); z = []; }
  function an(e) { return e && e.timeStamp > 0 ? e.timeStamp : performance.now(); }
  function kur(h, cls) { oyun.alan.innerHTML = '<div class="rb ' + (cls || "") + '">' + h + "</div>"; return oyun.alan.firstChild; }
  function alt(t) { oyun.alt.innerHTML = '<p class="kr-n" aria-live="polite"></p>'; oyun.alt.firstChild.textContent = t; }
  function cubuk(ad, d) { var l = [[ad, d]]; if (L.length > 1) l.unshift(["Aşama", (i + 1) + "/" + L.length]); oyun.cubuk(l); }

  function basla(n) { sil(); L = B.refleks(n); i = 0; puan = []; giris(); }
  /* her aşama, oyuncu hazır olunca başlar; duraklatılan aşama da buradan yeniden başlar */
  function giris() {
    sil(); isle = null; if (window.KC_MUZIK) KC_MUZIK.sus(L[i].t === "ses"); var a = L[i], r = oyun.rnd, d = a.t === "renk" || a.t === "yazi" ? B.refleksDizi(a, r) : null; a.d = d; cubuk(a.t === "sira" ? "Kutu" : a.t === "sayi" ? "Sayı" : a.t === "renk" || a.t === "yazi" ? "Hata hakkı" : "Tur", a.t === "sira" ? a.uz : a.t === "sayi" ? a.say : a.t === "renk" || a.t === "yazi" ? a.hak : a.tur); oyun.alt.innerHTML = "";
    var e = kur((a.t === "renk" ? sekil(d.hedef) : "") + "<h2></h2><small>Hazırsan dokun</small>", "hazir"); e.querySelector("h2").textContent = a.t === "renk" ? HEDEF[d.hedef] : a.t === "yazi" ? "Yazı ile rengi aynıysa dokun" : a.t === "yesil" ? "Yeşil yanınca dokun" : a.t === "ses" ? "Tiz sesi duyunca dokun" : a.t === "sira" ? (a.ters ? "Kutuları izle, tersten bas" : "Kutuları izle, aynı sırayla bas") : "Sayılara sırayla dokun";
    if (a.t === "ses") e.querySelector("small").textContent = KC_SES.acik() ? "Telefonunun sesi açık olsun. Hazırsan dokun" : "Sesin kapalı: ekranda “Tiz” yazınca dokun. Hazırsan başla";
    dokun = function () { dokun = null; K.ses("tik"); isle = { yesil: tepki, ses: tepki, renk: dizi, yazi: dizi, sira: siraOyna, sayi: sayi }[a.t]; isle(a); };
  }
  function gecti(p) { puan.push(p); dokun = null; sil(); i++; if (i < L.length) { K.ses("basari"); sonra(500, giris); return; } var o = puan.reduce(function (x, y) { return x + y; }, 0) / puan.length; oyun.bolumBitir({ gecti: true, yildiz: o > 0.72 ? 3 : o > 0.38 ? 2 : 1, satirlar: gecti.s }); }
  function kaldi(b, s) { sil(); dokun = null; K.titret(40); oyun.bolumBitir({ gecti: false, baslik: b, satirlar: s }); }
  function sekil(n) { return '<span class="rb-s s' + n + '" style="--c:' + SEK[n][2] + '"></span>'; }

  /* yeşil ve ses: belirsiz bekleyiş, sonra tepki süresi */
  function tepki(a) {
    var l = [], erken = 0, bas = 0, ac = false, sesli = a.t === "ses", yazili = sesli && !KC_SES.acik(), p = kur('<span class="rf-h"></span><b></b><small></small>', "rf"), koy = function (c, b, s) { p.className = "rb rf " + c; p.querySelector("b").textContent = b; p.querySelector("small").textContent = s; };
    function tur() {
      ac = false; cubuk("Tur", Math.min(a.tur, l.length + 1) + "/" + a.tur); koy("bekle", sesli ? "Dinle" : "Bekle", ""); dokun = bas_; var tz = sesli && a.tuzak && oyun.rnd() < 0.2 + a.tuzak * 0.12;
      sonra(1100 + oyun.rnd() * 2300, function () {
        if (tz) { if (yazili) koy("bekle", "Kalın", ""); else K.ses("kalin"); return sonra(1100, tur); }
        ac = true; bas = performance.now(); if (sesli) { if (yazili) koy("bekle", "Tiz", ""); else { K.ses("tiz"); bas += Math.min(250, KC_SES.gecikme()); } } else koy("simdi", "Dokun!", ""); if (!sesli || yazili) requestAnimationFrame(function (t) { if (ac) bas = t; });
        sonra(2500, function () { l.push(2500); son(2500); });
      });
    }
    function son(t) { ac = false; dokun = null; sil(); koy("sonuc", Math.round(t) + " ms", ""); if (l.length < a.tur) return sonra(700, tur); var o = Math.round(l.reduce(function (x, y) { return x + y; }, 0) / l.length); gecti.s = [["Ortalama", o + " ms"], ["Sınır", a.ms + " ms"]]; sonra(500, function () { if (o <= a.ms) gecti(Math.min(1, (a.ms - o) / (a.ms * 0.3))); else kaldi("Biraz yavaş kaldın", gecti.s); }); }
    function bas_(e) {
      if (!ac) { sil(); dokun = null; erken++; K.ses("hata", "erken"); K.titret(40); koy("erken", "Erken bastın", ""); return sonra(800, function () { if (erken > 2) kaldi("Üç kez erken bastın", [["Tur", l.length + "/" + a.tur]]); else tur(); }); }
      var t = Math.max(1, an(e) - bas); l.push(t); K.titret(8); son(t);
    }
    tur();
  }
  /* şekil ve yazı: sıradakiler art arda gelir, yalnızca doğru olana dokunulur */
  function dizi(a) {
    var n = -1, hata = 0, bak = 0, p = kur('<div class="rb-o"></div>'), o = p.firstChild; alt(a.t === "renk" ? HEDEF[a.d.hedef] : "Yazı ile rengi aynıysa dokun");
    function yanlis(m) { hata++; cubuk("Hata hakkı", Math.max(0, a.hak - hata)); K.ses("hata", "erken"); K.titret(40); p.classList.remove("yan"); void p.offsetWidth; p.classList.add("yan"); if (hata > a.hak) { gecti.s = [["Geçen", n + 1 + "/" + a.say], ["Hata", hata]]; sil(); dokun = null; sonra(350, function () { kaldi(m, gecti.s); }); return true; } }
    function ileri() {
      n++; if (n >= a.say) { gecti.s = [["Geçen", a.say], ["Hata", hata]]; return gecti(hata ? (a.hak > 1 && hata === 1 ? 0.6 : 0.3) : 1); }
      var x = a.d.l[n], bitti = false; p.classList.remove("yan", "ok"); if (a.t === "renk") o.innerHTML = sekil(x.x); else { o.innerHTML = '<b class="rb-y"></b>'; o.firstChild.textContent = YAZI[x.x[0]]; o.firstChild.style.color = RENK[x.x[1]]; }
      dokun = function () { if (bitti) return; bitti = true; if (x.hedef) { K.ses("sekme", "isabet"); K.titret(8); p.classList.add("ok"); } else yanlis("Yanlışa dokundun"); };
      sonra(a.ms, function () { dokun = null; o.innerHTML = ""; if (x.hedef && !bitti && yanlis("Birini kaçırdın")) return; sonra(230, ileri); });
    }
    sonra(500, ileri);
  }
  /* sıra: yanan kutuları bas; bir kez yanılabilirsin, aynı sıra yeniden gösterilir */
  function siraOyna(a) {
    var l = B.refleksSira(a, oyun.rnd), hak = 2, n, istenen = a.ters ? l.slice().reverse() : l, p = kur('<div class="rb-k k' + a.kutu + '">' + "x".repeat(a.kutu).split("").map(function (_, x) { return '<button type="button" data-k="' + x + '" aria-label="' + (x + 1) + '. kutu"></button>'; }).join("") + "</div>"), k = p.querySelectorAll("button");
    function yak(x, ms, c) { k[x].classList.add(c || "yan"); setTimeout(function () { k[x].classList.remove(c || "yan"); }, ms); }
    function goster() { n = 0; dokun = null; alt("İzle"); cubuk("Kutu", "0/" + a.uz); l.forEach(function (x, j) { sonra(600 + j * (a.ms + 160), function () { yak(x, a.ms); K.ses("tik"); }); }); sonra(600 + l.length * (a.ms + 160), function () { alt(a.ters ? "Şimdi tersten bas" : "Şimdi sen bas"); dokun = bas; }); }
    function bas(e) {
      var b = e.target.closest && e.target.closest("[data-k]"); if (!b) return; var x = +b.dataset.k; if (x === istenen[n]) { n++; yak(x, 180); K.ses("sekme", "isabet"); K.titret(6); cubuk("Kutu", n + "/" + a.uz); if (n === a.uz) { dokun = null; gecti.s = [["Kutu", a.uz], ["Hata", 2 - hak]]; sonra(400, function () { gecti(hak === 2 ? 1 : 0.4); }); } return; }
      hak--; dokun = null; yak(x, 500, "hatali"); yak(istenen[n], 700); K.ses("hata", "erken"); K.titret(40); if (hak) { alt("Olmadı, bir kez daha izle"); sonra(1100, goster); } else sonra(900, function () { kaldi("Sıra karıştı", [["Doğru", n + "/" + a.uz]]); });
    }
    goster();
  }
  /* sayı: 1'den başlayarak dokun; karışık olanda her beş sayıda bir kalanlar yer değiştirir */
  function sayi(a) {
    var S = a.say > 16 ? 5 : a.say > 9 ? 4 : 3, R = Math.ceil(a.say / S), hedef = 1, ceza = 0, bas = performance.now(), p, d = KC_KURAL.karistir("x".repeat(S * R).split("").map(function (_, x) { return x < a.say ? x + 1 : 0; }), oyun.rnd);
    p = kur('<div class="rb-n" dir="ltr" data-ceviri-yok style="--s:' + S + ";--r:" + R + '">' + d.map(function () { return '<button type="button"></button>'; }).join("") + "</div>"); var k = p.querySelectorAll("button");
    function ciz() { d.forEach(function (v, x) { k[x].textContent = v || ""; k[x].className = v ? "" : "bos"; k[x].dataset.v = v; }); } ciz(); alt("Yanlış dokunuş 1 saniye götürür");
    function gecen() { return (performance.now() - bas) / 1000 + ceza; }
    (function say() { var t = a.sn - gecen(); oyun.cubuk((L.length > 1 ? [["Aşama", (i + 1) + "/" + L.length]] : []).concat([["Sıradaki", hedef], ["Süre", Math.max(0, t).toFixed(1)]])); if (t <= 0) return kaldi("Süre doldu", [["Bulunan", (hedef - 1) + "/" + a.say]]); sonra(100, say); })();
    dokun = function (e) {
      var b = e.target.closest && e.target.closest("[data-v]"), v = b && +b.dataset.v; if (!v) return; if (v !== hedef) { ceza++; K.ses("hata", "erken"); K.titret(30); b.classList.remove("hatali"); void b.offsetWidth; b.classList.add("hatali"); return; }
      d[d.indexOf(v)] = 0; hedef++; K.ses("sekme", "isabet"); K.titret(5); if (hedef > a.say) { var t = gecen(); ciz(); gecti.s = [["Süre", t.toFixed(1) + " sn"], ["Sınır", a.sn + " sn"]]; return gecti(Math.min(1, (a.sn - t) / (a.sn * 0.35))); }
      if (a.karis && v % 5 === 0) d = KC_KURAL.karistir(d, oyun.rnd); ciz();
    };
  }
  oyun.alan.addEventListener("pointerdown", function (e) { if (oyun.bolum == null || !oyun.oynuyor()) return; e.preventDefault(); if (dokun) dokun(e); });
  addEventListener("keydown", function (e) { if (oyun.bolum == null || !oyun.oynuyor() || e.repeat || !dokun) return; if (e.key === " " || e.key === "Enter") { e.preventDefault(); dokun({ timeStamp: e.timeStamp, target: document.activeElement || document.body }); } });
  window.__rb = function () { return { a: L[i], i: i }; };
  return { basla: basla, dur: sil, surdur: function () { sonra(0, giris); }, gorev: gorev };
};
