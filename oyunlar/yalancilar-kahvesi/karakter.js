/* Oturan karakterin hareketi. Hazır animasyon yoktur: el hedefleri, baş, bakış ve yüz ifadeleri yumuşak yaylarla hedefe gider;
   kollar iki kemikli ters kinematikle çözülür. Bu yüzden hareketler birbirine karışır ve hiçbir geçiş zıplamaz.
   Karakter uzayı: +z öne (masaya) bakar, y yukarı, +x karakterin soluna düşer. */
import { GLTFLoader, MeshoptDecoder, Vector3, Quaternion, Matrix4, MeshStandardMaterial, Group, MathUtils } from "/yunusemredemir051-create/kampuscep/onizleme-107/oyunlar/uc/three.js?v=12000";
const V = (x, y, z) => new Vector3(x, y, z), Q = () => new Quaternion(), k = MathUtils.clamp, YUK = V(0, 1, 0);
const yukle = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder), PARMAK = ["Thumb", "Index", "Middle", "Ring", "Pinky"];
export const MALZEME = (() => {                                 // pürüzlülük köşe renginin saydamlık kanalında taşınır: tek malzeme, tek çizim
  const m = new MeshStandardMaterial({ vertexColors: true, roughness: 1, envMapIntensity: 0.55 });
  m.onBeforeCompile = s => { s.fragmentShader = s.fragmentShader.replace("#include <roughnessmap_fragment>", "float roughnessFactor = vColor.a;").replace("#include <color_fragment>", "diffuseColor.rgb *= vColor.rgb;").replace("#include <opaque_fragment>", "diffuseColor.a = 1.0;\n#include <opaque_fragment>"); }; return m;
})();
/* kritik sönümlü yay: hız korunur, hedef değişse de hareket kırılmaz */
class Yay { constructor(v, s) { this.x = v; this.h = v; this.v = 0; this.s = s; } adim(dt) { const w = 2 / this.s, a = w * dt, e = 1 / (1 + a + 0.48 * a * a + 0.235 * a * a * a), f = this.x - this.h, t = (this.v + w * f) * dt; this.v = (this.v - w * t) * e; this.x = this.h + (f + t) * e; return this.x; } }
class Yay3 { constructor(v, s) { this.a = [new Yay(v.x, s), new Yay(v.y, s), new Yay(v.z, s)]; this.x = v.clone(); } hedef(v, s) { ["x", "y", "z"].forEach((e, i) => { this.a[i].h = v[e]; if (s) this.a[i].s = s; }); } adim(dt) { return this.x.set(this.a[0].adim(dt), this.a[1].adim(dt), this.a[2].adim(dt)); } }
/* el biçimleri: parmak kıvrımı [baş, işaret, orta, yüzük, serçe] 0 açık … 1 yumruk */
export const EL = { rahat: [.25, .28, .34, .40, .46], masa: [.05, .10, .12, .16, .20], kart: [.55, .50, .62, .70, .78], tut: [.62, .52, .72, .88, .98], yumruk: [.75, 1, 1, 1, 1], isaret: [.7, .02, .95, 1, 1], acik: [-.1, -.05, -.05, -.02, 0], fincan: [.60, .50, .62, .85, .35] };

