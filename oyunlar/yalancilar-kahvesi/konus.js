/* Kim, ne zaman, ne der? Masadaki her olay için konuşma planı kurar. Sahneye ya da sese dokunmaz; bu yüzden hem sayfada hem testte (testler/yalancilar-soz-test.mjs) aynı şekilde çalışır.
   Her sözün bir şartı olabilir (replikler.txt'teki 4. sütun, sozler.js'te SART). Şart tutmuyorsa söz söylenmez, uygun söz yoksa o kişi susar.
   Belirteçler (boşluk = ve, / = ya da):
     atti son kartı hedef attı · yalan hedefin yalanı ortaya çıktı · yanlis hedef boşuna şüphelendi · dogru konuşan doğru söylediği hâlde suçlandı · ceza hedef ceza aldı · kurtul hedefin kablosu boş çıktı
     agir hedef uzun süredir düşünüyor · suphe konuşandan şüphelenildi · kizgin ortada kızacak bir neden var · gulunc gülünecek bir şey oldu · patladi bomba patladı
     cok2 / cok3 en az iki / üç kart atıldı · G A Y turun kartı · domates atılan eşya · erkek hedef erkek · yine hedef en az ikinci kez yanıldı · hedef=<karakter> · asla hiç söylenmez
     kesmez=12 bu kabloların hepsi duruyor ve hiçbiri kesilmeyecek · keser=12 hepsi duruyor ve biri kesilecek (0 sarı, 1 mavi, 2 yeşil) */
