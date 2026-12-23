/* Yalancılar Kahvesi kuralları. Aynı motor iki yerde çalışır: bota karşı oyunda sayfada, arkadaşlarla oyunda sunucuda (workers/kc-oyun/masa.js).
   Motor olay üretir; her olay yalnızca görmesi gereken koltuğa gider (el kartları yalnızca sahibine). Sayfa bu olaylardan sahneyi oynatır.
   20 kart: 6 As (A), 6 Papaz (K), 6 Kız (Q), 2 Joker (J). Joker her kartın yerine geçer.  */
(function (G) {
  "use strict";
  var DESTE = "AAAAAAKKKKKKQQQQQQJJ".split(""), SURE = 30, FINCAN = 6;
  /* olaylardan sonra animasyonlar bitsin diye beklenen süre (ms) */
  var BEKLE = { basla: 1800, dagit: 4300, at: 1500, itiraz: 1500, ac: 3600, icti: 5200, temiz: 5600 };
  function rnd(n) { if (G.crypto && G.crypto.getRandomValues) { var a = new Uint32Array(1), s = Math.floor(4294967296 / n) * n; do G.crypto.getRandomValues(a); while (a[0] >= s); return a[0] % n; } return Math.floor(Math.random() * n); }
  function karistir(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = rnd(i + 1), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  /* o: { koltuk: [{ ad, kar, bot }×4], gonder(koltuk, olay), sonra(ms, fn), bitti(sira) } */
  function Oyun(o) {
    var T = this; T.o = o; T.k = o.koltuk.map(function (x) { return { ad: x.ad, kar: x.kar, bot: !!x.bot, el: [], fincan: [0, 0, 0, 0, 0, 0], tuzlu: rnd(FINCAN), var: true }; });
    T.sirali = []; T.son = null; T.masa = null; T.evre = "bekle"; T.no = 0; T.ilk = rnd(T.k.length); T.iptal = false; T.gec = 0;
  }
  var P = Oyun.prototype;
  P.herkese = function (e) { for (var i = 0; i < this.k.length; i++) this.o.gonder(i, e); };
  P.bekle = function (ms, f) { var T = this, n = ++T.gec; T.o.sonra(ms, function () { if (!T.iptal && n === T.gec) f.call(T); }); };
  P.kisiler = function () { return this.k.map(function (x) { return { ad: x.ad, kar: x.kar, bot: x.bot, fincan: x.fincan, var: x.var, adet: x.el.length }; }); };
  P.basla = function () { this.herkese({ t: "basla", kisi: this.kisiler() }); this.bekle(BEKLE.basla, this.dagit); };
  /* yeniden bağlanan oyuncuya masanın o anki hâli */
  P.durum = function (i) { return { t: "durum", kisi: this.kisiler(), masa: this.masa, el: this.k[i].el, evre: this.evre, kim: this.kim, son: this.son && { kim: this.son.kim, adet: this.son.kart.length }, zorunlu: this.zorunlu(), sn: this.bitis ? Math.max(1, Math.round((this.bitis - Date.now()) / 1000)) : 0 }; };
  P.sonraki = function (i, kartli) { for (var n = 1; n <= this.k.length; n++) { var j = (i + n) % this.k.length; if (this.k[j].var && (!kartli || this.k[j].el.length)) return j; } return i; };
  P.dagit = function () {
    var d = karistir(DESTE), T = this; T.no++; T.masa = "AKQ"[rnd(3)]; T.son = null; T.evre = "dagit"; T.bitis = 0; T.k.forEach(function (x) { x.el = x.var ? d.splice(0, 5) : []; });
    if (!T.k[T.ilk].var) T.ilk = T.sonraki(T.ilk);
    T.k.forEach(function (x, i) { T.o.gonder(i, { t: "dagit", no: T.no, masa: T.masa, el: x.el, kisi: T.kisiler() }); });
    T.bekle(BEKLE.dagit, function () { T.sirayaGec(T.ilk); });
  };
  P.zorunlu = function () { return !!this.son && this.k.filter(function (x) { return x.var && x.el.length; }).length <= 1; };
  P.sirayaGec = function (i) {
    var T = this; T.kim = i; T.evre = "oyna"; T.bitis = Date.now() + SURE * 1000; T.herkese({ t: "sira", kim: i, zorunlu: T.zorunlu(), itiraz: !!T.son, sn: SURE });
    if (T.k[i].bot) T.bekle(1500 + rnd(2600), function () { T.botOyna(i); }); else T.bekle(SURE * 1000 + 800, function () { T.botOyna(i, true); });
  };
  P.at = function (i, idx) {                                    // idx: eldeki kart sıra numaraları
    var T = this, k = T.k[i]; if (T.evre !== "oyna" || T.kim !== i || T.zorunlu() || !Array.isArray(idx) || idx.length < 1 || idx.length > 3) return false;
    idx = idx.filter(function (x, n) { return typeof x === "number" && x >= 0 && x < k.el.length && Math.floor(x) === x && idx.indexOf(x) === n; }); if (!idx.length) return false;
    var kart = idx.map(function (x) { return k.el[x]; }); k.el = k.el.filter(function (_, n) { return idx.indexOf(n) < 0; }); T.son = { kim: i, kart: kart }; T.evre = "at"; T.bitis = 0;
    T.k.forEach(function (x, j) { T.o.gonder(j, { t: "at", kim: i, adet: kart.length, kalan: k.el.length, masa: T.masa, idx: j === i ? idx : undefined, el: j === i ? k.el : undefined }); });
    T.bekle(BEKLE.at + kart.length * 120, function () { T.sirayaGec(T.sonraki(i, true)); }); return true;
  };
  P.itiraz = function (i) {
    var T = this; if (T.evre !== "oyna" || T.kim !== i || !T.son) return false; T.evre = "ac"; T.bitis = 0; var s = T.son, yalan = s.kart.some(function (c) { return c !== T.masa && c !== "J"; }), ceza = yalan ? s.kim : i;
    T.herkese({ t: "itiraz", kim: i, kime: s.kim });
    T.bekle(BEKLE.itiraz, function () { T.herkese({ t: "ac", kim: s.kim, eden: i, kart: s.kart, masa: T.masa, yalan: yalan, ceza: ceza }); T.bekle(BEKLE.ac, function () { T.cezaya(ceza); }); }); return true;
  };
  P.cezaya = function (i) {
    var T = this; T.kim = i; T.evre = "sec"; T.bitis = Date.now() + 15000; T.herkese({ t: "sec", kim: i, sn: 15, kalan: T.k[i].fincan.filter(function (x) { return !x; }).length });
    var sec = function () { var b = []; T.k[i].fincan.forEach(function (x, n) { if (!x) b.push(n); }); T.ic(i, b[rnd(b.length)]); }; T.bekle(T.k[i].bot ? 1700 + rnd(1600) : 15600, sec);
  };
  P.ic = function (i, n) {
    var T = this, k = T.k[i]; if (T.evre !== "sec" || T.kim !== i || !(n >= 0 && n < FINCAN) || Math.floor(n) !== n || k.fincan[n]) return false; k.fincan[n] = 1; T.evre = "ic"; T.bitis = 0; var tuzlu = n === k.tuzlu; if (tuzlu) k.var = false;
    T.herkese({ t: "icti", kim: i, fincan: n, tuzlu: tuzlu }); if (tuzlu) T.sirali.unshift(i); T.ilk = tuzlu ? T.sonraki(i) : i;
    T.bekle(tuzlu ? BEKLE.temiz : BEKLE.icti, function () { var v = []; T.k.forEach(function (x, j) { if (x.var) v.push(j); }); if (v.length > 1) return T.dagit(); T.sirali.unshift(v[0]); T.evre = "bitti"; T.herkese({ t: "bitti", kazanan: v[0], sira: T.sirali.slice() }); if (T.o.bitti) T.o.bitti(T.sirali.slice()); }); return true;
  };
  P.hamle = function (i, m) { if (!m || !this.k[i]) return false; return m.t === "at" ? this.at(i, m.k) : m.t === "itiraz" ? this.itiraz(i) : m.t === "ic" ? this.ic(i, m.n) : false; };
  /* bağlantısı kopanın yerine bot oynar; dönünce koltuk geri verilir */
  P.botYap = function (i, bot) { var T = this; if (T.k[i].bot === bot) return; T.k[i].bot = bot; T.herkese({ t: "bot", kim: i, bot: bot }); if (bot && T.kim === i && T.evre === "oyna") T.bekle(1800, function () { T.botOyna(i); }); if (bot && T.kim === i && T.evre === "sec") T.bekle(1500, function () { var b = []; T.k[i].fincan.forEach(function (x, n) { if (!x) b.push(n); }); T.ic(i, b[rnd(b.length)]); }); };
  /* botun kararı: yalnızca kendi elini ve masada görünen sayıları kullanır */
  P.botOyna = function (i, sureDoldu) {
    var T = this, k = T.k[i], iyi = [], kotu = [], M = T.masa; if (T.evre !== "oyna" || T.kim !== i) return; k.el.forEach(function (c, n) { (c === M || c === "J" ? iyi : kotu).push(n); });
    if (T.zorunlu()) return T.itiraz(i);
    if (T.son) {                                                // karşıdakinin elinde o kadar doğru kart olma olasılığı
      var a = T.son.kart.length, gorunmez = 15, dogru = 8 - iyi.length, p = 1; for (var n = 0; n < a; n++) p *= Math.max(0, dogru - n) / (gorunmez - n);
      var kuskulu = 1 - Math.pow(p, 0.62), risk = k.fincan.reduce(function (t, x) { return t + x; }, 0) / 5, es = 0.80 + (["hamdi", "nermin"].indexOf(k.kar) >= 0 ? 0.03 : -0.05) + risk * 0.10 - (iyi.length ? 0 : 0.10) - (T.k[T.son.kim].el.length ? 0 : 0.10); if (kuskulu + (rnd(100) - 50) / 330 > es) return T.itiraz(i);
    }
    var sec; if (iyi.length && (kotu.length === 0 || rnd(100) < 74)) sec = karistir(iyi).slice(0, 1 + rnd(Math.min(2, iyi.length))); else sec = karistir(kotu).slice(0, 1 + (rnd(100) < 26 && kotu.length > 1 ? 1 : 0));
    if (iyi.length && kotu.length && sec.length === 1 && iyi.indexOf(sec[0]) >= 0 && rnd(100) < 16) sec.push(kotu[rnd(kotu.length)]); if (sureDoldu) sec = sec.slice(0, 1); T.at(i, sec);
  };
  P.durdur = function () { this.iptal = true; };
  G.KC_YALANCI = { Oyun: Oyun, FINCAN: FINCAN, KAR: ["hamdi", "selin", "tarik", "nermin"], KART: { A: "As", K: "Papaz", Q: "Kız", J: "Joker" }, SOZ: ["Bence yalan!", "Vallahi doğru", "Güldürme beni", "Çok bekledim", "İyi oynadın", "Helal olsun", "Tüh be!", "Kahveler benden"] };
})(typeof globalThis !== "undefined" ? globalThis : window);
