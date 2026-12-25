/* Koşucu öğrencinin hareketi: koşma, zıplama, kayma, sendeleme, düşme ve bekleme duruşları açı eğrileriyle üretilir ve birbirine karışarak geçer.
   Karakter uzayı: +z öne bakar, y yukarı, +x karakterin solu. Açılar [x, y, z] derece: +x öne eğilme / dizi bükme, −x bacağı ve kolu öne kaldırma. */
import { GLTFLoader, MeshoptDecoder, Vector3, Quaternion, Euler, Group, MathUtils, MeshStandardMaterial } from "/yunusemredemir051-create/kampuscep/onizleme-112/oyunlar/uc/three.js?v=20840";
const V = (x, y, z) => new Vector3(x, y, z), R = Math.PI / 180, k01 = x => Math.max(0, Math.min(1, x)), YON = ["Left", "Right"], PAR = ["Thumb", "Index", "Middle", "Ring", "Pinky"];
/* bir koşu çevrimi: [evre, kalça, diz, bilek] */
const DON = [[0, -30, 18, -4], [.10, -20, 38, -16], [.22, 2, 34, -14], [.34, 22, 16, 22], [.42, 20, 42, 26], [.54, -2, 98, 12], [.68, -44, 112, 0], [.82, -60, 78, -6], [.93, -46, 26, -8]];
function egri(f, j) {                                          // çevrimsel Catmull-Rom
  f = (f % 1 + 1) % 1; const n = DON.length; let i = n - 1; while (i && DON[i][0] > f) i--; const a = DON[(i + n - 1) % n], b = DON[i], c = DON[(i + 1) % n], d = DON[(i + 2) % n], u = (c[0] - b[0] + 1) % 1, t = (f - b[0]) / u, p = a[j], q = b[j], r = c[j], s = d[j];
  return .5 * (2 * q + (r - p) * t + (2 * p - 5 * q + 4 * r - s) * t * t + (3 * q - p - 3 * r + s) * t * t * t);
}
function kosma(f) {
  const o = {}, s = Math.sin(f * Math.PI * 2), c = Math.cos(f * Math.PI * 2);
  YON.forEach((y, i) => { const g = f + i * .5, k = i ? 1 : -1, sl = Math.cos((g + .02) * Math.PI * 2); o[y + "UpLeg"] = [egri(g, 1) - 8, 0, k * -2]; o[y + "Leg"] = [egri(g, 2), 0, 0]; o[y + "Foot"] = [egri(g, 3), 0, 0]; o[y + "ToeBase"] = [g % 1 > .26 && g % 1 < .44 ? -22 : 0, 0, 0]; o[y + "Arm"] = [12 - 46 * -sl * 1, k * -8 * sl, k * 7]; o[y + "ForeArm"] = [-92 - 16 * sl, k * 26, 0]; });
  o.Hips = [6, 9 * c, 3 * s]; o.Spine = [5, -6 * c, -2 * s]; o.Spine1 = [4, -8 * c, -2 * s]; o.Spine2 = [3, -7 * c, 0]; o.Neck = [-6, 6 * c, 0]; o.Head = [-8, 6 * c, 1.5 * s]; o.y = -.035 + .045 * Math.cos((f * 2 - .62) * Math.PI * 2); return o;
}
const DUR = {
  hava: { Hips: [8, 0, 0], Spine: [6, 0, 0], Spine1: [4, 4, 0], Spine2: [2, 4, 0], Neck: [-6, 0, 0], Head: [-8, 0, 0], LeftUpLeg: [-86, 0, 0], LeftLeg: [96, 0, 0], LeftFoot: [14, 0, 0], RightUpLeg: [14, 0, 0], RightLeg: [62, 0, 0], RightFoot: [30, 0, 0], LeftArm: [26, 0, 58], LeftForeArm: [-54, 0, 0], RightArm: [-62, 0, -44], RightForeArm: [-46, 0, 0], y: .03 },
  dusus: { Hips: [2, 0, 0], Spine: [4, 0, 0], Spine1: [2, 0, 0], Spine2: [0, 0, 0], Neck: [8, 0, 0], Head: [8, 0, 0], LeftUpLeg: [-38, 0, 4], LeftLeg: [46, 0, 0], LeftFoot: [18, 0, 0], RightUpLeg: [-14, 0, -4], RightLeg: [34, 0, 0], RightFoot: [22, 0, 0], LeftArm: [-8, 0, 82], LeftForeArm: [-30, 0, 0], RightArm: [-8, 0, -82], RightForeArm: [-30, 0, 0], y: .0 },
  kay: { Hips: [-62, 10, 0], Spine: [12, 0, 0], Spine1: [14, 0, 0], Spine2: [12, 0, 0], Neck: [18, 0, 0], Head: [16, 0, 0], LeftUpLeg: [-26, 0, 6], LeftLeg: [12, 0, 0], LeftFoot: [-6, 0, 0], RightUpLeg: [-66, 0, -10], RightLeg: [104, 0, 0], RightFoot: [10, 0, 0], LeftArm: [48, 0, 34], LeftForeArm: [-26, 0, 0], RightArm: [-34, 0, -40], RightForeArm: [-58, 0, 0], y: -.60 },
  dus: { Hips: [-78, 0, 0], Spine: [8, 0, 4], Spine1: [10, 0, 0], Spine2: [8, 0, 0], Neck: [14, 10, 0], Head: [12, 12, 6], LeftUpLeg: [-34, 0, 14], LeftLeg: [52, 0, 0], LeftFoot: [20, 0, 0], RightUpLeg: [-6, 0, -12], RightLeg: [22, 0, 0], RightFoot: [24, 0, 0], LeftArm: [30, 0, 66], LeftForeArm: [-28, 0, 0], RightArm: [24, 0, -72], RightForeArm: [-40, 0, 0], y: -.70 }
};
function bekleme(t) { const n = Math.sin(t * 1.9), m = Math.sin(t * .8); return { Hips: [0, 6 + 2 * m, 1.5 + m], Spine: [1 + n * .8, 0, -1.2], Spine1: [1 + n * .8, 0, -1], Spine2: [0, 0, 0], Neck: [0, 4 * m, 0], Head: [-2 + n, 6 * m, 2], LeftUpLeg: [-3, 4, 5 - m], LeftLeg: [5, 0, 0], LeftFoot: [-2, 10, -5], RightUpLeg: [-1, -4, -5 - m], RightLeg: [4, 0, 0], RightFoot: [-2, -14, 5], LeftArm: [8 + n, 0, 11], LeftForeArm: [-24 - n * 2, -20, 0], RightArm: [-22, 0, -16], RightForeArm: [-118 + n * 2, 14, 0], y: -.004 + n * .003 }; }
const SIRA = ["Hips", "Spine", "Spine1", "Spine2", "Neck", "Head", ...YON.flatMap(y => ["Shoulder", "Arm", "ForeArm", "Hand", "UpLeg", "Leg", "Foot", "ToeBase"].map(k => y + k))];

