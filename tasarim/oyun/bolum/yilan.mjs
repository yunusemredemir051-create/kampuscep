/* Yılan'ın 150 bölümünü üretir: node tasarim/oyun/bolum/yilan.mjs   (çıktı: oyunlar/veri/bolum-yilan.json, yaklaşık bir dakika)
   Her bölümü otomatik oyuncu (cekirdek.js, Pilot) baştan sona oynar; bitiremediği ya da üç elmasına ulaşamadığı dizilim atılır. Süre ve yıldız sınırları onun süresinden hesaplanır.
   Zorluk yalnızca süreyle artmaz: hız, başlangıç boyu, engel sayısı ve dizilişi, hareketli engeller, kum ve buz lekeleri, aynı anda duran tabak sayısı birlikte değişir. */
import { writeFileSync } from "node:fs";
const kok = new URL("../../../", import.meta.url); await import(new URL("oyunlar/kurallar.js", kok)); await import(new URL("oyunlar/yilan/cekirdek.js", kok));
const Y = KC_YILAN, R = KC_KURAL, SAY = 150, TAKIM = 25, HAR = [0, 1, 2, 3, 0, 3], TAS = [[0, 1, 5], [3, 0, 5], [4, 0, 4], [2, 0, 2], [0, 1, 5], [2, 5, 2]];
const ara = (a, b, t) => a + (b - a) * t, k2 = (x, y) => x * x + y * y;
const bosEn = (o, x, y, pay) => o.every(e => Y.parca(x, y, e) > (e[3] + pay) ** 2);
function dizilis(tur, W, H, r, T, n) {
  const o = [], tas = () => T[Math.floor(r() * 3)], koy = (x, y, q) => { x = Math.round(x); y = Math.round(y); if (x > 40 && y > 40 && x < W - 40 && y < H - 40) o.push([tas(), x, y, Math.round(q)]); };
  const duvar = (x1, y1, x2, y2, ac) => { const L = Math.sqrt(k2(x2 - x1, y2 - y1)), a = Math.round(L / 60), t = tas(); for (let i = 0; i <= a; i++) { const u = i / a * L; if (ac.some(b => Math.abs(u - b * L) < 96)) continue; koy(ara(x1, x2, i / a) + (r() - .5) * 10, ara(y1, y2, i / a) + (r() - .5) * 10, 31 + r() * 6); o[o.length - 1] && (o[o.length - 1][0] = t); } };
  if (tur === "duvar") { const a = n > 9 ? 2 : 1; for (let i = 1; i <= a; i++) duvar(W * i / (a + 1), 30, W * i / (a + 1), H - 30, i % 2 ? [.25, .78] : [.5]); }
  if (tur === "halka") { const q = Math.min(W, H) * .31, a = Math.round(6.283 * q / 60), b = Math.floor(r() * a), t = tas(); for (let i = 0; i < a; i++) { if ([0, a / 3, a * 2 / 3].some(z => { const f = Math.abs((i - b - z + a * 3) % a); return Math.min(f, a - f) < 1.7; })) continue; koy(W / 2 + Math.cos(i / a * 6.2832) * q * 1.25, H / 2 + Math.sin(i / a * 6.2832) * q, 31); o[o.length - 1][0] = t; } }
  if (tur === "oda") { duvar(W / 2, 30, W / 2, H - 30, [.22, .5, .78]); duvar(30, H / 2, W - 30, H / 2, [.2, .5, .8]); }
  if (tur === "yilankavi") { const a = 2 + (n > 11 ? 1 : 0); for (let i = 1; i <= a; i++) { const x = W * i / (a + 1); i % 2 ? duvar(x, 30, x, H * .62, []) : duvar(x, H * .38, x, H - 30, []); } }
  if (tur === "satranc") { const a = Math.max(3, Math.round(W / 330)), b = Math.max(2, Math.round(H / 290)); for (let i = 0; i < a; i++) for (let j = 0; j < b; j++) koy((i + .5 + (j % 2 ? .22 : -.22)) * W / a, (j + .5) * H / b, 30 + r() * 18); }
  let kac = tur === "serpme" ? n : Math.max(0, Math.round(n / 3)); for (let k = 0; k < 500 && kac; k++) { const x = 90 + r() * (W - 180), y = 90 + r() * (H - 180), q = 28 + r() * 24; if (bosEn(o, x, y, q + 82)) { koy(x, y, q); kac--; } } return o;
}
function dene(n, tohum) {
  const r = R.rastgele(tohum), tk = Math.floor(n / TAKIM), k = n % TAKIM, z = Math.min(1, (n + (k < 4 ? -3 : 0)) / 149), h = HAR[tk], W = Math.round(ara(1050, 2050, Math.min(1, z * 1.2)) + (r() - .5) * 160), H = Math.round(W * ara(.56, .62, r()));
  const G = n < 5 ? "ye" : ["ye", "sira", "sec", "yaris", "dayan"].slice(0, n < 10 ? 2 : n < 15 ? 3 : n < 20 ? 4 : 5)[(n * 7 + Math.floor(n / 5)) % (n < 10 ? 2 : n < 15 ? 3 : n < 20 ? 4 : 5)], son = k === TAKIM - 1;
  const DZ = n < 3 ? "serpme" : ["serpme", "satranc", "duvar", "halka", "yilankavi", "oda"][(n * 5 + tk) % (n < 12 ? 3 : n < 25 ? 5 : 6)], o = dizilis(DZ, W, H, r, TAS[tk], Math.round(ara(2, 15, z)) + (son ? 2 : 0));
  let hr = n < 12 ? 0 : Math.round(ara(1, 7, z)) + (son ? 1 : 0); for (let i = 0; i < 400 && hr; i++) { const a = Math.floor(r() * 4) * 1024, u = 170 + r() * ara(120, 330, z), x = Math.round(100 + r() * (W - 200)), y = Math.round(100 + r() * (H - 200)), x2 = Math.round(x + Y.cos(a) * u), y2 = Math.round(y + Y.sin(a) * u), q = Math.round(28 + r() * 16); if (x2 < 90 || y2 < 90 || x2 > W - 90 || y2 > H - 90) continue; const e = [TAS[tk][0], x, y, q, x2, y2, Math.round(ara(420, 230, z) * u / 260)]; if ([0, .25, .5, .75, 1].every(v => bosEn(o, ara(x, x2, v), ara(y, y2, v), q + 66))) { o.push(e); hr--; } }
  const lk = []; if (h === 1 || h === 2) for (let i = 0; i < Math.round(ara(2, 6, z)); i++) lk.push([Math.round(200 + r() * (W - 400)), Math.round(160 + r() * (H - 320)), Math.round(80 + r() * 65)]);
  const l = Math.round(ara(170, 560, z) / 10) * 10; let bas = null; for (let i = 0; i < 300 && !bas; i++) { const x = Math.round(l * .5 + 120 + r() * (W - l - 240)), y = Math.round(90 + r() * (H - 180)), a = x < W / 2 ? 0 : 2048, yo = a ? -1 : 1; let ok = x + yo * 300 > 60 && x + yo * 300 < W - 60 && x - yo * l > 30 && x - yo * l < W - 30; for (let u = -l; ok && u <= 300; u += 30) ok = bosEn(o, x + yo * u, y, 34); if (ok) bas = [x, y, a]; } if (!bas) return null;
  const nokta = (l2, pay, ayri) => { for (let i = 0; i < 400; i++) { const x = Math.round(70 + r() * (W - 140)), y = Math.round(70 + r() * (H - 140)); if (bosEn(o, x, y, pay) && k2(x - bas[0], y - bas[1]) > 4e4 && l2.every(p => k2(p[0] - x, p[1] - y) > ayri * ayri)) return [x, y]; } return null; };
  const b = { h, e: [W, H], v: Math.round(ara(2.9, 4.8, z) * 20) / 20, g: G, n: 0, m: Math.round(ara(5, 2, z)), t: [900, 900, 900], o, d: [], b: bas, l, r: tohum }; if (lk.length) b.z = lk; if (tk === 4) b.kr = 1;                              // kr: karanlık orman
  if (G === "ye") b.n = Math.round(ara(5, 17, z)); if (G === "sec") { b.n = Math.round(ara(4, 10, z)); b.m = Math.round(ara(5, 8, z)); b.k = Math.floor(r() * 8); } if (G === "dayan") { b.t[0] = Math.round(ara(28, 70, z) / 5) * 5; b.m = Math.max(2, b.m); }
  if (G === "sira" || G === "yaris") { b.n = Math.round(G === "sira" ? ara(5, 12, z) : ara(5, 14, z)); b.s = []; for (let i = 0; i < b.n; i++) { const p = nokta(G === "sira" ? b.s : b.s.slice(-1), G === "sira" ? 40 : 62, G === "sira" ? 120 : 330); if (!p) return null; b.s.push(p); } }
  for (let i = 0; i < 3; i++) { const p = nokta(b.d.concat(b.s || []), 30, 150); if (!p) return null; b.d.push(p); }
  const O = G === "dayan" ? b.t[0] : 0; if (O) b.n = 0; const s = Y.bolumKur(b); Y.pilotOyna(s, {}, 60 * 240); if (!s.gecti) return null;
  if (O) { const P = s.ye; if (P < 5) return null; b.n = Math.max(2, Math.floor(P * .4)); b.t = [O, Math.max(b.n + 1, Math.floor(P * .58)), Math.max(b.n + 2, Math.floor(P * .76))]; if (b.t[2] > P) return null; }
  else { const T = s.n / 60; b.t = [Math.ceil(T * ara(3, 2.2, z) + 8), Math.ceil(T * ara(2.1, 1.7, z) + 4), Math.ceil(T * ara(1.55, 1.35, z) + 2)]; if (b.t[0] > 190) return null; }
  const e = Y.bolumKur({ ...b, t: [900, 1, 1], g: b.g === "dayan" ? "ye" : b.g, n: b.g === "dayan" ? 6 : b.n }); Y.pilotOyna(e, { elmas: true }, 60 * 260); if (e.topla < 3) return null;
  const y = Y.bolumKur(b); Y.pilotOyna(y, {}); return y.gecti && Y.yildiz(y) === 3 ? b : null;
}
const l = [], t0 = Date.now(); let top = 0; for (let n = 0; n < SAY; n++) { let b = null, i = 0; for (; i < 400 && !b; i++) b = dene(n, n * 1009 + i * 37 + 11); if (!b) throw new Error("bölüm bulunamadı: " + (n + 1)); top += i; l.push(b); if (n % 25 === 24) console.log(n + 1, "deneme", top, ((Date.now() - t0) / 1000 | 0) + " sn", l.slice(-25).map(x => x.g + x.t[0]).join(" ")); }
writeFileSync(new URL("oyunlar/veri/bolum-yilan.json", kok), "[" + l.map(x => JSON.stringify(x)).join(",\n") + "]\n");
