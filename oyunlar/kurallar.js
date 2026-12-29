/* Oyunların ortak kuralları: aynı dosya hem sayfada (window.KC_KURAL) hem de skor sunucusunda (workers/kc-oyun) çalışır.
   Rastgelelik sunucunun verdiği tohumdan üretilir; oyun hamleleri kaydeder, sunucu aynı tohumla baştan oynatıp puanı kendisi hesaplar.
   Bu yüzden buradaki bir kural değişince sunucu da yeniden yayınlanmalıdır. Math.random, Date ve DOM kullanılmaz. */
(function (K) {
  "use strict";
  function rastgele(t) {                                      // mulberry32; .d durumu 2048 kaydında saklanır
    var f = function () { f.d = (f.d + 0x6D2B79F5) | 0; var x = Math.imul(f.d ^ (f.d >>> 15), 1 | f.d); x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x; return ((x ^ (x >>> 14)) >>> 0) / 4294967296; };
    f.d = t | 0; return f;
  }
  function karistir(a, r) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(r() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function hata(m) { throw new Error(m); }
  function tam(x, a, b) { return typeof x === "number" && x >= a && x <= b && Math.floor(x) === x; }

  /* ---- 2048 ---- kayıt: { h: "LURDZ…" } (Z = geri al) */
  var YON48 = { U: [-1, 0], D: [1, 0], L: [0, -1], R: [0, 1] };
  function ekle48(g, r) { var b = []; for (var i = 0; i < 16; i++) if (!g[i]) b.push(i); if (!b.length) return; var y = b[Math.floor(r() * b.length)]; g[y] = r() < 0.9 ? 2 : 4; }
  function kay48(g, y) {
    var n = new Array(16).fill(0), kazanc = 0, oldu = false, dr = y[0], dc = y[1];
    for (var h = 0; h < 4; h++) {
      var p = 0, son = 0, ilk = -1;
      for (var k = 0; k < 4; k++) {
        var r = dr ? (dr > 0 ? 3 - k : k) : h, c = dc ? (dc > 0 ? 3 - k : k) : h, v = g[r * 4 + c]; if (!v) continue;
        var hedef; if (son === v) { hedef = ilk; son = 0; v *= 2; kazanc += v; } else { hedef = p++; son = v; ilk = hedef; }
        var rr = dr ? (dr > 0 ? 3 - hedef : hedef) : h, cc = dc ? (dc > 0 ? 3 - hedef : hedef) : h; n[rr * 4 + cc] = v; if (rr !== r || cc !== c) oldu = true;
      }
    }
    return { g: n, kazanc: kazanc, oldu: oldu };
  }
  function bitti48(g) { for (var i = 0; i < 16; i++) { if (!g[i] || i % 4 < 3 && g[i] === g[i + 1] || i < 12 && g[i] === g[i + 4]) return false; } return true; }
  function dogrula48(t, sev, k) {
    if (typeof k.h !== "string" || k.h.length > 60000 || !/^[UDLRZ]*$/.test(k.h)) hata("kayit");
    var r = rastgele(t), g = new Array(16).fill(0), s = 0, once = null, hak = 3; ekle48(g, r); ekle48(g, r);
    for (var i = 0; i < k.h.length; i++) {
      if (k.h[i] === "Z") { if (!once || !hak) hata("geri"); hak--; g = once.g; s = once.s; once = null; continue; }
      if (bitti48(g)) hata("bitmis"); var x = kay48(g, YON48[k.h[i]]); if (!x.oldu) hata("hamle"); once = { g: g, s: s }; g = x.g; s += x.kazanc; ekle48(g, r);
    }
    if (!bitti48(g)) hata("bitmemis");
    return { puan: s, enAzMs: k.h.length * 55 };
  }

  /* ---- Yılan ---- kayıt: { sa: satır sayısı, h: [adım, yön, adım, yön…] } ; yön 0 yukarı 1 sağ 2 aşağı 3 sol */
  var YSEV = { yavas: [190, 5], normal: [145, 10], hizli: [108, 15] }, YSU = 13, YYON = [[0, -1], [1, 0], [0, 1], [-1, 0]];
  function yem(d, r) {
    var x, y, n = 0, dolu = function () { return d.yil.some(function (p) { return p[0] === x && p[1] === y; }) || d.yem && d.yem.x === x && d.yem.y === y || d.ozel && d.ozel.x === x && d.ozel.y === y; };
    do { x = Math.floor(r() * YSU); y = Math.floor(r() * d.sa); } while (dolu() && n++ < 900);
    return { x: x, y: y, g: Math.floor(r() * 8), kal: 7000 };
  }
  function yilanKur(r, sev, sa) {
    var o = Math.floor(sa / 2), d = { sa: sa, puanlik: YSEV[sev][1], yil: [[5, o], [4, o], [3, o], [2, o]], kuyruk: [1, o], yon: 1, skor: 0, sayac: 0, adim: YSEV[sev][0], n: 0, gecen: 0, ozel: null, yem: null, olu: false };
    d.yem = yem(d, r); return d;
  }
  function yilanAdim(d, r, yon) {                             // olan: "" | "yem" | "ozel" | "ikisi" | "olum"
    if (yon != null) { if (yon === d.yon || (yon + 2) % 4 === d.yon) hata("yon"); d.yon = yon; }
    d.n++; d.gecen += d.adim; if (d.ozel) { d.ozel.kal -= d.adim; if (d.ozel.kal <= 0) d.ozel = null; }
    var v = YYON[d.yon], b = [d.yil[0][0] + v[0], d.yil[0][1] + v[1]], ye = b[0] === d.yem.x && b[1] === d.yem.y, oz = d.ozel && b[0] === d.ozel.x && b[1] === d.ozel.y;
    if (b[0] < 0 || b[1] < 0 || b[0] >= YSU || b[1] >= d.sa || d.yil.some(function (p, i) { return (ye || i < d.yil.length - 1) && p[0] === b[0] && p[1] === b[1]; })) { d.olu = true; return "olum"; }
    d.yil.unshift(b);
    if (ye) { d.kuyruk = d.yil[d.yil.length - 1]; d.skor += d.puanlik; d.sayac++; d.adim = Math.max(72, d.adim * 0.975); d.yem = null; d.yem = yem(d, r); if (d.sayac % 5 === 0) d.ozel = yem(d, r); } else d.kuyruk = d.yil.pop();
    if (oz) { d.skor += d.puanlik * 5; if (!(ye && d.sayac % 5 === 0)) d.ozel = null; }
    return ye ? (oz ? "ikisi" : "yem") : oz ? "ozel" : "";
  }
  function dogrulaYilan(t, sev, k) {
    if (!YSEV[sev] || !tam(k.sa, 12, 24) || !Array.isArray(k.h) || k.h.length > 60000 || k.h.length % 2) hata("kayit");
    var r = rastgele(t), d = yilanKur(r, sev, k.sa), i = 0;
    while (!d.olu) { if (d.n > 150000) hata("uzun"); var y = null; if (i < k.h.length && k.h[i] === d.n) { y = k.h[i + 1]; if (!tam(y, 0, 3)) hata("yon"); i += 2; } yilanAdim(d, r, y); }
    if (i !== k.h.length) hata("fazla");
    return { puan: d.skor, enAzMs: d.gecen };
  }
  /* Elmas Yılan'ın kuralları oyunlar/elmas-yilan/cekirdek.js'dedir (sayfada ve sunucuda bu dosyadan sonra yüklenir) */

  /* ---- Hafıza ---- kayıt: { h: [kart, kart…], sn } */
  var HSEV = { kolay: [3, 4, 1], orta: [4, 5, 2], zor: [5, 6, 3] }, HCESIT = 20;
  function hafizaKur(r, sev) { var s = HSEV[sev], b = []; for (var i = 0; i < HCESIT; i++) b.push(i); b = karistir(b, r).slice(0, s[0] * s[1] / 2); return karistir(b.concat(b), r); }
  function hafizaPuan(sev, hamle, sn) { var s = HSEV[sev], c = s[0] * s[1] / 2; return Math.max(c * 20, c * 100 - (hamle - c) * 12 - sn * 2) * s[2]; }
  function dogrulaHafiza(t, sev, k) {
    if (!HSEV[sev] || !Array.isArray(k.h) || k.h.length > 4000 || k.h.length % 2 || !tam(k.sn, 0, 86400)) hata("kayit");
    var d = hafizaKur(rastgele(t), sev), bulunan = {}, n = 0, ms = 0;
    for (var i = 0; i < k.h.length; i += 2) { var a = k.h[i], b = k.h[i + 1]; if (!tam(a, 0, d.length - 1) || !tam(b, 0, d.length - 1) || a === b || bulunan[a] || bulunan[b]) hata("kart"); ms += 240; if (d[a] === d[b]) { bulunan[a] = bulunan[b] = 1; n += 2; } else ms += 800; }
    if (n !== d.length) hata("bitmemis"); if (k.sn * 1000 + 700 < ms) hata("sure");
    return { puan: hafizaPuan(sev, k.h.length / 2, k.sn), enAzMs: k.sn * 1000 };
  }

  /* ---- Kelime Avı ---- kayıt: { haric: önceki konu, b: [[r, c, r2, c2]…], ip: kullanılan ipucu, sn } */
  var KSEV = { kolay: [8, 6, [[0, 1], [1, 0]], 3, 6, 1, 120], orta: [10, 8, [[0, 1], [1, 0], [1, 1], [-1, 1]], 4, 8, 2, 210], zor: [11, 10, [[0, 1], [1, 0], [1, 1], [-1, 1], [0, -1], [-1, 0], [-1, -1], [1, -1]], 5, 9, 3, 330] };
  var HARF = "AAAAAAAEEEEEEEİİİİİNNNNNRRRRRLLLLIIIIKKKDDDMMMUUTTTSSSYYBBOOÜÜŞZGHÇĞVCÖP";
  /* rastgele harfler yan yana gelince uygunsuz bir sözcük oluşursa tahta yeniden doldurulur */
  var KIRLI = new RegExp("AMK|AMC|AMI[NK]|S[İI]K|G[ÖO]T|P[İI]Ç|YARR?A|OROS|KAHP|IBNE|İBNE|PUŞT|TAŞŞ|DÖL");
  function kirli(x) { return KIRLI.test(x) || KIRLI.test(x.split("").reverse().join("")); }
  function kelimeYerles(r, kume, s, haric) {
    var N = s[0], ad = Object.keys(kume).filter(function (k) { return k !== haric; }), konu = ad[Math.floor(r() * ad.length)], sec = [], g = [], hedef = [];
    karistir(kume[konu].filter(function (w) { return w.length >= s[3] && w.length <= Math.min(N, s[4]); }), r).forEach(function (w) { if (sec.length < s[1] && !sec.some(function (x) { return x.indexOf(w) >= 0 || w.indexOf(x) >= 0; })) sec.push(w); });
    if (sec.length < s[1]) return null; sec.sort(function (a, b) { return b.length - a.length; });
    for (var i = 0; i < N * N; i++) g.push("");
    for (i = 0; i < sec.length; i++) {
      var w = sec[i], oldu = false;
      for (var d = 0; d < 240 && !oldu; d++) {
        var y = s[2][Math.floor(r() * s[2].length)], a = Math.floor(r() * N), c = Math.floor(r() * N), as = a + y[0] * (w.length - 1), cs = c + y[1] * (w.length - 1);
        if (as < 0 || cs < 0 || as >= N || cs >= N) continue; var uy = true;
        for (var k = 0; k < w.length; k++) { var h = g[(a + y[0] * k) * N + c + y[1] * k]; if (h && h !== w[k]) { uy = false; break; } }
        if (!uy) continue; for (k = 0; k < w.length; k++) g[(a + y[0] * k) * N + c + y[1] * k] = w[k]; hedef.push({ w: w, r: a, c: c, y: y }); oldu = true;
      }
      if (!oldu) return null;
    }
    return { N: N, konu: konu, g: g, hedef: hedef };
  }
  function kelimeKur(r, kume, sev, haric) {
    var s = Array.isArray(sev) ? sev : KSEV[sev], t = null; for (var d = 0; d < 400 && !t; d++) t = kelimeYerles(r, kume, s, haric); if (!t) hata("tahta");
    var N = t.N, bosl = t.g.map(function (x) { return !x; });
    for (d = 0; d < 60; d++) {
      t.g = t.g.map(function (x, i) { return bosl[i] ? HARF[Math.floor(r() * HARF.length)] : x; });
      var g = t.g, h = []; for (var i = 0; i < N; i++) { var a = "", b = ""; for (var j = 0; j < N; j++) { a += g[i * N + j]; b += g[j * N + i]; } h.push(a, b); }
      for (i = -N + 1; i < 2 * N; i++) { var e = "", f = ""; for (j = 0; j < N; j++) { if (i + j >= 0 && i + j < N) e += g[j * N + i + j]; if (i - j >= 0 && i - j < N) f += g[j * N + i - j]; } h.push(e, f); }
      if (!h.some(kirli)) break;
    }
    return t;
  }
  function kelimeOku(t, a) { var n = Math.max(Math.abs(a[2] - a[0]), Math.abs(a[3] - a[1])), yr = Math.sign(a[2] - a[0]), yc = Math.sign(a[3] - a[1]), w = ""; for (var i = 0; i <= n; i++) w += t.g[(a[0] + yr * i) * t.N + a[1] + yc * i]; return w; }
  function kelimeBul(t, a) { var w = kelimeOku(t, a), x = w.split("").reverse().join(""); return t.hedef.filter(function (h) { return !h.b && (h.w === w || h.w === x); })[0]; }
  function kelimePuan(t, sev, ip, sn) { var s = KSEV[sev]; return Math.max(0, t.hedef.reduce(function (p, x) { return p + (x.b ? x.w.length * 10 * s[5] : 0); }, 0) - ip * 15 * s[5]) + (sn == null ? 0 : Math.max(0, s[6] - sn) * s[5]); }
  function dogrulaKelime(t, sev, k, veri) {
    if (typeof sev !== "string" || !KSEV[sev] || !Array.isArray(k.b) || k.b.length > 20 || !tam(k.ip, 0, 3) || !tam(k.sn, 0, 86400) || typeof k.haric !== "string") hata("kayit");
    var d = kelimeKur(rastgele(t), veri.kelimeler, sev, k.haric), N = d.N;
    k.b.forEach(function (a) { if (!Array.isArray(a) || a.length !== 4 || !a.every(function (x) { return tam(x, 0, N - 1); })) hata("yer"); var x = kelimeBul(d, a); if (!x) hata("kelime"); x.b = true; });
    if (d.hedef.some(function (h) { return !h.b; })) hata("bitmemis"); if (k.sn < d.hedef.length * 0.7) hata("sure");
    return { puan: kelimePuan(d, sev, k.ip, k.sn), enAzMs: k.sn * 1000 };
  }

  /* ---- Refleks ---- kayıt: { s: [ms ×5] } ; insan sınırının altı kabul edilmez */
  function refleksBekle(r) { return 1400 + r() * 3200; }
  function dogrulaRefleks(t, sev, k) {
    if (!Array.isArray(k.s) || k.s.length !== 5 || !k.s.every(function (x) { return typeof x === "number" && x >= 100 && x <= 20000; })) hata("kayit");
    var o = k.s.reduce(function (a, b) { return a + b; }, 0) / 5, en = Math.min.apply(null, k.s), cok = Math.max.apply(null, k.s); if (o < 130 || cok - en < 3) hata("imkansiz");
    return { puan: Math.round(o), enAzMs: 5 * 1400 + o * 5 };
  }

  /* ---- Bilgi Yarışması ---- kayıt: { s: [[konu, soru no, şık (0 doğru, −1 boş), kalan sn]×10] } */
  function bilgiPuan(kal, seri) { return 100 + Math.round(Math.max(0, kal)) * 5 + Math.min(4, seri - 1) * 20; }
  function dogrulaBilgi(t, sev, k, veri) {
    var D = veri.sorular; if (!Array.isArray(k.s) || k.s.length !== 10 || sev !== "karisik" && !D[sev]) hata("kayit");
    var gor = {}, say = {}, puan = 0, seri = 0, ms = 0;
    k.s.forEach(function (x) {
      if (!Array.isArray(x) || !Object.prototype.hasOwnProperty.call(D, x[0]) || !tam(x[1], 0, D[x[0]].length - 1) || !tam(x[2], -1, 3) || typeof x[3] !== "number" || !(x[3] >= 0 && x[3] <= 20) || sev !== "karisik" && x[0] !== sev) hata("soru");
      var a = x[0] + "/" + x[1]; if (gor[a]) hata("yineleme"); gor[a] = 1; say[x[0]] = (say[x[0]] || 0) + 1; if (sev === "karisik" && say[x[0]] > 2) hata("dagilim");
      ms += (20 - x[3]) * 1000; if (x[2] === 0) { seri++; puan += bilgiPuan(x[3], seri); } else seri = 0;
    });
    if (ms < 8000) hata("imkansiz");
    return { puan: puan, enAzMs: ms };
  }

  /* ---- Sudoku ---- Bulmaca bankasından (veri/sudoku.json) biri seçilir, rakam ve satır/sütun yer değişimiyle yenilenir; tek çözüm bozulmaz.
     kayıt: { h: [hücre, rakam, …] (rakam 1-9 yazıldı, 11-19 ipucuyla açıldı), sn } ; silme ve notlar puanı etkilemediği için yazılmaz */
  var SSEV = { kolay: [1000, 15], orta: [2000, 25], zor: [3500, 40], uzman: [5000, 60] };
  function sudokuCoz(g) {
    var s = g.slice(), r = [], c = [], b = [], i; for (i = 0; i < 9; i++) r[i] = c[i] = b[i] = 0;
    var B = function (i) { return Math.floor(i / 27) * 3 + Math.floor(i % 9 / 3); }, ek = function (i, v) { var m = 1 << v; r[Math.floor(i / 9)] ^= m; c[i % 9] ^= m; b[B(i)] ^= m; };
    s.forEach(function (v, i) { if (v) ek(i, v); });
    return (function f() {
      var en = 99, y = -1, em = 0; for (var i = 0; i < 81; i++) if (!s[i]) { var m = 1022 & ~(r[Math.floor(i / 9)] | c[i % 9] | b[B(i)]), k = 0; for (var z = m; z; z &= z - 1) k++; if (k < en) { en = k; y = i; em = m; if (k < 2) break; } }
      if (y < 0) return true; for (var v = 1; v < 10; v++) if (em >> v & 1) { s[y] = v; ek(y, v); if (f()) return true; s[y] = 0; ek(y, v); } return false;
    })() ? s : null;
  }
  function sudokuKur(r, veri, sev) {
    var l = veri[sev], k = l[Math.floor(r() * l.length)], n = [1, 2, 3, 4, 5, 6, 7, 8, 9], d = karistir(n, r), e = function () { var o = []; karistir([0, 1, 2], r).forEach(function (x) { karistir([0, 1, 2], r).forEach(function (y) { o.push(x * 3 + y); }); }); return o; }, R = e(), C = e(), T = r() < 0.5, g = [];
    for (var i = 0; i < 81; i++) { var a = R[Math.floor(i / 9)], b = C[i % 9], v = +k[T ? b * 9 + a : a * 9 + b]; g.push(v ? d[v - 1] : 0); }
    return { soru: g, cozum: sudokuCoz(g) };
  }
  function sudokuPuan(sev, sn, hata, ipucu) { var s = SSEV[sev]; return Math.max(Math.round(s[0] / 10), Math.round((s[0] * (0.4 + 0.6 * Math.max(0, 1 - sn / (s[1] * 60))) - s[0] * (hata * 0.05 + ipucu * 0.08)) / 5) * 5); }
  function dogrulaSudoku(t, sev, k, veri) {
    if (!SSEV[sev] || !Array.isArray(k.h) || k.h.length > 6000 || k.h.length % 2 || !tam(k.sn, 0, 864000)) hata("kayit");
    var d = sudokuKur(rastgele(t), veri.sudoku, sev), g = d.soru.slice(), yan = 0, ip = 0, el = 0;
    for (var i = 0; i < k.h.length; i += 2) { var c = k.h[i], v = k.h[i + 1]; if (!tam(c, 0, 80) || !tam(v, 1, 19) || v === 10 || d.soru[c]) hata("hucre"); if (v > 10) { v -= 10; if (v !== d.cozum[c]) hata("ipucu"); ip++; } else { el++; if (v !== d.cozum[c]) yan++; } g[c] = v; }
    if (g.some(function (v, i) { return v !== d.cozum[i]; })) hata("bitmemis"); if (k.sn < el * 0.45) hata("sure");
    return { puan: sudokuPuan(sev, k.sn, yan, ip), enAzMs: k.sn * 1000 };
  }

  /* ---- Kampüs Koşusu ---- kayıt: { n: toplam adım, h: [adım, hareket, …] } ; hareket 0 sol, 1 sağ, 2 zıpla, 3 kay. Saniyede 60 adım.
     Uzunluklar metre; yol ileri doğru artar. Yalnız + − × ÷ kullanılır ki her cihazda aynı sonuç çıksın. */
  var KS = { SERIT: 2.1, DT: 1 / 60, BOY: 1.55, EGIK: 0.75, VY: 8.6, G: 24.6, KAY: 45, GUC: 600, OTO: 9, RAMPA: 5.2, CATI: 2.6 };
  var KTUR = { bariyer: [0.5, 0.84], saksi: [0.7, 0.80], pankart: [0.2, 2.35, 1.16], kitaplar: [1.2, 2.45], kulube: [1.3, 2.4], otobus: [9, 2.6], rampa: [5.2, 2.6] };   // boy, yükseklik, altı boşsa alt sınırı
  function kosuHiz(s) { return 10 + 14 * (1 - 1 / (1 + s / 1500)); }
  function kosuKur() { return { n: 0, s: 0, v: 10, l: 0, l0: 0, x: 0, y: 0, vy: 0, kay: 0, kb: 0, zb: 0, sen: 0, koru: 0, mik: 0, kal: 0, iki: 0, yildiz: 0, ek: 0, olu: 0, uc: 26, no: 0, son: "", ek2: 0, en: [], yi: [], olay: [] }; }
  function kosuUret(d, r) {
    var z = d.uc, v = kosuHiz(z), i, q, ek = function (k, l, a, hz) { d.en.push({ no: d.no++, k: k, l: l, a: a, b: a + KTUR[k][0], h: KTUR[k][1], alt: KTUR[k][2] || 0, hz: hz || 0 }); }, yl = function (l, a, y, g) { d.yi.push({ no: d.no++, l: l, s: a, y: y, g: g || 0 }); };
    var alcak = function () { return r() < 0.55 ? "bariyer" : "saksi"; }, dolu = function () { return r() < 0.55 ? "kitaplar" : "kulube"; }, kar = function () { return karistir([-1, 0, 1], r); };
    var dizi = function (l, a, n, y) { for (var i = 0; i < n; i++) yl(l, a + i * 1.6, y); }, kavis = function (l, m) { var T = KS.VY / KS.G; for (var i = -2; i < 3; i++) { var t = T + i * 0.13; yl(l, m + v * i * 0.13, 0.75 + KS.VY * t - KS.G * t * t / 2); } };
    var guc = function (l, a, y) { var t = d.ek2++; if (t % 3 === 1) yl(l, a, y, 1 + Math.floor(r() * 3)); };                              // 1 mıknatıs, 2 kalkan, 3 iki kat
    var satir = function (a, yasak) {                                                                                                     // bir sıra engel; en az bir şerit geçilebilir
      var g = [], ac = kar().filter(function (l) { return l !== yasak; })[0]; [-1, 0, 1].forEach(function (l) { if (l === yasak) return; var x = r(), k = l === ac ? (x < 0.34 ? "" : x < 0.72 ? "a" : "u") : x < 0.24 ? "" : x < 0.46 ? "a" : x < 0.60 ? "u" : "d"; if (k) ek(k === "a" ? alcak() : k === "u" ? "pankart" : dolu(), l, a); if (l === ac) g = [l, k]; });
      if (g[1] === "a") kavis(g[0], a + 0.3); else dizi(g[0], a - 3.2, 5, g[1] === "u" ? 0.45 : 0.75);
    };
    var zor = Math.min(1, z / 1800), p = r(), t = z < 90 ? "sira" : p < 0.30 ? "sira" : p < 0.48 ? "koridor" : p < 0.64 ? "cati" : p < 0.74 + zor * 0.06 ? "gelen" : p < 0.90 ? "slalom" : "nefes"; if (t === d.son && t !== "sira") t = "sira"; d.son = t;
    if (t === "sira") { satir(z); z += 1.5; if (z > 400 && r() < 0.35 + zor * 0.35) { z += v * 0.78 + 3; satir(z); z += 1.5; } }
    else if (t === "koridor") {
      q = kar(); var n = 1 + (r() < 0.45 + zor * 0.3 ? 1 : 0), L = n * (KS.OTO + 0.6); for (i = 0; i < n; i++) { ek("otobus", q[1], z + i * (KS.OTO + 0.6)); if (r() < 0.75) ek("otobus", q[2], z + i * (KS.OTO + 0.6)); else ek(dolu(), q[2], z + i * (KS.OTO + 0.6) + 3); }
      dizi(q[0], z - 1, Math.floor(L / 1.6), 0.75); if (n > 1) { ek(r() < 0.5 ? alcak() : "pankart", q[0], z + L / 2 + 1); d.yi = d.yi.filter(function (y) { return !(y.l === q[0] && Math.abs(y.s - z - L / 2 - 1.3) < 2.4 && !y.g && y.s > z - 2); }); } z += L;
    } else if (t === "cati") {
      q = kar(); var m = 1 + Math.floor(r() * (2 + zor)), a = z + KS.RAMPA; ek("rampa", q[0], z); for (i = 0; i < 3; i++) yl(q[0], z + 1 + i * 1.6, 0.75 + KS.CATI * (1 + i * 1.6) / KS.RAMPA);
      for (i = 0; i < m; i++) { ek("otobus", q[0], a + i * (KS.OTO + 0.1)); dizi(q[0], a + 1 + i * (KS.OTO + 0.1), 5, KS.CATI + 0.75); } guc(q[0], a + m * 9 - 2, KS.CATI + 1); z = a + m * 9.1;
      ek("otobus", q[1], a - 2); for (i = 0; i < m; i++) { if (i || r() < 0.6) ek(r() < 0.6 ? alcak() : "pankart", q[2], a + 3 + i * (v * 0.45 + 9)); if (a + 3 + i * (v * 0.45 + 9) > z) z = a + 5 + i * (v * 0.45 + 9); }
    } else if (t === "gelen") { q = kar(); ek("otobus", q[0], z + 36, 7); satir(z + 6, q[0]); satir(z + 9 + v * 0.95, q[0]); z = Math.max(z + 37, z + 12 + v * 0.95); }
    else if (t === "slalom") { var l = Math.floor(r() * 3) - 1, yn = r() < 0.5 ? -1 : 1, g = v * 0.66 + 3.5; for (i = 0; i < 3; i++) { [-1, 0, 1].forEach(function (x) { if (x !== l) ek(dolu(), x, z); }); dizi(l, z - 1.6, 3, 0.75); z += g; if (l + yn > 1 || l + yn < -1) yn = -yn; l += yn; } z -= g - 1.5; }
    else { q = kar(); dizi(q[0], z, 7, 0.75); dizi(q[1], z + 14, 7, 0.75); guc(q[2], z + 12, 1); d.ek2 += d.ek2 % 3 === 1 ? 0 : 1; z += 24; }
    d.uc = z + v * (1.12 - zor * 0.26) + 5;
  }
  function kosuYuk(o, s) { return o.k === "rampa" ? Math.min(o.h, Math.max(0, o.h * (s - o.a) / KS.RAMPA)) : o.h; }
  function kosuAdim(d, r, har) {                              // d.olay: bu adımda olanlar
    var i, o, y, S = KS.SERIT, DT = KS.DT; d.olay.length = 0; d.n++; while (d.uc < d.s + 170) kosuUret(d, r);
    if (har === 0 && d.l > -1 || har === 1 && d.l < 1) { d.l0 = d.l; d.l += har ? 1 : -1; d.olay.push("serit"); } else if (har === 2) d.zb = 9; else if (har === 3) { if (d.y > d.yer + 0.02) { d.vy = -17; d.kb = 1; } else { d.kay = KS.KAY; d.olay.push("kay"); } }
    d.v = kosuHiz(d.s); d.s += d.v * DT; var hx = d.l * S, e = 12.6 * DT, x0 = d.x; d.x = Math.abs(hx - d.x) <= e ? hx : d.x + (hx > d.x ? e : -e);
    if (d.kay) d.kay--; if (d.zb) d.zb--; if (d.sen) d.sen--; if (d.koru) d.koru--; if (d.mik) d.mik--; if (d.iki) d.iki--;
    var yer = 0; for (i = 0; i < d.en.length; i++) { o = d.en[i]; if (o.hz && o.a - d.s < 75) { o.a -= o.hz * DT; o.b -= o.hz * DT; } if (o.yok || o.alt || o.a > d.s || o.b < d.s || Math.abs(o.l * S - d.x) > 1.05) continue; y = kosuYuk(o, d.s); if (y <= d.y + 0.5 && y > yer) yer = y; }
    if (d.y > yer + 0.001 || d.vy > 0) { d.vy -= KS.G * DT; d.y += d.vy * DT; if (d.y <= yer) { d.y = yer; d.vy = 0; d.olay.push("in"); if (d.kb) { d.kb = 0; d.kay = KS.KAY; d.olay.push("kay"); } } else if (o && d.yer > yer + 0.6 && d.vy > -1 && d.vy < 0) d.olay.push("dus"); } else d.y = yer; d.yer = yer;
    if (d.zb && d.y <= yer + 0.001) { d.zb = 0; d.kay = 0; d.vy = KS.VY; d.y += 0.002; d.olay.push("zipla"); }
    var boy = d.kay ? KS.EGIK : KS.BOY;
    for (i = 0; i < d.en.length; i++) {
      o = d.en[i]; if (o.yok || o.a > d.s + 0.28 || o.b < d.s - 0.2 || Math.abs(o.l * S - d.x) > 1.0) continue;
      if (o.alt ? !(d.y + boy > o.alt && d.y < o.h) : d.y >= kosuYuk(o, d.s + 0.28) - 0.5) continue; if (d.koru) continue;
      if (Math.abs(o.l * S - x0) > 1.0 && o.a < d.s && !d.sen) { i = d.l; d.l = d.l0; d.l0 = i; d.x = x0; d.sen = 270; d.olay.push("sendele"); break; }                // yandan sürtme: geri iter, kısa sürede ikincisi bitirir
      if (d.kal) { d.kal = 0; o.yok = 1; d.koru = 70; d.olay.push("kalkan"); break; } d.olu = 1; d.olay.push("carpma"); d.carpan = o.k; break;
    }
    for (i = 0; i < d.yi.length; i++) {
      o = d.yi[i]; if (o.al || o.s > d.s + (d.mik ? 3 : 0.7)) continue; if (o.s < d.s - 0.7 || !(d.mik && !o.g) && (Math.abs(o.l * S - d.x) > 0.95 || Math.abs(o.y - d.y - 0.75) > (o.g ? 1.3 : 1.05))) continue;
      o.al = d.n; if (!o.g) { d.yildiz++; d.ek += d.iki ? 20 : 10; d.olay.push("yildiz"); } else { if (o.g === 1) d.mik = KS.GUC; else if (o.g === 2) d.kal = 1; else d.iki = KS.GUC; d.olay.push("guc"); }
    }
    if (d.n % 30 === 0) { d.en = d.en.filter(function (o) { return o.b > d.s - 14; }); d.yi = d.yi.filter(function (o) { return o.s > d.s - 8; }); }
    d.puan = Math.floor(d.s) + d.ek; return d;
  }
  function dogrulaKosu(t, sev, k) {
    if (!tam(k.n, 1, 216000) || !Array.isArray(k.h) || k.h.length % 2 || k.h.length > 60000) hata("kayit");
    var r = rastgele(t), d = kosuKur(), j = 0; d.yer = 0; for (var i = 0; i < k.n; i++) { var h = null; if (j < k.h.length && k.h[j] === i) { h = k.h[j + 1]; j += 2; if (!tam(h, 0, 3)) hata("hareket"); } if (d.olu) hata("bitmis"); kosuAdim(d, r, h); }
    if (!d.olu || j !== k.h.length) hata("bitmemis"); return { puan: d.puan, enAzMs: k.n * 1000 / 60 * 0.95 };
  }

  K.KC_KURAL = {
    rastgele: rastgele, karistir: karistir,
    oyunlar: { "2048": { dogrula: dogrula48 }, yilan: { dogrula: dogrulaYilan }, hafiza: { dogrula: dogrulaHafiza }, "kelime-avi": { dogrula: dogrulaKelime }, refleks: { dogrula: dogrulaRefleks, ters: true }, bilgi: { dogrula: dogrulaBilgi }, sudoku: { dogrula: dogrulaSudoku }, "kampus-kosusu": { dogrula: dogrulaKosu } },
    yilan: { SU: YSU, YON: YYON, kur: yilanKur, adim: yilanAdim }, hafiza: { SEV: HSEV, kur: hafizaKur, puan: hafizaPuan },
    kelime: { SEV: KSEV, kur: kelimeKur, bul: kelimeBul, puan: kelimePuan }, refleks: { bekle: refleksBekle }, bilgi: { puan: bilgiPuan }, sudoku: { kur: sudokuKur, puan: sudokuPuan, coz: sudokuCoz },
    k48: { YON: YON48, ekle: ekle48, kay: kay48, bitti: bitti48 },
    kosu: { S: KS, TUR: KTUR, kur: function () { var d = kosuKur(); d.yer = 0; return d; }, adim: kosuAdim, yuk: kosuYuk }
  };
})(typeof globalThis !== "undefined" ? globalThis : window);