export const KADIN = { kedi: 1 };
const KARTD = { G: "gunes", A: "ay", Y: "yildiz" };
export function tutar(sart, c) {
  if (!sart) return true; const bir = t => {
    if (t === "asla") return false; if (t === "cok2") return c.adet >= 2; if (t === "cok3") return c.adet >= 3; if (t === "erkek") return !!c.hedefKar && !KADIN[c.hedefKar]; if (t === "yine") return (c.yanlisN || 0) >= 2; if (t === "domates") return c.esya === "domates";
    if (t.length === 1) return c.masa === t; const [a, v] = t.split("="); if (a === "hedef") return c.hedefKar === v;
    if (a === "kesmez" || a === "keser") { if (c.niyet == null || !c.kablo) return false; const l = [...v].map(Number); return l.every(n => !c.kablo[n]) && l.includes(c.niyet) === (a === "keser"); }
    return !!(c.an && c.an.includes(t));
  }; return sart.split(" ").every(p => p.split("/").some(bir));
}
export class Sohbet {
  constructor(SOZLER, SART) { this.S = SOZLER; this.SART = SART; this.sifir([]); }
  /* kisi: [{kar, var, bot}] · ben: bota karşı oyunda oyuncunun koltuğu; onun karakteri yalnızca kendi başına gelene tepki verir, durup dururken laf atmaz */
  sifir(kisi, ben = -1) { this.k = kisi; this.ben = ben; this.dedi = {}; this.kac = kisi.map(() => 0); this.yanlisN = kisi.map(() => 0); this.son = null; this.sonKonusan = -1; this.dN = {}; this.lafZ = 0; }
  z(r, n) { return ((((r + 1) * 7919 + n * 104729) % 1000003) / 1000003 * 9973) % 1; }                      // olayın ortak sayısından her cihazda aynı çıkan sayı (0…1)
  /* d durumundan şartı tutan ve bu maçta söylenmemiş bir söz; yoksa -1. isaretle: söylenmiş sayılır */
  sec(i, d, c, r, isaretle = true) {
    const x = this.k[i], l = x && this.S[x.kar] && this.S[x.kar][d]; if (!l) return -1; const u = []; l.forEach((_, n) => { if ((d === "say" || !this.dedi[x.kar + "-" + d + "-" + (n + 1)]) && tutar(this.SART[x.kar + "-" + d + "-" + (n + 1)], c)) u.push(n); });
    if (!u.length) return -1; const n = u[Math.floor(this.z(r, 31 + d.length) * u.length) % u.length]; if (isaretle) this.isaret(i, d, n); return n;
  }
  isaret(i, d, n) { this.dedi[this.k[i].kar + "-" + d + "-" + (n + 1)] = 1; }
  /* konuşabilecek diğerleri: en az konuşan önce, böylece hep aynı kişi öne çıkmaz */
  digerleri(r, ...h) { return this.k.map((_, i) => i).filter(i => i !== this.ben && this.k[i].var && !h.includes(i)).sort((a, b) => (this.kac[a] + (a === this.sonKonusan ? 1.5 : 0) + this.z(r, a + 3) * 1.4) - (this.kac[b] + (b === this.sonKonusan ? 1.5 : 0) + this.z(r, b + 3) * 1.4)); }
  c(hedef, an, ek) { const h = this.k[hedef]; return { an, hedefKar: h && h.kar, yanlisN: this.yanlisN[hedef] || 0, ...ek }; }
  adim(i, d, c, r, hedef = -1, gec = 180) { if (i < 0 || !this.k[i] || !this.k[i].var) return null; const n = this.sec(i, d, c, r); if (n < 0) return null; if (d !== "say") { this.kac[i]++; this.sonKonusan = i; } return { i, d, n, hedef, gec, soz: this.S[this.k[i].kar][d][n], sart: this.SART[this.k[i].kar + "-" + d + "-" + (n + 1)] || "" }; }
  /* karşılıklı atışma: biri hedefe d<hedef> der, hedef y<atan> ile altta kalmaz. once: önce bu kişi denenir */
  atisma(hedef, an, ek, r, once = -1) {
    const hk = this.k[hedef].kar, l = this.digerleri(r, hedef); if (once >= 0 && l.includes(once)) { l.splice(l.indexOf(once), 1); l.unshift(once); }
    for (const i of l) { const a = this.adim(i, "d" + hk, this.c(hedef, an, ek), r, hedef); if (!a) continue; const kk = this.k[i].kar, y = this.S[hk]["y" + kk]; if (y) { let n = Math.min(a.n, y.length - 1); if (!this.dedi[hk + "-y" + kk + "-" + (n + 1)]) { this.isaret(hedef, "y" + kk, n); this.kac[hedef]++; this.sonKonusan = hedef; return [a, { i: hedef, d: "y" + kk, n, hedef: i, gec: 160, soz: y[n], sart: "" }]; } } return [a]; } return null;
  }
  /* laf yiyenin karşılığı: kadın karakter bazen "Kes sesini be!" diye çıkışır, erkek küfrünü yutar ya da homurdanır */
  karsilik(i, r, hedef, c) { const x = this.k[i]; if (!x || !x.var) return null; const l = KADIN[x.kar] ? ["kessesini", "cevap"] : this.z(r, 71) < .55 ? ["yut", "tepki"] : ["cevap", "tepki"]; for (const d of l) { const a = this.adim(i, d, c || this.c(hedef, ["kizgin"]), r, hedef); if (a) return a; } return null; }
  laf(hedef, an, ek, r, haric = []) { for (const i of this.digerleri(r, hedef, ...haric)) { const a = this.adim(i, "laf", this.c(hedef, an, ek), r, hedef); if (a) return a; } return null; }
  /* ---- olaylar: her biri bir söz zinciri ya da null döner ---- */
  at(m) {
    const { kim, adet, masa, kalan, r } = m, ek = { adet, masa }, no = (adet - 1) * 3 + "GAY".indexOf(masa), say = { i: kim, d: "say", n: no, hedef: -1, gec: 0, soz: this.S[this.k[kim].kar].say[no], sart: "" }, z = this.z(r, 1), an = ["atti"]; this.son = { kim, adet, masa }; const L = [say], ekle = (...l) => { L.push(...l.filter(Boolean)); return L; };
    if (kalan === 0) { if (z < .72) for (const i of this.digerleri(r, kim)) { const a = this.adim(i, "sonkart", this.c(kim, an, ek), r, kim, 650); if (a) return ekle(a); } return L; }
    if (m.uz) {
      if (adet === 3 && z < .7) for (const i of this.digerleri(r, kim)) { const a = this.adim(i, "uc", this.c(kim, an, ek), r, kim, 260); if (a) return ekle(a, this.adim(kim, "uccevap", this.c(i, ["suphe"], ek), r, i, 160)); }
      const p = this.atisma(kim, an, ek, r); if (p) return ekle(...p); const b = this.digerleri(r, kim)[0];
      if (adet > 1 && b != null) { const a = this.adim(b, "cokat", this.c(kim, an, ek), r, kim, 260); if (a) return ekle(a, this.adim(kim, "cevap", this.c(b, ["suphe"]), r, b, 160)); }
      const a = this.laf(kim, an, ek, r); if (a) return ekle(a, this.adim(kim, "cevap", this.c(a.i, ["suphe"]), r, a.i, 160));
    }
    if (z < .34) return ekle(this.adim(kim, z < .12 ? KARTD[masa] : z < .24 ? "at" : "blof", this.c(-1, [], ek), r, -1, 220)); if (adet === 3 && z > .8) for (const i of this.digerleri(r, kim)) { const a = this.adim(i, "tepki", { adet, an: [] }, r, kim, 200); if (a) return ekle(a); }
    return L;
  }
  sira(m) { if (!m.itiraz || !this.son || this.son.kim === m.kim || this.z(m.r, 2) > .30) return null; const a = this.adim(m.kim, "suphe", this.c(this.son.kim, ["atti"], this.son), m.r, this.son.kim, 0); return a && [a]; }
  /* n: kaçıncı bekleyiş; ilki 10 saniye düşününce */
  agir(kim, n, r) { if (n === 0 && this.z(r, 5) < .7) { const p = this.atisma(kim, ["agir"], {}, r); if (p) return p; } for (const i of this.digerleri(r + n, kim)) { const a = this.adim(i, "bekle", this.c(kim, ["agir"]), r + n, kim, 0); if (a) return [a]; } return null; }
  ac(m) {
    const { kim, eden, yalan, r, kart } = m, ek = { adet: kart.length, masa: m.masa }, z = this.z(r, 7), kay = yalan ? kim : eden, haz = yalan ? eden : kim; if (!yalan) this.yanlisN[eden]++; const an = yalan ? ["yalan", "ceza", "gulunc"] : ["yanlis", "ceza", "gulunc"], T = f => { const l = f().filter(Boolean); return l.length ? l : null; };
    const cift = () => this.atisma(kay, an, ek, r, haz) || [], uclu = () => { const a = this.laf(kay, an, ek, r); return a ? [a, this.karsilik(kay, r, a.i)] : []; };
    const L = yalan ? [cift, () => [this.adim(kay, "yakalan", this.c(haz, []), r, haz, 0), this.adim(haz, "hakli", this.c(kay, ["yalan"]), r, kay)], uclu] : [cift, () => { const a = this.adim(haz, "iftira", this.c(kay, []), r, kay, 0); return a ? [a, this.adim(kay, "pisman", this.c(haz, []), r, haz)] : []; }, () => { for (const i of this.digerleri(r, kay, haz)) { const a = this.adim(i, "alay", this.c(kay, an), r, kay, 0); if (a) return [a, KADIN[this.k[kay].kar] || z < .5 ? this.karsilik(kay, r, i) : this.adim(kay, "pisman", this.c(i, []), r, i)]; } return []; }, () => { const a = this.adim(haz, "hakli", this.c(kay, ["dogru"]), r, kay, 0); return a ? [a, this.adim(kay, "pisman", this.c(haz, []), r, haz)] : []; }, uclu];
    const b = z < .62 ? 0 : 1 + Math.floor((z - .62) / .38 * (L.length - 1)); for (let n = 0; n < L.length; n++) { const s = T(L[(b + n) % L.length]); if (s) return s; } return null;
  }
  /* niyet: botun keseceği kablo (gerçek oyuncu serbest seçer, ona renkli söz söyletilmez) */
  kablo(m) {
    const { kim, r } = m, z = this.z(r, 11), c = { an: [], kablo: m.kablo, niyet: m.niyet }; if (m.son) { const a = this.adim(kim, "veda", c, r, -1, 0); return a && [a]; }
    if (m.kablo.some(Boolean) && z < .55) { const a = this.adim(kim, "sinir", c, r, -1, 0); if (a) { const L = [a]; if (z < .38) { const i = this.digerleri(r, kim)[0]; if (i != null) L.push(this.adim(i, "sinirc", c, r, kim, 200) || this.adim(i, "tepki", { an: ["gulunc"] }, r, kim, 200)); } return L.filter(Boolean); } }
    const a = this.adim(kim, "kablo", c, r, -1, 0); return a && [a];
  }
  kurtul(m) { const { kim, r } = m, L = [this.adim(kim, "kurtul", { an: [] }, r, -1, 0)]; if (m.uz) { const p = this.atisma(kim, ["kurtul"], {}, r); if (p) L.push(...p); else { const a = this.laf(kim, ["kurtul"], {}, r); if (a) L.push(a, this.adim(kim, "cevap", this.c(a.i, ["kurtul"]), r, a.i)); } } const s = L.filter(Boolean); return s.length ? s : null; }
  patladi(m) { const l = this.digerleri(m.r, m.kim), L = []; if (l[0] != null) L.push(this.adim(l[0], this.z(m.r, 13) < .3 ? "tepki" : "korktu", { an: ["patladi"] }, m.r, -1, 0)); if (l[1] != null && this.z(m.r, 14) < .6) L.push(this.adim(l[1], "korktu", { an: ["patladi"] }, m.r + 1, -1, 350)); const s = L.filter(Boolean); return s.length ? s : null; }
  kazan(m) { const a = this.adim(m.kazanan, "kazan", { an: [] }, m.r, -1, 0), b = this.adim(m.kazanan, "kazan", { an: [] }, m.r + 1, -1, 300), s = [a, b].filter(Boolean); return s.length ? s : null; }
  esya(kim, kime, e, r) {
    const g = e === "gul", c = this.c(kim, ["kizgin"], { esya: e }), a = this.adim(kime, g ? "gulgel" : KADIN[this.k[kime].kar] && this.z(r, 17) < .3 ? "kessesini" : "esya", c, r, kim, 0) || (g ? null : this.karsilik(kime, r, kim, c)); if (!a) return null; if (g || kim === this.ben || this.z(r, 18) < .5) return [a];
    const b = this.adim(kim, "laf", this.c(kime, ["kizgin"]), r, kime) || this.adim(kim, "tepki", { an: ["gulunc"] }, r, kime); return b ? [a, b] : [a];
  }
}
