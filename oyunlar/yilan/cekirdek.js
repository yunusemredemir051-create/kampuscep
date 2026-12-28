/* Yılan'ın kuralları: yılan her yöne serbestçe döner, gövde başın izlediği yolu izler. Aynı dosya sayfada, puanı hesaplayan sunucuda (workers/kc-oyun),
   ortak alanın hakeminde (oyunlar/karsi.js) ve bölüm testinde çalışır.
   Saniyede 60 sabit adım. Sonuç her telefonda ve sunucuda birebir aynı çıksın diye yalnızca + − × ÷ ve karekök kullanılır, sinüs tablosu burada hesaplanır;
   Math.sin, Math.random, Date ve DOM kullanılmaz (Math.atan2 yalnızca botta vardır, bot kararı kayda yön olarak geçer).
   Yön: 0–1023 arası tam sayı (tam tur 1024). Kayıt: her değişiklik için "kaç adım sonra" + "yön", harf dizisi olarak.
     Sonsuz mod: sonsuzKur(tohum, harita) · bölüm: bolumKur(veri) · adim(s, yön ya da null) · dogrula(tohum, harita, kayıt)
     Ortak alan: Alan.kur / Alan.adim (2–8 yılan) */
(function (K) {
  "use strict";
  var R = K.KC_KURAL, TUR = 4096, SN = 60, GOV = 17, HARITA = ["orman", "col", "buz", "tapinak"], AZAMI = SN * 60 * 25, ELMAS_ARA = 1500;
  var SIN = (function () { var t = new Array(TUR), p = 3.141592653589793, i, x, a, b, k; for (i = 0; i <= 1024; i++) { x = i * p / 2048; a = x; b = x; for (k = 1; k < 12; k++) { a = -a * x * x / ((2 * k) * (2 * k + 1)); b += a; } t[i] = b; } for (i = 1025; i < 2048; i++) t[i] = t[2048 - i]; t[2048] = 0; for (i = 2049; i < TUR; i++) t[i] = -t[i - 2048]; return t; })();
  function si(a) { return SIN[a & 4095]; } function co(a) { return SIN[(a + 1024) & 4095]; }
  function hata(m) { throw new Error(m); }
  function tam(x, a, b) { return typeof x === "number" && x >= a && x <= b && Math.floor(x) === x; }
  function kare(x, y) { return x * x + y * y; }

  /* ---- engel ---- [tür, x, y, yarıçap, x2, y2, tur süresi]; x2 varsa iki nokta arasında gidip gelir, yeri yalnızca adım sayısına bağlıdır */
  function yer(e, n, c) { if (e.length < 7) { c[0] = e[1]; c[1] = e[2]; return c; } var P = e[6], t = n % P, h = P / 2, k = t < h ? t / h : (P - t) / h; k = k * k * (3 - 2 * k); c[0] = e[1] + (e[4] - e[1]) * k; c[1] = e[2] + (e[5] - e[2]) * k; return c; }
  function parca(px, py, e) { if (e.length < 7) return kare(px - e[1], py - e[2]); var dx = e[4] - e[1], dy = e[5] - e[2], u = ((px - e[1]) * dx + (py - e[2]) * dy) / (dx * dx + dy * dy); u = u < 0 ? 0 : u > 1 ? 1 : u; return kare(px - e[1] - dx * u, py - e[2] - dy * u); }

  /* ---- tek yılan ---- iz: başın geçtiği noktalar (x, y, o ana kadarki yol); gövde bu izin son "boy" kadarıdır */
  function yilan(x, y, a, boy) { var s = { x: x, y: y, a: a, hd: -1, boy: boy, yol: 0, ix: [], iy: [], id: [], b: 0 }, n = Math.ceil(boy / 4); for (var i = n; i >= 0; i--) { s.ix.push(x - co(a) * i * 4); s.iy.push(y - si(a) * i * 4); s.id.push(-i * 4); } return s; }
  function yuru(y, hiz, don) {
    if (y.hd >= 0) { var f = ((y.hd * 4 - y.a + 6144) & 4095) - 2048, w = Math.floor(don); y.a = (y.a + (f > w ? w : f < -w ? -w : f) + TUR) & 4095; }
    y.x += co(y.a) * hiz; y.y += si(y.a) * hiz; y.yol += hiz; y.ix.push(y.x); y.iy.push(y.y); y.id.push(y.yol); while (y.id[y.b] < y.yol - y.boy - 170) y.b++;                                                        /* kuyruğun ardında kalan 170 birim, ışık izi çizilsin diye tutulur */
    if (y.b > 4000) { y.ix.splice(0, y.b); y.iy.splice(0, y.b); y.id.splice(0, y.b); y.b = 0; }
  }
  function kuyruk(y) { var i = y.b, k = y.yol - y.boy; while (i < y.id.length - 1 && y.id[i] < k) i++; return i; }
  function bolge(z, x, y) { for (var i = 0; i < z.length; i++) if (kare(x - z[i][0], y - z[i][1]) < z[i][2] * z[i][2]) return true; return false; }
  var C = [0, 0];
  function carpti(s, n, x, y, pay) {                          // duvar 1, engel 2
    if (x < GOV * .8 || y < GOV * .8 || x > s.en - GOV * .8 || y > s.boyu - GOV * .8) return 1;
    for (var i = 0; i < s.engel.length; i++) { var e = s.engel[i]; if (e.ac > n) continue; yer(e, n, C); var r = e[3] + pay; if (kare(x - C[0], y - C[1]) < r * r) return 2; } return 0;
  }
  function govdede(y, x, z, bos, r2) { var son = y.yol - bos, bas = y.yol - y.boy, i = y.b; while (y.id[i] < bas) i++; for (; i < y.id.length && y.id[i] < son; i += 3) if (kare(x - y.ix[i], z - y.iy[i]) < r2) return true; return false; }
  var KENDI = 23 * 23;

  /* ---- tek kişilik ---- */
  function ortak(h, en, boyu, hiz, tohum, x, y, a, boy) { return { h: h, en: en, boyu: boyu, hiz: hiz, r: R.rastgele(tohum), n: 0, y: yilan(x, y, a, boy), engel: [], zem: [], yem: [], elmas: [], topla: 0, ye: 0, puan: 0, kombo: 0, kz: 0, olu: 0, bitti: false, ol: null }; }
  function bos(s, pay) {                                      // yem için boş yer
    for (var k = 0; k < 60; k++) {
      var x = 60 + Math.floor(s.r() * (s.en - 120)), y = 60 + Math.floor(s.r() * (s.boyu - 120)), ok = kare(x - s.y.x, y - s.y.y) > 130 * 130, i;
      for (i = 0; ok && i < s.engel.length; i++) { var t = s.engel[i][3] + pay; if (parca(x, y, s.engel[i]) < t * t) ok = false; }
      for (i = 0; ok && i < s.yem.length; i++) if (kare(x - s.yem[i].x, y - s.yem[i].y) < 8100) ok = false; for (i = 0; ok && i < s.elmas.length; i++) if (kare(x - s.elmas[i].x, y - s.elmas[i].y) < 8100) ok = false; if (ok) return { x: x, y: y };
    } return { x: x, y: y };
  }
  function olay(s, t, x, y, v) { if (s.ol) s.ol.push({ t: t, x: x, y: y, v: v }); }

  /* bölüm: veri { h harita, e [en, boy], v hız, g görev, n hedef, k yemek, m aynı anda tabak, t [süre, 2 yıldız, 3 yıldız] (sn), o engeller, z zemin lekeleri, d elmaslar, s sıra noktaları, b [x, y, yön], l boy, r tohum }
     görev: "ye" n tabak · "sec" yalnızca k yemeğinden n · "sira" numarayla topla · "yaris" halkalardan sırayla geç · "dayan" süre dolana dek n tabakla ayakta kal */
  function bolumKur(b) {
    var s = ortak(b.h, b.e[0], b.e[1], b.v, b.r, b.b[0], b.b[1], b.b[2], b.l); s.bol = b; s.engel = b.o; s.zem = b.z || []; s.elmas = b.d.map(function (d) { return { x: d[0], y: d[1], s: 0 }; }); s.sira = 0; s.sure = b.t[0] * SN;
    if (b.g === "ye" || b.g === "dayan" || b.g === "sec") for (var i = 0; i < b.m; i++) yemEkle(s); return s;
  }
  function yemEkle(s) {
    var p = bos(s, 34), c = Math.floor(s.r() * 8); if (s.bol && s.bol.g === "sec") { var v = s.yem.filter(function (y) { return y.c === s.bol.k; }).length; if (v < 1 + (s.bol.m > 5 ? 1 : 0)) c = s.bol.k; else while (c === s.bol.k) c = (c + 1 + Math.floor(s.r() * 3)) % 8; }
    s.yem.push({ x: p.x, y: p.y, c: c, z: s.n });
  }
  function yildiz(s) { var b = s.bol; if (!s.gecti) return 0; if (b.g === "dayan") return s.ye >= b.t[2] ? 3 : s.ye >= b.t[1] ? 2 : 1; return s.n <= b.t[2] * SN ? 3 : s.n <= b.t[1] * SN ? 2 : 1; }

  /* sonsuz: her haritada aynı kurallar; hız, engel ve hareketli engel giderek artar */
  var TASLAR = [[0, 1, 5], [3, 0, 5], [4, 0, 4], [2, 0, 2]];
  function sonsuzKur(tohum, harita) {
    var h = HARITA.indexOf(harita); if (h < 0) hata("harita"); var s = ortak(h, 1900, 1150, 3.3, tohum, 950, 575, 0, 220), i; s.son = true; s.gor = null; s.gz = 1200; s.gn = 0; s.altin = 0;
    for (i = 0; i < 4 && (h === 1 || h === 2); i++) s.zem.push([260 + Math.floor(s.r() * 1380), 220 + Math.floor(s.r() * 710), 95 + Math.floor(s.r() * 50)]); for (i = 0; i < 7; i++) tasEkle(s, 0); for (i = 0; i < 5; i++) yemEkle(s); return s;
  }
  function tasEkle(s, sonra) {
    var T = TASLAR[s.h], hr = s.engel.length > 11 && s.engel.length % 3 === 0;
    for (var k = 0; k < 40; k++) {
      var r = 30 + Math.floor(s.r() * 20), x = 90 + Math.floor(s.r() * (s.en - 180)), y = 90 + Math.floor(s.r() * (s.boyu - 180)), e = [T[Math.floor(s.r() * 3)], x, y, r], i, ok = true;
      if (hr) { var a = Math.floor(s.r() * 4) * 1024, u = 180 + Math.floor(s.r() * 160), x2 = x + Math.floor(co(a) * u + .5), y2 = y + Math.floor(si(a) * u + .5); if (x2 < 90 || y2 < 90 || x2 > s.en - 90 || y2 > s.boyu - 90) continue; e.push(x2, y2, 300 + Math.floor(s.r() * 160)); }
      if (parca(s.y.x, s.y.y, e) < 300 * 300) ok = false; for (i = 0; ok && i < s.engel.length; i++) { var t = s.engel[i][3] + r + 78; if (parca(x, y, s.engel[i]) < t * t || hr && (parca(e[4], e[5], s.engel[i]) < t * t || parca((x + e[4]) / 2, (y + e[5]) / 2, s.engel[i]) < t * t)) ok = false; }
      for (i = 0; ok && i < s.yem.length; i++) if (parca(s.yem[i].x, s.yem[i].y, e) < (r + 40) * (r + 40)) ok = false; if (!ok) continue; e.ac = sonra ? s.n + sonra : 0; e.dog = s.n; s.engel.push(e); if (sonra) olay(s, "tas", x, y, r); return;
    }
  }
  function gorevAc(s) { var t = s.gn++ % 3; s.gor = t === 0 ? { t: "hiz", n: 4, k: 0, son: s.n + 900 } : t === 1 ? { t: "sec", n: 2, k: 0, c: s.yem[0].c, son: s.n + 1200 } : { t: "kombo", n: 4, k: 0, son: s.n + 1500 }; olay(s, "gorev", 0, 0, s.gor); }
  function sonsuzAdim(s) {
    if (s.elmasN == null) s.elmasN = ELMAS_ARA; if (s.n >= s.elmasN) { s.elmasN += ELMAS_ARA; var p = bos(s, 30); s.elmas = [{ x: p.x, y: p.y, s: s.n + 720 }]; olay(s, "elmasgel", p.x, p.y); } if (s.elmas.length && s.elmas[0].s <= s.n) s.elmas = [];
    if (s.altin && s.altin.son <= s.n) s.altin = 0; if (!s.gor && s.n >= s.gz) gorevAc(s); if (s.gor && s.gor.son <= s.n) { olay(s, "gorevyok", 0, 0); s.gor = null; s.gz = s.n + 900; }
  }
  function gorevYe(s, c) {
    var g = s.gor; if (!g) return; if (g.t === "hiz") g.k++; else if (g.t === "sec") { if (c === g.c) g.k++; } else g.k = s.kombo;
    if (g.k >= g.n) { s.puan += 100; s.topla++; s.gor = null; s.gz = s.n + 1500; olay(s, "gorevtamam", s.y.x, s.y.y, 100); }
  }
  function yedi(s, f) {
    s.ye++; s.y.boy += 24; if (s.bol) { olay(s, "ye", f.x, f.y, f); return; }
    s.kombo = s.n - s.kz < 210 ? s.kombo + 1 : 1; s.kz = s.n; var p = 10 * Math.min(5, s.kombo); s.puan += p; olay(s, "ye", f.x, f.y, { c: f.c, p: p, k: s.kombo }); gorevYe(s, f.c); if (s.ye % 5 === 0) s.hiz = Math.min(5.2, s.hiz + .09); if (s.ye % 4 === 0 && s.engel.length < 27) tasEkle(s, 110);
    if (s.ye % 9 === 0) { var a = bos(s, 34); s.altin = { x: a.x, y: a.y, son: s.n + 480 }; olay(s, "altingel", a.x, a.y); }
  }
  /* tek adım. d: yeni yön (0–1023) ya da null */
  function adim(s, d) {
    if (s.bitti) return; var y = s.y, i, f; if (d != null) y.hd = d; s.n++; var lk = s.zem.length && bolge(s.zem, y.x, y.y), v = s.hiz * (lk && s.h === 1 ? .62 : 1), w = s.hiz * (lk && s.h === 2 ? 6.2 : 14.2); s.leke = !!lk; yuru(y, v, w);
    var o = carpti(s, s.n, y.x, y.y, GOV * .72); if (!o && govdede(y, y.x, y.y, 74, KENDI)) o = 3; if (o) { s.olu = o; s.bitti = true; s.gecti = false; olay(s, "ol", y.x, y.y, o); return; }
    for (i = 0; i < s.yem.length; i++) { f = s.yem[i]; if (kare(y.x - f.x, y.y - f.y) < 1444) { s.yem.splice(i, 1); i--; if (s.bol && s.bol.g === "sec" && f.c !== s.bol.k) { s.sure -= 180; y.boy += 24; olay(s, "yanlis", f.x, f.y, f); } else yedi(s, f); yemEkle(s); } }
    if (s.altin && kare(y.x - s.altin.x, y.y - s.altin.y) < 1600) { s.puan += 60; olay(s, "altin", s.altin.x, s.altin.y, 60); s.altin = 0; }
    for (i = 0; i < s.elmas.length; i++) { f = s.elmas[i]; if (kare(y.x - f.x, y.y - f.y) < 1444) { s.elmas.splice(i, 1); i--; s.topla++; olay(s, "elmas", f.x, f.y); } }
    if (!s.bol) { sonsuzAdim(s); if (s.n >= AZAMI) s.bitti = true; return; }
    var b = s.bol; if (b.s && s.sira < b.s.length) { f = b.s[s.sira]; if (kare(y.x - f[0], y.y - f[1]) < (b.g === "yaris" ? 2500 : 1444)) { s.sira++; s.ye++; if (b.g === "sira") y.boy += 24; olay(s, b.g === "yaris" ? "halka" : "ye", f[0], f[1], { c: s.sira % 8 }); } }
    if (b.g === "dayan" ? s.n >= s.sure : (b.s ? s.sira : s.ye) >= b.n) { s.bitti = true; s.gecti = b.g !== "dayan" || s.ye >= b.n; if (!s.gecti) s.olu = 4; } else if (s.n >= s.sure) { s.bitti = true; s.gecti = false; s.olu = 4; }
    if (s.bitti) olay(s, s.gecti ? "gecti" : "sure", y.x, y.y);
  }

  /* ---- kayıt ---- her değişiklik üç harf ya da uzun aralıkta araya "~": [aralık 0–63][yön 2 harf] */
  var H = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_", HI = {}; for (var hi = 0; hi < 64; hi++) HI[H[hi]] = hi;
  function yazici() { var son = 0, m = []; return { ekle: function (n, d) { var f = n - son; son = n; while (f > 62) { m.push(H[63]); f -= 63; } m.push(H[f] + H[d >> 6] + H[d & 63]); }, metin: function () { return m.join(""); } }; }
  function okuyucu(t) { var i = 0, n = 0, d = -1; if (typeof t !== "string" || t.length > 260000 || !/^[\w-]*$/.test(t)) hata("kayit"); function ileri() { if (i >= t.length) { d = -1; return; } while (t[i] === H[63]) { n += 63; i++; } if (i + 3 > t.length) hata("kayit"); n += HI[t[i]]; d = HI[t[i + 1]] * 64 + HI[t[i + 2]]; i += 3; if (d > 1023) hata("yon"); } ileri(); return { al: function (k) { if (d < 0 || n !== k) return null; var e = d; ileri(); if (d >= 0 && n === k) hata("sira"); return e; }, bitti: function () { return d < 0; } }; }
  function oynat(s, kayit) { var o = okuyucu(kayit); while (!s.bitti) adim(s, o.al(s.n)); if (!o.bitti()) hata("fazla"); return s; }
  function dogrula(t, sev, k) { if (HARITA.indexOf(sev) < 0) hata("harita"); var s = oynat(sonsuzKur(t, sev), k.h); return { puan: s.puan, ye: s.ye, elmas: s.topla, enAzMs: s.n * 1000 / SN * .98 }; }
  function dogrulaBolum(b, k) { var s = oynat(bolumKur(b), k.h); return { gecti: !!s.gecti, yildiz: yildiz(s), ye: s.ye, elmas: s.topla, enAzMs: s.n * 1000 / SN * .98 }; }

  /* ---- pilot ---- bölümlerin bitirilebildiğini sınar, ortak alanda botları sürer. Birkaç yönü ileriye doğru dener, çarpmayanlardan hedefe en çok yaklaştıranı seçer */
  function akis(s, tx, ty, pay) {                             // hedefe uzaklık haritası (engeller şişirilmiş, 24 birimlik kareler)
    var G = 24, w = Math.ceil(s.en / G), h = Math.ceil(s.boyu / G), d = new Float32Array(w * h).fill(1e6), q = [], i, x, y; for (y = 0; y < h; y++) for (x = 0; x < w; x++) { var px = (x + .5) * G, py = (y + .5) * G; if (px < 30 || py < 30 || px > s.en - 30 || py > s.boyu - 30) { d[y * w + x] = -1; continue; } for (i = 0; i < s.engel.length; i++) { var e = s.engel[i]; if (e.length < 7 && kare(px - e[1], py - e[2]) < (e[3] + pay) * (e[3] + pay)) { d[y * w + x] = -1; break; } } }
    x = Math.min(w - 1, Math.floor(tx / G)); y = Math.min(h - 1, Math.floor(ty / G)); d[y * w + x] = 0; q.push(y * w + x); for (i = 0; i < q.length; i++) { var c = q[i], cx = c % w, cy = (c - cx) / w; for (var a = -1; a < 2; a++) for (var b = -1; b < 2; b++) { var nx = cx + a, ny = cy + b; if (!a && !b || nx < 0 || ny < 0 || nx >= w || ny >= h) continue; var k = ny * w + nx, u = d[c] + (a && b ? 1.414 : 1); if (d[k] >= 0 && d[k] > u + .01) { d[k] = u; q.push(k); } } }
    return function (px, py) { var x = Math.floor(px / G), y = Math.floor(py / G); if (x < 0 || y < 0 || x >= w || y >= h) return 1e6; var v = d[y * w + x]; return v < 0 ? 9e4 : v >= 1e6 ? 3e4 : v * G + 0 * px; };
  }
  function hedefler(s) { var b = s.bol; if (b && b.s) return s.sira < b.s.length ? [{ x: b.s[s.sira][0], y: b.s[s.sira][1] }] : []; var l = s.yem; if (b && b.g === "sec") l = l.filter(function (f) { return f.c === b.k; }); if (s.altin) l = l.concat([s.altin]); return l; }
  function Pilot(s, o) { o = o || {}; this.s = s; this.elmasci = !!o.elmas; this.ara = o.ara || 4; this.uz = o.uz || 75; this.h = null; this.f = null; this.t = 0; }
  Pilot.prototype.sec = function () {
    var s = this.s, y = s.y, l = hedefler(s), P = this; if (this.elmasci && s.elmas.length) l = s.elmas.concat(s.bol && s.bol.s ? [] : []); if (!l.length) return null;
    var h = this.h; if (!h || l.indexOf(h) < 0 && !l.some(function (x) { return x.x === h.x && x.y === h.y; }) || s.engel.length !== this.en || s.n - this.t > 420) {
      var en = 1e9, sc = null; l.forEach(function (x) { var u = Math.sqrt(kare(x.x - y.x, x.y - y.y)), f = ((Math.round(Math.atan2(x.y - y.y, x.x - y.x) * TUR / 6.283185307179586) - y.a + 6144 + TUR) & 4095) - 2048; u += Math.abs(f) * .09 + (s.n - P.t > 420 && h && x.x === h.x ? 400 : 0); if (u < en) { en = u; sc = x; } }); this.h = h = sc; this.t = s.n; this.en = s.engel.length; this.f = akis(s, h.x, h.y, GOV + 8);
    }
    var eni = -1e9, yon = y.hd, D = [0, 1, -1, 2, -2, 3.500, -3.500, 5.500, -5.500, 8, -8], U = this.uz;
    for (var k = 0; k < D.length; k++) for (var m = -1; m < 2; m++) {
      if (m && k > 6) continue; var x = y.x, z = y.y, a = y.a, hd = (y.a + Math.round(D[k] * 256) + TUR) & 4095, yl = 0, p = 0, yak = 1e9, n, ol = 0;
      for (n = 1; n <= U; n++) {
        if (n === 26 && m) hd = (hd + m * 700 + TUR) & 4095; var lk = s.zem.length && bolge(s.zem, x, z), w = Math.floor(s.hiz * (lk && s.h === 2 ? 6.2 : 14.2)), v = s.hiz * (lk && s.h === 1 ? .62 : 1), f = ((hd - a + 6144) & 4095) - 2048; a = (a + (f > w ? w : f < -w ? -w : f) + TUR) & 4095; x += co(a) * v; z += si(a) * v; yl += v;
        if (kare(x - h.x, z - h.y) < 1200 && yak > n) yak = n; if (n % 3) continue; if (carpti(s, s.n + n, x, z, GOV * .72 + 3) || x < 24 || z < 24 || x > s.en - 24 || z > s.boyu - 24) { ol = n; break; }
        var i = y.b, bas = y.yol + yl - y.boy, son = y.yol + yl - 80; while (i < y.id.length && y.id[i] < bas) i += 6; for (; i < y.id.length && y.id[i] < son; i += 5) if (kare(x - y.ix[i], z - y.iy[i]) < 760) { ol = n; break; } if (ol) break;
      }
      p = ol ? -2e5 + ol * 900 : 0; p -= yak < 1e9 ? yak * .6 - 260 : P.f(x, z) + Math.abs(D[k]) * 1.2 + (m ? 2 : 0); if (p > eni) { eni = p; yon = hd >> 2; if (m) yon = ((y.a + Math.round(D[k] * 256) + TUR) & 4095) >> 2; }
    } return yon;
  };
  /* pilotla baştan sona oynar, kaydı da verir */
  function pilotOyna(s, o, enCok) { var p = new Pilot(s, o), y = yazici(), son = -1, d; while (!s.bitti && s.n < (enCok || 1e9)) { d = null; if (s.n % p.ara === 0) { d = p.sec(); if (d === son) d = null; if (d != null) { son = d; y.ekle(s.n, d); } } adim(s, d); } return y.metin(); }

  /* ---- ortak alan (2–8 yılan) ---- kendi gövdesine çarpmak serbesttir; başkasının gövdesine, taşa ya da duvara çarpan 3 saniye sonra yeniden başlar */
  var Alan = {
    BOY: 230, GERI: 180, KORU: 110,
    kur: function (d, n, h) {
      var r = R.rastgele(d.t), i, T = TASLAR[h]; d.h = h; d.en = 1500 + 170 * n; d.boyu = 950 + 95 * n; d.n_ = 0; d.no = 1; d.engel = []; d.zem = []; d.yem = []; d.y = []; var s = { en: d.en, boyu: d.boyu, engel: d.engel, yem: [], elmas: [], r: r, y: { x: -999, y: -999 }, h: h, n: 0 };
      for (i = 0; i < 7 + n; i++) { s.y = { x: d.en / 2, y: d.boyu / 2 }; for (var k = 0; k < 30; k++) { var x = 160 + Math.floor(r() * (d.en - 320)), y = 160 + Math.floor(r() * (d.boyu - 320)), q = 32 + Math.floor(r() * 20); if (d.engel.every(function (e) { return kare(e[1] - x, e[2] - y) > (e[3] + q + 110) * (e[3] + q + 110); })) { d.engel.push([T[Math.floor(r() * 3)], x, y, q]); break; } } }
      for (i = 0; i < n; i++) d.y.push(Alan.dogur(d, i, r, n)); for (i = 0; i < 12 + 5 * n; i++) Alan.yemKoy(d, r); d.rs = r.d; return d;
    },
    dogur: function (d, i, r) {
      var en = null, ep = -1; for (var k = 0; k < 26; k++) { var x = 170 + Math.floor(r() * (d.en - 340)), y = 170 + Math.floor(r() * (d.boyu - 340)), u = 1e12; d.engel.forEach(function (e) { u = Math.min(u, kare(e[1] - x, e[2] - y) - 14000); }); d.y.forEach(function (b, j) { if (j === i || !b || b.o) return; u = Math.min(u, kare(b.x - x, b.y - y)); for (var m = b.b; m < b.id.length; m += 12) u = Math.min(u, kare(b.ix[m] - x, b.iy[m] - y)); }); if (u > ep) { ep = u; en = [x, y]; } }
      var a = en[0] < d.en / 2 ? 0 : 2048, s = yilan(en[0], en[1], a, Alan.BOY); s.o = 0; s.ko = d.n_ + Alan.KORU; s.hz = 0; s.no = (d.y[i] ? d.y[i].no : 0) + 1; return s;
    },
    yemKoy: function (d, r, x, y, c) { if (x == null) for (var k = 0; k < 30; k++) { x = 50 + Math.floor(r() * (d.en - 100)); y = 50 + Math.floor(r() * (d.boyu - 100)); if (d.engel.every(function (e) { return kare(e[1] - x, e[2] - y) > (e[3] + 34) * (e[3] + 34); })) break; } var f = [d.no++, Math.round(x), Math.round(y), c == null ? Math.floor(r() * 8) : c]; d.yem.push(f); return f; },
    /* bir adım; olan biten ol dizisine yazılır: ["ye", kim, yemNo] · ["yem", yem] · ["ol", kim, kimin gövdesi ya da −1] · ["dog", kim] */
    adim: function (d, ol) {
      var r = R.rastgele(0), i, j, y, hiz; r.d = d.rs; d.n_++; var A = { en: d.en, boyu: d.boyu, engel: d.engel }, sn = [];
      for (i = 0; i < d.y.length; i++) {
        y = d.y[i]; if (y.cik) continue; if (y.o) { if (d.n_ >= y.o) { d.y[i] = Alan.dogur(d, i, r); ol.push(["dog", i]); } continue; }
        hiz = 3.9; if (y.hz && y.boy > 250) { hiz = 6.4; y.boy -= .55; y.bi = (y.bi || 0) + 1; if (y.bi % 45 === 0) ol.push(["yem", Alan.yemKoy(d, r, y.ix[kuyruk(y)], y.iy[kuyruk(y)], 8)]); } yuru(y, hiz, 55);
        if (carpti(A, 0, y.x, y.y, GOV * .72)) sn.push([i, -1]); else if (d.n_ > y.ko) for (j = 0; j < d.y.length; j++) { var b = d.y[j]; if (j === i || b.o || b.cik || d.n_ < b.ko) continue; if (govdede(b, y.x, y.y, 0, 26 * 26)) { sn.push([i, j]); break; } }
      }
      sn.forEach(function (x) { var y = d.y[x[0]], n = Math.min(14, Math.floor(y.boy / 42)), k, m, q = kuyruk(y); y.o = d.n_ + Alan.GERI; ol.push(["ol", x[0], x[1]]); for (k = 0; k < n; k++) { m = q + Math.floor((k + .5) / n * (y.id.length - q)); if (y.ix[m] > 30 && y.iy[m] > 30 && y.ix[m] < d.en - 30 && y.iy[m] < d.boyu - 30) ol.push(["yem", Alan.yemKoy(d, r, y.ix[m], y.iy[m], 8)]); } });
      for (i = 0; i < d.y.length; i++) { y = d.y[i]; if (y.o || y.cik) continue; for (j = 0; j < d.yem.length; j++) { var f = d.yem[j]; if (kare(y.x - f[1], y.y - f[2]) < 1444) { d.yem.splice(j, 1); j--; y.boy = Math.min(2600, y.boy + (f[3] === 8 ? 16 : 24)); ol.push(["ye", i, f[0], f[3]]); if (f[3] !== 8 || d.yem.length < 10) ol.push(["yem", Alan.yemKoy(d, r)]); } } } d.rs = r.d;
    },
    /* bot: önündeki boşluğa bakar, en yakın tabağa yönelir */
    bot: function (d, i) {
      var y = d.y[i], en = null, eu = 1e12, k, n, j; if (y.o) return null; d.yem.forEach(function (f) { var dx = f[1] - y.x, dy = f[2] - y.y, u = kare(dx, dy), on = dx * co(y.a) + dy * si(y.a); if (on < 0) u *= 2.5; if (u < 3600 && on < 0) u = 1e11; if (u < eu) { eu = u; en = f; } }); if (!en) return null;
      var A = { en: d.en, boyu: d.boyu, engel: d.engel }, D = [0, 1, -1, 2, -2, 4, -4, 7, -7], ep = -1e12, yon = y.a >> 2, hd0 = Math.round(Math.atan2(en[2] - y.y, en[1] - y.x) * TUR / 6.283185307179586) + TUR;
      for (k = 0; k < D.length; k++) { var hd = ((k ? y.a : hd0) + D[k] * 256 + TUR) & 4095, x = y.x, z = y.y, a = y.a, ol = 0; for (n = 1; n <= 40 && !ol; n++) { var f = ((hd - a + 6144) & 4095) - 2048; a = (a + (f > 55 ? 55 : f < -55 ? -55 : f) + TUR) & 4095; x += co(a) * 3.9; z += si(a) * 3.9; if (n % 4) continue; if (carpti(A, 0, x, z, GOV + 4)) ol = n; else for (j = 0; j < d.y.length && !ol; j++) { var b = d.y[j]; if (j === i || b.o || b.cik) continue; if (govdede(b, x, z, 0, 34 * 34) || kare(b.x + co(b.a) * 3.9 * n - x, b.y + si(b.a) * 3.9 * n - z) < 1600) ol = n; } } var p = (ol ? -1e6 + ol * 1e4 : 0) - Math.sqrt(kare(en[1] - x, en[2] - z)); if (p > ep) { ep = p; yon = hd >> 2; } } return yon;
    }
  };

  /* ---- yılanlar ve elmas ---- sıra ucuzdan pahalıya; yılan yalnızca görünümü değiştirir. Fiyat, ödül ve sınırları sunucu bu tablodan okur */
  var FIYAT = [0, 60, 80, 100, 120, 140, 220, 260, 300, 340, 380, 420, 600, 680, 760, 840, 920, 1000, 1400, 1600, 1800, 2000, 2200, 2400];
  var ELMAS = { yildiz: 2, gunSonsuz: 40, gorev: [["tabak", 30, 10], ["bolum", 3, 10], ["puan", 500, 15]] };      // görev: [kimlik, hedef, ödül], her gün yenilenir
  K.KC_YILAN = { kuyruk: kuyruk, SN: SN, GOV: GOV, TUR: TUR, HARITA: HARITA, AZAMI: AZAMI, FIYAT: FIYAT, ELMAS: ELMAS, sin: si, cos: co, yer: yer, parca: parca, yuru: yuru, yilan: yilan, sonsuzKur: sonsuzKur, bolumKur: bolumKur, adim: adim, yildiz: yildiz, yazici: yazici, oynat: oynat, dogrula: dogrula, dogrulaBolum: dogrulaBolum, Pilot: Pilot, pilotOyna: pilotOyna, Alan: Alan };
  if (R && R.oyunlar) R.oyunlar.yilan = { dogrula: dogrula, tablo: "yilan-2" };                                   // eski kare kare Yılan'ın puanları "yilan" adıyla durur, yenileriyle karışmaz
})(typeof globalThis !== "undefined" ? globalThis : window);
