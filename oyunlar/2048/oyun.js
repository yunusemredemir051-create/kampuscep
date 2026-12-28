/* 2048: aynı sayıları birleştir. Sonsuz oyunda tahta her hamlede kaydedilir; çıkınca kaldığın yerden sürer. Bölümlerin kuralı oyunlar/bolumler.js'dedir (b48). */
(function () {
  "use strict";
  var K = KC_OYUN, ANAHTAR = "kc-oyun-2048", N = 4, tas, skor, geriHak, onceki, kazandi, tahta, kimlik = 0, bitti, kayit;
  var oyun = K.kur({
    id: "2048", ad: "2048",
    anlat: ["Kaydır, aynı sayılar birleşsin.", "2048’e ulaş, durma devam et.", "Üç kez hamleni geri alabilirsin."],
    devamVar: function () { try { return !!JSON.parse(localStorage.getItem(ANAHTAR)); } catch (e) { return false; } },
    basla: basla, karsi: karsi, serbest: "Sonsuz", karsiAnlat: "İkiniz de aynı taşlarla başlarsınız. Süre bitince puanı yüksek olan kazanır.", bolum: { gorev: gorev, basla: bolumBasla }
  });
  function sakla() { if (oyun.mac) return; try { bitti ? localStorage.removeItem(ANAHTAR) : localStorage.setItem(ANAHTAR, JSON.stringify({ t: tas.map(function (x) { return [x.v, x.r, x.c]; }), s: skor, g: geriHak, k: kazandi, h: kayit, o: oyun.oturum, d: oyun.rnd.d })); } catch (e) {} }
  /* bölümler: ölçüsü değişen tahta, taş bloklar, buzlar ve hamle sınırı */
  var BK = window.KC_BOLUM && KC_BOLUM.b48, L = null;
  function gorev(n, veri) {
    var b = BK.oku(veri[n]), l = [b.g === "t" ? b.v + " sayısına ulaş" : b.g === "a" ? b.n + " kez " + b.v + " yap" : b.buz.length === 1 ? "Buzu kır" : b.buz.length + " buzu da kır", "En çok " + b.hamle + " hamle"];
    if (b.buz.length) l.push("Buz, yanında birleştirme yapınca kırılır"); else if (b.blok.length) l.push("Taş bloklar yerinden oynamaz"); return l;
  }
  function bolumBasla(n, veri) {
    var b = BK.oku(veri[n]); L = BK.kur(b); tas = []; bitti = false; tahtaKur(b); L.k.forEach(function (v, i) { if (v > 0) koy(v, Math.floor(i / b.c), i % b.c, "yeni"); });
    oyun.alt.innerHTML = '<p class="kr-n"></p>'; oyun.alt.firstChild.textContent = gorev(n, veri)[0]; bolumYaz();
  }
  function bolumYaz() { var b = L.b, bz = L.k.filter(function (v) { return v === -2; }).length; oyun.cubuk([["Kalan hamle", b.hamle - L.hamle], b.g === "t" ? ["En büyük", Math.max.apply(null, L.k) + "/" + b.v] : b.g === "a" ? [b.v + " yapılan", L.say + "/" + b.n] : ["Kalan buz", bz]]); }
  function bolumHamle(dr, dc) {
    tahta.querySelectorAll(".gider").forEach(function (e) { e.remove(); }); var b = L.b, s = BK.kay(L, [dr, dc]), yerde = {}, bir = {}; if (!s) return; tas.forEach(function (t) { yerde[t.r * b.c + t.c] = t; });
    s.yol.forEach(function (y) { var t = yerde[y[0]]; t.r = Math.floor(y[1] / b.c); t.c = y[1] % b.c; yer(t); (bir[y[1]] = bir[y[1]] || []).push(t); });
    s.bir.forEach(function (i) { var g = bir[i]; tas = tas.filter(function (t) { return g.indexOf(t) < 0; }); g.forEach(function (t) { t.el.classList.add("gider"); setTimeout(function () { t.el.remove(); }, 130); }); koy(L.k[i], Math.floor(i / b.c), i % b.c, "birlesti"); });
    s.kir.forEach(function (i) { oyun.alan.querySelectorAll(".t48 > i")[i].className = "kirik"; }); K.ses(s.kir.length ? "bilgi" : s.bir.length ? "sekme" : "tik", s.kir.length || !s.bir.length ? "" : "birles"); K.titret(s.kir.length ? 18 : s.bir.length ? 7 : 4);
    var son = function (g, m) { bitti = true; bolumYaz(); oyun.bolumBitir({ gecti: g, yildiz: g ? BK.yildiz(b, L.hamle) : 0, baslik: m, satirlar: [["Hamle", L.hamle + "/" + b.hamle], ["En büyük taş", Math.max.apply(null, L.k)]], bekle: 750 }); };
    if (BK.tamam(L)) return son(true); var i = BK.ekle(L); if (i >= 0) koy(L.k[i], Math.floor(i / b.c), i % b.c, "yeni"); bolumYaz(); if (L.hamle >= b.hamle) return son(false, "Hamlen bitti"); if (BK.tikali(L)) son(false, "Tahta doldu");
  }
  /* karşılıklı: iki oyuncu aynı taşlarla başlar, süre bitince puanı yüksek olan kazanır */
  function karsi(m) {
    var yerlestir = function (s) { tas = []; tahta.innerHTML = ""; s.g.forEach(function (v, i) { if (v) koy(v, Math.floor(i / N), i % N); }); skor = s.p; oyun.rnd.d = s.d; bitti = !!s.b; not(); }, not = function () { oyun.alt.innerHTML = '<p class="kr-n">' + (bitti ? "Hamlen kalmadı, rakibin oynuyor" : "Süre bitince puanı yüksek olan kazanır") + "</p>"; };
    onceki = null; geriHak = 0; kazandi = true; kayit = ""; oyun.otur({ b: null, t: 0 }); tahtaKur(); yerlestir(m.s); return function (e) { if (e.t === "esit") yerlestir(e.s); else if (e.t === "tikandi" && e.kim === m.ben) { bitti = true; not(); } };
  }
  function tahtaKur(b) { oyun.alan.innerHTML = '<div class="t48" dir="ltr" data-ceviri-yok role="application" aria-label="2048"' + (b ? ' style="--kc:' + b.c + ";--kr:" + b.r + '"' : "") + ">" + (b ? new Array(b.r * b.c).fill(0).map(function (_, i) { return b.blok.indexOf(i) >= 0 ? '<i class="blok"></i>' : b.buz.indexOf(i) >= 0 ? '<i class="buz"></i>' : "<i></i>"; }).join("") : "<i></i>".repeat(16)) + '<div class="t48-k"></div></div>'; tahta = oyun.alan.querySelector(".t48-k"); }
  function basla(sev, devam) {
    tas = []; skor = 0; geriHak = 3; onceki = null; kazandi = false; bitti = false; kayit = "";
    tahtaKur();
    oyun.alt.innerHTML = '<button type="button" class="oy-kucuk" id="t48-geri">' + K.S('<path d="M8 5L4 9l4 4M4 9h10a6 6 0 0 1 0 12h-3"/>') + '<span>Geri al</span><b data-ceviri-yok></b></button>';
    document.getElementById("t48-geri").onclick = geriAl;
    var d = null; if (devam) try { d = JSON.parse(localStorage.getItem(ANAHTAR)); } catch (e) {}
    if (d) { d.t.forEach(function (x) { koy(x[0], x[1], x[2]); }); skor = d.s; geriHak = d.g; kazandi = d.k; kayit = d.h || ""; oyun.otur(d.o); if (d.o) oyun.rnd.d = d.d; } else { ekle(); ekle(); }
    yaz(); sakla();
  }
  function yaz() {
    oyun.cubuk([["Puan", K.sayi(skor)], ["Rekor", K.sayi(Math.max(skor, oyun.rekor() || 0))]]);
    var b = document.getElementById("t48-geri"); if (b) b.disabled = !onceki || !geriHak; if (b) b.querySelector("b").textContent = geriHak;
  }
  function yer(t) { t.el.style.transform = "translate(" + t.c * 100 + "%," + t.r * 100 + "%)"; }
  function koy(v, r, c, tur) {
    var t = { v: v, r: r, c: c, el: document.createElement("div"), id: ++kimlik };
    t.el.className = "t48-t" + (tur ? " " + tur : ""); t.el.innerHTML = '<b class="t' + Math.min(v, 4096) + (v > 999 ? " uz" : "") + '">' + v + "</b>"; yer(t); tahta.appendChild(t.el); tas.push(t); return t;
  }
  function bos() { var d = {}, o = []; tas.forEach(function (t) { d[t.r * N + t.c] = 1; }); for (var i = 0; i < N * N; i++) if (!d[i]) o.push(i); return o; }
  function ekle() { var b = bos(); if (!b.length) return; var i = b[Math.floor(oyun.rnd() * b.length)]; koy(oyun.rnd() < 0.9 ? 2 : 4, Math.floor(i / N), i % N, "yeni"); }
  function resim() { return { t: tas.map(function (x) { return [x.v, x.r, x.c]; }), s: skor }; }
  function geriAl() {
    if (!onceki || !geriHak || !oyun.oynuyor()) return; geriHak--; kayit += "Z"; tahta.innerHTML = ""; tas = [];
    onceki.t.forEach(function (x) { koy(x[0], x[1], x[2]); }); skor = onceki.s; onceki = null; K.ses("kapat"); yaz(); sakla();
  }
  function hamle(dr, dc) {
    if (!oyun.oynuyor() || bitti) return; if (oyun.bolum != null) return bolumHamle(dr, dc);
    tahta.querySelectorAll(".gider").forEach(function (e) { e.remove(); });
    var once = resim(), g = []; for (var i = 0; i < N; i++) g.push([null, null, null, null]);
    tas.forEach(function (t) { g[t.r][t.c] = t; });
    var oldu = false, kazanc = 0, buyuk = 0, birlesen = [];
    for (var h = 0; h < N; h++) {
      var sira = []; for (var k = 0; k < N; k++) { var r = dr ? (dr > 0 ? N - 1 - k : k) : h, c = dc ? (dc > 0 ? N - 1 - k : k) : h; if (g[r][c]) sira.push(g[r][c]); }
      var p = 0, son = null;
      sira.forEach(function (t) {
        var hedef;
        if (son && son.v === t.v && !son.b) { son.b = t; hedef = son.y; kazanc += t.v * 2; buyuk = Math.max(buyuk, t.v * 2); birlesen.push([son.t, t, hedef]); }
        else { hedef = p++; son = { t: t, v: t.v, y: hedef, b: null }; }
        var rr = dr ? (dr > 0 ? N - 1 - hedef : hedef) : h, cc = dc ? (dc > 0 ? N - 1 - hedef : hedef) : h;
        if (t.r !== rr || t.c !== cc) { oldu = true; t.r = rr; t.c = cc; yer(t); }
      });
    }
    if (!oldu) return;
    onceki = once; skor += kazanc; kayit += dr ? (dr > 0 ? "D" : "U") : dc > 0 ? "R" : "L";
    birlesen.forEach(function (b) {
      tas = tas.filter(function (t) { return t !== b[0] && t !== b[1]; }); b[0].el.classList.add("gider"); b[1].el.classList.add("gider");
      koy(b[0].v * 2, b[1].r, b[1].c, "birlesti"); var e1 = b[0].el, e2 = b[1].el; setTimeout(function () { e1.remove(); e2.remove(); }, 130);
    });
    if (kazanc) { K.ses(buyuk >= 256 ? "basari" : "sekme", buyuk >= 256 ? "buyuk" : "birles", buyuk >= 256 ? 1 : .88 + Math.log(buyuk) * .05); K.titret(buyuk >= 128 ? 18 : 7); } else K.ses("tik");
    ekle(); yaz(); if (oyun.mac) { oyun.mac.yolla({ t: "h", h: kayit.slice(-1) }); if (!oynanir()) bitti = true; return; }
    if (!kazandi && buyuk >= 2048) { kazandi = true; kcBildirim("2048 yaptın! Devam edebilirsin.", "ok"); }
    if (!oynanir()) { bitti = true; sakla(); K.titret(40); oyun.bitir({ puan: skor, kayit: { h: kayit }, baslik: "Hamle kalmadı", satirlar: [["En büyük taş", Math.max.apply(null, tas.map(function (t) { return t.v; }))]], bekle: 900 }); } else sakla();
  }
  function oynanir() {
    if (bos().length) return true; var m = {}; tas.forEach(function (t) { m[t.r + "," + t.c] = t.v; });
    return tas.some(function (t) { return m[(t.r + 1) + "," + t.c] === t.v || m[t.r + "," + (t.c + 1)] === t.v; });
  }
  /* girdi: parmak kalkmadan, 24 px sürüklenince hamle yapılır */
  var bx = 0, by = 0, aktif = false;
  oyun.alan.addEventListener("pointerdown", function (e) { aktif = true; bx = e.clientX; by = e.clientY; });
  addEventListener("pointermove", function (e) { if (!aktif) return; var x = e.clientX - bx, y = e.clientY - by; if (Math.max(Math.abs(x), Math.abs(y)) < 24) return; aktif = false; Math.abs(x) > Math.abs(y) ? hamle(0, Math.sign(x)) : hamle(Math.sign(y), 0); });
  addEventListener("pointerup", function () { aktif = false; }); addEventListener("pointercancel", function () { aktif = false; });
  addEventListener("keydown", function (e) { var h = { ArrowUp: [-1, 0], ArrowDown: [1, 0], ArrowLeft: [0, -1], ArrowRight: [0, 1], w: [-1, 0], s: [1, 0], a: [0, -1], d: [0, 1] }[e.key]; if (h && oyun.oynuyor()) { e.preventDefault(); hamle(h[0], h[1]); } });
  window.__t48 = { hamle: hamle, bolum: function () { return L; }, durum: function () { return { skor: skor, tas: tas.map(function (t) { return [t.v, t.r, t.c]; }), bitti: bitti }; } };
})();