export async function karakterYukle(ad, taban) { const g = await yukle.loadAsync(taban + ad + ".glb"); return new Karakter(ad, g.scene); }
export class Karakter {
  constructor(ad, sahne) {
    this.ad = ad; this.kok = new Group(); this.kok.add(sahne); this.m = sahne; this.b = {}; this.ag = {};
    sahne.updateMatrixWorld(true);
    sahne.traverse(o => { if (o.isBone) this.b[o.name] = o; if (o.isMesh) { const n = (o.name + " " + (o.parent && o.parent.name)).match(/yuz|kafa|beden/); if (n) this.ag[n[0]] = o; o.material = MALZEME; o.frustumCulled = false; o.castShadow = !n || n[0] !== "yuz"; o.receiveShadow = true; } });
    const b = this.b, d = this.d = {}, p = n => b[n].getWorldPosition(V()); for (const n in b) d[n] = { p: p(n), q: b[n].getWorldQuaternion(Q()), l: b[n].quaternion.clone(), y: b[n].position.clone() };
    this.kol = {}; for (const s of ["Left", "Right"]) {
      const A = p(s + "Arm"), D = p(s + "ForeArm"), E = p(s + "Hand"), O = p(s + "HandMiddle1"), I = p(s + "HandIndex1"), C = p(s + "HandPinky1"), f = O.clone().sub(E).normalize(), yan = I.clone().sub(C).normalize(), n = yan.clone().cross(f).normalize().multiplyScalar(s === "Left" ? -1 : 1);  // n: avuç içi yönü
      const K = { a: A.distanceTo(D), b: D.distanceTo(E), d1: D.clone().sub(A).normalize(), d2: E.clone().sub(D).normalize(), B: this.taban(f, n), par: [], avuc: O.clone().sub(E).length() };
      PARMAK.forEach((P, i) => { for (let j = 1; j < 4; j++) { const ad = s + "Hand" + P + j, u = b[s + "Hand" + P + (j + 1)], yon = j < 3 ? p(s + "Hand" + P + (j + 1)).sub(p(ad)).normalize() : K.par[K.par.length - 1].yon, ek = i ? n.clone().cross(yon).normalize().negate() : f.clone().multiplyScalar(s === "Left" ? 1 : -1).add(n.clone().multiplyScalar(-.35 * (s === "Left" ? 1 : -1))).normalize(); K.par.push({ ad, i, j, yon, ek: ek.applyQuaternion(d[ad].q.clone().invert()) }); } });
      this.kol[s] = K;
    }
    this.boy = d.Head.p.y - d.Hips.p.y; this.goz = d.LeftEye.p.clone().add(d.RightEye.p).multiplyScalar(.5);
    const e = s => V(s * .20, .775, .40); this.L = { p: new Yay3(e(1), .16), f: new Yay3(V(-.25, -.05, 1), .14), n: new Yay3(V(0, -1, 0), .14), k: EL.masa.map(x => new Yay(x, .10)), dir: new Yay(.35, .2) }; this.R = { p: new Yay3(e(-1), .16), f: new Yay3(V(.25, -.05, 1), .14), n: new Yay3(V(0, -1, 0), .14), k: EL.masa.map(x => new Yay(x, .10)), dir: new Yay(.35, .2) };
    this.y = { egil: new Yay(.05, .28), yan: new Yay(0, .30), don: new Yay(0, .30), cok: new Yay(0, .35), by: new Yay(0, .17), bp: new Yay(0, .17), br: new Yay(0, .22), omuz: new Yay(0, .2) };
    this.bak = new Yay3(V(0, 1.0, 1.0), .15); this.goz_ = new Yay3(V(0, 1, 1), .045); this.mf = {}; this.t = Math.random() * 50; this.kirpZ = 2; this.kirp = 0; this.konus = 0; this.canli = true; this.titre = 0; this.gul = 0; this.ziplaG = Math.random() * 6;
    const yz = this.ag.yuz; this.mi = yz && yz.morphTargetDictionary || {}; this.ifade("sakin"); this.otur();
  }
  taban(f, n) { const y = n.clone().cross(f).normalize(), nn = f.clone().cross(y).normalize(); return Q().setFromRotationMatrix(new Matrix4().makeBasis(y, nn, f.clone().normalize())); }
  /* kalça sandalyeye, bacaklar öne; iskeletin kendi ölçüsüne göre */
  otur() { const h = this.d.Hips.p; this.m.position.set(0, .455 + .115 - h.y, .035 - h.z); this.m.updateMatrixWorld(true); this.kaly = .57; }
  /* bir kemiği karakter uzayında verilen dönüşe getirir */
  kur(ad, q) { const b = this.b[ad], u = this.dq[b.parent.name] || Q(); this.dq[ad] = q; b.quaternion.copy(u.clone().invert().multiply(q)); }
  yonelt(ad, d0, d1, bur) { const q = Q().setFromUnitVectors(d0, d1).multiply(this.d[ad].q); if (bur) q.premultiply(Q().setFromAxisAngle(d1, bur)); this.kur(ad, q); }
  elGit(s, p, o = {}) { const e = s === "L" ? this.L : this.R; e.p.hedef(p, o.s); if (o.f) e.f.hedef(o.f, o.s && o.s * .8); if (o.n) e.n.hedef(o.n, o.s && o.s * .8); if (o.k) (Array.isArray(o.k) ? o.k : EL[o.k]).forEach((x, i) => { e.k[i].h = x; }); if (o.dir != null) e.dir.h = o.dir; }
  dinlen(s) {                                                   // eller masada, hafifçe değişen duruş
    if (s !== "R") this.elGit("L", V(.17 + Math.random() * .05, .772, .40 + Math.random() * .04), { f: V(-.55, -.02, .9), n: V(0, -1, .05), k: "masa", dir: .35, s: .2 }); if (s !== "L") this.elGit("R", V(-.17 - Math.random() * .05, .772, .40 + Math.random() * .04), { f: V(.55, -.02, .9), n: V(0, -1, .05), k: "masa", dir: .35, s: .2 });
  }
  kartTut(var_) { if (var_) this.elGit("L", V(.075, .90, .315), { f: V(-.35, .72, .55), n: V(-.25, .25, -.95), k: "kart", dir: .55, s: .2 }); else this.dinlen("L"); }
  bakis(p, s) { this.bak.hedef(p, s || .15); this.goz_.hedef(p); this.ozel = 1.2; }
  ifade(ad, g = 1) { this.if = Object.fromEntries(Object.entries({ sakin: {}, gulum: { gul: .55, kis: .15 }, kahkaha: { gul: .95, agiz: .75, kis: .55, acik: 0 }, supheli: { kis: .55, kasSag: .75, buz: .18 }, kizgin: { kizgin: .9, eks: .3, kis: .2 }, saskin: { acik: .9, agiz: .45, uzgun: .3 }, korku: { uzgun: 1, acik: .45, buz: .25 }, eksi: { eks: 1, kis: .9, kizgin: .4, kirp: .35 }, ferah: { gul: .5, kirp: .75 }, uzgun: { uzgun: .9 }, kurnaz: { gul: .4, kasSol: .8, kis: .3 }, bayil: { kirp: 1, agiz: .28, uzgun: .2 } }[ad] || {}).map(([a, b]) => [a, b * g])); }
  guncelle(dt, uzak) {
    dt = Math.min(dt, .05); const t = this.t += dt, Y = this.y, b = this.b, d = this.d; for (const n in Y) Y[n].adim(dt); const nef = Math.sin(t * 1.55) * (this.canli ? 1 : .35), M = this.dq = { "": Q() };
    // boşta: arada duruş değiştirir, etrafa bakar
    if (this.canli && (this.ziplaG -= dt) < 0) { this.ziplaG = 3 + Math.random() * 5; if (!this.mesgul) { Y.yan.h = (Math.random() - .5) * .10; Y.don.h = (Math.random() - .5) * .12; Y.br.h = (Math.random() - .5) * .12; } }
    const gl = this.gul > 0 ? (this.gul -= dt, Math.sin(t * 21) * Math.min(1, this.gul * 2)) : 0, ti = this.titre > 0 ? (this.titre -= dt, Math.sin(t * 47) * .5 + Math.sin(t * 61) * .5) * Math.min(1, this.titre * 3) : 0;
    const eg = Y.egil.x + gl * .018 + Y.cok.x, ek = (x, y, z) => Q().setFromAxisAngle(V(1, 0, 0), x).premultiply(Q().setFromAxisAngle(V(0, 0, 1), z)).premultiply(Q().setFromAxisAngle(YUK, y));
    const kq = ek(eg * .25, Y.don.x * .2, Y.yan.x * .3), oq = ek(eg * .65 + nef * .006, Y.don.x * .6, Y.yan.x * .7 + ti * .02), uq = ek(eg + nef * .012, Y.don.x, Y.yan.x + ti * .03);
    this.kur("Hips", kq.clone().multiply(d.Hips.q)); this.kur("Spine", oq.clone().multiply(d.Spine.q)); this.kur("Spine1", uq.clone().multiply(d.Spine1.q)); this.kur("Spine2", uq.clone().multiply(d.Spine2.q));
    for (const s of ["Left", "Right"]) { const y = s === "Left" ? 1 : -1, d1 = d[s + "Leg"].p.clone().sub(d[s + "UpLeg"].p).normalize(), d2 = d[s + "Foot"].p.clone().sub(d[s + "Leg"].p).normalize(); if (b[s + "UpLeg"] && !uzak) { this.yonelt(s + "UpLeg", d1, V(y * .20, -.10, 1).normalize()); this.yonelt(s + "Leg", d2, V(y * .02, -1, -.10).normalize()); this.kur(s + "Foot", d[s + "Foot"].q.clone()); } }
    // baş: bakılan yöne, sınırlı
    this.m.updateMatrixWorld(true); const bas = this.kok.worldToLocal(b.Head.getWorldPosition(V())), h = this.bak.adim(dt).clone().sub(bas).sub(V(0, .09, 0)), hy = k(Math.atan2(h.x, h.z), -1.15, 1.15), hp = k(-Math.atan2(h.y, Math.hypot(h.x, h.z)), -.6, .75), dog = Math.sin(t * .7) * .018, cy = hy + Y.by.x + dog, cp = hp * .85 + Y.bp.x + nef * .006 + gl * .05 + Y.cok.x * .9, cr = Y.br.x + Math.sin(t * .43) * .015 + ti * .06;
    const nq = ek(cp * .4 + eg * .35, cy * .45 + Y.don.x * .4, cr * .4), bq = ek(cp, cy, cr); this.kur("Neck", nq.multiply(d.Neck.q)); this.kur("Head", bq.clone().multiply(d.Head.q));
    // gözler: başın ulaştığı yerden kalan farkı kapatır, küçük sıçramalar yapar
    if ((this.sak = (this.sak || 0) - dt) < 0) { this.sak = .5 + Math.random() * 1.8; this.sx = (Math.random() - .5) * .10; this.sy = (Math.random() - .5) * .05; }
    const g = this.goz_.adim(dt).clone().sub(bas).sub(V(0, .09, 0)).normalize().applyQuaternion(bq.clone().invert()), gy = k(Math.atan2(g.x, g.z) + (this.sx || 0) * .5, -.55, .55), gp = k(-Math.asin(k(g.y, -1, 1)) + (this.sy || 0), -.35, .35); for (const s of ["LeftEye", "RightEye"]) if (b[s]) this.kur(s, bq.clone().multiply(ek(gp, gy, 0)).multiply(d[s].q));
    // kollar
    for (const [s, E] of [["Left", this.L], ["Right", this.R]]) {
      const K = this.kol[s], y = s === "Left" ? 1 : -1, om = d[s + "Arm"].p.clone().sub(d[s + "Shoulder"].p).normalize(), o1 = om.clone().add(V(0, Y.omuz.x * .5, 0)).normalize().applyQuaternion(uq); this.yonelt(s + "Shoulder", om, o1); b[s + "Shoulder"].updateWorldMatrix(true, false); b[s + "Arm"].updateWorldMatrix(false, false);
      const A = this.kok.worldToLocal(b[s + "Arm"].getWorldPosition(V())), H = E.p.adim(dt).clone().add(V(0, nef * .0016, 0)); if (gl) H.y += gl * .006; if (ti) H.add(V(ti * .006, ti * .004, 0)); const v = H.clone().sub(A), L = k(v.length(), .12, (K.a + K.b) * .995), n = v.clone().normalize(), c = k((K.a * K.a + L * L - K.b * K.b) / (2 * K.a * L), -1, 1), asagi = V(y * (.45 + E.dir.adim(dt)), -1, -.55); asagi.sub(n.clone().multiplyScalar(asagi.dot(n))).normalize();
      const D = A.clone().add(n.clone().multiplyScalar(K.a * c)).add(asagi.multiplyScalar(K.a * Math.sqrt(1 - c * c))), W = A.clone().add(n.multiplyScalar(L)), f = E.f.adim(dt).clone().normalize(), av = E.n.adim(dt).clone().normalize(), hq = this.taban(f, av).multiply(K.B.clone().invert());
      this.yonelt(s + "Arm", K.d1, D.clone().sub(A).normalize()); const d2 = W.clone().sub(D).normalize(), q2 = Q().setFromUnitVectors(K.d2, d2), fark = hq.clone().multiply(q2.clone().invert()), bur = 2 * Math.atan2(V(fark.x, fark.y, fark.z).dot(d2), fark.w); this.yonelt(s + "ForeArm", K.d2, d2, Math.atan2(Math.sin(bur), Math.cos(bur)) * .5); this.kur(s + "Hand", hq.multiply(d[s + "Hand"].q));
      for (const P of K.par) { const a = E.k[P.i].x, u = P.i ? a * (P.j === 1 ? 1.25 : P.j === 2 ? 1.65 : 1.05) : a * (P.j === 1 ? .55 : .75); b[P.ad].quaternion.copy(d[P.ad].l).multiply(Q().setFromAxisAngle(P.ek, u)); } for (const x of E.k) x.adim(dt);
    }
    // yüz
    if ((this.kirpZ -= dt) < 0 && this.canli) { this.kirpZ = 1.6 + Math.random() * 3.6; this.kirp = 1; } if (this.kirp > 0) this.kirp = Math.max(0, this.kirp - dt / .15); const kr = this.kirp > 0 ? Math.sin(Math.PI * this.kirp) : 0; if (this.konus > 0) this.konus -= dt; const kn = this.konus > 0 ? .28 + .30 * Math.sin(t * 17) + .18 * Math.sin(t * 29 + 1) : 0, yz = this.ag.yuz;
    if (yz && yz.morphTargetInfluences) for (const n in this.mi) { let h = this.if[n] || 0; if (n === "agiz") h = Math.max(h, kn); if (n === "kirp") h = Math.max(h, kr); const m = this.mf[n] = this.mf[n] || new Yay(0, .075); m.h = h; if (n === "kirp" && kr) m.x = Math.max(m.x, kr); yz.morphTargetInfluences[this.mi[n]] = k(m.adim(dt), 0, 1.15); }
    this.m.updateMatrixWorld(true);
  }
  elYeri(s, h) { return this.b[(s === "L" ? "Left" : "Right") + "HandMiddle1"].getWorldPosition(h || V()); }
  basYeri(h) { return this.b.Head.getWorldPosition(h || V()); }
}