export class Kosucu {
  static async yukle(yol) { const g = await new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).loadAsync(yol); return new Kosucu(g.scene); }
  constructor(m) {
    this.kok = new Group(); this.ic = new Group(); this.kok.add(this.ic); this.ic.add(m); const b = this.b = {}, ag = this.ag = {}, mal = this.mal = new MeshStandardMaterial({ vertexColors: true, roughness: .72, metalness: 0 });
    mal.onBeforeCompile = s => { s.fragmentShader = s.fragmentShader.replace("#include <color_fragment>", "diffuseColor.rgb *= vColor.rgb;").replace("#include <opaque_fragment>", "diffuseColor.a = 1.0;\n#include <opaque_fragment>"); if (this.kabuk) this.kabuk(s); };
    m.updateMatrixWorld(true); m.traverse(o => { if (o.isBone) b[o.name] = o; if (o.isMesh) { const n = (o.name + " " + (o.parent && o.parent.name)).match(/yuz|kafa|beden|kuyruk|canta/); ag[n ? n[0] : o.name] = o; o.material = mal; o.frustumCulled = false; o.castShadow = !n || n[0] !== "yuz"; o.receiveShadow = false; } });
    const d = this.d = {}; for (const n in b) d[n] = { p: b[n].getWorldPosition(V()), q: b[n].getWorldQuaternion(new Quaternion()), l: b[n].quaternion.clone(), y: b[n].position.clone(), a: new Quaternion(), w: new Quaternion() };
    this.kokQ = b.Hips.parent.getWorldQuaternion(new Quaternion()); this.olcek = b.Hips.parent.getWorldScale(V()).y; this.hiza = {}; this.par = [];
    for (const y of YON) {
      this.hiza[y + "Arm"] = new Quaternion().setFromUnitVectors(d[y + "ForeArm"].p.clone().sub(d[y + "Arm"].p).normalize(), V(0, -1, 0)); const f = d[y + "HandMiddle1"].p.clone().sub(d[y + "Hand"].p).normalize(), yan = d[y + "HandIndex1"].p.clone().sub(d[y + "HandPinky1"].p).normalize(), n = yan.clone().cross(f).normalize().multiplyScalar(y === "Left" ? -1 : 1);
      PAR.forEach((p, i) => { for (let j = 1; j < 4; j++) { const ad = y + "Hand" + p + j; if (!b[ad]) continue; const u = d[y + "Hand" + p + (j + 1)], yn = (u ? u.p.clone().sub(d[ad].p) : f.clone()).normalize(), ek = (i ? n.clone().cross(yn).negate() : f.clone().multiplyScalar(y === "Left" ? 1 : -1)).normalize(); this.par.push({ ad, i, j, ek: ek.applyQuaternion(d[ad].q.clone().invert()) }); } });
    }
    for (const [n, k] of [["kuyruk", "Head"], ["canta", "Spine2"]]) if (ag[n]) { b[k].attach(ag[n]); ag[n].userData.q = ag[n].quaternion.clone(); }
    for (const p of this.par) b[p.ad].quaternion.copy(d[p.ad].l).multiply(new Quaternion().setFromAxisAngle(p.ek, (p.i ? .95 : .55) * (p.j === 1 ? .8 : 1.1)));
    b.Head.scale.setScalar(1.14); this.f = 0; this.w = { kos: 0, hava: 0, dusus: 0, kay: 0, dus: 0, bek: 1 }; this.yat = 0; this.kx = 0; this.kv = 0; this.ky = 0; this.kyv = 0; this.goz = 2; this.t = 0; this.e = new Euler(); this.q = new Quaternion(); this.boy = d.Head.p.y;
  }
  /* h: { mod: "bek"|"kos"|"hava"|"dusus"|"kay"|"dus", v: hız, yan: yana hız, dt } */
  adim(h) {
    const dt = h.dt, w = this.w, b = this.b, d = this.d; this.t += dt; this.f += dt * (1.18 + h.v * .058) * (h.mod === "bek" ? 0 : 1);
    let top = 0; for (const n in w) { const hiz = n === h.mod ? { hava: 16, kay: 18, dus: 12, kos: 13, dusus: 7, bek: 6 }[n] : 13; w[n] += ((n === h.mod ? 1 : 0) - w[n]) * (1 - Math.exp(-hiz * dt)); top += w[n]; }
    const P = [["kos", w.kos > .003 && kosma(this.f)], ["hava", DUR.hava], ["dusus", DUR.dusus], ["kay", DUR.kay], ["dus", DUR.dus], ["bek", w.bek > .003 && bekleme(this.t)]].filter(x => w[x[0]] > .003); let hy = 0; for (const [n, p] of P) hy += p.y * w[n] / top;
    this.yat += (h.yan * 1.5 - this.yat) * (1 - Math.exp(-14 * dt));
    for (const n of SIRA) {
      if (!b[n]) continue; let x = 0, y = 0, z = 0; for (const [a, p] of P) { const q = p[n]; if (q) { const g = w[a] / top; x += q[0] * g; y += q[1] * g; z += q[2] * g; } }
      if (n === "Hips") { z -= this.yat * .55; y += this.yat * 1.1; } else if (n === "Spine1") z -= this.yat * .25; else if (n === "Head") { z += this.yat * .5; y += h.bakY || 0; x += h.bakX || 0; }
      this.e.set(x * R, y * R, z * R, n.endsWith("ForeArm") ? "YXZ" : "ZXY"); const e = d[n], q = this.q.setFromEuler(this.e); if (this.hiza[n]) q.multiply(this.hiza[n]); const ata = b[n].parent, A = d[ata.name]; if (A) { e.a.copy(A.a).multiply(q); e.w.copy(e.a).multiply(e.q); b[n].quaternion.copy(A.w).invert().multiply(e.w); } else { e.a.copy(q); e.w.copy(q).multiply(e.q); b[n].quaternion.copy(this.kokQ).invert().multiply(e.w); }
    }
    const H = b.Hips, o = V(0, hy, 0).applyQuaternion(this.kokQ.clone().invert()).divideScalar(this.olcek); H.position.copy(d.Hips.y).add(o);
    // at kuyruğu ve çanta: gecikmeli sallanır
    const s2 = Math.sin(this.f * Math.PI * 4), hx = (h.mod === "bek" ? 4 + Math.sin(this.t * 1.7) * 3 : 26 + h.v * 1.2 + s2 * 13 - h.vy * 4), hz = -this.yat * 3 + (h.mod === "bek" ? 0 : Math.sin(this.f * Math.PI * 2) * 12); this.kv += ((hx - this.kx) * 190 - this.kv * 15) * dt; this.kx += this.kv * dt; this.kyv += ((hz - this.ky) * 170 - this.kyv * 13) * dt; this.ky += this.kyv * dt; this.kx = MathUtils.clamp(this.kx, -30, 88);
    if (this.ag.kuyruk) this.ag.kuyruk.quaternion.copy(this.ag.kuyruk.userData.q).multiply(this.q.setFromEuler(this.e.set(this.kx * R, 0, this.ky * R, "XYZ"))); if (this.ag.canta) this.ag.canta.quaternion.copy(this.ag.canta.userData.q).multiply(this.q.setFromEuler(this.e.set((this.kx - 38) * .10 * R, 0, this.ky * .16 * R, "XYZ")));
    const y = this.ag.yuz, m = y && y.morphTargetDictionary; if (m) { this.goz -= dt; if (this.goz < -.16) this.goz = 1.6 + Math.random() * 3; const k = this.goz < 0 ? Math.sin(k01(-this.goz / .16) * Math.PI) : 0, i = y.morphTargetInfluences, g = (a, v) => { if (m[a] != null) i[m[a]] = v; }; g("kirp", h.mod === "dus" ? .9 : k); g("gul", h.mod === "dus" ? 0 : .85); g("agiz", h.mod === "dus" ? .35 : h.mod === "bek" ? .06 : .16); g("uzgun", h.mod === "dus" ? 1 : 0); g("acik", h.mod === "hava" ? .6 : .1); }
  }
}
