// Kampüs Koşusu: ileri bakan bir bot koşar. Amaç: üretilen yolun her zaman geçilebilir olduğunu ve sunucu denetiminin aynı puanı bulduğunu görmek.
import "../oyunlar/kurallar.js";
const K = globalThis.KC_KURAL, Y = K.kosu, bos = () => 0.5;
const kopya = d => ({ ...d, uc: 1e9, olay: [], yi: [], en: d.en.filter(o => o.b > d.s - 2 && o.a < d.s + 75).map(o => ({ ...o })) });
export function bot(d, ufuk = 105) {                          // en uzun yaşayan hareket dizisini seçer
  const dene = (d, h, derin) => { const c = kopya(d); let i = 0; for (; i < 13 && !c.olu; i++) Y.adim(c, bos, i ? null : h); if (c.olu) return i; if (derin <= 0) { for (; i < 32 && !c.olu; i++) Y.adim(c, bos, null); return i; } let en = 0; for (const k of [null, 0, 1, 2, 3]) { if (k === 0 && c.l < 0 || k === 1 && c.l > 0) continue; const v = 13 + dene(c, k, derin - 1); if (v > en) en = v; if (en >= 13 * (derin + 1) + 19) break; } return en; };
  let en = -1, sec = null; for (const h of [null, 0, 1, 2, 3]) { if (h === 0 && d.l < 0 || h === 1 && d.l > 0) continue; const v = dene(d, h, 4) - (h == null ? 0 : .5) - (d.sen ? 0 : 0); if (v > en + .01) { en = v; sec = h; } } return sec;
}
if (typeof process !== "undefined" && process.argv[1].endsWith("kosu-test.mjs")) {
  const N = +process.argv[2] || 12, MAX = 60 * 180, sonuc = []; for (let t = 1; t <= N; t++) {
    const r = K.rastgele(t * 7919), d = Y.kur(), h = []; while (!d.olu && d.n < MAX) { let a = null; if (d.n % 6 === 0) { a = bot(d); if (a != null) h.push(d.n, a); } Y.adim(d, r, a); }
    const uz = Math.round(d.s); let son = ""; if (!d.olu) { while (!d.olu) Y.adim(d, r, null); } else son = d.carpan; const v = K.oyunlar["kampus-kosusu"].dogrula(t * 7919, "", { n: d.n, h }); if (v.puan !== d.puan) throw new Error("puan farklı"); sonuc.push(uz); console.log(t, uz + " m", "yıldız " + d.yildiz, "puan " + d.puan, son || "3 dk hiç çarpmadı");
  } console.log("ortalama", Math.round(sonuc.reduce((a, b) => a + b) / N), "m");
}
