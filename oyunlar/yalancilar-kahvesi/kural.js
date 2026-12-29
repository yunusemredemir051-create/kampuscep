/* Yalancılar Kahvesi kuralları. Aynı motor iki yerde çalışır: bota karşı oyunda sayfada, arkadaşlarla oyunda sunucuda (workers/kc-oyun/masa.js).
   Motor olay üretir; her olay yalnızca görmesi gereken koltuğa gider (el kartları yalnızca sahibine). Sayfa bu olaylardan sahneyi oynatır.
   20 kart: 6 Güneş (G), 6 Ay (A), 6 Yıldız (Y), 2 Joker (J). Joker her kartın yerine geçer.
   Herkesin önünde üç kablolu bir bomba durur; patlatan kabloyu yalnızca motor bilir (`patlar`), kesilene kadar hiçbir olayda gönderilmez. */
(function (G) {
  "use strict";
  var DESTE = "GGGGGGAAAAAAYYYYYYJJ".split(""), SURE = 30, KABLO = 3;
  /* olaylardan sonra animasyonlar bitsin diye beklenen süre (ms) */
  var BEKLE = { basla: 2200, dagit: 3000, at: 2250, kart: 230, itiraz: 2250, ac: 3900, acKart: 820, kesti: 3700, patladi: 8300, son: 3900 }, AYAZ = [23800, 19600, 24800];   // kart, acKart: her ek kart için eklenen süre · son: son kablo sahnesi. Konuşma ve jestler beklenmez; oyun sürerken oynar
  /* botun huyu. kusku: şüphe eşiğine ek (küçük: daha kuşkucu) · durust: elinde doğru kart varken doğru oynama yüzdesi · cok: birden fazla kart atma isteği (yüzde) */
  var KISI = { aslan: { kusku: .02, durust: 60, cok: 58 }, kedi: { kusku: .01, durust: 66, cok: 40 }, tilki: { kusku: -.03, durust: 48, cok: 50 }, ayi: { kusku: .08, durust: 82, cok: 24 }, kurt: { kusku: -.10, durust: 70, cok: 34 }, panda: { kusku: .05, durust: 74, cok: 44 },
    aslank: { kusku: -.06, durust: 70, cok: 36 }, kedie: { kusku: .04, durust: 50, cok: 60 }, tilkik: { kusku: -.05, durust: 54, cok: 46 }, ayik: { kusku: .07, durust: 84, cok: 26 }, kurtk: { kusku: -.08, durust: 66, cok: 38 }, pandak: { kusku: .03, durust: 62, cok: 50 } };
  /* bir hayvanın öteki hâli → hayvanı. Masada her hayvandan bir kişi oturur: aslan varken aslank gelmez */
  var TUR = { aslank: "aslan", kedie: "kedi", tilkik: "tilki", ayik: "ayi", kurtk: "kurt", pandak: "panda" };
  function tur(k) { return TUR[k] || k; }
  function rnd(n) { if (G.crypto && G.crypto.getRandomValues) { var a = new Uint32Array(1), s = Math.floor(4294967296 / n) * n; do G.crypto.getRandomValues(a); while (a[0] >= s); return a[0] % n; } return Math.floor(Math.random() * n); }
  function karistir(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = rnd(i + 1), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  /* o: { koltuk: [{ ad, kar, bot }×4], gonder(koltuk, olay), sonra(ms, fn), bitti(sira) } */
  function Oyun(o) {
    var T = this; T.o = o; T.k = o.koltuk.map(function (x) { return { ad: x.ad, kar: x.kar, bot: !!x.bot, el: [], kablo: [0, 0, 0], patlar: rnd(KABLO), var: true }; });
    T.sirali = []; T.son = null; T.masa = null; T.evre = "bekle"; T.no = 0; T.ilk = rnd(T.k.length); T.iptal = false; T.gec = 0; T.atilan = []; T.yon = o.yon >= 0 ? o.yon : rnd(4);   // yon: masanın salondaki duruşu; koltuk numarasıyla birlikte kimin hangi manzaraya baktığını belirler
  }
  var P = Oyun.prototype;
  P.herkese = function (e) { e.r = rnd(1e6); for (var i = 0; i < this.k.length; i++) this.o.gonder(i, e); };
  P.bekle = function (ms, f) { var T = this, n = ++T.gec; T.o.sonra(ms, function () { if (!T.iptal && n === T.gec) f.call(T); }); };
  P.kisiler = function () { return this.k.map(function (x) { return { ad: x.ad, kar: x.kar, bot: x.bot, kablo: x.kablo, var: x.var, adet: x.el.length }; }); };
  P.basla = function () { this.herkese({ t: "basla", yon: this.yon, kisi: this.kisiler() }); this.acik = {}; this.kapiN = this.o.kapi ? 32 : 0; this.bekle(BEKLE.basla, this.kapi); };
  /* çevrim içinde kart, herkesin sahnesi açılınca dağıtılır; yavaş telefon en çok 8 saniye beklenir. Yoksa o oyuncu ilk eli geriden izler */
  P.kapi = function () { var T = this; if (T.kapiN-- > 0 && T.k.some(function (x, i) { return !x.bot && !T.acik[i]; })) return T.bekle(250, T.kapi); T.dagit(); };
  P.acildi = function (i) { if (this.acik) this.acik[i] = 1; };
  /* yeniden bağlanan oyuncuya masanın o anki hâli */
  P.durum = function (i) { return { t: "durum", yon: this.yon, kisi: this.kisiler(), masa: this.masa, el: this.k[i].el, evre: this.evre, kim: this.kim, son: this.son && { kim: this.son.kim, adet: this.son.kart.length }, zorunlu: this.zorunlu(), sn: this.bitis ? Math.max(1, Math.round((this.bitis - Date.now()) / 1000)) : 0 }; };
  P.sonraki = function (i, kartli) { for (var n = 1; n <= this.k.length; n++) { var j = (i + n) % this.k.length; if (this.k[j].var && (!kartli || this.k[j].el.length)) return j; } return i; };
  /* Sunucu yeniden başlarsa maç kaldığı yerden sürsün diye motorun bütün hâli saklanır (yalnızca sunucuda durur, hiçbir oyuncuya gitmez). yukle: aynı hâlden devam eder. */
  var ALAN = ["k", "sirali", "son", "masa", "evre", "no", "ilk", "atilan", "yon", "kim", "niyet", "ceza"];
  P.yedek = function () { var T = this, y = {}; ALAN.forEach(function (a) { y[a] = T[a]; }); return JSON.parse(JSON.stringify(y)); };
  P.yukle = function (y) { var T = this; ALAN.forEach(function (a) { if (y[a] !== undefined) T[a] = y[a]; }); T.bitis = 0; return T; };
  P.devam = function () {
    var T = this, e = T.evre; if (e === "oyna") return T.sirayaGec(T.kim); if (e === "at") return T.atSonu(T.son.kim); if (e === "ac") return T.cezaya(T.ceza); if (e === "sec" || e === "son") return T.cezaya(T.kim); if (e === "kes") return T.elSonu(); if (e !== "bitti") T.dagit();
  };
  P.atSonu = function (i) { if (this.zorunlu()) this.otoItiraz(); else this.sirayaGec(this.sonraki(i, true)); };
  P.elSonu = function () { var T = this, v = []; T.k.forEach(function (x, j) { if (x.var) v.push(j); }); if (v.length > 1) return T.dagit(); T.sirali.unshift(v[0]); T.evre = "bitti"; T.herkese({ t: "bitti", kazanan: v[0], sira: T.sirali.slice() }); if (T.o.bitti) T.o.bitti(T.sirali.slice()); };
  P.dagit = function () {
    var d = karistir(DESTE), T = this; T.no++; T.masa = "GAY"[rnd(3)]; T.son = null; T.atilan = []; T.evre = "dagit"; T.bitis = 0; T.k.forEach(function (x) { x.el = x.var ? d.splice(0, 5) : []; x.att = []; });
    if (!T.k[T.ilk].var) T.ilk = T.sonraki(T.ilk);
    var rs = rnd(1e6); T.k.forEach(function (x, i) { T.o.gonder(i, { t: "dagit", r: rs, no: T.no, masa: T.masa, el: x.el, kisi: T.kisiler() }); });
    T.bekle(BEKLE.dagit, function () { T.sirayaGec(T.ilk); });
  };
  /* elinde kart kalan en çok bir kişi varsa son atış kendiliğinden açılır; şüpheyi kartı kalan (yoksa sıradaki) oyuncu açmış sayılır */
  P.zorunlu = function () { return !!this.son && this.k.filter(function (x) { return x.var && x.el.length; }).length <= 1; };
  P.otoItiraz = function () { var T = this, s = T.son.kim, i = -1; T.k.forEach(function (x, j) { if (x.var && x.el.length && j !== s) i = j; }); if (i < 0) i = T.sonraki(s); T.itiraz(i, true); };
  P.sirayaGec = function (i) {
    var T = this; T.kim = i; T.evre = "oyna"; T.bitis = Date.now() + SURE * 1000; T.herkese({ t: "sira", kim: i, zorunlu: T.zorunlu(), itiraz: !!T.son, sn: SURE });
    if (T.k[i].bot) T.botDusun(i); else T.bekle(SURE * 1000 + 800, function () { T.sureDoldu(i); });
  };
  P.at = function (i, idx) {                                    // idx: eldeki kart sıra numaraları
    var T = this, k = T.k[i]; if (T.evre !== "oyna" || T.kim !== i || T.zorunlu() || !Array.isArray(idx) || idx.length < 1 || idx.length > 3) return false;
    idx = idx.filter(function (x, n) { return typeof x === "number" && x >= 0 && x < k.el.length && Math.floor(x) === x && idx.indexOf(x) === n; }); if (!idx.length) return false;
    var kart = idx.map(function (x) { return k.el[x]; }), uz = rnd(100) < (kart.length === 3 ? 85 : 62); k.att = k.att.concat(kart); T.atilan.push({ kim: i, adet: kart.length }); k.el = k.el.filter(function (_, n) { return idx.indexOf(n) < 0; }); T.son = { kim: i, kart: kart }; T.evre = "at"; T.bitis = 0;
    var rs = rnd(1e6); T.k.forEach(function (x, j) { T.o.gonder(j, { t: "at", r: rs, uz: uz, kim: i, adet: kart.length, kalan: k.el.length, zorunlu: T.zorunlu(), masa: T.masa, idx: j === i ? idx : undefined, el: j === i ? k.el : undefined }); });
    T.bekle(BEKLE.at + (kart.length - 1) * BEKLE.kart, function () { T.atSonu(i); }); return true;
  };
  P.itiraz = function (i, oto) {
    var T = this; if (!T.son || !(oto ? T.evre === "at" : T.evre === "oyna" && T.kim === i)) return false; T.evre = "ac"; T.bitis = 0; var s = T.son, yalan = s.kart.some(function (c) { return c !== T.masa && c !== "J"; }), ceza = yalan ? s.kim : i; T.ceza = ceza;
    T.herkese({ t: "itiraz", kim: i, kime: s.kim, oto: !!oto });
    T.bekle(BEKLE.itiraz, function () { T.herkese({ t: "ac", kim: s.kim, eden: i, kart: s.kart, masa: T.masa, yalan: yalan, ceza: ceza }); T.bekle(BEKLE.ac + (s.kart.length - 1) * BEKLE.acKart, function () { T.cezaya(ceza); }); }); return true;
  };
  P.acikKablo = function (i) { var b = []; this.k[i].kablo.forEach(function (x, n) { if (!x) b.push(n); }); return b; };
  /* Son kabloda seçim yoktur, kesin patlar: kısa veda sahnesinden sonra kendiliğinden kesilir. Botun keseceği kablo baştan belli olur (niyet) ki sözü yaptığı işle tutsun; patlatan kablo yine söylenmez. */
  P.cezaya = function (i) {
    var T = this, b = T.acikKablo(i), son = b.length === 1, sn = son ? 4 : 15; T.kim = i; T.niyet = b[rnd(b.length)]; T.evre = son ? "son" : "sec"; T.bitis = Date.now() + sn * 1000;
    T.herkese({ t: "sec", kim: i, sn: sn, son: son, kablo: T.k[i].kablo, niyet: T.k[i].bot || son ? T.niyet : undefined });
    if (son) T.bekle(BEKLE.son, function () { T.kes(i, T.niyet, true); }); else T.bekle(T.k[i].bot ? 2500 + rnd(1300) : 15600, function () { T.kes(i, T.niyet); });
  };
  P.kes = function (i, n, sonu) {
    var T = this, k = T.k[i]; if (T.evre !== (sonu === true ? "son" : "sec") || T.kim !== i || !(n >= 0 && n < KABLO) || Math.floor(n) !== n || k.kablo[n]) return false; k.kablo[n] = 1; T.evre = "kes"; T.bitis = 0; var patladi = n === k.patlar, uz = !patladi && rnd(100) < 65, ayaz = patladi && k.kar === "kurt" && !T.o.ayazYok && rnd(100) < 20 ? rnd(3) : -1;   /* Boran maçların yarısında masada elenir; uzun son sözü böylece yaklaşık 10 maçta bir gelir */ if (patladi) k.var = false;
    T.herkese({ t: "kesti", kim: i, kablo: n, patladi: patladi, son: sonu === true, uz: uz, ayaz: ayaz < 0 ? undefined : ayaz }); if (patladi) T.sirali.unshift(i); T.ilk = patladi ? T.sonraki(i) : i;
    T.bekle(patladi ? BEKLE.patladi + (ayaz < 0 ? 0 : AYAZ[ayaz]) : BEKLE.kesti,   /* Boran'ın son sözü uzundur; bitmeden el değişmez */ function () { T.elSonu(); }); return true;
  };
  P.hamle = function (i, m) { if (!m || !this.k[i]) return false; return m.t === "at" ? this.at(i, m.k) : m.t === "itiraz" ? this.itiraz(i, false) : m.t === "kes" ? this.kes(i, m.n) : false; };
  /* bağlantısı kopanın yerine bot oynar; dönünce koltuk geri verilir */
  P.botYap = function (i, bot) {
    var T = this, k = T.k[i], kal = function () { return Math.max(1500, (T.bitis || 0) - Date.now()); }, kes = function () { T.kes(i, T.niyet); };
    if (k.bot === bot) return; k.bot = bot; T.herkese({ t: "bot", kim: i, bot: bot }); if (T.kim !== i) return;
    if (T.evre === "oyna") { if (bot) T.botDusun(i); else T.bekle(kal(), function () { T.sureDoldu(i); }); } if (T.evre === "sec") T.bekle(bot ? 2500 : kal(), kes);
  };
  /* süre dolunca tek kart atılır: önce turun kartı, sonra Joker, yoksa herhangi biri */
  P.sureDoldu = function (i) { var T = this, e = T.k[i].el, n; if (T.evre !== "oyna" || T.kim !== i) return; n = e.indexOf(T.masa); if (n < 0) n = e.indexOf("J"); T.at(i, [n < 0 ? rnd(e.length) : n]); };
  /* Botun gördüğü her şey budur: kendi eli, kendi attıkları ve masada herkese söylenen sayılar. Kimsenin kartı ya da patlayan kablo bu nesneye girmez. */
  P.botGozu = function (i) {
    var T = this, k = T.k[i]; return { kar: k.kar, masa: T.masa, el: k.el.slice(), att: k.att.slice(), can: KABLO - k.kablo.reduce(function (t, x) { return t + x; }, 0), son: T.son && { kim: T.son.kim, adet: T.son.kart.length }, atilan: T.atilan.map(function (x) { return { kim: x.kim, adet: x.adet }; }), ben: i,
      kisi: T.k.map(function (x) { return { var: x.var, adet: x.el.length, can: KABLO - x.kablo.reduce(function (t, y) { return t + y; }, 0) }; }) };
  };
  P.botDusun = function (i) { var T = this, k = botKarar(T.botGozu(i)); T.bekle(k.zor < .45 ? 1000 + rnd(950) : 1500 + rnd(500) + Math.round((k.zor - .45) * 2600), function () { if (k.itiraz && T.itiraz(i, false)) return; T.at(i, k.at.length ? k.at : [0]); }); };
  function kombi(n, k) { var s = 1; if (k < 0 || k > n) return 0; for (var i = 1; i <= k; i++) s = s * (n - k + i) / i; return s; }
  /* U görülmemiş kartın D tanesi doğruyken 5 kartlık elde en az a doğru bulunma olasılığı */
  function eldeVar(U, D, a) { var t = 0, i; if (a > 5) return 0; for (i = a; i <= 5; i++) t += kombi(D, i) * kombi(U - D, 5 - i); return t / kombi(U, 5); }
  /* son atışın yalan olma olasılığı (0-1). 8 doğru kart sınırı aşıldıysa 1 */
  function yalanOlasiligi(g) {
    var iyi = function (c) { return c === g.masa || c === "J"; }, bende = g.el.filter(iyi).length + g.att.filter(iyi).length, s = g.son, soylenen = 0, onun = 0;
    g.atilan.forEach(function (x) { if (x.kim !== g.ben) soylenen += x.adet; if (x.kim === s.kim) onun += x.adet; }); if (soylenen + bende > 8) return 1;
    var D = 8 - bende, q = eldeVar(15, D, s.adet), q2 = eldeVar(15, D, Math.min(5, onun)), h = .55 * q + .45 * q2, blof = [0, .62, .46, .34][s.adet] || .3, dogru = h * .74, yalan = (1 - h) * blof + h * .20 * blof; if (!g.kisi[s.kim].adet) yalan *= 1.35; return yalan / (yalan + dogru);
  }
  function botKarar(g) {
    var H = KISI[g.kar] || KISI.kedi, iyi = [], joker = [], kotu = [], n = g.el.length; g.el.forEach(function (c, x) { (c === g.masa ? iyi : c === "J" ? joker : kotu).push(x); }); iyi = karistir(iyi); kotu = karistir(kotu); var D = iyi.concat(joker), zor = .15;
    var baska = g.kisi.filter(function (x, i) { return i !== g.ben && x.var && x.adet > 0; }).length, ikili = baska <= 1;          // ikili: benim son atışım kendiliğinden açılır
    var soylenen = g.atilan.reduce(function (t, x) { return t + x.adet; }, 0), bos = Math.max(0, 8 - soylenen);                     // inandırıcı kalan sayı
    if (g.son) {
      var p = yalanOlasiligi(g), es = .60 + H.kusku; if (p >= 1) return { itiraz: true, at: [], zor: .1 };
      if (ikili && !D.length && n === 1) return { itiraz: true, at: [], zor: .5 };                                                 // son kartım yanlış: atarsam kesin yakalanırım
      es += g.can === 1 ? .11 : g.can === 3 ? -.03 : 0; if (g.kisi[g.son.kim].can === 1) es -= .06; if (!g.kisi[g.son.kim].adet) es -= .05; if (!D.length) es -= .08; if (ikili && !D.length) es -= .06; if (bos < 1) es -= .20; es += (rnd(201) - 100) / 900;
      zor = Math.max(.1, 1 - Math.abs(p - es) * 5); if (p > es) return { itiraz: true, at: [], zor: zor };
    }
    var durust = H.durust + (g.can === 1 ? 14 : 0) + (D.length >= 3 ? 16 : 0), cok = H.cok - (g.can === 1 ? 14 : 0), adet = rnd(100) < cok ? (rnd(100) < 30 ? 3 : 2) : 1, at;
    if (ikili) {
      if (!kotu.length) at = D.slice(0, Math.max(1, Math.min(adet, D.length)));                                                     // hepsi doğru: rahatça at
      else if (!D.length) at = kotu.slice(0, Math.min(adet, Math.max(1, n - 1)));                                                   // hepsini birden atma: son atış açılır
      else if (kotu.length <= D.length && D.length > 1 && rnd(100) < durust) at = iyi.length > 1 || iyi.length && joker.length ? iyi.slice(0, Math.min(adet, D.length - 1)) : kotu.slice(0, 1);
      else at = kotu.slice(0, Math.min(adet, kotu.length, 2));                                                                      // yanlışları erken bitir, doğruyu ve Joker'i sona sakla
      if (at.length === n && kotu.length) at = at.slice(0, Math.max(1, n - 1));
    } else if (D.length && (!kotu.length || rnd(100) < durust)) {
      at = (iyi.length ? iyi : joker).slice(0, Math.min(adet, 3)); if (at.length < adet && kotu.length && rnd(100) < 22 && n > 2) at = at.concat(kotu.slice(0, 1));
    } else at = kotu.slice(0, Math.min(adet, kotu.length, g.can === 1 ? 1 : H.cok > 45 ? 3 : 2));
    if (at.length > Math.max(1, bos)) at = at.slice(0, Math.max(1, bos)); if (at.length === n && n > 1 && kotu.length && at.some(function (x) { return kotu.indexOf(x) >= 0; })) at = at.slice(0, n - 1);
    return { itiraz: false, at: at.slice(0, 3), zor: g.son ? zor : .1 + (D.length ? 0 : .5) };
  }
  P.durdur = function () { this.iptal = true; };
  G.KC_YALANCI = { Oyun: Oyun, botKarar: botKarar, yalanOlasiligi: yalanOlasiligi, KABLO: KABLO, KAR: ["aslan", "kedi", "tilki", "ayi", "kurt", "panda", "aslank", "kedie", "tilkik", "ayik", "kurtk", "pandak"], ERKEK: ["aslan", "kedie", "tilki", "ayi", "kurt", "panda"], KADIN: ["aslank", "kedi", "tilkik", "ayik", "kurtk", "pandak"], TUR: TUR, tur: tur, AD: { aslank: "Sultan", kedie: "Nazmi", tilkik: "Rukiye", ayik: "Balkız", kurtk: "Asena", pandak: "Pamuk", aslan: "Paşa", kedi: "Nazlı", tilki: "Rıfkı", ayi: "Kocaoğlan", kurt: "Boran", panda: "Bambu" }, KART: { G: "Güneş", A: "Ay", Y: "Yıldız", J: "Joker" } };
})(typeof globalThis !== "undefined" ? globalThis : window);
