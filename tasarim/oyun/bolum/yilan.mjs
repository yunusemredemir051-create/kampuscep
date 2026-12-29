/* Yılan'ın 150 bölümünü üretir: node tasarim/oyun/bolum/yilan.mjs   (çıktı: oyunlar/veri/bolum-yilan.json)
   Her bölümde iş aynıdır: tabakları topla (her beşinci bölümde halkalardan sırayla geç), yuva açılınca içine gir. Her dünya tek bir yeni şey öğretir, sonra öncekilerle karıştırır:
     0 orman: taşlar ve sektiren mantarlar · 1 çöl: geçitler ve kum · 2 buz: kaygan zemin ve hız şeritleri · 3 tapınak: kapanlar ve dönen taşlar · 4 karanlık orman: karanlık ve yürüyen kütükler · 5 son sınav: hepsi
   Her dünyanın 25. bölümünde gölge yılan peşine düşer. Dizilişler simetriktir, gelişigüzel serpilmez.
   Her bölümü otomatik oyuncu (cekirdek.js, Pilot) gücünü kullanmadan baştan sona oynar; bitiremediği, üç elmasına ulaşamadığı ya da süresinde yetişemediği dizilim atılır. */
import { writeFileSync } from "node:fs"; import { Worker, isMainThread, workerData, parentPort } from "node:worker_threads"; import os from "node:os";
const kok = new URL("../../../", import.meta.url); await import(new URL("oyunlar/kurallar.js", kok)); await import(new URL("oyunlar/elmas-yilan/cekirdek.js", kok));
const Y = KC_YILAN, R = KC_KURAL, SAY = 150, TAKIM = 25, HAR = [0, 1, 2, 3, 0, 3], TAS = [[0, 1, 5], [3, 0, 5], [4, 0, 4], [2, 0, 2], [0, 1, 5], [2, 5, 2]];
const ara = (a, b, t) => a + (b - a) * t, k2 = (x, y) => x * x + y * y, yv = Math.round, bosEn = (o, x, y, pay) => o.every(e => Y.parca(x, y, e) > (e[3] + pay) ** 2);
/* dünyanın içinde dizilişlerin sırası: açık alan → tek duvar → odalar … */
const DUZ = [["acik", "satranc", "kapi", "halka", "satranc", "yilankavi"], ["ikiye", "satranc", "ikiye", "kapi", "adacik", "oda"], ["acik", "halka", "yilankavi", "satranc", "kapi", "adacik"], ["kapi", "satranc", "oda", "halka", "yilankavi", "kapi"], ["satranc", "yilankavi", "adacik", "kapi", "halka", "oda"], ["oda", "ikiye", "yilankavi", "halka", "adacik", "kapi"]];
function dene(n, tohum) {
  const r = R.rastgele(tohum), tk = Math.floor(n / TAKIM), k = n % TAKIM, ic = k / 24, z = Math.min(1, tk * .15 + ic * .25), h = HAR[tk], son = k === 24, halka = k % 5 === 4 && !son, T = TAS[tk], tur = n < 2 ? "acik" : DUZ[tk][Math.floor(k / 2) % 6];
  const W = yv(ara(1050, 1850, Math.min(1, z * 1.15)) / 10) * 10, H = yv(W * .58 / 10) * 10, o = [], g = [], p = [], lk = [], X = W / 2, Z = H / 2;
  const koy = (x, y, q, t = T[0], ek = []) => { x = yv(x); y = yv(y); if (x < 45 || y < 45 || x > W - 45 || y > H - 45 || !bosEn(o, x, y, q - 8)) return false; o.push([t, x, y, yv(q), ...ek]); return true; };
  /* aynı parça alanın karşı köşesine de konur */
  const cift = (x, y, q, t, f) => { const e = f ? f(1) : [], e2 = f ? f(-1) : []; if (!bosEn(o, x, y, q + 74) || !bosEn(o, W - x, H - y, q + 74) || k2(W - 2 * x, H - 2 * y) < (2 * q + 80) ** 2) return false; return koy(x, y, q, t, e) && koy(W - x, H - y, q, t, e2); };
  const ag = [];                                              // duvardaki açıklıkların ortası: kapan ve yürüyen kütük buralara konur
  const duvar = (x1, y1, x2, y2, ac, t = T[0]) => { const L = Math.sqrt(k2(x2 - x1, y2 - y1)), a = Math.max(1, yv(L / 58)); ac.forEach(b => ag.push([ara(x1, x2, b), ara(y1, y2, b), x1 === x2])); for (let i = 0; i <= a; i++) { if (ac.some(b => Math.abs(i / a - b) * L < 100)) continue; o.push([t, yv(ara(x1, x2, i / a)), yv(ara(y1, y2, i / a)), 32]); } };
  const G = [ara(98, 80, z)].map(yv)[0];
  if (tur === "kapi") { duvar(X, 34, X, H - 34, z < .45 ? [.5] : [.26, .74]); }
  if (tur === "oda") { duvar(X, 34, X, H - 34, [.24, .76]); duvar(34, Z, W - 34, Z, [.22, .78]); }
  if (tur === "yilankavi") { duvar(W / 3, 34, W / 3, H * .6, []); duvar(W * 2 / 3, H * .4, W * 2 / 3, H - 34, []); }
  if (tur === "halka") { const q = H * .3, a = yv(6.283 * q * 1.12 / 58), t = T[0]; for (let i = 0; i < a; i++) { const u = i / a; if ([0, .5].concat(z > .5 ? [] : [.25, .75]).some(b => { const f = Math.abs(u - b); return Math.min(f, 1 - f) * 6.283 * q * 1.12 < 105; })) continue; o.push([t, yv(X + Math.cos(u * 6.28318) * q * 1.25), yv(Z + Math.sin(u * 6.28318) * q), 31]); } ag.push([X + q * 1.25, Z, true], [X - q * 1.25, Z, true]); }
  if (tur === "adacik") for (const [a, b] of [[.27, .3], [.73, .3], [.27, .7], [.73, .7], [.5, .5]]) { const x = W * a, y = H * b, q = 34, t = T[r() < .5 ? 0 : 1]; for (const [dx, dy] of [[0, -30], [-32, 24], [32, 24]]) o.push([t, yv(x + dx), yv(y + dy), q]); }
  if (tur === "satranc") { const a = W > 1500 ? 5 : 4, b = 3; for (let i = 0; i < a; i++) for (let j = 0; j < b; j++) if ((i + j) % 2 === 0) koy((i + .5) * W / a, (j + .5) * H / b, 32 + ((i + j) % 3) * 6, T[(i + j) % 3]); }
  /* geçitler */
  if (tur === "ikiye") { duvar(X, 34, X, H - 34, []); g.push([0, yv(H * .3), 1, yv(H * (r() < .5 ? .7 : .3)), G]); if (k > 7) g.push([2, yv(W * .25), 3, yv(W * .75), G]); }
  else if (tk === 1 || tk > 1 && k % 3 === 1 || tk === 5) { const a = r() < .5; g.push(a ? [0, yv(H * .28), 1, yv(H * .72), G] : [2, yv(W * .24), 3, yv(W * .76), G]); if (k > 12) g.push(a ? [2, yv(W * .76), 3, yv(W * .24), G] : [0, yv(H * .72), 1, yv(H * .28), G]); }
  if (g.some(q => [[q[0], q[1]], [q[2], q[3]]].some(m => { const a = Y.agiz({ en: W, boyu: H }, m[0], m[1], 80); return !bosEn(o, a[0], a[1], 88); }))) return null;
  const s0 = { en: W, boyu: H }, uzak = (x, y, u) => Y.geciteUzak(s0, g, x, y, u);
  const ek = (say, f) => { for (let i = 0; i < 300 && say; i++) { const x = 110 + r() * (X - 110), y = 110 + r() * (H - 220); if (uzak(x, y, 170) && uzak(W - x, H - y, 170) && f(x, y)) say--; } };
  /* dünyanın öğrettiği şey */
  if (tk === 0) { if (n > 1) ek(k < 6 ? 1 : 2, (x, y) => cift(x, y, 28 + r() * 14, T[1])); if (k >= 5) ek(k < 14 ? 1 : 2, (x, y) => cift(x, y, 34, 0, () => [1])); }
  if (tk === 1) { ek(1, (x, y) => cift(x, y, 32, T[0])); if (k > 5) for (const m of [1, -1]) lk.push([yv(X + m * W * .25), yv(Z - m * H * .18), yv(70 + ic * 50)]); }
  if (tk === 2) { const q = yv(ara(110, 170, ic)); lk.push([yv(W * .25), yv(H * .32), q], [yv(W * .75), yv(H * .68), q]); if (k > 12) lk.push([yv(X), yv(Z), yv(q * .8)]); ek(k < 10 ? 1 : 2, (x, y) => cift(x, y, 32, T[0])); }
  if (tk === 2 && k >= 6 || tk === 5) { const say = k < 14 ? 1 : 2; let kac = 0; for (let i = 0; i < 200 && kac < say; i++) { const x = yv(150 + r() * (X - 200)), y = yv(130 + r() * (H - 260)); if (bosEn(o, x, y, 95) && bosEn(o, W - x, H - y, 95) && uzak(x, y, 150) && uzak(W - x, H - y, 150) && p.every(q => k2(q[0] - x, q[1] - y) > 4e4)) { p.push([x, y], [W - x, H - y]); kac++; } } }
  if (tk === 3 || tk === 5) { const P = yv(ara(250, 200, z)); if (k % 2 === 0 || k > 12) ag.forEach(a => { for (const m of [-1, 1]) o.push([2, yv(a[0] + (a[2] ? 0 : m * 34)), yv(a[1] + (a[2] ? m * 34 : 0)), 30, P, 0]); }); if (k % 2 || k > 12 || !ag.length) ek(k < 14 ? 1 : 2, (x, y) => { const Q = yv(92 + r() * 24); if (!bosEn(o, x, y, Q + 95) || !bosEn(o, W - x, H - y, Q + 95) || k2(W - 2 * x, H - 2 * y) < (2 * Q + 160) ** 2 || x < Q + 80 || y < Q + 80 || y > H - Q - 80) return false; for (const m of [0, 1]) { const a = yv(m ? W - x : x), b = yv(m ? H - y : y), S = yv(ara(330, 230, z)); o.push([2, a, b, 30], [0, a, b, 25, Q, 0, S, m ? -1 : 1], [0, a, b, 25, Q, 2048, S, m ? -1 : 1]); } return true; }); }
  if (tk === 4 || tk === 5 || tk === 3 && k > 16) ek(tk === 4 ? (k < 8 ? 1 : 2) : 1, (x, y) => { const d = r() < .5, u = 190 + r() * 90, x2 = x + (d ? u : 0), y2 = y + (d ? 0 : u), P = yv(ara(400, 280, z)); if (x2 > X - 60 || y2 > H - 110) return false; for (const v of [0, .5, 1]) if (!bosEn(o, ara(x, x2, v), ara(y, y2, v), 98) || !bosEn(o, W - ara(x, x2, v), H - ara(y, y2, v), 98)) return false; o.push([0, yv(x), yv(y), 30, yv(x2), yv(y2), P], [0, yv(W - x), yv(H - y), 30, yv(W - x2), yv(H - y2), P]); return true; });
  if (tk > 0 && k % 4 === 2 && tk !== 3) ek(1, (x, y) => cift(x, y, 34, 0, () => [1]));
  /* başlangıç, yuva, elmaslar */
  const l = yv(ara(170, 420, z) / 10) * 10; let bas = null; for (let i = 0; i < 400 && !bas; i++) { const x = yv(l + 60 + r() * (X - l)), y = yv(90 + r() * (H - 180)); let ok = x - l > 40; for (let u = -l; ok && u <= (tur === "ikiye" ? 170 : 280); u += 30) ok = x + u < W - 60 && bosEn(o, x + u, y, 36) && p.every(q => k2(q[0] - x - u, q[1] - y) > 3600); if (ok) bas = [x, y, 0]; } if (!bas) return null;
  const nokta = (l2, pay, ayri, kosul) => { for (let i = 0; i < 500; i++) { const x = yv(80 + r() * (W - 160)), y = yv(80 + r() * (H - 160)); if (bosEn(o, x, y, pay) && uzak(x, y, 105) && k2(x - bas[0], y - bas[1]) > 4e4 && p.every(q => k2(q[0] - x, q[1] - y) > 6400) && l2.every(q => k2(q[0] - x, q[1] - y) > ayri * ayri) && (!kosul || kosul(x, y))) return [x, y]; } return null; };
  const yuva = nokta([], 66, 0, (x, y) => x > W * .55 && x < W - 130 && y > 130 && y < H - 130); if (!yuva) return null;
  const b = { h, e: [W, H], v: yv(ara(2.9, 4.5, z) * 20) / 20, n: yv(ara(5, 15, z)), m: yv(ara(4, 3, z)), y: yuva, t: 999, o, d: [], b: bas, l, r: tohum }; if (g.length) b.g = g; if (lk.length) b.z = lk; if (p.length) b.p = p; if (tk === 4) b.kr = 1;
  if (son) b.av = [W - 130, 130, Math.round((b.v * .62) * 20) / 20, yv(ara(220, 380, z))];
  if (halka) { b.n = 0; b.s = []; const say = yv(ara(5, 10, z)); for (let i = 0; i < say; i++) { const q = nokta(b.s.slice(-1).concat([yuva]), 62, 250); if (!q) return null; b.s.push(q); } }
  for (let i = 0; i < 3; i++) { const q = nokta(b.d.concat(b.s || [], [yuva]), 40, 150); if (!q) return null; b.d.push(q); }
  /* kanıt: hem düz hem elmasları toplayarak bitirmeli; üçüncü yıldızın süresi ikisinin de yetişebileceği kadardır */
  const s = Y.bolumKur(b); Y.pilotOyna(s, {}, 60 * 200); if (!s.gecti || s.n < 60 * 9) return null; const e = Y.bolumKur(b); Y.pilotOyna(e, { elmas: true }, 60 * 260); if (!e.gecti || e.topla < 3) return null;
  b.t = Math.ceil(e.n / 60 * ara(1.4, 1.15, z) / 5 + .4) * 5; if (b.t > 120) return null; const y = Y.bolumKur(b); Y.pilotOyna(y, { elmas: true }); return y.gecti && Y.yildiz(y) === 3 ? b : null;
}
if (!isMainThread) { for (const n of workerData) { let b = null, i = 0; for (; i < 600 && !b; i++) b = dene(n, n * 1009 + i * 37 + 11); parentPort.postMessage([n, b, i]); } }
else {
  const N = Math.max(2, os.availableParallelism() - 1), l = new Array(SAY), t0 = Date.now(), sec = process.argv[2] ? process.argv[2].split(",").map(Number) : [...Array(SAY).keys()]; let top = 0;
  await Promise.all([...Array(N)].map((_, w) => new Promise((ol, ha) => { const is = new Worker(new URL(import.meta.url), { workerData: sec.filter((_, i) => i % N === w) }); is.on("message", m => { l[m[0]] = m[1]; top += m[2]; if (!m[1]) console.log("bulunamadı", m[0] + 1); else if (m[2] > 60) console.log(m[0] + 1, "deneme", m[2]); }); is.on("error", ha); is.on("exit", ol); })));
  console.log("deneme", top, ((Date.now() - t0) / 1000 | 0) + " sn", "bulunan", l.filter(Boolean).length); console.log(sec.filter(n => l[n]).map(n => n + 1 + ":" + l[n].t).join(" "));
  if (sec.length === SAY && l.every(Boolean)) writeFileSync(new URL("oyunlar/veri/bolum-yilan.json", kok), "[" + l.map(x => JSON.stringify(x)).join(",\n") + "]\n"); else process.exitCode = 1;
}
