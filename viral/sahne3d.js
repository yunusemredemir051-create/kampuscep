/* VİRAL — büyük ekranın 3B sahnesi.
   Ölçü birimi viral.css'teki --b ile aynıdır: ekranın ortası (0,0), 16:9 alan 100 x 56,25 birim.
   Kamera yukarıda durur ama merceği kaydırılmıştır; z=0 düzlemi ekrana birebir oturur, böylece HTML yazılar 3B nesnelere hizalanır. */
import * as T from "./three.js";
import { HARF } from "./harf.js";
import { CARK } from "./oyun.js";
import { yol } from "./ortak.js";

const RENK = { sari: "#FFC21A", mavi: "#1A4DFF", kirmizi: "#D9281C", yesil: "#007A4D", siyah: "#1C1B22", pembe: "#FF7BA0", krem: "#FFF6E6" };
const D = 150, KY = 26, ZEMIN = -17;
const yum = t => t < 0 ? 0 : t > 1 ? 1 : t * t * (3 - 2 * t), zip = t => { if (t <= 0) return 0; if (t >= 1) return 1; const s = 1.6; t -= 1; return t * t * ((s + 1) * t + s) + 1; };

export class Sahne3D {
  constructor(kok) {
    const R = this.R = new T.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
    this.c = R.domElement; this.c.className = "g3"; this.c.setAttribute("aria-hidden", "true"); kok.prepend(this.c); this.kok = kok;
    R.toneMapping = T.NeutralToneMapping; R.toneMappingExposure = 1; R.shadowMap.enabled = true; R.shadowMap.type = T.PCFSoftShadowMap;
    const S = this.S = new T.Scene(), c = this.cam = new T.PerspectiveCamera(20, 1, 60, 420); c.position.set(0, KY, D);
    S.environment = this.oda(); S.environmentIntensity = .75;
    const g = this.gunes = new T.DirectionalLight(0xffffff, 2.5); g.position.set(-34, 70, 62); g.castShadow = true; g.shadow.mapSize.set(2048, 2048); g.shadow.radius = 7; g.shadow.bias = -.0005; g.shadow.normalBias = .05;
    const k = g.shadow.camera; k.left = -66; k.right = 66; k.top = 50; k.bottom = -46; k.near = 10; k.far = 220; S.add(g, new T.HemisphereLight(0xffffff, 0x999999, .5));
    this.fon = new T.Mesh(new T.PlaneGeometry(1, 1), new T.MeshBasicMaterial({ toneMapped: false, depthWrite: false, depthTest: false })); this.fon.renderOrder = -9; this.fon.frustumCulled = false; this.fon.position.z = -200; S.add(this.fon);
    this.yer = new T.Mesh(new T.PlaneGeometry(700, 400), new T.ShadowMaterial({ opacity: .28 })); this.yer.rotation.x = -Math.PI / 2; this.yer.position.y = ZEMIN; this.yer.receiveShadow = true; S.add(this.yer);
    this.doku = {}; this.tx = new T.TextureLoader(); this.t0 = performance.now(); this.kare = 0; this.kalite = 1.5;
    this.boy(); this.ro = new ResizeObserver(() => this.boy()); this.ro.observe(kok); this.renk("sari");
    const f = t => { if (this.bitti) return; this.id = requestAnimationFrame(f); if (document.hidden) return; this.ciz(t); }; this.id = requestAnimationFrame(f);
    this.c.addEventListener("webglcontextlost", ev => { ev.preventDefault(); this.kapat(); });
  }
  /* Yansımalar için basit bir stüdyo: açık tavan ve iki yan ışık */
  oda() {
    const s = new T.Scene(), m = (r, k) => new T.MeshBasicMaterial({ color: new T.Color(r).multiplyScalar(k), side: T.DoubleSide }), b = (w, h, d, x, y, z, a) => { const q = new T.Mesh(new T.BoxGeometry(w, h, d), a); q.position.set(x, y, z); s.add(q); };
    s.add(new T.Mesh(new T.BoxGeometry(40, 30, 40), new T.MeshBasicMaterial({ color: 0x8a8a90, side: T.BackSide }))); b(16, .5, 10, 0, 14, 4, m("#ffffff", 9)); b(.5, 14, 8, -18, 3, 6, m("#ffffff", 6)); b(.5, 10, 6, 18, 2, 2, m("#fff0dd", 5)); b(24, 4, .5, 0, 2, 19, m("#ffffff", 2.2));
    const p = new T.PMREMGenerator(this.R), t = p.fromScene(s, .03).texture; p.dispose(); return t;
  }
  boy() {
    const w = this.kok.clientWidth, h = this.kok.clientHeight; if (!w || !h) return; const b = Math.min(w / 100, h / 56.25), hw = w / b / 2, hh = h / b / 2, n = 60 / D;
    this.R.setPixelRatio(Math.min(devicePixelRatio || 1, this.kalite, Math.sqrt(2.6e6 / (w * h)))); this.R.setSize(w, h, false);
    this.cam.projectionMatrix.makePerspective(-hw * n, hw * n, (hh - KY) * n, (-hh - KY) * n, 60, 420); this.cam.projectionMatrixInverse.copy(this.cam.projectionMatrix).invert();
    const k = (D + 200) / D; this.fon.scale.set(hw * 2 * k, hh * 2 * k, 1); this.fon.position.y = KY - KY * k; this.hw = hw; this.hh = hh;
  }
  renk(ad) {
    if (this.rk === ad) return; this.rk = ad; const c = document.createElement("canvas"); c.width = 512; c.height = 288; const x = c.getContext("2d"), r = new T.Color(RENK[ad]), ton = k => "#" + r.clone().lerp(new T.Color(k > 0 ? "#ffffff" : "#000000"), Math.abs(k)).getHexString(), krem = ad === "krem";
    x.fillStyle = ton(krem ? 0 : -.05); x.fillRect(0, 0, 512, 288); let g = x.createRadialGradient(280, 120, 10, 280, 130, 330); g.addColorStop(0, ton(ad === "siyah" ? .09 : krem ? .3 : .055)); g.addColorStop(1, ton(krem ? -.06 : -.16)); x.fillStyle = g; x.fillRect(0, 0, 512, 288);
    const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; const e = this.fon.material.map; this.fon.material.map = t; this.fon.material.needsUpdate = true; e && e.dispose(); this.yer.material.opacity = ad === "siyah" ? .55 : krem || ad === "sari" ? .24 : .34;
  }
  /* Sahne değiştir. Aynı anahtar gelirse sahne olduğu gibi kalır */
  kur(anahtar, f) {
    if (this.anahtar === anahtar) return this.api; const e = this.G; this.anahtar = anahtar; this.api = null; this.her = null;
    if (e) { const z = this.zaman(); this.giden && this.at(this.giden.g); this.giden = { g: e, z }; }
    const G = this.G = new T.Group(); this.S.add(G); this.bas = this.zaman(); if (f) this.api = f(G) || null; return this.api;
  }
  at(g) { this.S.remove(g); g.traverse(o => { o.geometry && !o.geometry.ortak && o.geometry.dispose(); if (o.material && !o.material.ortak) { const m = o.material; m.map && !m.map.ortak && m.map.dispose(); m.dispose(); } }); }
  zaman() { return (performance.now() - this.t0) / 1000; }
  ciz(simdi) {
    const z = this.zaman(); if (this.giden) { const k = (z - this.giden.z) / .32; this.giden.g.position.y = -60 * k * k; if (k >= 1) { this.at(this.giden.g); this.giden = null; } }
    this.her && this.her(z - this.bas, z); this.R.render(this.S, this.cam);
    /* Yavaş bilgisayarda çözünürlüğü, sonra gölgeyi düşür */
    if (this.once) { const d = simdi - this.once; if (d < 400) this.ort = this.ort ? this.ort * .95 + d * .05 : d; } this.once = simdi; if (++this.kare % 90 === 0 && this.kare > 100 && !this.sabit) { if (this.ort > 30 && this.kalite > .6) { this.kalite = this.kalite > 1 ? 1 : this.kalite > .8 ? .75 : .55; this.ort = 0; this.boy(); } else if (this.ort > 45 && this.R.shadowMap.enabled) { this.gunes.castShadow = false; this.R.shadowMap.enabled = false; this.S.traverse(o => { if (o.material) o.material.needsUpdate = true; }); this.ort = 0; } }
  }
  kapat() { if (this.bitti) return; this.bitti = true; cancelAnimationFrame(this.id); this.ro.disconnect(); this.c.remove(); this.R.dispose(); this.kapandi && this.kapandi(); }

