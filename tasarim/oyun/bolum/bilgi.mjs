/* Bilgi Yarışması bölümlerini dizer: node tasarim/oyun/bolum/bilgi.mjs
   İlk 60 bölüm serbest oyundaki 300 sorudan, kalanı sorular-1..3.txt'ten gelir ("# Konu 2" orta, "# Konu 3" zor; satır: soru|doğru|yanlış|yanlış|yanlış). Hiçbir soru iki bölümde bulunmaz. */
import { readFileSync, writeFileSync } from "node:fs";
const E = JSON.parse(readFileSync(new URL("../../../oyunlar/veri/sorular.json", import.meta.url))), CIKAR = { "Genel kültür": [24], Tarih: [38], "Coğrafya": [4] }, Z = { 1: {}, 2: {}, 3: {} };
for (const k in E) Z[1][k] = E[k].filter((_, i) => !(CIKAR[k] || []).includes(i));
for (const n of [1, 2, 3]) { let l; for (const s of readFileSync(new URL(`sorular-${n}.txt`, import.meta.url), "utf8").split(/\r?\n/)) { const b = /^# (.+) (\d)$/.exec(s); if (b) l = Z[b[2]][b[1]] = Z[b[2]][b[1]] || []; else if (s.includes("|")) l.push(s.split("|")); } }
const T = [];
for (const z of [1, 2, 3]) {                                  // konular dönüşümlü gelir: en çok bölümü kalan konudan, üst üste aynı konu olmadan
  const k = Object.keys(Z[z]).map(a => ({ a, l: Z[z][a], top: Z[z][a].length })); let son = "";
  while (k.some(x => x.l.length)) { const s = k.filter(x => x.l.length && x.a !== son).sort((a, b) => b.l.length / b.top - a.l.length / a.top)[0] || k.find(x => x.l.length); if (s.l.length < 5) throw new Error(s.a + " " + z); son = s.a; T.push([s.a, T.length < 100 ? 3 : 4, s.l.splice(0, 5)]); }
}
writeFileSync(new URL("../../../oyunlar/veri/bolum-bilgi.json", import.meta.url), "[\n" + T.map(x => JSON.stringify(x)).join(",\n") + "\n]\n"); console.log(T.length, "bölüm", T.reduce((a, x) => a + x[2].length, 0), "soru");
