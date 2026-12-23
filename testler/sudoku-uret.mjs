// Sudoku bulmacalarını üretir ve insan yöntemleriyle zorluğunu ölçer. Çıktı: oyunlar/veri/sudoku.json  { seviye: ["81 hane; 0 boş", …] }
// Her bulmacanın tek çözümü vardır ve tahmin yapmadan çözülebilir. Çalıştırma: node testler/sudoku-uret.mjs <seviye başına adet>
import { writeFileSync } from "node:fs";
const ADET = +process.argv[2] || 120, T = [], KOM = [];                          // T: 27 birim, KOM: komşular
for (let i = 0; i < 9; i++) { T.push([...Array(9)].map((_, k) => i * 9 + k), [...Array(9)].map((_, k) => k * 9 + i), [...Array(9)].map((_, k) => (Math.floor(i / 3) * 3 + Math.floor(k / 3)) * 9 + (i % 3) * 3 + k % 3)); }
for (let c = 0; c < 81; c++) KOM.push([...new Set(T.filter(u => u.includes(c)).flat())].filter(x => x !== c));
const say = m => { let n = 0; for (; m; m &= m - 1) n++; return n; }, tek = m => 31 - Math.clz32(m), kar = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
function coz(g, sinir, rast) {                                                    // çözüm sayısı (sinir'a kadar)
  const r = new Int32Array(9), c = new Int32Array(9), b = new Int32Array(9), s = [...g]; let n = 0, ilk = null;
  for (let i = 0; i < 81; i++) if (s[i]) { const m = 1 << s[i]; r[i / 9 | 0] |= m; c[i % 9] |= m; b[(i / 27 | 0) * 3 + (i % 9) / 3 | 0] |= m; }
  (function f() {
    let en = 99, y = -1, em = 0;
    for (let i = 0; i < 81; i++) if (!s[i]) { const m = 1022 & ~(r[i / 9 | 0] | c[i % 9] | b[(i / 27 | 0) * 3 + ((i % 9) / 3 | 0)]), k = say(m); if (k < en) { en = k; y = i; em = m; if (k < 2) break; } }
    if (y < 0) { n++; if (!ilk) ilk = [...s]; return n >= sinir; } if (!en) return false;
    const R = y / 9 | 0, C = y % 9, B = (y / 27 | 0) * 3 + (C / 3 | 0); let d = []; for (let m = em; m; m &= m - 1) d.push(tek(m & -m)); if (rast) kar(d);
    for (const v of d) { const m = 1 << v; s[y] = v; r[R] |= m; c[C] |= m; b[B] |= m; if (f()) return true; s[y] = 0; r[R] ^= m; c[C] ^= m; b[B] ^= m; } return false;
  })(); return { n, ilk };
}
/* yöntem basamağı: 1 tek aday · 2 birimde tek yer · 3 kilitli aday, ikili · 4 üçlü, gizli ikili, X-kanat ; 9 tahmin gerekir */
function derece(g) {
  const s = [...g], a = s.map((v, i) => v ? 0 : 1022); let en = 0, kac = [0, 0, 0, 0, 0];
  const koy = (i, v) => { s[i] = v; a[i] = 0; KOM[i].forEach(k => a[k] &= ~(1 << v)); }; s.forEach((v, i) => v && koy(i, v));
  const sil = (i, m) => { if (a[i] & m) { a[i] &= ~m; return true; } return false; };
  for (;;) {
    if (s.every(Boolean)) return { en, kac }; let oldu = 0;
    for (let i = 0; i < 81 && !oldu; i++) if (!s[i] && say(a[i]) === 1) { koy(i, tek(a[i])); oldu = 1; }
    if (!oldu) d2: for (const u of T) for (let v = 1; v < 10; v++) { const y = u.filter(i => a[i] >> v & 1); if (y.length === 1) { koy(y[0], v); oldu = 2; break d2; } }
    if (!oldu) for (const u of T) for (let v = 1; v < 10; v++) { const y = u.filter(i => a[i] >> v & 1); if (y.length < 2 || y.length > 3) continue; for (const w of T) if (w !== u && y.every(i => w.includes(i))) for (const i of w) if (!u.includes(i) && sil(i, 1 << v)) oldu = 3; }
    if (!oldu) for (const u of T) { const y = u.filter(i => say(a[i]) === 2); for (let p = 0; p < y.length; p++) for (let q = p + 1; q < y.length; q++) if (a[y[p]] === a[y[q]]) { const m = a[y[p]]; for (const i of u) if (i !== y[p] && i !== y[q] && sil(i, m)) oldu = 3; } }
    if (!oldu) for (const u of T) { const y = u.filter(i => a[i]); 
      for (let p = 0; p < y.length; p++) for (let q = p + 1; q < y.length; q++) for (let r = q + 1; r < y.length; r++) { const m = a[y[p]] | a[y[q]] | a[y[r]]; if (say(m) === 3) for (const i of u) if (i !== y[p] && i !== y[q] && i !== y[r] && sil(i, m)) oldu = 4; }
      for (let v = 1; v < 10; v++) for (let w = v + 1; w < 10; w++) { const m = 1 << v | 1 << w, k = y.filter(i => a[i] & m); if (k.length === 2 && k.every(i => (a[i] & m) === m)) for (const i of k) if (sil(i, 1022 & ~m)) oldu = 4; } }
    if (!oldu) for (let v = 1; v < 10; v++) for (const yon of [0, 1]) { const L = [...Array(9)].map((_, k) => T[k * 3 + yon].map((i, p) => a[i] >> v & 1 ? p : -1).filter(x => x >= 0)); for (let p = 0; p < 9; p++) for (let q = p + 1; q < 9; q++) if (L[p].length === 2 && L[p].join() === L[q].join()) for (let k = 0; k < 9; k++) if (k !== p && k !== q) for (const z of L[p]) if (sil(T[k * 3 + yon][z], 1 << v)) oldu = 4; }
    if (!oldu) return { en: 9, kac }; en = Math.max(en, oldu); kac[oldu]++;
  }
}
const HEDEF = { kolay: d => d.n >= 37 && d.n <= 42 && d.en <= 2 && d.kac[2] <= 6, orta: d => d.n >= 30 && d.n <= 34 && d.en === 2, zor: d => d.n >= 25 && d.n <= 30 && d.en === 3, uzman: d => d.n <= 27 && d.en === 4 };
const son = { kolay: [], orta: [], zor: [], uzman: [] };
while (Object.values(son).some(x => x.length < ADET)) {
  const g = coz(Array(81).fill(0), 1, true).ilk, sira = kar([...Array(41).keys()]); let n = 81;
  for (const i of sira) { const j = 80 - i, a = g[i], b = g[j]; g[i] = g[j] = 0; if (coz(g, 2).n > 1) { g[i] = a; g[j] = b; continue; } n -= i === j ? 1 : 2;
    if (n > 42) continue; const d = { n, ...derece(g) }; for (const s in HEDEF) if (son[s].length < ADET && HEDEF[s](d)) { son[s].push(g.join("")); break; } if (d.en === 9) break; }
}
for (const s in son) son[s] = [...new Set(son[s])]; writeFileSync(new URL("../oyunlar/veri/sudoku.json", import.meta.url), JSON.stringify(son)); console.log(Object.entries(son).map(([k, v]) => k + " " + v.length + " (ipucu ort. " + (v.reduce((t, x) => t + 81 - x.split("0").length + 1, 0) / v.length).toFixed(1) + ")").join(" · "));
