/* Sudoku bölümlerini seçer ve sıralar: node tasarim/oyun/bolum/sudoku.mjs
   Bankadaki 600 bulmaca, insanın kullandığı yöntemlerle çözülerek puanlanır (hangi yöntem gerekti, kaç adımda); 300'ü kolaydan zora dizilir. */
import { readFileSync, writeFileSync } from "node:fs";
export const U = []; for (let i = 0; i < 9; i++) { const a = [], b = [], c = []; for (let j = 0; j < 9; j++) { a.push(i * 9 + j); b.push(j * 9 + i); c.push((Math.floor(i / 3) * 3 + Math.floor(j / 3)) * 9 + (i % 3) * 3 + j % 3); } U.push(a, b, c); }
export const KOM = [...Array(81).keys()].map(i => [...new Set(U.filter(u => u.includes(i)).flat())].filter(x => x !== i));
const say = m => { let n = 0; for (; m; m &= m - 1) n++; return n; };
export function derece(s) {                                   // { yontem 1-5, puan }
  const g = [...s].map(Number), a = g.map((v, i) => v ? 0 : KOM[i].reduce((m, k) => g[k] ? m & ~(1 << g[k]) : m, 1022)); let puan = 0, en = 1, dar = 0;
  const koy = (i, v) => { g[i] = v; a[i] = 0; KOM[i].forEach(k => a[k] &= ~(1 << v)); }, sil = (i, m) => { if (a[i] & m) { a[i] &= ~m; return true; } return false; };
  const gizli = kutu => { for (let u = 0; u < 27; u++) { if ((u % 3 === 2) !== kutu) continue; for (let v = 1; v < 10; v++) { const y = U[u].filter(i => a[i] >> v & 1); if (y.length === 1) { koy(y[0], v); return true; } } } return false; };
  const tek = () => { const i = a.findIndex(m => m && !(m & m - 1)); if (i < 0) return false; koy(i, Math.log2(a[i])); return true; };
  const kilitli = () => { for (let u = 0; u < 27; u++) for (let v = 1; v < 10; v++) { const y = U[u].filter(i => a[i] >> v & 1); if (y.length < 2 || y.length > 3) continue; for (let w = 0; w < 27; w++) if (w !== u && y.every(i => U[w].includes(i))) { let o = false; U[w].forEach(i => { if (!y.includes(i) && sil(i, 1 << v)) o = true; }); if (o) return true; } } return false; };
  const cift = () => { for (const u of U) { const b = u.filter(i => a[i]); for (let n = 2; n < 4; n++) { const f = (bas, l) => { if (l.length === n) { const m = l.reduce((x, i) => x | a[i], 0); if (say(m) !== n) return false; let o = false; b.forEach(i => { if (!l.includes(i) && sil(i, m)) o = true; }); return o; } for (let x = bas; x < b.length; x++) if (say(a[b[x]]) <= n && f(x + 1, [...l, b[x]])) return true; return false; }; if (f(0, [])) return true; }
    for (let v = 1; v < 9; v++) for (let w = v + 1; w < 10; w++) { const y = b.filter(i => a[i] >> v & 1), z = b.filter(i => a[i] >> w & 1); if (y.length === 2 && z.length === 2 && y[0] === z[0] && y[1] === z[1]) { const m = 1022 & ~(1 << v | 1 << w); if (sil(y[0], m) | sil(y[1], m)) return true; } } } return false; };
  const kanat = () => { for (let v = 1; v < 10; v++) for (const s of [0, 1]) { const l = [...Array(9).keys()].map(i => U[i * 3 + s].map((x, j) => a[x] >> v & 1 ? j : -1).filter(j => j >= 0)); for (let i = 0; i < 9; i++) for (let k = i + 1; k < 9; k++) if (l[i].length === 2 && l[i].join() === l[k].join()) { let o = false; l[i].forEach(j => { for (let r = 0; r < 9; r++) if (r !== i && r !== k && sil(U[r * 3 + s][j], 1 << v)) o = true; }); if (o) return true; } } return false; };
  while (g.includes(0)) {
    const acik = a.filter(m => m && !(m & m - 1)).length; if (acik < 3) dar++;
    if (gizli(true)) puan += 1; else if (tek()) puan += 1.6; else if (gizli(false)) { puan += 2.2; en = Math.max(en, 1); } else if (kilitli()) { puan += 8; en = Math.max(en, 2); } else if (cift()) { puan += 14; en = Math.max(en, 3); } else if (kanat()) { puan += 24; en = Math.max(en, 4); } else { puan += 60 + a.filter(Boolean).length; en = 5; break; }
  }
  return { yontem: en, puan: puan + dar * 0.6 };
}
if (process.argv[1].endsWith("sudoku.mjs")) {
  const B = JSON.parse(readFileSync(new URL("../../../oyunlar/veri/sudoku.json", import.meta.url))), l = [...new Set(Object.values(B).flat())].map(s => ({ s, ...derece(s) })).sort((a, b) => a.yontem - b.yontem || a.puan - b.puan), S = [];
  for (let i = 0; i < 300; i++) S.push(l[Math.round(i * (l.length - 1) / 299)]);
  writeFileSync(new URL("../../../oyunlar/veri/bolum-sudoku.json", import.meta.url), "[\n" + S.map(x => JSON.stringify(x.s)).join(",\n") + "\n]\n");
  for (let t = 0; t < 10; t++) { const x = S.slice(t * 30, t * 30 + 30); console.log(t + 1, "verilen", (x.reduce((a, y) => a + [...y.s].filter(c => c !== "0").length, 0) / 30).toFixed(1), "yöntem", x.map(y => y.yontem).join(""), "puan", x[0].puan.toFixed(0), "-", x[29].puan.toFixed(0)); }
}
