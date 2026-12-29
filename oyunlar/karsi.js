/* Karşılıklı oyunların kuralları: aynı dosya sunucuda (workers/kc-oyun/duello.js) gerçek rakiple, sayfada (karsi-ekran.js) bota karşı çalışır.
   Hakem budur: puanı, sırayı, süreyi ve sonucu o belirler. Oyuncuya görmemesi gereken hiçbir şey gönderilmez
   (kapalı kartın resmi, kelimelerin yeri, sorunun doğru cevabı, yeşilin yanacağı an).
     new KC_KARSI.Mac({ oyun, sev, kisi: [{ ad, av, bot }], tohum, veri, gonder(i, ileti), bitti(sonuc), rtt(i), simdi(), sonra(ms, f), iptal(id) })
       .basla() · .hamle(i, ileti) · .kopuk(i, v) · .ayril(i) · .durum(i) · .yedek() / .yukle(d) · .kapat()
   Bütün hâl düz veridir (this.d); sunucu yeniden başlarsa maç kaldığı yerden kurulur. Math.random, Date ve DOM kullanılmaz. */
(function (K) {
  "use strict";
  var R = K.KC_KURAL;
  /* en: en çok kişi · sure: maçın süresi (sn) · sev: seçilebilen seviyeler · acik: rastgele rakipte oynanan seviye */
  var AYAR = {
    "2048": { en: 2, sure: 180, sev: ["tek"], acik: "tek" }, sudoku: { en: 2, sure: 1200, sev: ["kolay", "orta", "zor", "uzman"], acik: "kolay" },
    hafiza: { en: 2, sure: 900, sev: ["kolay", "orta", "zor"], acik: "orta" }, "kelime-avi": { en: 2, sure: 300, sev: ["kolay", "orta", "zor"], acik: "orta" },
    refleks: { en: 2, sure: 300, sev: ["tek"], acik: "tek" }, "elmas-yilan": { en: 8, sure: 150, sev: ["orman", "col", "buz", "tapinak"], acik: "orman", bot: ["Bot Çınar", "Bot Kaya", "Bot Fırtına", "Bot Gölge", "Bot Ateş"] }, bilgi: { en: 8, sure: 400, sev: ["karisik", "Genel kültür", "Bilim", "Tarih", "Teknoloji", "Coğrafya", "Üniversite hayatı"], acik: "karisik" }
  };
  var SAY = 3600, SORU = 20, SIRA = 12000, KILIT = 5000, REF = 3, TUR_COK = 15;
  function tam(x, a, b) { return typeof x === "number" && x >= a && x <= b && Math.floor(x) === x; }
  function dizi(n, v) { var a = []; for (var i = 0; i < n; i++) a.push(typeof v === "function" ? v(i) : v); return a; }
  var OY = {};

  /* ---- 2048 ---- iki oyuncu aynı tohumdan başlar; hamleler sırayla sunucuda da oynanır. { t:"h", h:"LRUD…" } */
  OY["2048"] = {
    kur: function (m) { var r = R.rastgele(m.d.t), g = dizi(16, 0); R.k48.ekle(g, r); R.k48.ekle(g, r); m.d.s = dizi(m.d.n, function () { return { g: g.slice(), d: r.d, b: 0, h: 20, z: 0 }; }); },
    basla: function (m) { m.botlar(500, 900); },
    gor: function (m, i) { var s = m.d.s[i]; return { g: s.g, d: s.d, p: m.d.puan[i], b: s.b }; },
    hamle: function (m, i, e) {
      if (e.t !== "h" || typeof e.h !== "string" || e.h.length > 40 || !/^[UDLR]+$/.test(e.h)) return;
      var s = m.d.s[i], z = m.simdi(), r = R.rastgele(0), p = m.d.puan[i]; s.h = Math.min(20, s.h + (z - (s.z || z)) / 60); s.z = z; r.d = s.d;      // saniyede en çok ~16 hamle
      for (var k = 0; k < e.h.length; k++) {
        var x = !s.b && s.h >= 1 && R.k48.kay(s.g, R.k48.YON[e.h[k]]); if (!x || !x.oldu) { m.ver(i, { t: "esit", s: this.gor(m, i) }); break; }
        s.h--; s.g = x.g; m.d.puan[i] += x.kazanc; R.k48.ekle(s.g, r); s.d = r.d; if (R.k48.bitti(s.g)) { s.b = 1; m.yay({ t: "tikandi", kim: i }); }
      }
      if (m.d.puan[i] !== p) m.puanYay();
      /* hamlesi kalmayan geriden geliyorsa ya da kimsenin hamlesi kalmadıysa beklenmez */
      var P = m.d.puan, S = m.d.s; if (S.every(function (x) { return x.b; }) || S.some(function (x, a) { return x.b && P.some(function (q, b) { return b !== a && q > P[a]; }); })) m.bitir("tamam");
    },
    bot: function (m, i) {
      var s = m.d.s[i], en = "", ep = -1; if (s.b) return; "LDRU".split("").forEach(function (y, k) { var x = R.k48.kay(s.g, R.k48.YON[y]); if (!x.oldu) return; var p = x.kazanc + (k < 2 ? 3 : k < 3 ? 1 : 0); if (p > ep) { ep = p; en = y; } });
      if (en) this.hamle(m, i, { t: "h", h: en }); m.botKur(i, 380, 700);
    }
  };

  /* ---- Sudoku ---- aynı bulmaca; yanlış yazan 5 saniye bekler. { t:"h", c: hücre, v: rakam } */
  OY.sudoku = {
    kur: function (m) { var x = R.sudoku.kur(m.r, m.o.veri.sudoku, m.d.sev); m.d.q = x.soru; m.d.c = x.cozum; m.d.top = x.soru.filter(function (v) { return !v; }).length; m.d.s = dizi(m.d.n, function () { return { g: x.soru.slice(), k: 0 }; }); },
    basla: function (m) { m.botlar(6000, 10000); },
    gor: function (m, i) { return { q: m.d.q, g: m.d.s[i].g, top: m.d.top, k: Math.max(0, m.d.s[i].k - m.simdi()) }; },
    hamle: function (m, i, e) {
      if (e.t !== "h" || !tam(e.c, 0, 80) || !tam(e.v, 1, 9)) return; var s = m.d.s[i], z = m.simdi(); if (s.g[e.c]) return; if (z < s.k - 900) return m.ver(i, { t: "red", c: e.c, k: s.k - z });
      if (e.v !== m.d.c[e.c]) { m.d.ek[i]--; s.k = z + KILIT; return m.ver(i, { t: "red", c: e.c, k: KILIT }); }
      s.g[e.c] = e.v; m.d.puan[i]++; m.puanYay(); if (m.d.puan[i] >= m.d.top) m.bitir("tamam");
    },
    bot: function (m, i) { var g = m.d.s[i].g, b = []; g.forEach(function (v, k) { if (!v) b.push(k); }); if (!b.length) return; var c = b[Math.floor(m.r() * b.length)], a = { kolay: 5000, orta: 6500, zor: 8500, uzman: 11000 }[m.d.sev]; m.botKur(i, a, a * 2.2); this.hamle(m, i, { t: "h", c: c, v: m.d.c[c] }); }
  };

  /* ---- Hafıza ---- sırayla iki kart açılır, eşi bulan bir daha oynar. { t:"ac", i: kart } */
  OY.hafiza = {
    kur: function (m) { m.d.k = R.hafiza.kur(m.r, m.d.sev); m.d.bul = {}; m.d.ac = []; m.d.akil = {}; m.d.sira = Math.floor(m.r() * m.d.n); m.d.bek = 0; },
    basla: function (m) { this.sira(m); },
    gor: function (m) { var d = m.d; return { boy: R.hafiza.SEV[d.sev].slice(0, 2), sira: d.sira, kal: m.kalan("tur"), ac: d.ac.map(function (i) { return [i, d.k[i]]; }), bul: Object.keys(d.bul).map(function (i) { return [+i, d.k[i], d.bul[i]]; }) }; },
    sira: function (m) { m.zaman("tur", SIRA); m.yay({ t: "sira", kim: m.d.sira, kal: SIRA }); if (m.d.bot[m.d.sira]) m.botKur(m.d.sira, 900, 1600); },
    gec: function (m) { var a = m.d.ac; m.d.ac = []; m.d.bek = 0; do m.d.sira = (m.d.sira + 1) % m.d.n; while (m.d.cik[m.d.sira]); m.yay({ t: "kapa", i: a }); this.sira(m); },
    z: { tur: function (m) { OY.hafiza.gec(m); }, kapa: function (m) { OY.hafiza.gec(m); } },
    hamle: function (m, i, e) {
      var d = m.d; if (e.t !== "ac" || d.sira !== i || d.bek || !tam(e.i, 0, d.k.length - 1) || d.bul[e.i] != null || d.ac.indexOf(e.i) >= 0) return;
      d.ac.push(e.i); if (m.r() < 0.62) d.akil[e.i] = 1; m.yay({ t: "ac", kim: i, i: e.i, n: d.k[e.i] }); if (d.ac.length < 2) { m.zaman("tur", SIRA); m.yay({ t: "sira", kim: i, kal: SIRA }); return; }
      var a = d.ac[0], b = d.ac[1]; if (d.k[a] !== d.k[b]) { d.bek = 1; m.sil("tur"); m.zaman("kapa", 1200); return; }
      d.ac = []; d.bul[a] = d.bul[b] = i; d.puan[i]++; m.yay({ t: "es", kim: i, i: [a, b] }); m.puanYay();
      var kal = d.k.length / 2 - d.puan.reduce(function (x, y) { return x + y; }, 0), p = d.puan.slice().sort(function (x, y) { return y - x; }); if (!kal || p[0] - p[1] > kal) return m.bitir("tamam"); this.sira(m);
    },
    bot: function (m, i) {
      var d = m.d, k = d.k; if (d.sira !== i || d.bek) return; var bos = k.map(function (_, x) { return x; }).filter(function (x) { return d.bul[x] == null && d.ac.indexOf(x) < 0; }), es = function (x, l) { return l.filter(function (y) { return y !== x && k[y] === k[x] && d.akil[y]; })[0]; }, s;
      if (d.ac.length) s = es(d.ac[0], bos); else s = bos.filter(function (x) { return d.akil[x] && es(x, bos) != null; })[0]; if (s == null) s = bos[Math.floor(m.r() * bos.length)];
      this.hamle(m, i, { t: "ac", i: s }); if (d.ac.length === 1 && d.sira === i) m.botKur(i, 700, 1300);
    }
  };

  /* ---- Kelime Avı ---- aynı tahta; kelimeyi ilk çizen kapar. { t:"b", y: [satır, sütun, satır, sütun] } */
  OY["kelime-avi"] = {
    kur: function (m) { var T = R.kelime.kur(m.r, m.o.veri.kelimeler, m.d.sev, ""); m.d.T = T; m.d.bul = []; },
    basla: function (m) { m.botlar(9000, 15000); },
    gor: function (m) { var T = m.d.T; return { N: T.N, konu: T.konu, g: T.g, w: T.hedef.map(function (h) { return h.w; }).sort(), bul: m.d.bul }; },
    hamle: function (m, i, e) {
      var T = m.d.T, y = e.y; if (e.t !== "b" || !Array.isArray(y) || y.length !== 4 || !y.every(function (x) { return tam(x, 0, T.N - 1); })) return; var a = Math.abs(y[2] - y[0]), b = Math.abs(y[3] - y[1]); if (a && b && a !== b) return;
      var h = R.kelime.bul(T, y); if (!h) return; h.b = true; var k = { w: h.w, kim: i, y: y.slice() }; m.d.bul.push(k); m.d.puan[i] += h.w.length * 10; m.yay({ t: "bul", kim: i, w: h.w, y: k.y }); m.puanYay(); if (T.hedef.every(function (x) { return x.b; })) m.bitir("tamam");
    },
    bot: function (m, i) { var k = m.d.T.hedef.filter(function (h) { return !h.b; }), h = k[Math.floor(m.r() * k.length)]; if (!h) return; m.botKur(i, 8000, 16000); this.hamle(m, i, { t: "b", y: [h.r, h.c, h.r + h.y[0] * (h.w.length - 1), h.c + h.y[1] * (h.w.length - 1)] }); }
  };

  /* ---- Refleks ---- üç tur alan kazanır. { t:"bas", ms } · { t:"erken" }
     Süreyi telefon ölçer (internet gecikmesi kimseye yük olmasın), hakem sınırlar: söylenen süre, sunucunun gördüğü sürenin ölçülen gecikmeden fazla altında olamaz. */
  OY.refleks = {
    kur: function (m) { m.d.tur = 0; m.d.a = ""; m.d.ms = []; m.d.bk = 0; },
    basla: function (m) { this.yeni(m); },
    gor: function (m) { return { tur: m.d.tur, hedef: REF }; },
    yeni: function (m) {
      if (m.d.kop.some(function (x, i) { return x && !m.d.cik[i]; }) && m.d.bk++ < 60) return m.zaman("yeni", 1000);                    // kopan dönsün diye tur başlatılmaz
      m.d.bk = 0; m.d.tur++; m.d.a = "bekle"; m.d.ms = dizi(m.d.n, null); m.yay({ t: "tur", n: m.d.tur }); m.zaman("yan", R.refleks.bekle(m.r));
    },
    z: {
      yeni: function (m) { OY.refleks.yeni(m); },
      yan: function (m) { m.d.a = "yan"; m.d.yt = m.simdi(); m.yay({ t: "yan" }); m.zaman("tur", 3500); m.botlar(235, 420); },
      tur: function (m) { OY.refleks.kapa(m, -1); }
    },
    kapa: function (m, erken) {
      var d = m.d, k = -1; m.sil("yan"); m.sil("tur"); d.a = "ara"; if (erken >= 0) k = 1 - erken; else { var a = d.ms[0], b = d.ms[1]; k = a == null && b == null ? -1 : b == null ? 0 : a == null ? 1 : a === b ? -1 : a < b ? 0 : 1; }
      if (k >= 0) d.puan[k]++; m.yay({ t: "tursonu", kim: k, erken: erken, ms: d.ms }); m.puanYay(); if (d.puan.some(function (p) { return p >= REF; }) || d.tur >= TUR_COK) m.zaman("son", 1500); else m.zaman("yeni", 2300);
    },
    hamle: function (m, i, e) {
      var d = m.d; if (e.t === "erken" && (d.a === "bekle" || d.a === "yan" && d.ms[i] == null)) return this.kapa(m, i);
      if (e.t !== "bas" || d.a !== "yan" || d.ms[i] != null || typeof e.ms !== "number" || !isFinite(e.ms)) return; var gec = m.simdi() - d.yt, tab = Math.max(100, gec - Math.min(500, m.rtt(i) * 1.3 + 90));
      d.ms[i] = Math.round(Math.min(Math.max(e.ms, tab), Math.max(gec, tab))); if (d.ms.every(function (x) { return x != null; })) this.kapa(m, -1); else m.zaman("tur", 1500);
    },
    bot: function (m, i) { this.hamle(m, i, { t: "bas", ms: m.simdi() - m.d.yt }); }
  };
  OY.refleks.z.son = function (m) { m.bitir("tamam"); };

  /* ---- Bilgi Yarışması ---- 2–8 kişi, 10 soru; herkes cevaplayınca ya da süre dolunca doğru cevap açılır. { t:"c", n: soru sırası, s: şık } */
  OY.bilgi = {
    kur: function (m) {
      var D = m.o.veri.sorular, r = m.r, l = [], sec = function (ad, n) { R.karistir(D[ad].map(function (_, x) { return x; }), r).slice(0, n).forEach(function (x) { l.push([ad, x, R.karistir([1, 2, 3, 4], r)]); }); };
      if (m.d.sev === "karisik") R.karistir(Object.keys(D), r).forEach(function (ad, x) { sec(ad, x < 4 ? 2 : 1); }); else sec(m.d.sev, 10); m.d.l = R.karistir(l, r).slice(0, 10); m.d.i = -1; m.d.a = ""; m.d.c = []; m.d.seri = dizi(m.d.n, 0); m.d.dogru = dizi(m.d.n, 0);
    },
    basla: function (m) { this.yeni(m); },
    soru: function (m) { var q = m.d.l[m.d.i], s = m.o.veri.sorular[q[0]][q[1]]; return { t: "soru", n: m.d.i, k: q[0], q: s[0], c: q[2].map(function (x) { return s[x]; }), kal: Math.max(0, m.d.sb + SORU * 1000 - m.simdi()), top: SORU * 1000 }; },
    gor: function (m, i) { return { soru: m.d.a === "soru" ? this.soru(m) : null, c: m.d.c[i] ? m.d.c[i][0] : null, dogru: m.d.dogru[i] }; },
    yeni: function (m) { m.d.i++; if (m.d.i >= 10) return m.bitir("tamam"); m.d.a = "soru"; m.d.c = dizi(m.d.n, null); m.d.sb = m.simdi(); m.yay(this.soru(m)); m.zaman("ac", SORU * 1000 + 500); m.botlar(3000, 9500); },
    z: { yeni: function (m) { OY.bilgi.yeni(m); }, ac: function (m) { OY.bilgi.ac(m); } },
    tamamMi: function (m) { var d = m.d; if (d.a === "soru" && d.c.every(function (c, i) { return c || d.cik[i] || d.kop[i]; })) this.ac(m); },
    ac: function (m) {
      var d = m.d, dg = d.l[d.i][2].indexOf(1), ek = dizi(d.n, 0); m.sil("ac"); d.a = "ara";
      d.c.forEach(function (c, i) { if (c && c[0] === dg) { d.seri[i]++; d.dogru[i]++; ek[i] = R.bilgi.puan(c[1], d.seri[i]); d.puan[i] += ek[i]; } else d.seri[i] = 0; });
      m.yay({ t: "ac", d: dg, c: d.c.map(function (c) { return c ? c[0] : -1; }), ek: ek }); m.puanYay(); m.zaman("yeni", 3200);
    },
    hamle: function (m, i, e) { var d = m.d; if (e.t !== "c" || d.a !== "soru" || e.n !== d.i || !tam(e.s, 0, 3) || d.c[i]) return; d.c[i] = [e.s, Math.max(0, SORU - (m.simdi() - d.sb) / 1000)]; m.yay({ t: "cevapladi", kim: i }); this.tamamMi(m); },
    bot: function (m, i) { var dg = m.d.l[m.d.i][2].indexOf(1); this.hamle(m, i, { t: "c", n: m.d.i, s: m.r() < 0.6 ? dg : (dg + 1 + Math.floor(m.r() * 3)) % 4 }); }
  };

  /* ---- Elmas Yılan ---- ortak alan (elmas-yilan/cekirdek.js, Alan). Hakem saniyede 60 adım oynatır, 10 kez yerleri yollar. { t:"y", d: yön, h: hızlan, c: sıra no } ; sayfa yer ya da puan söyleyemez */
  OY["elmas-yilan"] = {
    P: [10, 5, 50],
    kur: function (m) { var Y = K.KC_YILAN; m.d.son = 0; m.d.art = 0; m.d.o = []; m.d.cn = dizi(m.d.n, 0); Y.Alan.kur(m.d, m.d.n, Math.max(0, Y.HARITA.indexOf(m.d.sev))); },
    basla: function (m) { m.d.son = m.simdi(); m.zaman("tik", 33); },
    yuv: function (x) { return Math.round(x * 10) / 10; },
    gor: function (m) { var d = m.d, u = this.yuv; return { h: d.h, en: d.en, boyu: d.boyu, engel: d.engel, g: d.g, yem: d.yem, n: d.n_, y: d.y.map(function (y) { var iz = [], i = K.KC_YILAN.kuyruk(y); for (; i < y.id.length; i += 3) iz.push(Math.round(y.ix[i]), Math.round(y.iy[i])); iz.push(u(y.x), u(y.y)); return { x: u(y.x), y: u(y.y), a: y.a, l: Math.round(y.boy), iz: iz, o: y.o ? 1 : 0, no: y.no }; }) }; },
    z: { tik: function (m) { OY["elmas-yilan"].tik(m); } },
    yedek: function (m) { var u = this.yuv; m.d.y.forEach(function (y) { ["ix", "iy", "id"].forEach(function (a) { y[a] = y[a].slice(y.b).map(u); }); y.b = 0; }); },      // saklanan kopya küçük kalsın
    tik: function (m) {
      var d = m.d, Y = K.KC_YILAN, z = m.simdi(), n, P = this.P, u = this.yuv; d.art += Math.min(250, z - d.son); d.son = z; n = Math.floor(d.art * .06); d.art -= n / .06;
      for (; n > 0; n--) {
        var ol = []; d.y.forEach(function (y, i) { y.cik = d.cik[i]; if (d.bot[i] && !y.o && (d.n_ + i * 3) % 9 === 0) { var h = Y.Alan.bot(d, i); if (h != null) y.hd = h; } }); Y.Alan.adim(d, ol);
        ol.forEach(function (o) { if (o[0] === "ye") { var p = o[3] === 8 ? P[1] : P[0]; d.puan[o[1]] += p; o[4] = p; d.deg = 1; } else if (o[0] === "ol" && o[2] >= 0) { d.puan[o[2]] += P[2]; d.deg = 1; } d.o.push(o); });
        if (d.n_ % 6 === 0) { m.yay({ t: "k", n: d.n_, y: d.y.map(function (y, i) { return [Math.round(y.x * 10), Math.round(y.y * 10), y.a, Math.round(y.boy), (y.o ? 1 : 0) | (d.n_ < y.ko ? 2 : 0) | (y.hz && y.boy > 250 ? 4 : 0) | (d.cik[i] ? 8 : 0), y.no, d.cn[i]]; }), o: d.o }); d.o = []; }
        if (d.deg && d.n_ % 30 === 0) { d.deg = 0; m.puanYay(); }
      } m.zaman("tik", 33);
    },
    hamle: function (m, i, e) { var y = m.d.y[i]; if (e.t !== "y" || !tam(e.d, -1, 1023)) return; if (tam(e.c, 0, 63)) m.d.cn[i] = e.c; if (!y || y.o) return; y.hd = e.d; y.hz = e.h === 1 ? 1 : 0; }, bot: function () {}
  };

  function Mac(o) { this.o = o; this.h = {}; if (o.oyun) { var n = o.kisi.length; this.d = { oyun: o.oyun, sev: o.sev, t: o.tohum | 0, n: n, ad: o.kisi.map(function (k) { return { ad: k.ad, av: k.av || "", bot: !!k.bot, y: tam(k.y, 0, 23) ? k.y : 0 }; }), bot: o.kisi.map(function (k) { return !!k.bot; }), evre: "say", puan: dizi(n, 0), ek: dizi(n, 0), kop: dizi(n, false), cik: dizi(n, false), z: {} }; this.r = R.rastgele(this.d.t ^ 0x5bd1e995); OY[o.oyun].kur(this); } }
  Mac.prototype = {
    simdi: function () { return this.o.simdi(); }, rtt: function (i) { return this.o.rtt ? this.o.rtt(i) || 0 : 0; },
    ver: function (i, e) { if (!this.d.bot[i] && !this.d.cik[i]) this.o.gonder(i, e); }, yay: function (e) { for (var i = 0; i < this.d.n; i++) this.ver(i, e); }, puanYay: function () { this.yay({ t: "puan", p: this.d.puan }); },
    zaman: function (ad, ms, a) { this.sil(ad); if (this.d.evre === "son") return; this.d.z[ad] = { t: this.simdi() + ms, a: a }; this.bagla(ad, ms); },
    bagla: function (ad, ms) { var m = this; this.h[ad] = this.o.sonra(Math.max(0, ms), function () { var x = m.d.z[ad]; if (!x || m.d.evre === "son") return; delete m.d.z[ad]; delete m.h[ad]; m.vur(ad, x.a); }); },
    sil: function (ad) { if (this.h[ad] != null) this.o.iptal(this.h[ad]); delete this.h[ad]; delete this.d.z[ad]; },
    kalan: function (ad) { var x = this.d.z[ad]; return x ? Math.max(0, x.t - this.simdi()) : 0; },
    vur: function (ad, a) {
      var O = OY[this.d.oyun]; if (ad === "git") { this.d.evre = "oyna"; this.zaman("sure", AYAR[this.d.oyun].sure * 1000); for (var i = 0; i < this.d.n; i++) this.ver(i, this.durum(i)); return O.basla(this); }
      if (ad === "sure") return this.bitir("sure"); if (/^bot/.test(ad)) return O.bot(this, a); O.z[ad](this);
    },
    botKur: function (i, a, b) { this.zaman("bot" + i, a + this.r() * (b - a), i); }, botlar: function (a, b) { for (var i = 0; i < this.d.n; i++) if (this.d.bot[i] && !this.d.cik[i]) this.botKur(i, a, b); },
    basla: function () { this.zaman("git", SAY); for (var i = 0; i < this.d.n; i++) this.ver(i, this.durum(i)); },
    durum: function (i) { var d = this.d; return { t: "mac", ben: i, oyun: d.oyun, sev: d.sev, kisi: d.ad, evre: d.evre, say: this.kalan("git"), kal: this.kalan("sure"), puan: d.puan, kop: d.kop, cik: d.cik, s: d.evre === "oyna" ? OY[d.oyun].gor(this, i) : null }; },
    hamle: function (i, e) { if (this.d.evre === "oyna" && !this.d.cik[i] && !this.d.bot[i] && e && typeof e === "object") OY[this.d.oyun].hamle(this, i, e); },
    kopuk: function (i, v) { if (this.d.evre === "son" || this.d.cik[i] || this.d.kop[i] === !!v) return; this.d.kop[i] = !!v; this.yay({ t: "kop", kim: i, v: !!v }); if (OY[this.d.oyun].tamamMi) OY[this.d.oyun].tamamMi(this); },
    ayril: function (i) { var d = this.d; if (d.evre === "son" || d.cik[i]) return; d.cik[i] = true; this.sil("bot" + i); this.yay({ t: "gitti", kim: i }); var k = d.cik.filter(function (x) { return !x; }).length; if (k < 2 || d.cik.every(function (x, j) { return x || d.bot[j]; })) return this.bitir("ayrildi"); if (OY[d.oyun].tamamMi) OY[d.oyun].tamamMi(this); },
    bitir: function (neden) {
      var d = this.d; if (d.evre === "son") return; Object.keys(this.h).forEach(this.sil, this); d.evre = "son"; var P = function (i) { return d.puan[i] * 1e4 + d.ek[i]; };
      var s = dizi(d.n, function (i) { return i; }).sort(function (a, b) { return d.cik[a] - d.cik[b] || P(b) - P(a); }), ber = d.n > 1 && d.cik[s[0]] === d.cik[s[1]] && P(s[0]) === P(s[1]);
      var e = { t: "son", neden: neden, sira: s, kazanan: ber ? -1 : s[0], puan: d.puan, cik: d.cik, dogru: d.dogru }; this.yay(e); this.o.bitti(e);
    },
    kapat: function () { Object.keys(this.h).forEach(function (x) { this.o.iptal(this.h[x]); }, this); this.h = {}; },
    yedek: function () { var O = OY[this.d.oyun]; if (O.yedek) O.yedek(this); this.d.rd = this.r.d; return this.d; },
    yukle: function (d) { this.d = d; this.r = R.rastgele(0); this.r.d = d.rd; Object.keys(d.z).forEach(function (ad) { this.bagla(ad, d.z[ad].t - this.simdi()); }, this); return this; }
  };
  K.KC_KARSI = { AYAR: AYAR, Mac: Mac, SORU: SORU, REF: REF };
})(typeof globalThis !== "undefined" ? globalThis : window);
