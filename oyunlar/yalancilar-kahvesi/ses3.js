/* Yalancılar Kahvesi sesleri. Müzik, efekt, kahvehane uğultusu ve konuşmalar ses/ klasöründeki dosyalardır; dosyası olmayan küçük tıklamalar tarayıcıda üretilir.
   Ağız hareketi ses/agiz.json'daki harf zamanlarından gelir (tasarim/3b/oyun/agiz.py). Konuşma, efekt ve müzik ayrı ayrı kapatılabilir. */
const A = "kc-yalanci-ses", YOL = "/yunusemredemir051-create/kampuscep/onizleme-109/oyunlar/yalancilar-kahvesi/ses/"; let ayar = { konus: 1, efekt: 1, muzik: 1 }; try { ayar = { ...ayar, ...JSON.parse(localStorage.getItem(A) || "{}") }; } catch (e) { }
let c = null, ana, suzgec, ef, mz, kn, gur, gerG = 0, tkZ = 0, tkN = 0, susturB = 0; const muz = {};
export const sesAyar = () => ({ ...ayar }); export function sesDegis(k) { ayar[k] = ayar[k] ? 0 : 1; try { localStorage.setItem(A, JSON.stringify(ayar)); } catch (e) { } if (c) { ef.gain.value = ayar.efekt; mz.gain.value = ayar.muzik * .8; kn.gain.value = ayar.konus; muzikBak(); } return ayar[k]; }
export function sesAc() {
  if (c) { if (c.state === "suspended") c.resume(); muzikBak(); return; } const X = window.AudioContext || window.webkitAudioContext; if (!X) return; c = new X(); const k = c.createDynamicsCompressor(); k.threshold.value = -14; k.ratio.value = 5; suzgec = c.createBiquadFilter(); suzgec.type = "lowpass"; suzgec.frequency.value = 20000; ana = c.createGain(); ana.connect(suzgec).connect(k).connect(c.destination); [ef, mz, kn] = [ayar.efekt, ayar.muzik * .8, ayar.konus].map(v => { const g = c.createGain(); g.gain.value = v; g.connect(ana); return g; });
  gur = c.createBuffer(1, c.sampleRate, c.sampleRate); const d = gur.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; for (const a in DOSYA) if (a !== "ortam") coz(YOL + "ef-" + a + ".mp3?v=10434").catch(() => { });
  for (const [a, g] of [["sakin", 1], ["gerilim", 0], ["kazan", 0]]) { const e = new Audio(); e.preload = a === "sakin" ? "auto" : "none"; e.src = YOL + "muz-" + a + ".mp3?v=10434"; e.loop = a !== "kazan"; const v = c.createGain(); v.gain.value = g; try { c.createMediaElementSource(e).connect(v).connect(mz); } catch (h) { continue; } muz[a] = { e, v, h: g }; }
  coz(YOL + "ef-ortam.mp3?v=10434").then(b => { const s = c.createBufferSource(), g = c.createGain(); s.buffer = b; s.loop = true; g.gain.value = .5; s.connect(g).connect(ef); s.start(); }).catch(() => { }); setInterval(saat, 60); muzikBak();
}
const suz = (t, f, q = 1) => { const b = c.createBiquadFilter(); b.type = t; b.frequency.value = f; b.Q.value = q; return b; }, R = (a, b) => a + Math.random() * (b - a);
function hisirti(z, sure, f, q, g, tur = "bandpass", f2) { const s = c.createBufferSource(), b = suz(tur, f, q), v = c.createGain(); s.buffer = gur; s.loop = true; if (f2) b.frequency.exponentialRampToValueAtTime(f2, z + sure); v.gain.setValueAtTime(0, z); v.gain.linearRampToValueAtTime(g, z + Math.min(.012, sure * .2)); v.gain.exponentialRampToValueAtTime(.0006, z + sure); s.connect(b).connect(v).connect(ef); s.start(z, Math.random() * .9); s.stop(z + sure + .03); }
function tin(z, f, sure, g, tur = "sine", f2) { const o = c.createOscillator(), v = c.createGain(); o.type = tur; o.frequency.setValueAtTime(f, z); if (f2) o.frequency.exponentialRampToValueAtTime(f2, z + sure); v.gain.setValueAtTime(0, z); v.gain.linearRampToValueAtTime(g, z + .004); v.gain.exponentialRampToValueAtTime(.0006, z + sure); o.connect(v).connect(ef); o.start(z); o.stop(z + sure + .03); }
/* dosyalı efektler: ses düzeyi ve hız oynaması */
const DOSYA = { patla: [1.25, 0], moloz: [.8, .04], kart: [.6, .12], karistir: [.65, .03], vur: [1, .05], tut: [.7, .05], kes: [.95, .04], tiktak: [.5, .02], altin: [.75, .04], domates: [1, .08], yumurta: [.95, .06], gul: [.7, .04], firlat: [.7, .1], alkis: [.7, .02], kedi: [.45, .05], ortam: [.5, 0] };
const E = { tik: z => hisirti(z, .03, 3200, 2, .07), ac: z => { hisirti(z, .12, 1800, .8, .22, "bandpass", 4200); }, koy: z => { tin(z + .42, 150, .16, .4, "sine", 80); hisirti(z + .42, .06, 700, .8, .25, "lowpass"); }, saat: z => hisirti(z, .025, 2100, 3, .16),
  kurtul: z => [523, 659, 784, 1047].forEach((f, i) => tin(z + i * .075, f, .45, .06, "triangle")), dogruK: z => { tin(z, 880, .3, .05, "triangle"); tin(z + .05, 1320, .3, .035, "triangle"); }, yanlis: z => { tin(z, 196, .5, .16, "triangle", 98); hisirti(z, .3, 300, .8, .25, "lowpass"); }, dogru: z => [523, 659, 784].forEach((f, i) => tin(z + i * .07, f, .36, .055, "triangle")), sira: z => [587, 880].forEach((f, i) => tin(z + i * .10, f, .4, .06, "triangle")),
  don: z => hisirti(z, .5, 700, 1.2, .16, "bandpass", 2600), kivilcim: z => { for (let i = 0; i < 7; i++) hisirti(z + R(0, .3), .014, R(3800, 7000), 3, .16); } };