  /* ---- Parçalar ---- */
  mal(r, o = {}) { return new T.MeshStandardMaterial({ color: r, roughness: .34, metalness: 0, ...o }); }
  mesh(g, m, golge = 1) { const x = new T.Mesh(g, m); x.castShadow = !!golge; x.receiveShadow = !!golge; return x; }
  yuv(w, h, r) { const s = new T.Shape(), x = -w / 2, y = -h / 2; s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.absarc(x + w - r, y + r, r, -Math.PI / 2, 0); s.lineTo(x + w, y + h - r); s.absarc(x + w - r, y + h - r, r, 0, Math.PI / 2); s.lineTo(x + r, y + h); s.absarc(x + r, y + h - r, r, Math.PI / 2, Math.PI); s.lineTo(x, y + r); s.absarc(x + r, y + r, r, Math.PI, Math.PI * 1.5); return s; }
  levha(w, h, d, r, m, b = .3) { const g = new T.ExtrudeGeometry(this.yuv(w - 2 * b, h - 2 * b, Math.max(.01, r - b)), { depth: d - 2 * b, bevelSize: b, bevelThickness: b, bevelSegments: 4, curveSegments: 14 }); g.translate(0, 0, -d / 2 + b); return this.mesh(g, m); }
  yuzey(w, h, r, harita) { const g = new T.ShapeGeometry(this.yuv(w, h, r), 14), p = g.attributes.position, u = g.attributes.uv; for (let i = 0; i < p.count; i++) u.setXY(i, p.getX(i) / w + .5, p.getY(i) / h + .5); return new T.Mesh(g, new T.MeshBasicMaterial({ map: harita, toneMapped: false })); }
  resim(p) { if (this.doku[p]) return this.doku[p]; const t = this.doku[p] = this.tx.load(yol(p)); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; t.ortak = true; return t; }
  tuval(w, h, f) { const c = document.createElement("canvas"); c.width = w; c.height = h; f(c.getContext("2d"), w, h); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; return t; }
  sekil(ad, olcek = 1) { const p = new T.ShapePath(), k = HARF[ad].k, s = v => v * olcek; let c; for (const q of k) { if (q[0] === "M") { p.moveTo(s(q[1]), s(q[2])); } else if (q[0] === "L") p.lineTo(s(q[1]), s(q[2])); else if (q[0] === "Q") p.quadraticCurveTo(s(q[1]), s(q[2]), s(q[3]), s(q[4])); else p.bezierCurveTo(s(q[1]), s(q[2]), s(q[3]), s(q[4]), s(q[5]), s(q[6])); } return p.toShapes(false); }
  harf(ad, boy, d, m) { const b = d * .07, g = new T.ExtrudeGeometry(this.sekil(ad, boy), { depth: d - 2 * b, bevelSize: b, bevelThickness: b, bevelSegments: 3, curveSegments: 10 }); g.translate(0, 0, -d / 2 + b); return this.mesh(g, m); }
  logo(boy, d, m, m2) { const G = new T.Group(), x0 = -.045 * boy; let x = 0; for (const h of "VIRAL") { const q = this.harf(h, boy, d, m); q.position.x = x; if (h === "I") { const s = new T.Shape(), a = boy * .13; s.moveTo(-a * .85, -a); s.lineTo(a * 1.1, 0); s.lineTo(-a * .85, a); s.closePath(); const g = new T.ExtrudeGeometry(s, { depth: d * .86, bevelSize: d * .07, bevelThickness: d * .07, bevelSegments: 3 }); g.translate(0, 0, -d * .43); const u = this.mesh(g, m2); u.position.set(x + HARF.I.g * boy / 2, boy * .87, 0); G.userData.ucgen = u; G.add(u); } G.add(q); x += HARF[h].g * boy + x0; } G.userData.en = x - x0; G.children.forEach(c => { c.position.x -= (x - x0) / 2; }); return G; }
  telefon(harita, w = 13.5) { const h = w * 16 / 9 + .2, G = new T.Group(); G.add(this.levha(w + .9, h + .9, 1.7, 2.2, this.mal("#2b2d36", { metalness: .85, roughness: .28 }), .32)); const y = this.yuzey(w, h, 1.8, harita); y.position.z = .87; G.add(y); const a = this.mesh(new T.PlaneGeometry(1, 1), new T.MeshBasicMaterial({ color: 0x000000 }), 0); a.geometry.dispose(); a.geometry = new T.ShapeGeometry(this.yuv(3.4, .95, .47), 8); a.position.set(0, h / 2 - 1.1, .9); G.add(a); G.userData = { h: h + .9, yuzey: y }; return G; }
  disk(harita, r, renk = "#FFF6E6") { const G = new T.Group(), g = new T.CylinderGeometry(r, r, r * .22, 56); g.rotateX(Math.PI / 2); G.add(this.mesh(g, this.mal(renk, { roughness: .25 }))); const c = new T.CircleGeometry(r * .93, 56); const y = new T.Mesh(c, new T.MeshBasicMaterial({ map: harita, toneMapped: false })); y.position.z = r * .115; G.add(y); return G; }
  kalpG(b) { const s = new T.Shape(); s.moveTo(0, -b); s.bezierCurveTo(-b * 1.7, b * .15, -b * .95, b * 1.45, 0, b * .62); s.bezierCurveTo(b * .95, b * 1.45, b * 1.7, b * .15, 0, -b); const g = new T.ExtrudeGeometry(s, { depth: b * .5, bevelSize: b * .16, bevelThickness: b * .16, bevelSegments: 4, curveSegments: 14 }); g.translate(0, 0, -b * .25); return g; }
  avatar(k) { return this.resim("avatar/" + (/^[ab]\d\d$/.test(k && k.av) ? k.av : "a01") + ".webp"); }

