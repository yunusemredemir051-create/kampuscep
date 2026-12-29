/* Kim, ne zaman, ne der? Masadaki her olay için konuşma planı kurar. Sahneye ya da sese dokunmaz; bu yüzden hem sayfada hem testte (testler/yalancilar-soz-test.mjs) aynı şekilde çalışır.
   Her sözün bir şartı olabilir (replikler.txt'teki 4. sütun, sozler.js'te SART). Şart tutmuyorsa söz söylenmez, uygun söz yoksa o kişi susar.
   Belirteçler (boşluk = ve, / = ya da):
     atti son kartı hedef attı · yalan hedefin yalanı ortaya çıktı · yanlis hedef boşuna şüphelendi · dogru konuşan doğru söylediği hâlde suçlandı · ceza hedef ceza aldı · kurtul hedefin kablosu boş çıktı
     agir hedef uzun süredir düşünüyor · suphe konuşandan şüphelenildi · kizgin ortada kızacak bir neden var · gulunc gülünecek bir şey oldu · patladi bomba patladı
     cok2 / cok3 en az iki / üç kart atıldı · G A Y turun kartı · erkek hedef erkek · yine hedef en az ikinci kez yanıldı · hedef=<karakter> · asla hiç söylenmez
     (cevaplar burada seçilmez: her lafın cevabı DIYALOG listesinde kendisine bağlıdır)
     hepsi üç kablo da sağlam · domates, yumurta, gul, terlik, pasta, simit, yogurt, cay atılan eşya
     kesmez=12 bu kabloların hepsi duruyor ve hiçbiri kesilmeyecek · keser=12 hepsi duruyor ve biri kesilecek (0 sarı, 1 mavi, 2 yeşil) */