export function cal(ad, g = 1) {
  if (!c || !ayar.efekt || c.state !== "running") return; const d = DOSYA[ad], b = d && kayit[YOL + "ef-" + ad + ".mp3?v=10434"]; if (b) { const s = c.createBufferSource(), v = c.createGain(); s.buffer = b; s.playbackRate.value = 1 + R(-d[1], d[1]); v.gain.value = d[0] * g; s.connect(v).connect(ef); s.start(); } else if (E[ad]) E[ad](c.currentTime + .005);
  if (ad === "patla") { const z = c.currentTime; tin(z, 58, 1.5, .9, "sine", 24); setTimeout(() => cal("moloz"), 420); }
}
/* patlamadan hemen önceki tam sessizlik: her şey bir anda kesilir */
export function sessizlik(ms) { if (!c) return; const z = c.currentTime; susturB = performance.now() + ms; ana.gain.cancelScheduledValues(z); ana.gain.setTargetAtTime(0, z, .012); ana.gain.setValueAtTime(1, z + ms / 1000); }
/* patlamadan sonra kulak çınlaması: sesler boğulur, ince bir ton söner. g: kendi elinde 1, uzakta daha az */
export function cinla(g) { if (!c) return; const z = c.currentTime, s = 1.4 + g * 2.6; suzgec.frequency.cancelScheduledValues(z); suzgec.frequency.setValueAtTime(20000 - g * 19300, z + .28); suzgec.frequency.exponentialRampToValueAtTime(20000, z + .28 + s); if (ayar.efekt) { tin(z + .2, 3900, s, .035 * g + .008); tin(z + .2, 4120, s * .8, .018 * g); } }
/* 0 sakin · .5 itiraz ve kablo seçimi · 1 kablo kesiliyor · "kazan" bitiş */
let mod = "sakin"; export function gerilim(g) { gerG = g; if (mod !== "kazan") muzikBak(); }
export function muzik(m) { mod = m; if (m === "kazan" && muz.kazan) { try { muz.kazan.e.currentTime = 0; } catch (e) { } } muzikBak(); }
function muzikBak() {
  if (!c) return; const z = c.currentTime, h = mod === "kazan" ? { sakin: 0, gerilim: 0, kazan: 1 } : { sakin: gerG > .45 ? 0 : gerG > .3 ? .5 : .75, gerilim: gerG > .8 ? 1.15 : gerG > .45 ? .85 : 0, kazan: 0 };
  for (const a in muz) { const m = muz[a]; m.v.gain.setTargetAtTime(h[a], z, h[a] ? .35 : .22); clearTimeout(m.t); if (h[a] && ayar.muzik && !document.hidden) { if (m.e.paused) m.e.play().catch(() => { }); } else if (!m.e.paused) m.t = setTimeout(() => m.e.pause(), 1300); }
}
document.addEventListener("visibilitychange", () => { if (!c) return; if (document.hidden) { for (const a in muz) muz[a].e.pause(); c.suspend(); } else { c.resume(); muzikBak(); } });
function saat() { if (!c || c.state !== "running" || gerG <= .52 || performance.now() < susturB) { tkN = 0; tkZ = c ? c.currentTime : 0; return; } const z = c.currentTime, hiz = gerG > .8 ? Math.max(.085, .30 - tkN * .02) : .56; if (z + .06 > tkZ) { tkZ = Math.max(z, tkZ) + hiz; tkN++; cal("tiktak", gerG > .8 ? 1.5 : .9); if (gerG > .8 && tkN % 2) tin(z, 54, .16, .4, "sine", 38); } }
/* ---- konuşma dosyaları ---- */
let liste = null, agizlar = null; const kayit = {}, calan = {}; let nor = null;
function coz(u) { return kayit[u] ? Promise.resolve(kayit[u]) : fetch(u).then(r => { if (!r.ok) throw 0; return r.arrayBuffer(); }).then(b => c.decodeAudioData(b)).then(b => kayit[u] = b); }
export async function konusYukle(t) { try { const r = await fetch(t + "liste.json?v=30434"); if (r.ok) liste = { t, d: await r.json() }; fetch(t + "agiz.json?v=20434").then(r => r.ok ? r.json() : null).then(j => { agizlar = j; }).catch(() => { }); } catch (e) { } }
/* masadaki hayvanların sözleri sırayla, arka planda indirilir: replik gecikmeden başlar */
export async function hazirla(karlar) { nor = karlar; for (const d of ["say", "yalanci", "at", "blof", "kablo", "kurtul", "patla", "yakalan", "hakli", "yut", "suphe", "laf", "bekle", "tepki", "kazan"]) for (const k of karlar) { const l = liste && liste.d[k] && liste.d[k][d] || []; for (const x of l) { if (nor !== karlar || !c) return; await coz(liste.t + x).catch(() => { }); } } }
/* sözü çalar; süresini saniye olarak döner, dosya yoksa 0. basla(dizi): ses gerçekten çalmaya başladığı an o sözün ağız dizisiyle çağrılır, söz kesilirse null ile */
export function konus(kar, durum, no, basla, yon = 0) {
  const d = liste && liste.d[kar] && liste.d[kar][durum], u = d && d[no] && liste.t + d[no]; if (!u || !c || !ayar.konus || c.state !== "running") return 0; sus(); const o = calan[kar] = { basla };
  const oyna = b => { if (calan[kar] !== o) return; const s = c.createBufferSource(), a = c.createAnalyser(); a.fftSize = 512; s.buffer = b; if (c.createStereoPanner) { const p = c.createStereoPanner(); p.pan.value = yon; s.connect(a).connect(p).connect(kn); } else s.connect(a).connect(kn); s.start(); const dz = agizlar && agizlar[d[no].replace(".mp3", "")]; if (dz && basla) { o.dizi = 1; basla(dz); } o.s = s; o.a = a; o.v = new Uint8Array(a.fftSize); s.onended = () => { if (calan[kar] === o) delete calan[kar]; }; }; if (kayit[u]) { oyna(kayit[u]); return kayit[u].duration; } coz(u).then(oyna).catch(() => { delete calan[kar]; }); return 2.2;
}
export function sus(kar) { for (const k in calan) if (!kar || k === kar) { const o = calan[k]; delete calan[k]; if (o.dizi) o.basla(null); try { o.s && o.s.stop(); } catch (e) { } } }
export const konusuyor = () => { for (const k in calan) return k; return ""; };
/* ağız dizisi olmayan sözde ağzın açıklığı (0…1) */
export function agiz(kar) { const o = calan[kar]; if (!o || !o.a || o.dizi) return 0; o.a.getByteTimeDomainData(o.v); let t = 0; for (let i = 0; i < o.v.length; i++) { const x = (o.v[i] - 128) / 128; t += x * x; } return Math.min(1, Math.max(0, Math.sqrt(t / o.v.length) * 5.2 - .06)); }
