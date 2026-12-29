/* 2048 bölümlerini üretir: node tasarim/oyun/bolum/2048.mjs
   Her taslağı, gelecek taşları bilmeyen bir oyuncuya defalarca oynatır; hamle sınırını onun dağılımından seçer ve bitirdiği bir oyunu çözüm olarak saklar
   (testler/veri/2048-cozum.json). Oyuncunun yıldızları bölüm sırasına bağlıdır: yayından sonra yeniden çalıştırılmaz. */
import { writeFileSync } from "node:fs";
await import("../../../oyunlar/kurallar.js"); await import("../../../oyunlar/bolumler.js");
const B = KC_BOLUM.b48, Y = { U: [-1, 0], L: [0, -1], R: [0, 1], D: [1, 0] }, ad = Object.keys(Y);
function deger(k, b, hedefBuz) {
  let p = 0, bos = 0; for (let i = 0; i < k.length; i++) { const v = k[i]; if (!v) { bos++; continue; } if (v < 0) { if (v === -2 && hedefBuz) { p -= 60; const r = i / b.c | 0, c = i % b.c, n = []; if (r) n.push(k[i - b.c]); if (r < b.r - 1) n.push(k[i + b.c]); if (c) n.push(k[i - 1]); if (c < b.c - 1) n.push(k[i + 1]); for (let x = 0; x < n.length; x++) if (n[x] > 0) p += 2; } continue; }
    const l = Math.log2(v), r = i / b.c | 0, c = i % b.c; p += l * l * 1.1 - (hedefBuz ? 0 : (r + c) * l * 0.35); if (c < b.c - 1 && k[i + 1] > 0) p -= Math.abs(l - Math.log2(k[i + 1])) * 1.6; if (r < b.r - 1 && k[i + b.c] > 0) p -= Math.abs(l - Math.log2(k[i + b.c])) * 1.6; }
  return p + bos * 3.2 + (bos < 2 ? -14 : 0);
}
function sec(d, r) {                                          // bir hamle + gelebilecek taşlardan örnek + bir hamle
  let en = -1e9, y = null; for (const a of ad) { const e = { b: d.b, k: d.k, hamle: 0, say: 0 }; if (!B.kay(e, Y[a])) continue; if (B.tamam({ b: d.b, k: e.k, say: d.say + e.say })) return a; const bos = []; e.k.forEach((v, i) => { if (!v) bos.push(i); }); let t = 0, n = Math.min(4, bos.length || 1);
    for (let z = 0; z < n; z++) { const k = e.k.slice(); if (bos.length) k[bos[Math.floor(r() * bos.length)]] = 2; let m = -200; for (const q of ad) { const f = { b: d.b, k, hamle: 0, say: 0 }; if (B.kay(f, Y[q])) m = Math.max(m, deger(f.k, d.b, d.b.g === "b") + f.say * 25); } t += m; } t = t / n + e.say * 25; if (t > en) { en = t; y = a; } }
  return y;
}
function oyna(b, tohum, enCok) { const d = B.kur(b, tohum), r = KC_KURAL.rastgele(tohum ^ 77); let h = ""; while (h.length < enCok) { const y = sec(d, r); if (!y) return null; B.kay(d, Y[y]); h += y; if (B.tamam(d)) return h; B.ekle(d); } return null; }
const r0 = KC_KURAL.rastgele(2048), T = [], C = [];
function yer(r, c, n, dolu = []) { const o = []; let s = 0; while (o.length < n && s++ < 500) { const i = Math.floor(r0() * r * c); if (o.includes(i) || dolu.includes(i)) continue; o.push(i); } return o.sort((a, b) => a - b); }
const P = (l, t) => l[Math.min(l.length - 1, Math.floor(t * l.length))];
function taslak(B_, t) {
  const S = { r: 4, c: 4, blok: [], buz: [], g: "t", v: 32, n: 0 };
  if (B_ === 0) S.v = P([16, 32, 32, 64, 64], t); if (B_ === 1) S.v = P([64, 64, 128, 128], t); if (B_ === 2) { S.r = S.c = 3; S.v = P([16, 32, 32, 64, 64], t); }
  if (B_ === 3) { S.v = P([64, 128, 128, 256], t); S.blok = yer(4, 4, P([1, 1, 2, 2], t)); } if (B_ === 4) { S.g = "b"; S.v = 0; const w = P([[4, 4, 2], [4, 4, 3], [4, 4, 4], [5, 5, 6], [4, 5, 7]], t); S.r = w[0]; S.c = w[1]; S.buz = yer(w[0], w[1], w[2]); }
  if (B_ === 5) { const w = P([[3, 5, 64], [5, 3, 128], [2, 6, 32], [3, 5, 128], [6, 3, 256]], t); S.r = w[0]; S.c = w[1]; S.v = w[2]; } if (B_ === 6) { S.g = "a"; const w = P([[16, 4], [32, 3], [32, 5], [64, 3], [64, 5], [128, 3]], t); S.v = w[0]; S.n = w[1]; }
  if (B_ === 7) { S.r = S.c = 5; S.v = P([128, 256, 256, 512], t); S.blok = yer(5, 5, P([2, 3, 4], t)); S.buz = yer(5, 5, P([1, 2, 3], t), S.blok); } if (B_ === 8) { const w = P([[3, 4, 1, 64], [4, 4, 3, 64], [4, 4, 3, 128], [3, 5, 2, 128]], t); S.r = w[0]; S.c = w[1]; S.blok = yer(w[0], w[1], w[2]); S.v = w[3]; }
  if (B_ === 9) { const w = P([[4, 4, 1, 2, "t", 256, 0], [4, 5, 2, 2, "a", 128, 3], [4, 4, 0, 3, "t", 512, 0], [5, 5, 4, 3, "a", 256, 3], [5, 5, 3, 3, "t", 1024, 0]], t); S.r = w[0]; S.c = w[1]; S.blok = yer(w[0], w[1], w[2]); S.buz = yer(w[0], w[1], w[3], S.blok); S.g = w[4]; S.v = w[5]; S.n = w[6]; }
  return S;
}
const ORAN = [0.97, 0.75, 0.7, 0.7, 0.7, 0.62, 0.6, 0.6, 0.55, 0.5], rapor = [];
for (let n = 0; n < 150; n++) {
  const g = Math.floor(n / 15), t = (n % 15) / 15;
  for (let dn = 0; ; dn++) {
    if (dn > 60) throw new Error("bölüm " + (n + 1)); const S = taslak(g, t), N = S.v >= 512 ? 12 : 24, son = []; let coz = [];
    for (let i = 0; i < N; i++) { const h = oyna(S, 1000 * n + i + 1, 900); if (h) { son.push(h.length); coz.push([h, 1000 * n + i + 1]); } }
    if (son.length < N * 0.55) continue; son.sort((a, b) => a - b); const q = x => son[Math.min(son.length - 1, Math.floor(x * son.length))];
    const L = Math.max(4, Math.ceil(q(ORAN[g] + (1 - t) * 0.12) * (g ? 1.02 + 0.1 * (1 - t) : 1.7 - t * 0.4))), iyi = Math.max(3, Math.ceil(q(0.35)));
    if (S.g === "b" && q(0.5) < 5) continue; coz = coz.filter(x => x[0].length <= L && x[0].length >= q(0.3)); if (!coz.length) continue; const [h, to] = coz[Math.floor(coz.length / 2)];
    T.push([S.r, S.c, S.blok, S.buz, S.g, S.v, S.n, L, Math.min(L - 1, iyi), to]); C.push(h); rapor.push(son.filter(x => x <= L).length / N); break;
  }
}
writeFileSync(new URL("../../../oyunlar/veri/bolum-2048.json", import.meta.url), "[\n" + T.map(x => JSON.stringify(x)).join(",\n") + "\n]\n"); writeFileSync(new URL("../../../testler/veri/2048-cozum.json", import.meta.url), JSON.stringify(C) + "\n");
for (let g = 0; g < 10; g++) { const x = rapor.slice(g * 15, g * 15 + 15), l = T.slice(g * 15, g * 15 + 15); console.log(g + 1, "basari %" + Math.round(x.reduce((a, b) => a + b) / 15 * 100), "hamle", l.map(z => z[7]).join(" ")); }