  /* ---- Sahneler ---- */
  bos(ad = "bos") { return this.kur(ad); }
  lobi() { return this.kur("lobi", G => { const L = this.logo(15.5, 4, this.mal("#17161a", { roughness: .22 }), this.mal("#E32A1E", { roughness: .22 })); L.position.set(-46 + L.userData.en / 2, 10.5, 0); G.add(L); this.yer.visible = false; const u = L.userData.ucgen; this.her = t => { L.children.forEach((c, i) => { const k = zip((t - .1 - i * .09) / .7); c.scale.setScalar(Math.max(.001, k)); }); L.rotation.y = .20 * Math.sin(t * .7); L.rotation.x = -.05 + .04 * Math.sin(t * .9); const d = (t % 7) / 1.3; u.rotation.y = d < 1 ? yum(d) * Math.PI * 2 : 0; }; }); }
  sayi(n, x = 27, boy = 44) { return this.kur("sayi" + n, G => { const h = this.harf(String(n), boy, 11, this.mal("#FFC21A", { roughness: .22 })); h.geometry.center(); const y = ZEMIN + boy * .35 + .8; G.add(h); this.yer.visible = true; this.her = t => { const k = zip(t / .8); h.position.set(x, y + (1 - Math.min(1, t / .45)) * 46, -4); h.rotation.y = -.42 + (1 - k) * 3 + .13 * Math.sin(t * .9); }; }); }
  geriSay(ses) { return this.kur("gerisay" + this.zaman(), G => { this.yer.visible = true; const r = ["#FFC21A", "#FFF6E6", "#E32A1E"].map((c, i) => { const h = this.harf(String(3 - i), 46, 12, this.mal(c, { roughness: .2 })); h.geometry.center(); h.position.y = 1; G.add(h); return h; }); this.her = t => r.forEach((h, i) => { const u = t - i; h.visible = u >= 0 && u < 1; h.scale.setScalar(.6 + .4 * zip(u / .35) + u * .12); h.rotation.y = (1 - yum(u / .4)) * -1.4; h.position.z = u > .8 ? (u - .8) * 200 : 0; }); }); }
  /* Üç telefon. kapak: [{g}|{yazi,renk}] */
  telefonlar(ad, kapak, { olcek = 1, x = 0, hepsi } = {}) {
    return this.kur("tel" + ad, G => {
      this.yer.visible = true; G.scale.setScalar(olcek); G.position.set(x, ZEMIN * (1 - olcek), 0); const A = kapak.map((s, i) => {
        const h = s.g ? this.resim("gorsel/" + s.g + ".webp") : this.tuval(360, 640, (c, w, e) => { c.fillStyle = s.renk; c.fillRect(0, 0, w, e); c.fillStyle = "#FFF6E6"; c.font = "900 330px Archivo"; c.textAlign = "center"; c.fillText("ABC"[i], w / 2, e / 2 + 120); });
        const P = new T.Group(), t = this.telefon(h), kaide = this.mesh(new T.CylinderGeometry(9.4, 9.4, 1, 64), this.mal("#FFF6E6", { roughness: .4 })); kaide.geometry.translate(0, .5, 0); if (s.p) { const l = this.disk(this.tuval(256, 256, c => { c.fillStyle = "#FFF6E6"; c.fillRect(0, 0, 256, 256); c.translate(56, 56); c.scale(6, 6); c.fillStyle = "#17161a"; LG[s.p](c); }), 4.2); l.position.set(0, 3, 2.6); t.add(l); P.userData.l = l; }
        P.add(kaide); P.add(t); P.position.set((i - 1) * 25 * 1.066, ZEMIN, -10); G.add(P); return { P, t, kaide, y: 1.6, hy: 1.6, gel: hepsi ? .15 + i * .18 : 1e9, i, d: 0 };
      });
      let son = 0; this.her = (t, z) => { const dt = Math.min(.05, z - son); son = z; for (const o of A) { const k = zip((t - o.gel) / .75); o.P.visible = t > o.gel; o.y += (o.hy - o.y) * Math.min(1, dt * 3.2); o.kaide.scale.y = Math.max(.6, o.y); o.t.position.y = o.y + .2 + o.t.userData.h / 2 + (1 - Math.min(1, (t - o.gel) / .5)) * 40; o.d += ((o.don || 0) - o.d) * Math.min(1, dt * 3); o.t.rotation.y = (1 - o.i) * .26 + (1 - k) * 2.6 + .05 * Math.sin(t * .8 + o.i * 2) + o.d; o.t.scale.setScalar(1); o.P.position.z += (-10 + (o.on || 0) - o.P.position.z) * Math.min(1, dt * 3); } };
      return { ac: i => { A[i].gel = Math.min(A[i].gel, this.zaman() - this.bas); }, yukselt: (i, h) => { A[i].hy = h; }, kazan: i => { A.forEach((o, j) => { o.on = j === i ? 3 : -6; o.kaide.material.color.set(j === i ? "#FFC21A" : "#9aa7d8"); }); A[i].don = Math.PI * 2; }, y: i => A[i].y };
    });
  }
  /* Kart kaydırma gösterimi */
  kaydirma(x = 27) {
    return this.kur("kaydirma", G => { this.yer.visible = true; const yz = this.tuval(270, 480, (c, w, h) => { c.fillStyle = "#17161a"; c.fillRect(0, 0, w, h); }), t = this.telefon(yz, 18); t.position.set(x, ZEMIN + t.userData.h / 2 + .4, -2); t.rotation.y = -.22; G.add(t);
      const kart = (r, s) => { const m = this.tuval(300, 420, (c, w, h) => { c.fillStyle = "#FFF6E6"; c.fillRect(0, 0, w, h); c.fillStyle = "#17161a"; [[40, 150, 220], [40, 190, 180], [40, 230, 200]].forEach(([a, b, e]) => c.fillRect(a, b, e, 22)); c.fillStyle = r; c.font = "900 54px Archivo"; c.textAlign = s > 0 ? "left" : "right"; c.fillText(s > 0 ? "İzle" : "Geç", s > 0 ? 30 : w - 30, 76); }), G2 = new T.Group(); G2.add(this.levha(14.4, 20.4, .8, 1.5, this.mal("#FFF6E6"), .2)); const y = this.yuzey(14, 20, 1.3, m); y.position.z = .42; G2.add(y); return G2; };
      const K = [kart("#007A4D", 1), kart("#D9281C", -1)]; K.forEach(k => t.add(k)); this.her = z => K.forEach((k, i) => { const u = ((z + i * 1.7) % 3.4) / 3.4, s = i ? -1 : 1, a = yum((u - .5) / .3); k.position.set(s * 14 * a, -1 - a * 2, 1.7 + (u < .5 ? 1 : .6) + a * 5); k.rotation.z = -s * .42 * a; k.rotation.y = s * .3 * a; k.scale.setScalar(u < .06 ? Math.max(.01, u / .06) : u > .92 ? Math.max(.01, (1 - u) / .08) : 1); }); });
  }
  yazma(x = 27) { return this.kur("yazma", G => { this.yer.visible = true; const c = document.createElement("canvas"); c.width = 360; c.height = 640; const q = c.getContext("2d"), m = new T.CanvasTexture(c); m.colorSpace = T.SRGBColorSpace; const t = this.telefon(m, 18); t.position.set(x, ZEMIN + t.userData.h / 2 + .4, -2); G.add(t); const Y = "Üçüncü gün makarna bana cevap verdi."; let o = -1; this.her = z => { t.rotation.y = -.26 + .08 * Math.sin(z * .8); const n = Math.min(Y.length, Math.floor((z % 7) * 9)), im = Math.floor(z * 2) % 2, a = n * 2 + im; if (a === o) return; o = a; q.fillStyle = "#17161a"; q.fillRect(0, 0, 360, 640); q.fillStyle = "#FFF6E6"; q.font = "900 46px Archivo"; const s = []; let l = ""; for (const w of (Y.slice(0, n) + (im ? "|" : "")).split(" ")) { if (q.measureText(l + w).width > 300) { s.push(l); l = ""; } l += w + " "; } s.push(l); s.forEach((e, i) => q.fillText(e, 32, 230 + i * 54)); q.fillStyle = "#FFC21A"; q.fillRect(32, 540, 296, 62); q.fillStyle = "#17161a"; q.font = "900 28px Archivo"; q.textAlign = "center"; q.fillText("Yayınla", 180, 581); q.textAlign = "left"; m.needsUpdate = true; }; }); }
  cark(ad, x = -23, olcek = 1) {
    return this.kur("cark" + ad, G => {
      this.yer.visible = true; const n = CARK.length, a = Math.PI * 2 / n, rk = ["#FFC21A", "#17161a", "#FFF6E6", "#E32A1E", "#FFC21A", "#17161a", "#FFF6E6", "#E32A1E"], R = 18.6;
      const m = this.tuval(1024, 1024, c => { c.translate(512, 512); CARK.forEach((d, i) => { c.save(); c.rotate(i * a - Math.PI / 2); c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, 512, -a / 2, a / 2); c.closePath(); c.fillStyle = rk[i]; c.fill(); c.fillStyle = i % 2 ? "#FFF6E6" : "#17161a"; c.translate(345, 0); c.rotate(Math.PI / 2); c.textAlign = "center"; c.font = `900 ${d.ad.length > 4 ? 56 : 84}px Archivo`; c.fillText(d.ad, 0, 24); c.restore(); }); });
      const K = new T.Group(), W = new T.Group(); K.scale.setScalar(olcek); K.position.set(x, ZEMIN + (R + 3.6) * olcek, 0); K.rotation.y = x < 0 ? .3 : -.3; const jant = new T.CylinderGeometry(R + 1.3, R + 1.3, 3.4, 96); jant.rotateX(Math.PI / 2); W.add(this.mesh(jant, this.mal("#17161a", { metalness: .5, roughness: .3 }))); const y = new T.Mesh(new T.CircleGeometry(R, 96), new T.MeshStandardMaterial({ map: m, roughness: .45 })); y.position.z = 1.75; y.receiveShadow = true; W.add(y);
      const pim = new T.CylinderGeometry(.42, .42, 1.6, 14); pim.rotateX(Math.PI / 2); for (let i = 0; i < n * 2; i++) { const p = this.mesh(pim, this.mal("#FFF6E6", { metalness: .3, roughness: .2 })); const q = Math.PI / 2 + a / 4 + i * a / 2; p.position.set(Math.cos(q) * (R + .4), Math.sin(q) * (R + .4), 2.3); W.add(p); }
      const gob = new T.CylinderGeometry(3.2, 3.6, 2.4, 40); gob.rotateX(Math.PI / 2); const gm = this.mesh(gob, this.mal("#17161a", { metalness: .5, roughness: .25 })); gm.position.z = 2.6; W.add(gm); const uc = new T.Shape(); uc.moveTo(-1, -1.5); uc.lineTo(1.7, 0); uc.lineTo(-1, 1.5); uc.closePath(); const um = this.mesh(new T.ExtrudeGeometry(uc, { depth: .4, bevelSize: .1, bevelThickness: .1 }), this.mal("#FFC21A")); um.position.z = 3.8; W.add(um); K.add(W);
      const ig = new T.Shape(); ig.moveTo(-1.7, 0); ig.lineTo(1.7, 0); ig.lineTo(0, -5.2); ig.closePath(); const I = new T.Group(), im = this.mesh(new T.ExtrudeGeometry(ig, { depth: 1, bevelSize: .2, bevelThickness: .2 }), this.mal("#FFF6E6", { roughness: .25 })); I.add(im); I.position.set(0, R + 3.6, 2.6); K.add(I); const ay = this.mesh(new T.CylinderGeometry(4, 10, 3.4, 48), this.mal("#17161a", { roughness: .35 })); ay.position.set(0, -R - 2.1, -2); K.add(ay); G.add(K);
      let b = null; const hiz = { v: .25 }; let ac = 0, onceki = 0; this.her = (t, z) => { const dt = Math.min(.05, z - onceki); onceki = z; if (b) { const k = Math.min(1, (z - b.t) / b.s), e = 1 - Math.pow(1 - k, 3.6); const y = b.a + (b.h - b.a) * e; const dil = Math.floor(y / (a / 2)) !== Math.floor(ac / (a / 2)); ac = y; if (dil) { I.rotation.z = -.5; b.tik && b.tik(); } } else ac += hiz.v * dt; I.rotation.z *= 1 - Math.min(1, dt * 12); W.rotation.z = -ac; K.position.y = ZEMIN + (R + 3.6) * olcek + (1 - zip(t / .7)) * 50; };
      return { cevir: (i, sap, s, tik) => { const tur = Math.PI * 2, hedef = tur * 7 + ((-(i * a) + sap) % tur + tur) % tur; b = { a: ac % tur, h: hedef, t: this.zaman(), s, tik }; } };
    });
  }
  kartlar(olcek = 1, x = 0) {
    return this.kur("kartlar" + olcek, G => { this.yer.visible = true; G.scale.setScalar(olcek); G.position.set(x, ZEMIN * (1 - olcek), 0);
      const A = [["#D9281C", "#FFF6E6", c => { c.arc(0, 0, 8, 0, 7); c.moveTo(-5.6, -5.6); c.lineTo(5.6, 5.6); }], ["#FFC21A", "#17161a", c => { c.moveTo(-9, 0); c.lineTo(5, 0); c.moveTo(-1, -6); c.lineTo(5, 0); c.lineTo(-1, 6); c.moveTo(9, -8); c.lineTo(9, 8); }], ["#1A4DFF", "#FFF6E6", c => { c.moveTo(0, -9); c.lineTo(8, -6); c.lineTo(8, 0); c.bezierCurveTo(8, 5, 4, 8, 0, 9.5); c.bezierCurveTo(-4, 8, -8, 5, -8, 0); c.lineTo(-8, -6); c.closePath(); }]].map(([r, y, f], i) => { const K = new T.Group(); K.add(this.levha(17, 23, 1.3, 2, this.mal(r, { roughness: .3 }), .3)); const m = this.tuval(420, 580, (c, w, h) => { c.fillStyle = r; c.fillRect(0, 0, w, h); c.translate(w / 2, h / 2); c.scale(15, 15); c.strokeStyle = y; c.lineWidth = 2.1; c.lineCap = c.lineJoin = "round"; c.beginPath(); f(c); c.stroke(); }), q = this.yuzey(16.3, 22.3, 1.7, m); q.position.z = .67; K.add(q); const s = q.clone(); s.position.z = -.67; s.rotation.y = Math.PI; K.add(s); K.position.x = (i - 1) * 27; G.add(K); return K; });
      this.her = t => A.forEach((k, i) => { const g = zip((t - .1 - i * .2) / .8), d = ((t + i * 2.2) % 9) / 1.1; k.position.y = ZEMIN + 18.5 + (1 - g) * 45 + .8 * Math.sin(t * 1.1 + i); k.rotation.y = (1 - i) * .24 + (d < 1 ? yum(d) * Math.PI * 2 : 0); k.rotation.z = (i - 1) * -.04; }); });
  }
  yayin(ad, kisiler, olcek = 1, x = 0) {
    return this.kur("yayin" + ad, G => { this.yer.visible = false; G.scale.setScalar(olcek); G.position.x = x; const n = 90, kg = this.kalpG(1.25), rk = ["#E32A1E", "#1A4DFF", "#FFF6E6"], D3 = kisiler.map((k, i) => { const d = this.disk(this.avatar(k), 9.5, rk[i]); d.position.set((i - 1) * 33.3, 5.5, 0); G.add(d); return { d, v: 0 }; });
      const I = kisiler.map((_, i) => { const m = new T.InstancedMesh(kg, this.mal(rk[i], { roughness: .25 }), n); m.castShadow = false; m.frustumCulled = false; G.add(m); return { m, p: Array.from({ length: n }, () => ({ o: 0 })), s: 0 }; }), O = new T.Object3D(); let son = 0;
      this.her = (t, z) => { const dt = Math.min(.05, z - son); son = z; D3.forEach((o, i) => { const g = zip((t - i * .15) / .7); o.v *= 1 - Math.min(1, dt * 6); o.d.scale.setScalar(Math.max(.001, g * (1 + o.v * .14))); o.d.rotation.y = .28 * Math.sin(t * .9 + i * 2); o.d.rotation.x = .1 * Math.sin(t * .7 + i); }); I.forEach(({ m, p }) => { p.forEach((q, j) => { if (q.o > 0) { q.o -= dt; q.y += q.vy * dt; q.a += dt * q.va; O.position.set(q.x + Math.sin(q.a) * 1.6, q.y, q.z); O.rotation.set(0, q.a * 1.3, Math.sin(q.a) * .25); O.scale.setScalar(q.b * Math.min(1, q.o * 1.6)); } else O.scale.setScalar(.0001); O.updateMatrix(); m.setMatrixAt(j, O.matrix); }); m.instanceMatrix.needsUpdate = true; }); };
      return { kalp: (i, k) => { const q = I[i]; if (!q) return; D3[i].v = 1; for (let j = 0; j < k; j++) { const p = q.p[q.s++ % n]; Object.assign(p, { o: 2.6, x: (i - 1) * 33.3 + (Math.random() - .5) * 25, y: -31 - Math.random() * 7, z: -14 + Math.random() * 10, vy: 15 + Math.random() * 16, a: Math.random() * 6, va: 1.5 + Math.random() * 2, b: .6 + Math.random() * 1 }); } } };
    });
  }
  podyum(kisiler) {
    return this.kur("podyum", G => { this.yer.visible = true; const H = [17, 11.5, 7], X = [0, -24, 24], r = ["#17161a", "#1A4DFF", "#D9281C"], A = kisiler.map((k, i) => { const B = this.levha(21, H[i], 15, 1, this.mal(r[i], { roughness: .3 }), .4); const d = this.disk(this.avatar(k), i ? 6.6 : 8.4, i ? "#FFF6E6" : "#FFC21A"), P = new T.Group(); P.position.x = X[i]; P.add(B); P.add(d); if (!i) { const s = new T.Shape(); s.moveTo(-4, 0); s.lineTo(-4.8, 4.6); s.lineTo(-2.2, 2.4); s.lineTo(0, 5.8); s.lineTo(2.2, 2.4); s.lineTo(4.8, 4.6); s.lineTo(4, 0); s.closePath(); const t = this.mesh(new T.ExtrudeGeometry(s, { depth: 1, bevelSize: .25, bevelThickness: .25 }), this.mal("#FFB000", { metalness: .75, roughness: .22 })); t.geometry.translate(0, 0, -.5); P.userData.t = t; P.add(t); } P.visible = false; G.add(P); return { P, B, d, h: H[i], b: 1e9, i }; });
      this.her = (t, z) => A.forEach(o => { const u = z - o.b; if (u < 0) return; o.P.visible = true; const k = yum(u / .7); o.B.position.y = ZEMIN + o.h / 2 - (1 - k) * (o.h + 6); const R = o.i ? 6.6 : 8.4, g = zip((u - .45) / .7); o.d.visible = u > .45; o.d.position.y = ZEMIN + o.h + R + .4 + (1 - g) * 34; o.d.rotation.y = (1 - g) * 6 + .22 * Math.sin(z * 1.1 + o.i); const c = o.P.userData.t; if (c) { const q = zip((u - 1.3) / .6); c.visible = u > 1.3; c.position.y = o.d.position.y + R - .6 + (1 - q) * 22; c.rotation.y = o.d.rotation.y + (1 - q) * 5; } });
      return { gel: i => { if (A[i]) A[i].b = this.zaman(); } };
    });
  }
}
/* Platform işaretleri (24'lük ızgara) */
const yolCiz = d => c => { c.fill(new Path2D(d)); };
const LG = {
  tt: yolCiz("M16.6 2h-3.4v13.5a2.7 2.7 0 11-2.7-2.7c.3 0 .5 0 .8.1V9.4a6.2 6.2 0 105.3 6.1V8.7a7.6 7.6 0 004.4 1.4V6.7a4.4 4.4 0 01-4.4-4.7z"),
  yt: c => { c.fillStyle = "#E32A1E"; c.fill(new Path2D("M22.5 7.2a2.7 2.7 0 00-1.900-1.900C18.900 4.800 12 4.800 12 4.800s-6.900 0-8.600.5a2.700 2.700 0 00-1.900 1.900A28 28 0 001 12a28 28 0 00.5 4.800 2.700 2.700 0 001.900 1.900c1.700.5 8.600.5 8.600.5s6.900 0 8.600-.5a2.700 2.700 0 001.900-1.900A28 28 0 0023 12a28 28 0 00-.5-4.800z")); c.fillStyle = "#FFF6E6"; c.fill(new Path2D("M9.8 15V9l5.200 3z")); },
  ig: c => { c.strokeStyle = "#C9307E"; c.lineWidth = 2.4; c.beginPath(); c.roundRect(3.5, 3.5, 17, 17, 5); c.stroke(); c.beginPath(); c.arc(12, 12, 4, 0, 7); c.stroke(); c.fillStyle = "#C9307E"; c.beginPath(); c.arc(17, 7, 1.3, 0, 7); c.fill(); }
};
