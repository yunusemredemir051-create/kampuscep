/* Oyun bölümlerinin hepsinin bitirilebildiğini sınar: node testler/bolum-test.mjs   (internet ve tarayıcı gerekmez, birkaç saniye sürer) */
import { readFileSync } from "node:fs";
await import("../oyunlar/kurallar.js"); await import("../oyunlar/bolumler.js");
const B = KC_BOLUM, R = KC_KURAL, oku = a => JSON.parse(readFileSync(new URL(a, import.meta.url))), veri = {}; for (const k in B.VERI) veri[k] = oku("../oyunlar/veri/" + B.VERI[k] + ".json");
let hata = 0; const ok = (k, m) => { if (!k) { hata++; if (hata < 30) console.log("  HATA", m); } }, son = m => console.log((hata ? "✗ " : "✓ ") + m);
for (const k in B.SAY) { if (veri[k]) ok(veri[k].length === B.SAY[k], k + " bölüm sayısı"); const t = B.TAKIM[k]; ok(t[0] * t[1].length === B.SAY[k], k + " takımları"); }

{ // 2048: saklanan çözüm baştan oynatılır
  const c = oku("./veri/2048-cozum.json"), Y = { U: [-1, 0], L: [0, -1], R: [0, 1], D: [1, 0] };
  veri["2048"].forEach((x, i) => { const b = B.b48.oku(x), d = B.b48.kur(b); let bitti = -1; ok(c[i].length <= b.hamle, "2048/" + (i + 1) + " çözüm hamle sınırını aşıyor"); [...c[i]].forEach((h, n) => { if (bitti >= 0) return; ok(B.b48.kay(d, Y[h]), "2048/" + (i + 1) + " geçersiz hamle"); if (B.b48.tamam(d)) bitti = n + 1; else B.b48.ekle(d); }); ok(bitti > 2 && b.iyi < b.hamle, "2048/" + (i + 1) + " bitmiyor"); });
  son("2048: 150 bölümün saklanan çözümü baştan oynatıldı");
  const d = B.b48.kur({ r: 1, c: 5, blok: [2], buz: [4], g: "b", tohum: 1 }, 1); d.k = [2, 2, -1, 0, -2]; const s = B.b48.kay(d, [0, 1]); ok(d.k.join() === "0,4,-1,0,-2" && !s.kir.length, "blok taşı geçirmemeli"); d.k = [0, 2, 2, 0, -2]; d.b.blok = []; B.b48.kay(d, [0, 1]); ok(d.k.join() === "0,0,0,4,0", "yanındaki buz kırılmalı"); d.k = [2, 2, 2, 2, 0]; B.b48.kay(d, [0, -1]); ok(d.k.join() === "4,4,0,0,0", "bir taş aynı hamlede iki kez birleşmez"); son("2048: blok, buz ve birleşme kuralları");
}
{ // Kelime Avı'na eklenen liste biçimli seviye yalnızca bölümler içindir; sunucunun puan denetimi onu kabul etmez
  let red = 0; for (const sev of [["kolay"], [3, 1, [[0, 1]], 3, 3, 99, 9], null]) try { globalThis.KC_KURAL.oyunlar["kelime-avi"].dogrula(1, sev, { haric: "", b: [], ip: 0, sn: 1 }, { kelimeler: {} }); } catch (e) { if (/kayit/.test(e.message)) red++; } ok(red === 3, "tablo, liste biçimli seviyeyi reddetmeli (" + red + "/3)"); son("Kelime Avı: tablo yalnızca bilinen seviyeleri kabul ediyor");
}
{ // Sudoku: tek çözüm
  const kom = [...Array(81).keys()].map(i => [...Array(81).keys()].filter(k => k !== i && (k % 9 === i % 9 || (k / 9 | 0) === (i / 9 | 0) || (k / 27 | 0) === (i / 27 | 0) && (k % 9 / 3 | 0) === (i % 9 / 3 | 0))));
  const cozum = g => { let n = 0; (function f() { if (n > 1) return; let y = -1, em = 0, en = 10; for (let i = 0; i < 81; i++) if (!g[i]) { let m = 1022; for (const k of kom[i]) m &= ~(1 << g[k]); let s = 0; for (let z = m; z; z &= z - 1) s++; if (s < en) { en = s; y = i; em = m; if (s < 2) break; } } if (y < 0) { n++; return; } for (let v = 1; v < 10; v++) if (em >> v & 1) { g[y] = v; f(); g[y] = 0; } })(); return n; };
  veri.sudoku.forEach((s, i) => ok(/^\d{81}$/.test(s) && cozum([...s].map(Number)) === 1, "sudoku/" + (i + 1) + " tek çözümlü değil")); ok(new Set(veri.sudoku).size === 300, "sudoku yinelenen bulmaca");
  const { derece } = await import("../tasarim/oyun/bolum/sudoku.mjs"), d = veri.sudoku.map(derece); ok(d.every(x => x.yontem < 5), "tahmin gerektiren bulmaca var"); ok(d.every((x, i) => !i || x.yontem >= d[i - 1].yontem), "sudoku zorluk sırası"); son("Sudoku: 300 bulmaca tek çözümlü, tahmin gerekmiyor, zorluk artıyor");
}
{ // Hafıza: her şeyi aklında tutan oyuncu her dizilişte hakkı ve süresi içinde bitirir; kartların yer değişimi de izlenir
  let zor = 0; for (let n = 0; n < 150; n++) { const b = B.hafiza(n), m = b.s * b.r / b.grup; ok(Number.isInteger(m) && m <= 20 && b.hak !== undefined && (b.hak || b.sure), "hafiza/" + (n + 1) + " ölçü"); let enCok = 0;
    for (let t = 1; t <= 60; t++) { const r = R.rastgele(n * 1000 + t); let k = B.hafizaKur(b, r); const say = {}; k.forEach(x => say[x] = (say[x] || 0) + 1); if (t === 1) ok(Object.values(say).every(x => x === b.grup), "hafiza/" + (n + 1) + " takım");
      let gor = k.map(() => false), bul = {}, nb = 0, acis = 0, yan = 0; while (nb < k.length) { acis++; const g = {}; let sec = null; k.forEach((x, i) => { if (gor[i] && !bul[i]) (g[x] = g[x] || []).push(i); }); for (const x in g) if (g[x].length === b.grup) sec = g[x]; if (!sec) { sec = k.map((_, i) => i).filter(i => !gor[i]).slice(0, b.grup); for (let i = 0; sec.length < b.grup; i++) if (!bul[i] && !sec.includes(i)) sec.push(i); } sec.forEach(i => gor[i] = true);
        if (sec.every(i => k[i] === k[sec[0]])) { sec.forEach(i => bul[i] = true); nb += b.grup; } else if (b.degis && ++yan % b.degis === 0) B.hafizaDegis(b, bul, r).forEach(([i, j]) => { ok(!bul[i] && !bul[j] && i !== j, "bulunan kart yer değiştirdi"); [k[i], k[j]] = [k[j], k[i]]; [gor[i], gor[j]] = [gor[j], gor[i]]; }); if (acis > 200) break; }
      enCok = Math.max(enCok, acis); }
    ok(enCok <= 2 * m && (!b.hak || b.hak >= 2 * m), "hafiza/" + (n + 1) + " hak yetmiyor"); ok(!b.sure || b.sure >= 2 * m * b.grup * 1.0 + 2 * m * 0.9, "hafiza/" + (n + 1) + " süre az: " + b.sure + " / " + m); }
  son("Hafıza: 150 bölüm, her birinde 60 diliş; en şanssız dizilişte bile bitiyor");
}
{ // Kelime Avı: her kelime tahtada, görev listesiyle birebir
  const D = [[0, 1], [1, 0], [1, 1], [-1, 1], [0, -1], [-1, 0], [-1, -1], [1, -1]]; veri["kelime-avi"].forEach((x, i) => { const b = B.kelime.oku(x); let d; try { d = B.kelime.kur(b); } catch { return ok(false, "kelime/" + (i + 1) + " kurulmuyor"); } ok(d.N === b.N && d.g.length === b.N * b.N && d.g.every(h => /^[A-ZÇĞİÖŞÜ]$/.test(h)), "kelime/" + (i + 1) + " tahta"); ok(d.hedef.length === b.w.length && b.w.every(w => d.hedef.some(h => h.w === w)), "kelime/" + (i + 1) + " liste");
    d.hedef.forEach(h => { const n = h.w.length - 1, y = [h.r, h.c, h.r + h.y[0] * n, h.c + h.y[1] * n]; ok(D.slice(0, [0, 2, 4, 8][b.yon]).some(z => z.join() === h.y.join()), "kelime/" + (i + 1) + " yönü"); const f = R.kelime.bul(d, y); ok(f, "kelime/" + (i + 1) + " " + h.w); if (f) f.b = true; }); ok(d.hedef.every(h => h.b), "kelime/" + (i + 1) + " bitmiyor"); ok(!b.sure || b.sure >= b.w.length * 14, "kelime/" + (i + 1) + " süre"); });
  son("Kelime Avı: 200 tahtadaki bütün kelimeler bulundu");
}
{ // Refleks: sınırlar insanın altına inmiyor, diziler kurala uygun
  const S = B.REFSINIR; for (let n = 0; n < 100; n++) for (const a of B.refleks(n)) { const y = "refleks/" + (n + 1) + " " + a.t; if (a.t === "yesil" || a.t === "ses") ok(a.ms >= S[a.t] && a.tur >= 3, y); if (a.t === "sira") ok(a.uz <= S.sira && a.ms >= S.siraMs, y); if (a.t === "sayi") ok(a.sn >= a.say * S.sayi, y); if (a.t === "renk" || a.t === "yazi") { ok(a.ms >= S[a.t] && a.hak > 0, y); for (let t = 1; t < 40; t++) { const d = B.refleksDizi(a, R.rastgele(t * 77 + n)), h = d.l.filter(x => x.hedef).length; let ust = 0; ok(d.l.length === a.say && h >= 3 && h >= a.say * 0.25 && h <= a.say * 0.5 && d.l.every(x => (ust = x.hedef ? ust + 1 : 0) <= 3), y + " hedef sayısı " + h); d.l.forEach(x => ok(a.t === "yazi" ? (x.x[0] === x.x[1]) === x.hedef : (x.x === d.hedef) === x.hedef, y + " yanlış hedef")); } } if (a.t === "sira") for (let t = 1; t < 20; t++) { const l = B.refleksSira(a, R.rastgele(t)); ok(l.length === a.uz && l.every((x, i) => x < a.kutu && x !== l[i - 1]), y + " sıra"); } }
  son("Refleks: 100 bölümün sınırları insan hızının altına inmiyor");
}
{ // Bilgi: yineleme yok, şıklar ayrı
  const g = {}; veri.bilgi.forEach((b, i) => { ok(b[2].length === 5 && b[1] >= 3 && b[1] <= 4, "bilgi/" + (i + 1)); b[2].forEach(s => { const a = s[0].toLocaleLowerCase("tr").replace(/[^a-zçğıöşü0-9]/g, "") + (s[0].includes("yazımı doğrudur") ? s[1] : ""); ok(!g[a], "yinelenen soru: " + s[0]); g[a] = 1; ok(s.length === 5 && s.every(x => x && x.trim() === x) && new Set(s.slice(1).map(x => x.toLocaleLowerCase("tr"))).size === 4, "şıklar: " + s[0]); }); });
  son("Bilgi: " + Object.keys(g).length + " ayrı soru, yineleme yok");
}
console.log(hata ? hata + " hata" : "temiz"); process.exit(hata ? 1 : 0);
