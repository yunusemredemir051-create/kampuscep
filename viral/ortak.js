/* VİRAL — ekran, telefon ve sunucunun ortak parçaları */
import { binli } from "./oyun.js";
export { binli };
export const e = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const taban = new URL("./", import.meta.url || document.baseURI);
/* Deneme paketinde görseller sayfanın içindedir (window.__VIRAL_VARLIK) */
export const yol = p => (window.__VIRAL_VARLIK && window.__VIRAL_VARLIK[p]) || new URL(p.startsWith("avatar/") ? "../gorseller/" + p : p, taban).href;
export const av = (o, c = "") => `<img class="av ${c}" src="${yol("avatar/" + (/^[ab]\d\d$/.test(o && o.av) ? o.av : "a01") + ".webp")}" alt="">`;
export const LOGO = `<span class="logo" role="img" aria-label="VİRAL"><b>V</b><b class="i">I</b><b>R</b><b>A</b><b>L</b></span>`;
/* Tek çizgi seti: 24'lük ızgara, 2.2 kalınlık */
const C = (d, dolu) => `<svg class="ik" viewBox="0 0 24 24" fill="${dolu ? "currentColor" : "none"}" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
export const IK = {
  ban: C('<circle cx="12" cy="12" r="9"/><path d="M5.8 5.8l12.4 12.4"/>'), cal: C('<path d="M4 12h13M12 6l6 6-6 6M20 4v16"/>'), kalkan: C('<path d="M12 3l8 3v6c0 5-3.6 7.8-8 9-4.400-1.200-8-4-8-9V6z"/>'),
  izle: C('<path d="M7 4l13 8-13 8z"/>', 1), gec: C('<path d="M6 6l12 12M18 6L6 18"/>'), kalp: C('<path d="M12 20.500C5 15.500 2.800 12 2.800 8.600 2.800 5.900 4.900 4 7.300 4c1.900 0 3.700 1.100 4.700 3 1-1.900 2.800-3 4.700-3 2.400 0 4.500 1.900 4.500 4.600 0 3.400-2.200 6.900-9.200 11.900z"/>', 1),
  ok: C('<path d="M5 12h14M13 6l6 6-6 6"/>'), sil: C('<path d="M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13"/>'), geri: C('<path d="M9 7L4 12l5 5M4 12h10a6 6 0 016 6"/>'), tamam: C('<path d="M4 12.500l5 5L20 6.500"/>'), ses: C('<path d="M4 9v6h4l5 4V5L8 9zM17 8.500a5 5 0 010 7M19.500 6a8.500 8.500 0 010 12"/>'), sessiz: C('<path d="M4 9v6h4l5 4V5L8 9zM17 9.500l5 5M22 9.500l-5 5"/>'), tam: C('<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>'),
  tt: '<svg class="ik" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16.600 2h-3.400v13.500a2.700 2.700 0 11-2.700-2.700c.3 0 .5 0 .8.100V9.400a6.200 6.200 0 105.300 6.100V8.700a7.600 7.600 0 004.400 1.400V6.700a4.400 4.400 0 01-4.400-4.700z"/></svg>',
  yt: '<svg class="ik" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M22.500 7.200a2.700 2.700 0 00-1.900-1.900C18.900 4.800 12 4.800 12 4.800s-6.900 0-8.600.5a2.700 2.700 0 00-1.900 1.900A28 28 0 001 12a28 28 0 00.5 4.800 2.700 2.700 0 001.900 1.900c1.700.5 8.600.5 8.600.5s6.900 0 8.600-.5a2.700 2.700 0 001.900-1.900A28 28 0 0023 12a28 28 0 00-.5-4.800zM9.800 15V9l5.200 3z"/></svg>',
  ig: C('<rect x="3.500" y="3.500" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17 7h.01"/>')
};
const az = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
/* Sayaç gibi dönen sayı */
export function sayDon(el, a, b, ms = 1400, gec = 0) {
  if (!el) return; if (az()) { el.textContent = binli(b); return; }
  const t0 = performance.now() + gec; el.textContent = binli(a);
  const f = t => { if (!el.isConnected) return; const k = Math.min(1, Math.max(0, (t - t0) / ms)), q = 1 - Math.pow(1 - k, 4); el.textContent = binli(a + (b - a) * q); if (k < 1) requestAnimationFrame(f); };
  requestAnimationFrame(f);
}
/* Konfeti ve uçan kalpler: tek tuval */
export class Tuval {
  constructor(kok) { this.c = document.createElement("canvas"); this.c.className = "tuval"; kok.append(this.c); this.x = this.c.getContext("2d"); this.p = []; this.son = 0; }
  boy() { const r = this.c.getBoundingClientRect(), k = Math.min(1.5, devicePixelRatio || 1); const w = this.c.offsetWidth || r.width, h = this.c.offsetHeight || r.height; if (this.c.width !== Math.round(w * k)) { this.c.width = Math.round(w * k); this.c.height = Math.round(h * k); } this.w = this.c.width; this.h = this.c.height; }
  don() { if (this.calis) return; this.calis = 1; this.son = performance.now(); const f = t => { const dt = Math.min(.05, (t - this.son) / 1000); this.son = t; this.ciz(dt); if (this.p.length && this.c.isConnected) requestAnimationFrame(f); else { this.calis = 0; this.x.clearRect(0, 0, this.w, this.h); } }; requestAnimationFrame(f); }
  konfeti(n = 180, renk = ["#FFC21A", "#1A4DFF", "#E32A1E", "#00A86B", "#FF5C8A", "#FFF6E6"]) {
    if (az()) return; this.boy(); const { w, h } = this;
    for (let i = 0; i < n; i++) { const sol = i % 2; this.p.push({ t: 0, x: sol ? 0 : w, y: h * .75, vx: (sol ? 1 : -1) * w * (.15 + Math.random() * .75), vy: -h * (.7 + Math.random() * 1.1), g: h * 1.3, a: Math.random() * 6, va: (Math.random() - .5) * 14, b: w * (.005 + Math.random() * .008), r: renk[i % renk.length], o: 4.5 }); }
    this.don();
  }
  kalp(x, n, renk) {
    if (az()) n = Math.min(n, 1); this.boy(); if (this.p.length > 420) n = Math.min(n, 2);
    for (let i = 0; i < n; i++) this.p.push({ t: 1, x: this.w * x + (Math.random() - .5) * this.w * .2, y: this.h * (1.02 + Math.random() * .12), vx: 0, vy: -this.h * (.35 + Math.random() * .35), g: 0, a: Math.random() * 6, va: 2 + Math.random() * 2, b: this.w * (.010 + Math.random() * .020), r: renk, o: 2.6 });
    this.don();
  }
  ciz(dt) {
    const x = this.x; x.clearRect(0, 0, this.w, this.h);
    this.p = this.p.filter(p => (p.o -= dt) > 0 && p.y < this.h * 1.3);
    for (const p of this.p) {
      p.vy += p.g * dt; p.vx *= 1 - dt * .8; p.x += p.vx * dt; p.y += p.vy * dt; p.a += p.va * dt;
      x.save(); x.globalAlpha = Math.min(1, p.o * 1.6); x.fillStyle = p.r;
      if (p.t) { x.translate(p.x + Math.sin(p.a) * p.b, p.y); const s = p.b / 10; x.scale(s, s); x.beginPath(); x.moveTo(0, 8); x.bezierCurveTo(-14, -2, -8, -13, 0, -6); x.bezierCurveTo(8, -13, 14, -2, 0, 8); x.fill(); }
      else { x.translate(p.x, p.y); x.rotate(p.a); x.scale(1, Math.cos(p.a * 1.7)); x.fillRect(-p.b, -p.b * .5, p.b * 2, p.b); }
      x.restore();
    }
  }
}
/* Sesler: dosya yok, tarayıcı üretir */
export class Ses {
  constructor() { this.acik = true; }
  hazirla() { if (!this.c) { try { this.c = new (window.AudioContext || window.webkitAudioContext)(); this.g = this.c.createGain(); this.g.gain.value = .5; const k = this.c.createDynamicsCompressor(); this.g.connect(k); k.connect(this.c.destination); } catch { return; } } if (this.c.state === "suspended") this.c.resume(); }
  sus(x) { this.acik = !x; if (this.g) this.g.gain.value = x ? 0 : .5; }
  ton(f, t = 0, s = .15, { tip = "triangle", v = .3, f2 } = {}) { if (!this.c || !this.acik) return; const z = this.c.currentTime + t, o = this.c.createOscillator(), g = this.c.createGain(); o.type = tip; o.frequency.setValueAtTime(f, z); if (f2) o.frequency.exponentialRampToValueAtTime(f2, z + s); g.gain.setValueAtTime(0.0001, z); g.gain.exponentialRampToValueAtTime(v, z + .008); g.gain.exponentialRampToValueAtTime(.0001, z + s); o.connect(g); g.connect(this.g); o.start(z); o.stop(z + s + .02); }
  hisir(t = 0, s = .2, { v = .2, f = 4000, q = 1, tip = "bandpass", f2 } = {}) { if (!this.c || !this.acik) return; const z = this.c.currentTime + t; if (!this.b) { this.b = this.c.createBuffer(1, this.c.sampleRate * 2, this.c.sampleRate); const d = this.b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; } const n = this.c.createBufferSource(), g = this.c.createGain(), k = this.c.createBiquadFilter(); n.buffer = this.b; k.type = tip; k.frequency.setValueAtTime(f, z); if (f2) k.frequency.exponentialRampToValueAtTime(f2, z + s); k.Q.value = q; g.gain.setValueAtTime(v, z); g.gain.exponentialRampToValueAtTime(.0001, z + s); n.connect(k); k.connect(g); g.connect(this.g); n.start(z, Math.random()); n.stop(z + s); }
  pat() { this.ton(520 + Math.random() * 300, 0, .1, { v: .22 }); }
  tik(son) { this.ton(son ? 1200 : 800, 0, .06, { tip: "square", v: .10 }); }
  gir() { this.hisir(0, .5, { f: 400, f2: 6000, v: .3 }); this.ton(98, .35, .5, { tip: "sawtooth", v: .22 }); this.ton(196, .35, .5, { tip: "sawtooth", v: .16 }); }
  vur() { this.ton(150, 0, .35, { tip: "sine", f2: 45, v: .8 }); this.hisir(0, .15, { v: .3, f: 1800 }); }
  iyi() { [523, 659, 784, 1047].forEach((f, i) => this.ton(f, i * .08, .35, { v: .25 })); }
  kotu() { [330, 311, 294, 220].forEach((f, i) => this.ton(f, i * .16, .3, { tip: "sawtooth", v: .13 })); }
  trampet(s = 2) { for (let t = 0, d = .09; t < s; t += d) { this.hisir(t, .06, { v: .06 + .2 * t / s, f: 1900, q: .7 }); d = .085 - .045 * t / s; } }
  zafer() { [[392, 0], [392, .15], [392, .3], [523, .45], [659, .8], [784, 1.15], [1047, 1.5]].forEach(([f, t], i) => { this.ton(f, t, i > 5 ? 1.4 : .32, { tip: "sawtooth", v: .16 }); this.ton(f / 2, t, i > 5 ? 1.4 : .32, { tip: "square", v: .08 }); }); for (let i = 0; i < 30; i++) this.hisir(1.5 + Math.random() * 1.8, .05, { v: .12, f: 1500 + Math.random() * 1500 }); }
  /* Cevap süresi boyunca dönen kısa döngü */
  ritim(ac) {
    clearInterval(this.rz); if (!ac) return; let n = 0; const bas = [55, 55, 82, 73, 55, 55, 98, 82];
    this.rz = setInterval(() => { const s = n % 16; if (s % 4 === 0) this.ton(130, 0, .16, { tip: "sine", f2: 45, v: .5 }); if (s % 4 === 2) this.hisir(0, .04, { v: .09, f: 8000, tip: "highpass" }); if (s % 8 === 4) this.hisir(0, .12, { v: .13, f: 1800 }); if (s % 2 === 0) this.ton(bas[s / 2] * 2, 0, .13, { tip: "sawtooth", v: .10 }); n++; }, 122);
  }
}
/* Ekran kapanmasın */
export async function uyanik() { try { const f = async () => { if (document.visibilityState === "visible") await navigator.wakeLock.request("screen"); }; await f(); document.addEventListener("visibilitychange", () => f().catch(() => {})); } catch {} }
