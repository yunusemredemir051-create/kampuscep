/* Kelime Avı bölümlerini üretir: node tasarim/oyun/bolum/kelime.mjs
   Konular oyunlar/veri/kelimeler.json ile kelimeler.txt'ten gelir; az kullanılan kelime önce seçilir ki bölümler birbirini tekrarlamasın. */
import { readFileSync, writeFileSync } from "node:fs";
await import("../../../oyunlar/kurallar.js"); await import("../../../oyunlar/bolumler.js");
const K = JSON.parse(readFileSync(new URL("../../../oyunlar/veri/kelimeler.json", import.meta.url))); for (const s of readFileSync(new URL("kelimeler.txt", import.meta.url), "utf8").split(/\r?\n/)) { const [a, b] = s.split(": "); if (b) K[a] = [...new Set(b.trim().split(/\s+/))]; }
const r = KC_KURAL.rastgele(200), konu = Object.keys(K), kul = {}, sonKonu = {}, T = [];
// takım: [tahta, yön, kelime sayısı, gizli, süre çarpanı] baştan sona
const TK = [[[6, 7], 1, [4, 6], 0, 0], [[8, 8], 1, [6, 9], 0, 0], [[8, 9], 2, [6, 8], 0, 0], [[9, 10], 2, [9, 12], 0, 0], [[8, 10], 3, [7, 9], 0, 0], [[8, 10], 2, [7, 9], 1, 0], [[11, 11], 3, [10, 13], 0, 0], [[10, 11], 3, [9, 12], 0, [22, 16]], [[10, 11], 3, [8, 11], 1, 0], [[11, 12], 3, [12, 15], 1, [30, 22]]];
for (let n = 0; n < 200; n++) {
  const g = TK[Math.floor(n / 20)], t = (n % 20) / 19, ar = x => Math.round(x[0] + (x[1] - x[0]) * t), N = ar(g[0]), A = ar(g[2]), dizi = konu.slice().sort((a, b) => (sonKonu[a] ?? -99 - konu.indexOf(a) / 99) - (sonKonu[b] ?? -99 - konu.indexOf(b) / 99)); let oldu = false;
  for (const k of dizi) {
    const w = []; for (const x of KC_KURAL.karistir(K[k], r).sort((a, b) => (kul[k + a] || 0) - (kul[k + b] || 0))) { if (w.length === A) break; if (x.length < 3 || x.length > Math.min(N, N < 8 ? 6 : 12)) continue; if (g[1] === 3 && [...x].reverse().join("") === x) continue; if (!w.some(y => y.includes(x) || x.includes(y) || [...y].reverse().join("").includes(x) || [...x].reverse().join("").includes(y))) w.push(x); }
    if (w.length < A) continue;
    for (let s = 1; s < 60 && !oldu; s++) { const b = [k, N, g[1], w, g[3], g[4] ? Math.ceil(A * ar(g[4]) / 5) * 5 : 0, n * 100 + s]; let d; try { d = KC_BOLUM.kelime.kur(KC_BOLUM.kelime.oku(b)); } catch { continue; }
      const metin = d.g.join(""); if (d.hedef.length === A) { T.push(b); w.forEach(x => kul[k + x] = (kul[k + x] || 0) + 1); sonKonu[k] = n; oldu = true; } }
    if (oldu) break;
  }
  if (!oldu) throw new Error("bölüm " + (n + 1));
}
writeFileSync(new URL("../../../oyunlar/veri/bolum-kelime.json", import.meta.url), "[\n" + T.map(x => JSON.stringify(x)).join(",\n") + "\n]\n");
const v = Object.values(kul); console.log(T.length, "bölüm", new Set(T.map(x => x[0])).size, "konu", v.length, "ayrı kelime, toplam", v.reduce((a, b) => a + b), "en çok yineleme", Math.max(...v)); console.log(JSON.stringify(T[0]), JSON.stringify(T[199]));
