/* Yalancılar Kahvesi sesleri. Efektler, kahvehane uğultusu ve müzik tarayıcıda üretilir; ses/liste.json içinde adı geçen efektlerin hazır dosyası çalınır.
   Karakter konuşmaları ses/ klasöründeki dosyalardır; ağız hareketi çalan sesin şiddetinden okunur. Konuşma, efekt ve müzik ayrı ayrı kapatılabilir. */
const A = "kc-yalanci-ses"; let ayar = { konus: 1, efekt: 1, muzik: 1 }; try { ayar = { ...ayar, ...JSON.parse(localStorage.getItem(A) || "{}") }; } catch (e) { }
let c = null, ana, ef, mz, mzA, kn, gur, ortamAcik = false, mzZ = 0, gerG = 0, tkZ = 0, tkN = 0, nbZ = 0, drn = null; const tampon = {};
export const sesAyar = () => ({ ...ayar }); export function sesDegis(k) { ayar[k] = ayar[k] ? 0 : 1; try { localStorage.setItem(A, JSON.stringify(ayar)); } catch (e) { } if (c) { ef.gain.value = ayar.efekt; mz.gain.value = ayar.muzik; kn.gain.value = ayar.konus; } return ayar[k]; }
export function sesAc() {
  if (c) { if (c.state === "suspended") c.resume(); return; } const X = window.AudioContext || window.webkitAudioContext; if (!X) return; c = new X(); ana = c.createDynamicsCompressor(); ana.connect(c.destination); [ef, mz, kn] = [ayar.efekt, ayar.muzik, ayar.konus].map(v => { const g = c.createGain(); g.gain.value = v; g.connect(ana); return g; }); mzA = c.createGain(); mzA.connect(mz);
  gur = c.createBuffer(1, c.sampleRate * 2, c.sampleRate); const d = gur.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; ortam(); if (liste) onYukle();
}
const suz = (t, f, q = 1) => { const b = c.createBiquadFilter(); b.type = t; b.frequency.value = f; b.Q.value = q; return b; };
function hisirti(z, sure, f, q, g, tur = "bandpass", f2, cik) { const s = c.createBufferSource(), b = suz(tur, f, q), v = c.createGain(); s.buffer = gur; s.loop = true; if (f2) b.frequency.exponentialRampToValueAtTime(f2, z + sure); v.gain.setValueAtTime(0, z); v.gain.linearRampToValueAtTime(g, z + Math.min(.012, sure * .2)); v.gain.exponentialRampToValueAtTime(.0006, z + sure); s.connect(b).connect(v).connect(cik || ef); s.start(z, Math.random()); s.stop(z + sure + .03); }
function tin(z, f, sure, g, tur = "sine", f2, cik) { const o = c.createOscillator(), v = c.createGain(); o.type = tur; o.frequency.setValueAtTime(f, z); if (f2) o.frequency.exponentialRampToValueAtTime(f2, z + sure); v.gain.setValueAtTime(0, z); v.gain.linearRampToValueAtTime(g, z + .004); v.gain.exponentialRampToValueAtTime(.0006, z + sure); o.connect(v).connect(cik || ef); o.start(z); o.stop(z + sure + .03); }
const R = (a, b) => a + Math.random() * (b - a), E = {
  tik: z => hisirti(z, .035, 3200, 2, .10), kart: z => hisirti(z, .09, R(2600, 3500), .9, .22, "bandpass", 1300),
  karistir: z => { for (let i = 0; i < 22; i++) hisirti(z + i * .019 + Math.random() * .008, .030, R(2700, 4200), 1.4, .07 + .06 * Math.sin(i / 22 * Math.PI)); hisirti(z + .44, .06, 900, .9, .25); },
  ac: z => { hisirti(z, .12, 1800, .8, .24, "bandpass", 4200); tin(z + .05, 720, .16, .03, "triangle"); }, vur: z => { tin(z, 118, .34, .85, "sine", 46); hisirti(z, .11, 420, .8, .6, "lowpass"); hisirti(z, .03, 2400, .8, .22); for (let i = 0; i < 5; i++) tin(z + .06 + i * .038, R(2400, 4000), .10, .026); },
  tut: z => { tin(z, 1480, .16, .06, "triangle"); tin(z, 2210, .12, .035); hisirti(z, .05, 1900, 1.2, .16); }, koy: z => { tin(z + .42, 190, .14, .35, "sine", 90); hisirti(z + .42, .06, 700, .8, .3, "lowpass"); tin(z + .43, 1720, .14, .03, "triangle"); },
  kes: z => { hisirti(z, .022, 4600, 1.2, .55); tin(z, 2650, .07, .12, "square", 1500); hisirti(z + .05, .05, 2600, 1.5, .3); for (let i = 0; i < 4; i++) hisirti(z + .09 + Math.random() * .22, .014, R(3800, 7000), 3, .2); },
  kurtul: z => { [523, 659, 784, 1047].forEach((f, i) => tin(z + i * .075, f, .42, .075, "triangle")); tin(z, 262, .5, .06); }, dogruK: z => { tin(z, 880, .24, .05, "triangle"); tin(z + .05, 1320, .24, .035, "triangle"); },
  patla: z => { tin(z, 92, .9, 1, "sine", 28); tin(z, 180, .3, .4, "triangle", 50); hisirti(z, 1.3, 1500, .5, .85, "lowpass", 110); hisirti(z, .09, 3200, .5, .6, "highpass"); for (let i = 0; i < 12; i++) hisirti(z + .2 + Math.random() * .9, .02, R(1400, 4400), 2.4, .14); },
  oksur: z => { [0, .24].forEach(a => { hisirti(z + a, .13, 900, .9, .3, "bandpass", 480); tin(z + a, 170, .11, .07, "sawtooth", 110); }); }, yanlis: z => { tin(z, 233, .16, .10, "sawtooth", 220); tin(z + .15, 175, .34, .11, "sawtooth", 160); }, dogru: z => [523, 659, 784].forEach((f, i) => tin(z + i * .07, f, .30, .06, "triangle")), sira: z => [587, 880].forEach((f, i) => tin(z + i * .10, f, .34, .075, "triangle")),
  kazan: z => { [392, 494, 587, 784, 988, 1175].forEach((f, i) => { tin(z + i * .11, f, .6, .085, "triangle"); tin(z + i * .11, f / 2, .5, .04); }); E.alkis(z + .3); }, saat: z => hisirti(z, .025, 2100, 3, .16),
  alkis: z => { for (let i = 0; i < 130; i++) { const u = Math.random() * 3.2; hisirti(z + u, .018, R(900, 2300), 1.6, .10 * Math.min(1, u * 2.5, (3.3 - u) * .8)); } }
};
export function cal(ad) { if (!c || !ayar.efekt || c.state !== "running") return; const u = liste && liste.d.efekt && liste.d.efekt[ad]; if (u && kayit[liste.t + u]) { const s = c.createBufferSource(); s.buffer = kayit[liste.t + u]; s.connect(ef); s.start(); return; } if (E[ad]) E[ad](c.currentTime + .005); }
/* 0 sakin · .5 itiraz ve kablo seçimi · 1 kablo kesiliyor. Müzik kısılır, altına nabız ve gerilim sesi girer, bomba tik tak eder. */
export function gerilim(g) { gerG = g; if (!c) return; const z = c.currentTime; mzA.gain.setTargetAtTime(g > .8 ? .05 : g > .5 ? .22 : g > .3 ? .55 : 1, z, .35); if (drn) drn.gain.setTargetAtTime(g > .8 ? .11 : g > .5 ? .055 : 0, z, g > .5 ? .5 : .15); }
/* sobanın çıtırtısı, uzak mırıltı, müzik */
function ortam() {
  if (ortamAcik) return; ortamAcik = true; for (const [f, q, g0, h] of [[320, .7, .022, .23], [620, 1.4, .010, .41]]) { const m = c.createBufferSource(), a = suz("bandpass", f, q), g = c.createGain(), l = c.createOscillator(), lg = c.createGain(); m.buffer = gur; m.loop = true; g.gain.value = g0; l.frequency.value = h; lg.gain.value = g0 * .42; l.connect(lg).connect(g.gain); m.connect(a).connect(g).connect(ef); m.start(0, Math.random()); l.start(); }
  drn = c.createGain(); drn.gain.value = 0; const dl = suz("lowpass", 420, 3); for (const f of [73.4, 77.8, 110.4]) { const o = c.createOscillator(); o.type = "sawtooth"; o.frequency.value = f; o.connect(dl); o.start(); } dl.connect(drn).connect(mz);
  setInterval(() => {
    if (!c || c.state !== "running" || document.hidden) return; const z = c.currentTime; if (ayar.efekt && Math.random() < .12) hisirti(z + Math.random() * .1, R(.012, .032), R(1500, 4500), 2, R(.04, .11)); if (ayar.efekt && Math.random() < .012) { tin(z, R(2100, 2900), .16, .012); tin(z + .02, R(3300, 4200), .10, .007); }
    if (ayar.muzik && gerG < .5 && z > mzZ) mzZ = z + cumle(z + .1) + R(1.6, 4);
    if (gerG > .52) { const hiz = gerG > .8 ? Math.max(.10, .30 - tkN * .018) : .56; if (z + .1 > tkZ) { tkZ = Math.max(z, tkZ) + hiz; tkN++; if (ayar.efekt) { hisirti(tkZ, .022, tkN % 2 ? 2600 : 1900, 4, gerG > .8 ? .42 : .26); tin(tkZ, tkN % 2 ? 1900 : 1450, .03, .05, "square"); } } if (ayar.muzik && z + .1 > nbZ) { const h = gerG > .8 ? .46 : .82; nbZ = Math.max(z, nbZ) + h; tin(nbZ, 62, .17, .42, "sine", 40, mz); tin(nbZ + .15, 56, .15, .26, "sine", 38, mz); } } else { tkN = 0; tkZ = nbZ = z; }
  }, 90);
}
function tel(f) { const k = Math.round(f * 4); if (tampon[k]) return tampon[k]; const n = Math.round(c.sampleRate / f), u = c.sampleRate * 2.2 | 0, b = c.createBuffer(1, u, c.sampleRate), d = b.getChannelData(0); let y = 0; for (let i = 0; i < n; i++) { y = y * .45 + (Math.random() * 2 - 1) * .55; d[i] = y; } for (let i = n; i < u; i++) d[i] = (d[i - n] * .52 + d[Math.max(0, i - n - 1)] * .48) * .9965; return tampon[k] = b; }
function vurT(z, f, g) { const s = c.createBufferSource(), v = c.createGain(), b = suz("lowpass", 1900, .4); s.buffer = tel(f); v.gain.value = g; s.connect(b).connect(v).connect(mzA); s.start(z); }
function cumle(z) {                                             // hicaz dizisinde ut: 9/8'lik ölçü üstünde yürüyen ezgi, altında pes tel ve hafif darbuka
  const D = [146.8, 155.6, 185, 196, 220, 233.1, 261.6, 293.7], OL = [2, 2, 2, 3], b = .165, n = 2 + Math.floor(Math.random() * 2); let i = 2 + Math.floor(Math.random() * 5), t = 0;
  for (let m = 0; m < n; m++) for (let v = 0; v < 4; v++) { const son = m === n - 1 && v === 3, tz = z + t; if (v === 0) vurT(tz, D[0] / 2, .12); tin(tz, v === 0 ? 105 : 150, .13, v === 0 ? .075 : .035, "sine", 60, mzA); hisirti(tz + b * 1, .03, 3400, 2, .022, "bandpass", 0, mzA); if (son) vurT(tz, D[Math.random() < .6 ? 0 : 3], .16); else { let k = 0; while (k < OL[v]) { const u = Math.random() < .35 ? 2 : 1; vurT(tz + k * b, D[i], R(.10, .16)); i = Math.max(0, Math.min(7, i + [-2, -1, -1, 1, 1, 2][Math.floor(Math.random() * 6)])); k += u; } } t += OL[v] * b; } return t;
}
/* ---- konuşma dosyaları ---- */
let liste = null; const kayit = {}, calan = {}; let nor = null;
const coz = u => kayit[u] ? Promise.resolve(kayit[u]) : fetch(u).then(r => { if (!r.ok) throw 0; return r.arrayBuffer(); }).then(b => c.decodeAudioData(b)).then(b => kayit[u] = b);
export async function konusYukle(t) { try { const r = await fetch(t + "liste.json?v=12142"); if (r.ok) liste = { t, d: await r.json() }; if (c) onYukle(); } catch (e) { } }
function onYukle() { const l = liste.d.efekt || {}; for (const a in l) coz(liste.t + l[a]).catch(() => { }); }
/* masadaki hayvanların sözleri sırayla, arka planda indirilir: replik gecikmeden başlar */
export async function hazirla(karlar) { nor = karlar; for (const d of ["yalanci", "at", "gunes", "ay", "yildiz", "blof", "kablo", "kurtul", "patla", "yakalan", "hakli", "suphe", "laf", "bekle", "tepki", "kazan"]) for (const k of karlar) { const l = liste && liste.d[k] && liste.d[k][d] || []; for (const x of l) { if (nor !== karlar || !c) return; await coz(liste.t + x).catch(() => { }); } } }
/* sözü çalar; süresini saniye olarak döner, dosya yoksa 0 */
export function konus(kar, durum, no) {
  const d = liste && liste.d[kar] && liste.d[kar][durum], u = d && d[no] && liste.t + d[no]; if (!u || !c || !ayar.konus || c.state !== "running") return 0; sus(kar); const o = calan[kar] = { bit: c.currentTime + 6 };
  const oyna = b => { if (calan[kar] !== o) return; const s = c.createBufferSource(), a = c.createAnalyser(); a.fftSize = 512; s.buffer = b; s.connect(a).connect(kn); s.start(); o.s = s; o.a = a; o.v = new Uint8Array(a.fftSize); o.bit = c.currentTime + b.duration; s.onended = () => { if (calan[kar] === o) delete calan[kar]; }; }; if (kayit[u]) { oyna(kayit[u]); return kayit[u].duration; } coz(u).then(oyna).catch(() => { delete calan[kar]; }); return 2.2;
}
export function sus(kar) { for (const k in calan) if (!kar || k === kar) { const o = calan[k]; delete calan[k]; try { o.s && o.s.stop(); } catch (e) { } } }
/* o hayvanın ağzı şu an ne kadar açık olmalı (0…1) */
export function agiz(kar) { const o = calan[kar]; if (!o || !o.a) return 0; o.a.getByteTimeDomainData(o.v); let t = 0; for (let i = 0; i < o.v.length; i++) { const x = (o.v[i] - 128) / 128; t += x * x; } return Math.min(1, Math.max(0, Math.sqrt(t / o.v.length) * 5.2 - .06)); }