export const KADIN = { kedi: 1, aslank: 1, tilkik: 1, ayik: 1, kurtk: 1, pandak: 1 };
/* bir hayvanın öteki hâli (aslan Paşa → aslank Sultan, kedi Nazlı → kedie Nazmi); şartlarda "hedef=kedi" iki hâli de kapsar */
export const TUR = { aslank: "aslan", kedie: "kedi", tilkik: "tilki", ayik: "ayi", kurtk: "kurt", pandak: "panda" };
const ESYA = { domates: 1, yumurta: 1, gul: 1, terlik: 1, pasta: 1, simit: 1, yogurt: 1, cay: 1 };
const KARTD = { G: "gunes", A: "ay", Y: "yildiz" };
export function tutar(sart, c) {
  if (!sart) return true; const bir = t => {
    if (t === "asla") return false; if (t === "cok2") return c.adet >= 2; if (t === "cok3") return c.adet >= 3; if (t === "erkek") return !!c.hedefKar && !KADIN[c.hedefKar]; if (t === "yine") return (c.yanlisN || 0) >= 2; if (ESYA[t]) return c.esya === t; if (t === "hepsi") return !!c.kablo && !c.kablo.some(Boolean);
    if (t.length === 1) return c.masa === t; const [a, v] = t.split("="); if (a === "hedef") return c.hedefKar === v || TUR[c.hedefKar] === v;
    if (a === "kesmez" || a === "keser") { if (c.niyet == null || !c.kablo) return false; const l = [...v].map(Number); return l.every(n => !c.kablo[n]) && l.includes(c.niyet) === (a === "keser"); }
    return !!(c.an && c.an.includes(t));
  }; return sart.split(" ").every(p => p.split("/").some(bir));
}
export class Sohbet {
  constructor(SOZLER, SART, DIYALOG = []) { this.S = SOZLER; this.SART = SART; this.D = DIYALOG.map(([an, ak, ad, no, bk, bd, bn]) => ({ an: an.split(" "), ak, ad, a: no, bk, bd, b: bn })); this.once = {}; this.sifir([]); }
  /* kisi: [{kar, var, bot}] · ben: bota karşı oyunda oyuncunun koltuğu; onun karakteri yalnızca kendi başına gelene tepki verir, durup dururken laf atmaz */
  sifir(kisi, ben = -1) { this.k = kisi; this.ben = ben; this.dedi = {}; this.kac = kisi.map(() => 0); this.yanlisN = kisi.map(() => 0); this.son = null; this.sonKonusan = -1; }
  /* son maçlarda duyulan sözler sona atılır: {söz: kaç maç önce} (1 = en yeni). Uygun söz içinde duyulmamış varsa o, yoksa en eskisi seçilir */
  gecmis(liste) { this.once = {}; liste.forEach((m, k) => m.forEach(a => { if (!this.once[a]) this.once[a] = k + 1; })); }
  taze(kar, d, u) { const p = n => { const k = this.once[kar + "-" + d + "-" + (n + 1)]; return k ? 9 - k : 0; }, e = Math.min(...u.map(p)); return u.filter(n => p(n) === e); }
  z(r, n) { return ((((r + 1) * 7919 + n * 104729) % 1000003) / 1000003 * 9973) % 1; }                      // olayın ortak sayısından her cihazda aynı çıkan sayı (0…1)
  /* d durumundan şartı tutan ve bu maçta söylenmemiş bir söz; yoksa -1. isaretle: söylenmiş sayılır */
  sec(i, d, c, r, isaretle = true) {
    const x = this.k[i], l = x && this.S[x.kar] && this.S[x.kar][d]; if (!l) return -1; const u = []; l.forEach((_, n) => { if ((d === "say" || !this.dedi[x.kar + "-" + d + "-" + (n + 1)]) && tutar(this.SART[x.kar + "-" + d + "-" + (n + 1)], c)) u.push(n); });
    if (!u.length) return -1; const v = d === "say" ? u : this.taze(x.kar, d, u), n = v[Math.floor(this.z(r, 31 + d.length) * v.length) % v.length]; if (isaretle) this.isaret(i, d, n); return n;
  }
  isaret(i, d, n) { this.dedi[this.k[i].kar + "-" + d + "-" + (n + 1)] = 1; }
  yeri(kar) { return this.k.findIndex(x => x.kar === kar && x.var); }
  /* konuşabilecek diğerleri: en az konuşan önce, böylece hep aynı kişi öne çıkmaz */
  digerleri(r, ...h) { return this.k.map((_, i) => i).filter(i => i !== this.ben && this.k[i].var && !h.includes(i)).sort((a, b) => (this.kac[a] + (a === this.sonKonusan ? 1.5 : 0) + this.z(r, a + 3) * 1.4) - (this.kac[b] + (b === this.sonKonusan ? 1.5 : 0) + this.z(r, b + 3) * 1.4)); }
  c(hedef, an, ek) { const h = this.k[hedef]; return { an, hedefKar: h && h.kar, yanlisN: this.yanlisN[hedef] || 0, ...ek }; }
  soz(i, d, n, hedef, gec) { this.isaret(i, d, n); if (d !== "say") { this.kac[i]++; this.sonKonusan = i; } const k = this.k[i].kar; return { i, d, n, hedef, gec, soz: this.S[k][d][n], sart: this.SART[k + "-" + d + "-" + (n + 1)] || "" }; }
  adim(i, d, c, r, hedef = -1, gec = 180) { if (i < 0 || !this.k[i] || !this.k[i].var) return null; const n = this.sec(i, d, c, r); return n < 0 ? null : this.soz(i, d, n, hedef, gec); }
  /* Karşılıklı diyalog: laf ile cevabı listede birlikte yazılıdır, ikisi de bu anda masada olan ve bu maçta söylemedikleri bir çift seçilir.
     an: şu an doğru olan durumlar (hepsi tutmalı) · a, b: laf atan ve cevap veren (−1 = kim olursa) · once: laf atmada öne alınan kişi */
  cift(an, a, b, r, once = -1, gec = 180) {
    let en = null, ep = 1e9; this.D.forEach((x, n) => {
      if (!x.an.every(t => an.includes(t))) return; const i = this.yeri(x.ak), j = this.yeri(x.bk); if (i < 0 || j < 0 || a >= 0 && i !== a || b >= 0 && j !== b || a < 0 && i === this.ben || b < 0 && j === this.ben) return;
      if (this.dedi[x.ak + "-" + x.ad + "-" + (x.a + 1)] || this.dedi[x.bk + "-" + x.bd + "-" + (x.b + 1)]) return;
      const p = this.z(r, n + 11) * 2 + (a < 0 ? this.kac[i] * .7 + (i === this.sonKonusan ? 1 : 0) : 0) - (i === once ? 1.2 : 0) - x.an.length * .3 - (x.an[0] !== "atti" && x.an[0] !== "esya" ? .8 : 0) + (this.once[x.ak + "-" + x.ad + "-" + (x.a + 1)] ? 4 - this.once[x.ak + "-" + x.ad + "-" + (x.a + 1)] * .5 : 0); if (p < ep) { ep = p; en = { x, i, j }; }
    }); if (!en) return null; const { x, i, j } = en; return [this.soz(i, x.ad, x.a, j, gec), this.soz(j, x.bd, x.b, i, 150)];
  }
  /* cevap beklemeyen tek laf. Listede cevabı olan sözler tek başına da söylenebilir; ama soru olanlar cevapsız bırakılmaz */
  tek(d, hedef, an, ek, r, haric = []) { for (const i of this.digerleri(r, hedef, ...haric)) { const c = this.c(hedef, an, ek), l = this.S[this.k[i].kar][d] || [], k = this.k[i].kar, u = l.map((_, n) => n).filter(n => !this.dedi[k + "-" + d + "-" + (n + 1)] && !/\?$/.test(l[n]) && tutar(this.SART[k + "-" + d + "-" + (n + 1)], c)); if (u.length) { const v = this.taze(k, d, u); return this.soz(i, d, v[Math.floor(this.z(r, 41 + d.length) * v.length) % v.length], hedef, 200); } } return null; }
  /* ---- olaylar: her biri bir söz zinciri ya da null döner. mesgul: masada süren bir konuşma var, yenisi açılmaz ---- */
  at(m, mesgul) {
    const { kim, adet, masa, kalan, r } = m, ek = { adet, masa }, no = (adet - 1) * 3 + "GAY".indexOf(masa), say = { i: kim, d: "say", n: no, hedef: -1, gec: 0, soz: this.S[this.k[kim].kar].say[no], sart: "" }, z = this.z(r, 1); this.son = { kim, adet, masa }; const L = [say], ekle = (...l) => { L.push(...l.filter(Boolean)); return L; }; if (mesgul) return L;
    if (kalan === 0) { if (z < .72) for (const i of this.digerleri(r, kim)) { const a = this.adim(i, "sonkart", this.c(kim, ["atti"], ek), r, kim, 400); if (a) return ekle(a); } return L; }
    if (m.uz) { const p = this.cift(["atti", masa, ...(adet === 3 ? ["cok3"] : [])], -1, kim, r, -1, 220); if (p) return ekle(...p); if (adet > 1) { const a = this.tek("cokat", kim, ["atti"], ek, r); if (a) return ekle(a); } }
    if (z < .34) return ekle(this.adim(kim, z < .12 ? KARTD[masa] : z < .24 ? "at" : "blof", this.c(-1, [], ek), r, -1, 200)); if (adet === 3 && z > .8) for (const i of this.digerleri(r, kim)) { const a = this.adim(i, "tepki", { adet, an: [] }, r, kim, 200); if (a) return ekle(a); }
    return L;
  }
  sira(m) { if (!m.itiraz || !this.son || this.son.kim === m.kim || m.kim === this.ben || this.z(m.r, 2) > .34) return null; const h = this.son.kim, p = this.k[h].var && this.cift(["atti"], m.kim, h, m.r, -1, 0); if (p) return p; const n = this.sec(m.kim, "suphe", this.c(h, ["atti"], this.son), m.r, false); return n < 0 || /\?$/.test(this.S[this.k[m.kim].kar].suphe[n]) ? null : [this.soz(m.kim, "suphe", n, h, 0)]; }
  /* n: kaçıncı bekleyiş; ilki 10., ikincisi 20. saniyede */
  agir(kim, n, r) { if (n > 0) { const a = this.tek("bekle2", kim, ["agir"], {}, r + n); if (a) return [a]; } if (n === 0 && this.z(r, 19) < .35) { const p = this.cift(["agir"], -1, kim, r); if (p) return p; } const a = this.tek("bekle", kim, ["agir"], {}, r + n); return a && [a]; }
  ac(m) {
    const { kim, eden, yalan, r } = m, z = this.z(r, 7); if (!yalan) this.yanlisN[eden]++;
    const L = yalan ? [() => this.cift(["yalan", "ceza"], -1, kim, r, eden), () => this.cift(["yakalan"], kim, eden, r)] : [() => this.cift(["yanlis", "ceza"], -1, eden, r, kim), () => this.cift(["dogru"], kim, eden, r)]; if (z > .5) L.reverse();
    if (yalan) L.splice(z > .75 ? 0 : 1, 0, () => [this.tek("laf", kim, ["yalan"], {}, r)]);
    L.push(yalan ? () => [this.adim(kim, "yakalan", this.c(eden, []), r, eden, 0)] : () => [this.tek("alay", eden, ["yanlis"], {}, r, [kim]) || this.adim(kim, "hakli", this.c(eden, ["dogru"]), r, eden, 0)]);
    for (const f of L) { const s = (f() || []).filter(Boolean); if (s.length) return s; } return null;
  }
  /* niyet: botun keseceği kablo (gerçek oyuncu serbest seçer, ona renkli söz söyletilmez) */
  kablo(m) {
    const { kim, r } = m, c = { an: [], kablo: m.kablo, niyet: m.niyet }; if (m.son) { const a = this.adim(kim, "veda", c, r, -1, 0); return a && [a]; }
    if (this.z(r, 25) < .3) { const a = this.tek("cezalaf", kim, ["ceza"], {}, r); if (a) return [a]; }
    if (m.kablo.some(Boolean) && this.z(r, 11) < .6) { const p = this.cift(["sinir"], kim, -1, r, -1, 0); if (p) return p; const a = this.adim(kim, "sinir", c, r, -1, 0); if (a) return [a]; }
    const a = this.adim(kim, "kablo", c, r, -1, 0); return a && [a];
  }
  kurtul(m) { const { kim, r } = m; if (this.z(r, 12) < .45) { const p = this.cift(["kurtuldu"], kim, -1, r, -1, 0); if (p) return p; } if (m.uz && this.z(r, 26) < .5) { const p = this.cift(["kurtul"], -1, kim, r, -1, 0); if (p) return p; } const a = this.adim(kim, "kurtul", { an: [] }, r, -1, 0); return a && [a]; }
  /* patlayanın son sözü: yığıldıktan sonra kısık sesle söyler, sonra maç boyunca susar */
  sonSoz(m) { if (m.ayaz >= 0) return { i: m.kim, d: "ayaz", n: m.ayaz, soz: this.S.kurt.ayaz[m.ayaz] }; const d = this.z(m.r, 23) < .5 ? ["sonsoz", "patla"] : ["patla", "sonsoz"]; for (const x of d) { const n = this.sec(m.kim, x, { an: [] }, m.r); if (n >= 0) return { i: m.kim, d: x, n, soz: this.S[this.k[m.kim].kar][x][n] }; } return null; }
/* patlamadan sonra masadan tek kişi tepki verir */
  patladi(m) { if (m.ayaz >= 0) { const t = this.yeri("tilki"); if (t >= 0 && t !== this.ben && this.z(m.r, 13) < .6) { const a = this.adim(t, "nedi", { an: [] }, m.r, -1, 250); if (a) return [a]; } } for (const i of this.digerleri(m.r, m.kim)) { const a = this.adim(i, this.z(m.r, 13) < .3 ? "tepki" : "korktu", { an: ["patladi"] }, m.r, -1, 0) || this.adim(i, "korktu", { an: ["patladi"] }, m.r, -1, 0); if (a) return [a]; } return null; }
  kazan(m) { const a = this.adim(m.kazanan, "kazan", { an: [] }, m.r, -1, 0); return a && [a]; }
/* eşya atılınca: bazen masadakilerden biri atana takılır, çoğunlukla yiyen o eşyaya özel tepki verir, bazen atanla karşılıklı atışır */
  esya(kim, kime, e, r) {
    const g = e === "gul", c = this.c(kim, ["kizgin"], { esya: e }), z = this.z(r, 17); if (z < .28) for (const i of [...this.digerleri(r, kim, kime), kime]) { if (i === this.ben && i !== kime) continue; const a = this.adim(i, "esyalaf", c, r, kim, 0); if (a) return [a]; }
    if (z > .7) { const p = kim !== this.ben && this.cift(g ? ["gul"] : ["esya", e], kime, kim, r, -1, 0); if (p) return p; }
    const a = this.adim(kime, g ? "gulgel" : KADIN[this.k[kime].kar] && z > .9 ? "kessesini" : "e" + e, c, r, kim, 0) || (g ? null : this.adim(kime, "esya", c, r, kim, 0) || this.adim(kime, "yut", c, r, kim, 0)); return a && [a];
  }
}
