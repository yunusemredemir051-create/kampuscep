/* Telefon düzeyi ("Düşük" ve "Orta"): ekran kartını yormayan parçalar.
   · etcDoku: ekran kartına sıkıştırılmış hâliyle giden kaplama (bellek 1/8); desteklemeyen cihazda webp
   · Iz: yüzdeki ve kıyafetteki kan ile yiyecek lekeleri tek dokuya yazılır; gölgelendiricide hesap yapılmaz
   · hafifKarakter: altı parça yerine tek ağ, tek atlas (15 bin ya da 8 bin üçgen)
   · ucuz: ağır malzemeyi hafifine çevirir · Toplu: aynı parçaları tek çizimde toplar · Golge: yumuşak sahte gölge · uzakMal, birlestir: salondaki insanlar */
import * as T from "/yunusemredemir051-create/kampuscep/onizleme-116/oyunlar/uc/three.js?v=31756";
const V = (x, y, z) => new T.Vector3(x, y, z), k01 = x => x < 0 ? 0 : x > 1 ? 1 : x, ss = (a, b, x) => { x = k01((x - a) / (b - a)); return x * x * (3 - 2 * x); };
let gl_ = null, etcVar = false;
export function hafifKur(R) { gl_ = R; etcVar = !!R.getContext().getExtension("WEBGL_compressed_texture_etc") && "DecompressionStream" in window; }
export async function etcDoku(yol, atla = 0, s = {}) {
  if (etcVar) try {
    const c = await fetch(yol + ".etc" + (s.v || "")); if (!c.ok) throw 0; const b = new Uint8Array(await new Response(c.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()), d = new DataView(b.buffer); let w = d.getUint16(4, true), h = d.getUint16(6, true), o = 10; const n = d.getUint16(8, true), m = [];
    for (let i = 0; i < n; i++) { const l = Math.ceil(w / 4) * Math.ceil(h / 4) * 8; if (i >= Math.min(atla, n - 1)) m.push({ data: b.subarray(o, o + l), width: w, height: h }); o += l; w = Math.max(1, w >> 1); h = Math.max(1, h >> 1); }
    const t = new T.CompressedTexture(m, m[0].width, m[0].height, T.RGB_ETC2_Format); t.colorSpace = T.SRGBColorSpace; t.minFilter = m.length > 1 ? T.LinearMipmapLinearFilter : T.LinearFilter; t.magFilter = T.LinearFilter; t.anisotropy = s.an || 1; t.needsUpdate = true; t.userData.bayt = m.reduce((a, x) => a + x.data.length, 0); return t;
  } catch (e) { }
  const t = await new T.TextureLoader().loadAsync(yol + ".webp" + (s.v || "")); t.flipY = false; t.colorSpace = T.SRGBColorSpace; t.anisotropy = s.an || 1; if (s.duz) { t.generateMipmaps = false; t.minFilter = T.LinearFilter; }
  if (atla) { const i = t.image, c = document.createElement("canvas"); c.width = i.width >> atla; c.height = i.height >> atla; c.getContext("2d").drawImage(i, 0, 0, c.width, c.height); t.image = c; t.needsUpdate = true; } return t;
}

/* ---- leke dokusu: domates, yumurta, yoğurt, pasta, çay, kan ve is karakterin kendi kaplamasına, ekran kartında çizilir. Karakter başına tek küçük doku; işlemci hesap yapmaz, isabette takılma olmaz.
   Karakter düz açılmış hâliyle (uv) çizilir, her noktanın gövdedeki yeri bilindiği için dikişte leke kesilmez. Bitmiş lekeler "taban"da durur, süzülenler saniyede dört-altı kez üstüne yeniden çizilir ---- */
const LEKE = `precision highp float; uniform vec4 lk; uniform vec4 lz; uniform float tur; varying vec3 vP; varying float vN; varying vec2 vU;
float h2(vec2 p) { vec3 q = fract(vec3(p.xyx) * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float n2(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h2(i), h2(i + vec2(1, 0)), f.x), mix(h2(i + vec2(0, 1)), h2(i + vec2(1, 1)), f.x), f.y); }
#define ss smoothstep
#define k01(x) clamp(x, 0.0, 1.0)
vec4 kan(vec2 d, float w, float sd, float uz, float ak) {
  uz *= ak; float n = n2(d * 95.0 + vec2(sd, 0.0)), b = n2(d * 260.0 + vec2(sd, 4.0)), r = length(d / vec2(w * 2.3, w * 1.7)) * (0.72 + 0.62 * n), t = (1.0 - ss(0.35, 1.0, r)) * min(1.0, ak * 6.0), h = (1.0 - ss(0.5, 1.9, r)) * min(1.0, ak * 3.0);
  for (int i = 0; i < 2; i++) { float k = float(i), uk = uz * (1.0 - k * 0.42), s2 = sd + k * 5.3; if (d.y < w * 0.6 && d.y > -uk - 0.02) { float y = -d.y, yol = (n2(vec2(y * 26.0, s2)) - 0.5) * 0.04 * ss(0.0, 0.06, y) + (n2(vec2(y * 90.0, s2 + 7.0)) - 0.5) * 0.008 + (k * 2.0 - 1.0) * w * 0.75 * k, en = w * (0.52 - 0.16 * k) * (0.62 + 0.55 * n2(vec2(y * 60.0, s2 + 3.0))) * (1.0 - 0.45 * k01(y / max(uk, 0.001))), x = abs(d.x - yol), dm = length(vec2(d.x - yol, (y - uk) * 0.62)), q = max(y <= uk ? 1.0 - ss(en * 0.45, en, x) : 0.0, 1.0 - ss(en * 0.7, en * 1.35, dm)); t = max(t, q * (0.62 + 0.38 * b)); h = max(h, (1.0 - ss(en, en + 0.012 + 0.010 * n, x)) * (1.0 - ss(uk - 0.004, uk + 0.022, y))); } }
  vec2 g = d * 120.0 + vec2(sd * 3.0, 0.0), ig = floor(g); float gh = h2(ig + vec2(sd, 0.0)); if (gh > 0.90) { float q = (1.0 - ss(0.10, 0.17 + 0.16 * fract(gh * 57.0), length((g - ig - 0.5) * vec2(1.0, 0.75)))) * (1.0 - ss(w * 3.0, w * 7.0, length(d))) * step(0.02, ak); t = max(t, q * 0.8); h = max(h, q); }
  float z = ss(0.05, 0.62, t + (b - 0.5) * 0.4), k = ss(0.25, 0.95, t); return vec4(vec3((0.034 + 0.101 * z) * (1.0 - 0.55 * k * z), 0.0022, 0.0016), max(z * 0.92, k01(h * (0.40 + 0.5 * n)) * 0.62));
}
vec4 leke(vec2 d, float R, float sd, float yas) {
  if (abs(d.x) > R * 2.6 || d.y > R * 2.4 || d.y < -R * 5.5) return vec4(0.0); float ro = sd * 1.7, bs = 0.74 + 0.5 * h2(vec2(sd, 3.0)), co = cos(ro), si = sin(ro); vec2 e = vec2((co * d.x - si * d.y) * bs, (si * d.x + co * d.y) / bs); float a = atan(e.y, e.x), r = length(e); vec2 ya = vec2(cos(a), sin(a)); float ky = n2(ya * 1.4 + sd), kl = n2(ya * 4.2 + sd * 3.0), k = R * (0.44 + 0.42 * ky + 0.75 * kl * kl * kl), ic = 1.0 - ss(k * 0.72, k, r), w = R * 0.30, st = floor((d.x + sd) / w), fx = (fract((d.x + sd) / w) - 0.5) * w, h1 = h2(vec2(st, sd)), uz = (0.5 + (tur > 2.5 ? 4.9 : 3.8) * h1 * h1) * R * yas, y = -d.y, yol = (n2(vec2(y * 55.0, st + sd)) - 0.5) * w * 0.7, en = w * (0.16 + 0.16 * h2(vec2(st, sd + 5.0))) * (1.0 - 0.35 * k01(y / max(uz, 0.001)));
  float ak = h2(vec2(st + 7.0, sd)) > 0.42 && abs(d.x) < R * 0.72 && y > 0.0 ? max(y <= uz ? 1.0 - ss(en * 0.55, en, abs(fx - yol)) : 0.0, 1.0 - ss(en * 0.8, en * 1.5, length(vec2(fx - yol, (y - uz) * 0.7)))) : 0.0, sc = ss(0.66, 0.73, n2(e * 88.0 + vec2(sd * 5.0, 0.0))) * (1.0 - ss(R, R * 2.3, r)), m = max(max(ic, ak), sc * 0.9); if (m <= 0.01) return vec4(0.0); float p = n2(e * 60.0 + vec2(sd, 0.0)), q = n2(e * 170.0 - vec2(sd, 0.0));
  if (tur < 1.5) { float et = ss(0.42, 0.66, p) * ic, g = et * (0.55 + 0.45 * q); vec2 c = e * 105.0 + vec2(sd * 2.0, 0.0), ci = floor(c); float ck = step(0.72, h2(ci)) * (1.0 - ss(0.16, 0.24, length((c - ci - 0.5) * vec2(1.0, 1.6)))) * ic; return vec4(0.19 + 0.21 * g + 0.38 * ck, 0.004 + 0.01 * g + 0.55 * ck, 0.001 + 0.002 * g + 0.21 * ck, m * (0.66 + 0.31 * max(et, ck))); }
  if (tur < 2.5) { vec2 o = (vec2(h2(vec2(sd, 1.0)), h2(vec2(sd, 2.0))) - vec2(0.5, 0.65)) * R * 0.5; float s = 1.0 - ss(0.30, 0.40, length(e - o) / R * (0.8 + 0.5 * ky)), sa = max(s, h2(vec2(st, sd + 2.0)) > 0.55 ? ak : 0.0); return vec4(mix(vec3(0.80, 0.77, 0.62), vec3(0.88, 0.40, 0.015), sa), m * ((0.40 + 0.22 * p) * (1.0 - sa) + 0.95 * sa)); }
  if (tur < 3.5) { float g = 0.80 + 0.16 * p - 0.10 * (1.0 - q); return vec4(vec3(1.0, 0.985, 0.93) * g, m * (0.86 + 0.12 * p)); }
  if (tur < 4.5) { vec3 c = p > 0.40 ? vec3(0.84, 0.72 + 0.06 * q, 0.62) : vec3(0.26 + 0.1 * q, 0.12, 0.045); if (h2(floor(e * 140.0)) > 0.93) c = vec3(0.75, 0.02, 0.05); return vec4(c, m * 0.95); }
  return vec4(0.16, 0.035, 0.008, m * (0.34 + 0.30 * max(ak, ss(k * 0.55, k * 0.95, r) * ic)));
}
void main() { vec3 d = vP - lk.xyz; if (vN < 0.0 || abs(d.z) > 0.14 || (vU.y > 0.872 && vU.x > 0.5)) discard; vec4 c = tur < 0.5 ? kan(d.xy, lk.w, lz.x, lz.y, lz.z) : leke(d.xy, lk.w, lz.x, lz.z); if (c.a < 0.004) discard; gl_FragColor = vec4(c.rgb * c.a, c.a); }`;
const TUR = { kan: 0, domates: 1, yumurta: 2, yogurt: 3, pasta: 4, cay: 5 }; let IZO = null;
/* iki düz geçiş: kopya (tabanı geçiciye) ve son (dikiş kenarını bir nokta genişletir, rengi saydamlıktan ayırır) */
function izOrtak() {
  if (IZO) return IZO; const s = new T.Scene(), c = new T.Camera(), dz = new T.PlaneGeometry(2, 2), kare = (f, u) => new T.ShaderMaterial({ uniforms: { t: { value: null }, ...u }, vertexShader: "varying vec2 vU; void main() { vU = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }", fragmentShader: f, depthTest: false, depthWrite: false, blending: T.NoBlending });
  const kop = kare("uniform sampler2D t; varying vec2 vU; void main() { gl_FragColor = texture2D(t, vU); }"), son = kare("uniform sampler2D t; varying vec2 vU; void main() { vec4 c = texture2D(t, vU); if (c.a < 0.01) { vec2 p = vec2(1.0 / 1024.0, 1.0 / 512.0); vec4 q = vec4(0.0); for (int i = -1; i < 2; i++) for (int j = -1; j < 2; j++) { vec4 e = texture2D(t, vU + p * vec2(float(i), float(j))); if (e.a > q.a) q = e; } c = q; } gl_FragColor = vec4(c.rgb / max(c.a, 0.001), c.a); }"), lm = new T.ShaderMaterial({ uniforms: { mt: { value: new T.Matrix4() }, lk: { value: new T.Vector4() }, lz: { value: new T.Vector4() }, tur: { value: 0 } }, vertexShader: "uniform mat4 mt; varying vec3 vP; varying float vN; varying vec2 vU; void main() { vP = (mt * vec4(position, 1.0)).xyz; vN = (mt * vec4(normal, 0.0)).z; vU = uv; gl_Position = vec4(uv * 2.0 - 1.0, 0.0, 1.0); }", fragmentShader: LEKE, depthTest: false, depthWrite: false, side: T.DoubleSide, transparent: true, premultipliedAlpha: true, blending: T.CustomBlending, blendSrc: T.OneFactor, blendDst: T.OneMinusSrcAlphaFactor });
  const m = new T.Mesh(dz, kop); m.frustumCulled = false; s.add(m); return IZO = { s, c, dz, m, kop, son, lm, gec: rt() };
}
const rt = () => { const r = new T.WebGLRenderTarget(1024, 512, { depthBuffer: false, generateMipmaps: false, minFilter: T.LinearFilter, magFilter: T.LinearFilter, colorSpace: T.SRGBColorSpace }); return r; };
export class Iz {
  constructor(g, m) {
    this.R = gl_; const q = this.g = new T.BufferGeometry(); for (const a of ["position", "normal", "uv"]) q.setAttribute(a, g.attributes[a]); q.setIndex(g.index); this.mt = m.clone(); this.son = rt(); this.taban = null; this.t = this.son.texture; this.L = []; this.z = 0; this.ciz([{ tur: "kan", x: 0, y: 99, z: 0, R: .01, sd: 1, uz: 0, yas: 0 }]);
    const o = izOrtak(); if (!o.isindi) { o.isindi = 1; const e = this.R.getRenderTarget(); o.kop.uniforms.t.value = this.t; this.gec(o.gec, o.kop); this.R.setRenderTarget(e); }   /* kurumuş leke kopyası ilk patlamada derlenip takılmasın */
  }
  ekle(tur, x, y, z, R, sd, uz = 0, hiz = .5, yas = 0) { this.L.push({ tur, x, y, z, R, sd: sd % 61, uz, hiz, yas }); if (this.L.length > 9) this.L[0].yas = 1; this.kirli = 1; this.z = 0; }
  gec(hedef, m, geo) { const o = izOrtak(), R = this.R; o.m.geometry = geo || o.dz; o.m.material = m; R.setRenderTarget(hedef); R.render(o.s, o.c); }
  lekele(hedef, l) { const u = izOrtak().lm.uniforms; u.mt.value.copy(this.mt); u.lk.value.set(l.x, l.y, l.z, l.R); u.lz.value.set(l.sd, l.uz, l.yas, 0); u.tur.value = TUR[l.tur]; this.gec(hedef, izOrtak().lm, this.g); }
  ciz(L) {
    const o = izOrtak(), R = this.R, e = R.getRenderTarget(), ac = R.autoClear, ca = R.getClearAlpha(), cr = R.getClearColor(new T.Color()), sil = h => { R.setRenderTarget(h); R.setClearColor(0, 0); R.clear(); }; R.autoClear = false; for (const l of L) if (l.yas >= 1) { if (!this.taban) { this.taban = rt(); sil(this.taban); } this.lekele(this.taban, l); } if (this.taban) { o.kop.uniforms.t.value = this.taban.texture; this.gec(o.gec, o.kop); } else sil(o.gec); for (const l of L) if (l.yas < 1) this.lekele(o.gec, l); o.son.uniforms.t.value = o.gec.texture; this.gec(this.son, o.son); R.setRenderTarget(e); R.setClearColor(cr, ca); R.autoClear = ac;
  }
  adim(dt) { if (!this.L.length) return; for (const l of this.L) l.yas = Math.min(1, l.yas + dt * l.hiz * (1.12 - l.yas)); if ((this.z -= dt) > 0) return; this.z = this.L.length > 3 ? .25 : .16; this.ciz(this.L); this.L = this.L.filter(l => l.yas < 1); }
  temizle() { this.L = []; if (!this.kirli) return; this.kirli = 0; if (this.taban) { this.taban.dispose(); this.taban = null; } this.ciz([]); }
  bitir() { this.son.dispose(); if (this.taban) this.taban.dispose(); this.g.dispose(); }
}
export function izBosalt() { if (IZO) { IZO.gec.dispose(); IZO.dz.dispose(); [IZO.kop, IZO.son, IZO.lm].forEach(m => m.dispose()); IZO = null; } }

/* ---- karakter malzemesi: tek kaplama + leke dokusu. Köşe saydamlığı türü söyler: 0 kumaş · .1 düğme, metal · .5 kürk · .75 ağız içi · 1 göz ---- */
const GURULTU = "float hh3(vec3 p) { return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453); } float hn3(vec3 p) { vec3 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(mix(hh3(i), hh3(i + vec3(1, 0, 0)), f.x), mix(hh3(i + vec3(0, 1, 0)), hh3(i + vec3(1, 1, 0)), f.x), f.y), mix(mix(hh3(i + vec3(0, 0, 1)), hh3(i + vec3(1, 0, 1)), f.x), mix(hh3(i + vec3(0, 1, 1)), hh3(i + vec3(1, 1, 1)), f.x), f.y), f.z); }\n";
export function karakterMal(map, iz, u, kal) {
  const m = new T.MeshLambertMaterial({ map, vertexColors: true }); m.customProgramCacheKey = () => "ykH" + kal; m.onBeforeCompile = s => {
    Object.assign(s.uniforms, { iz: { value: iz }, kurum: u.kurum, hasar: u.hasar, kor: u.kor, hzm: u.hzm }); s.vertexShader = "varying vec3 vBas; varying float vYk;\n" + s.vertexShader.replace("#include <begin_vertex>", "#include <begin_vertex>\nvBas = position;").replace("#include <project_vertex>", "#include <project_vertex>\nvYk = (modelMatrix * vec4(transformed, 1.0)).y;");
    s.fragmentShader = "varying vec3 vBas; varying float vYk; uniform sampler2D iz; uniform float kurum; uniform float hasar; uniform float kor; uniform float hzm;\n" + GURULTU + s.fragmentShader.replace("#include <color_fragment>", `float tur = vColor.a; diffuseColor.rgb *= vColor.rgb; float kurk = step(0.35, tur) * step(tur, 0.62), kizi = 0.0; vec3 kozz = vec3(0.0); if (tur < 0.05) { float pl = dot(diffuseColor.rgb, vec3(0.3, 0.6, 0.1)); float kr = max(diffuseColor.r, max(diffuseColor.g, diffuseColor.b)); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(pl), 0.9 * exp(-kr * 40.0)) * (1.0 + 1.5 * exp(-pl * 30.0)) + vec3(0.009, 0.010, 0.012) * exp(-kr * 40.0); }
      if (kurum > 0.0 && tur < 0.9) { float a = hn3(vBas * 17.0), b = hn3(vBas * 61.0), q = (a * 0.6 + b * 0.4 - 0.25) / 0.5; float is_ = min(0.95, smoothstep(1.02 - kurum * 1.2, 1.48 - kurum * 1.2, q) * (0.72 + 0.3 * b)); if (hasar > 0.0 && tur < 0.35) { float y = a * 0.72 + b * 0.28, dl = smoothstep(0.60, 0.63, y) * hasar; is_ = max(is_, smoothstep(0.48, 0.60, y) * hasar); kozz = vec3(0.95, 0.17, 0.015) * smoothstep(0.585, 0.60, y) * (1.0 - dl) * hasar * kor * (0.5 + 0.5 * sin(hzm * 3.0 + b * 30.0)); } diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * 0.085 + 0.010, is_); }
      vec4 zl = texture2D(iz, vMapUv); diffuseColor.rgb = mix(diffuseColor.rgb, zl.rgb, zl.a); kizi = zl.a;`)
      .replace("#include <opaque_fragment>", `{ vec3 gn = normalize(normal), gv = normalize(vViewPosition); float kn = 1.0 - clamp(dot(gn, gv), 0.0, 1.0); outgoingLight += diffuseColor.rgb * kn * kn * kn * (kurk * 0.95 + (1.0 - kurk) * 0.28) * (0.35 + 0.65 * clamp(gn.y * 0.6 + 0.6, 0.0, 1.0)); if (tur > 0.9) outgoingLight += vec3(1.0, 0.95, 0.86) * (smoothstep(0.988, 0.992, dot(gn, normalize(vec3(-0.30, 0.40, 0.86)))) * 1.5); outgoingLight += vec3(1.0, 0.82, 0.6) * (kizi * 0.35 + (tur > 0.05 && tur < 0.2 ? 0.05 : 0.0) + (tur > 0.62 && tur < 0.9 ? 0.18 : 0.0)) * pow(clamp(dot(gn, normalize(vec3(-0.1, 0.8, 0.6))), 0.0, 1.0), 22.0); outgoingLight *= mix(0.46, 1.0, smoothstep(0.46, 0.76, vYk)); outgoingLight += kozz; diffuseColor.a = 1.0; }\n#include <opaque_fragment>`);
  }; return m;
}
/* ağır malzemenin hafif karşılığı: ışığı köşe yönünden hesaplanan, tek kaplamalı. Maden parlaklığı ucuz bir ışık bandıyla verilir */
const UC = new WeakMap();
export function ucuz(m, ozel) {
  if (!m || !m.isMeshStandardMaterial) return m; let h = !ozel && UC.get(m); if (h) return h; const cam = m.transparent && m.opacity < .4 && !m.map; h = new T.MeshLambertMaterial({ color: m.color, map: m.map, emissive: m.emissive, emissiveMap: m.emissiveMap, emissiveIntensity: m.emissiveIntensity, transparent: m.transparent, opacity: m.opacity, side: m.side, depthWrite: m.depthWrite, vertexColors: m.vertexColors, polygonOffset: m.polygonOffset, polygonOffsetFactor: m.polygonOffsetFactor, alphaTest: m.alphaTest }); if (m.metalness > .5 || m.userData.maden) parla(h, 1); else if (m.roughness < .36 || cam) parla(h, cam ? 2 : .45); h.userData = { ...m.userData }; if (!ozel) UC.set(m, h); return h;
}
export function parla(m, g) { m.customProgramCacheKey = () => "ucP" + g; m.onBeforeCompile = s => { s.fragmentShader = s.fragmentShader.replace("#include <opaque_fragment>", `{ vec3 gn = normalize(normal), gv = normalize(vViewPosition), rf = reflect(-gv, gn); float ust = smoothstep(0.25, 0.95, rf.y), kn = pow(1.0 - clamp(dot(gn, gv), 0.0, 1.0), 3.0), bd = smoothstep(0.93, 0.99, dot(rf, normalize(vec3(-0.25, 0.85, 0.45)))); ${g === 2 ? "outgoingLight = vec3(1.0, 0.93, 0.82) * (0.25 + bd * 2.0 + kn); diffuseColor.a = clamp(0.05 + kn * 0.5 + bd * 0.5, 0.0, 0.8);" : `outgoingLight ${g === 1 ? "= outgoingLight * 0.26 + diffuseColor.rgb * (0.06 + ust * 0.62 + smoothstep(-0.2, -0.75, rf.y) * 0.16)" : "+= vec3(0.0)"} + vec3(1.0, 0.86, 0.66) * (bd * ${g === 1 ? "0.9 * diffuseColor.r" : "0.40"} + kn * ${g === 1 ? "0.10" : "0.045"});`} }\n#include <opaque_fragment>`); }; }
export function hafiflet(kok) { kok.traverse(o => { if (o.isMesh || o.isInstancedMesh) { o.castShadow = o.receiveShadow = false; if (o.material && !o.userData.agir) o.material = Array.isArray(o.material) ? o.material.map(m => ucuz(m)) : ucuz(o.material); } }); return kok; }
/* ---- Toplu: aynı biçim ve malzemedeki parçalar (dört bomba, dört çay, masadaki bütün kartlar) her karede tek çizimde toplanır.
   Malzemesinde "tp" yazan her ağ buraya girer; kendi çizimi 1. katmana alınır (kamera görmez, dokunma görür). renkli: her parçanın rengi ayrıdır (userData.renk) · pul: kameraya dönük ---- */
const _m = new T.Matrix4(), _p = V(), _s = V(), _q = new T.Quaternion(), YIG = [];
export function tp(m, renkli) { m.userData.tp = 1; if (renkli) m.userData.renkli = 1; return m; }
export class Toplu {
  constructor(s) { this.s = s; this.g = new T.Group(); this.g.matrixAutoUpdate = false; s.add(this.g); this.h = new Map(); this.l = []; }
  havuz(o, m) {
    let a = this.h.get(m); if (!a) this.h.set(m, a = new Map()); let k = a.get(o.geometry); for (; k && k.g !== o.castShadow; k = k.es); if (!k) { a.set(o.geometry, k = { geo: o.geometry, m, g: o.castShadow, o, es: a.get(o.geometry), n: 0, en: 0, i: null, bos: 0 }); this.l.push(k); } return k;
  }
  buyut(k) { const e = k.i, en = Math.max(8, k.en * 2), i = new T.InstancedMesh(k.geo, k.m, en); i.frustumCulled = i.matrixAutoUpdate = false; i.userData.toplu = 1; i.castShadow = k.g; i.receiveShadow = k.o.receiveShadow; if (k.g) { i.onBeforeShadow = k.o.onBeforeShadow; i.onAfterShadow = k.o.onAfterShadow; } i.instanceMatrix.setUsage(35048); if (k.m.userData.renkli) { i.instanceColor = new T.InstancedBufferAttribute(new Float32Array(en * 3).fill(1), 3); i.instanceColor.setUsage(35048); if (e) i.instanceColor.array.set(e.instanceColor.array); } if (e) { i.instanceMatrix.array.set(e.instanceMatrix.array); this.g.remove(e); e.dispose(); } k.i = i; k.en = en; this.g.add(i); }
  topla(c) {
    for (const k of this.l) k.n = 0; let u = 0; YIG[u++] = this.s; while (u) {
      const o = YIG[--u]; if (!o.visible || o === this.g) continue; if (o.isMesh && !o.isInstancedMesh && o.material.userData && o.material.userData.tp) {
        const m = o.material, k = this.havuz(o, m); if (k.n >= k.en) this.buyut(k); o.layers.mask = 2; if (m.userData.pul) { _p.setFromMatrixPosition(o.matrixWorld); _s.setFromMatrixScale(o.matrixWorld); _m.compose(_p, c.quaternion, _s).toArray(k.i.instanceMatrix.array, k.n * 16); } else o.matrixWorld.toArray(k.i.instanceMatrix.array, k.n * 16); if (m.userData.renkli) (o.userData.renk || BEYAZ).toArray(k.i.instanceColor.array, k.n * 3); if (!k.n) k.i.renderOrder = o.renderOrder; k.n++;
      } const h = o.children; for (let i = 0; i < h.length; i++) YIG[u++] = h[i];
    }
    for (let j = this.l.length - 1; j >= 0; j--) { const k = this.l[j]; if (!k.i) continue; k.i.visible = k.n > 0; k.i.count = k.n; if (k.n) { k.bos = 0; k.i.instanceMatrix.needsUpdate = true; if (k.i.instanceColor) k.i.instanceColor.needsUpdate = true; } else if (++k.bos > 7200) { this.g.remove(k.i); k.i.dispose(); const a = this.h.get(k.m), b = a.get(k.geo); if (b !== k) { let q = b; while (q.es !== k) q = q.es; q.es = k.es; } else if (k.es) a.set(k.geo, k.es); else a.delete(k.geo); this.l.splice(j, 1); } }
  }
}
const BEYAZ = new T.Color("#ffffff");
/* ---- yere düşen yumuşak gölgeler: gerçek gölge hesabı yerine tek çizimde koyu lekeler. ek(x, y, z, en, boy, dönüş, koyuluk) ---- */
export class Golge {
  constructor(s, en = 72) {
    const c = document.createElement("canvas"); c.width = c.height = 64; const x = c.getContext("2d"), g = x.createRadialGradient(32, 32, 2, 32, 32, 32); g.addColorStop(0, "#fff"); g.addColorStop(.45, "#999"); g.addColorStop(.78, "#2c2c2c"); g.addColorStop(1, "#000"); x.fillStyle = g; x.fillRect(0, 0, 64, 64);
    const geo = new T.PlaneGeometry(1, 1); geo.rotateX(-Math.PI / 2); const m = new T.MeshBasicMaterial({ map: new T.CanvasTexture(c), transparent: true, depthWrite: false, toneMapped: false, polygonOffset: true, polygonOffsetFactor: -1 }); m.onBeforeCompile = s => { s.fragmentShader = s.fragmentShader.replace("#include <opaque_fragment>", "gl_FragColor = vec4(0.020, 0.008, 0.004, diffuseColor.r);"); }; m.customProgramCacheKey = () => "golge";
    this.i = new T.InstancedMesh(geo, m, en); this.i.setColorAt(0, BEYAZ); this.i.frustumCulled = false; this.i.renderOrder = 1; this.en = en; this.sb = 0; this.n = 0; s.add(this.i); this.e = new T.Euler(); this.c = new T.Color();
  }
  bas() { this.n = this.sb; }
  ek(x, y, z, a, b, d, k) { if (this.n >= this.en || k < .01) return; _m.compose(_p.set(x, y, z), _q.setFromEuler(this.e.set(0, d, 0)), _s.set(a, 1, b)); this.i.setMatrixAt(this.n, _m); this.i.setColorAt(this.n++, this.c.setScalar(k)); }
  sabit() { this.sb = this.n; }
  bit() { this.i.count = this.n; this.i.instanceMatrix.needsUpdate = this.i.instanceColor.needsUpdate = true; }
}
/* ---- salondaki insanlar: 3 bin üçgen, küçük kaplama. Kürk ve kıyafet rengi köşe türüne göre boyanır ---- */
const UZ = new Map();
export function uzakMal(map, ton) {
  const m = new T.MeshLambertMaterial({ map, vertexColors: true }), kr = { value: new T.Color(ton[0]) }, ky = { value: new T.Color(ton[1]) }; m.customProgramCacheKey = () => "uzak"; m.onBeforeCompile = s => { s.uniforms.tKr = kr; s.uniforms.tKy = ky; s.fragmentShader = "uniform vec3 tKr; uniform vec3 tKy;\n" + s.fragmentShader.replace("#include <color_fragment>", "diffuseColor.rgb *= vColor.rgb * (vColor.a > 0.35 && vColor.a < 0.62 ? tKr : vColor.a < 0.2 ? tKy : vec3(1.0));").replace("#include <opaque_fragment>", "outgoingLight += diffuseColor.rgb * vec3(0.95, 0.74, 0.54); diffuseColor.a = 1.0;\n#include <opaque_fragment>"); }; return m;
}
export function uzakDoku(ad, taban) { let d = UZ.get(ad); if (!d) UZ.set(ad, d = etcDoku(taban + "h/" + ad + "-u", 0, { v: "?v=11756" }).catch(e => { UZ.delete(ad); throw e; })); return d; }
export function uzakBosalt() { UZ.forEach(d => d.then(t => t.dispose()).catch(() => { })); UZ.clear(); }
/* bir kemiğe takılı bütün parçalar (şapka, gözlük, önlük…) tek ağda birleşir; renk köşeye yazılır */
const BIR = new T.MeshLambertMaterial({ vertexColors: true, side: T.DoubleSide }); BIR.customProgramCacheKey = () => "birles"; BIR.onBeforeCompile = s => { s.fragmentShader = s.fragmentShader.replace("#include <opaque_fragment>", "outgoingLight += diffuseColor.rgb * vec3(0.80, 0.62, 0.46);\n#include <opaque_fragment>"); };
/* gerçekçi salondaki kıyafet, şapka ve çalgılar: kendi renginde hafifçe ışıyan mat malzeme; ışıma şiddeti her köşede ayrı durur */
const BIR2 = new T.MeshLambertMaterial({ vertexColors: true, side: T.DoubleSide }); BIR2.customProgramCacheKey = () => "birles2"; BIR2.onBeforeCompile = s => { s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nattribute float isi; varying float vIsi;").replace("#include <begin_vertex>", "#include <begin_vertex>\nvIsi = isi;"); s.fragmentShader = s.fragmentShader.replace("#include <common>", "#include <common>\nvarying float vIsi;").replace("#include <emissivemap_fragment>", "#include <emissivemap_fragment>\ntotalEmissiveRadiance += diffuseColor.rgb * vIsi;"); };
export function birlestir(kok, haric, tam) {
  const L = [], sil = []; kok.updateWorldMatrix(true, true); const ters = new T.Matrix4().copy(kok.matrixWorld).invert(); for (const c of kok.children) { if (c.isBone || c === haric) continue; let var_ = 0; c.traverse(o => { if (!o.isMesh || o.isSkinnedMesh || o.material.map || o.material.transparent) return; let g = o.geometry.clone(); g.applyMatrix4(_m.copy(o.matrixWorld).premultiply(ters)); for (const a in g.attributes) if (a !== "position" && a !== "normal") g.deleteAttribute(a); if (g.index) g = g.toNonIndexed(); const n = g.attributes.position.count, k = new Float32Array(n * 3), r = o.material.color; for (let i = 0; i < n; i++) r.toArray(k, i * 3); g.setAttribute("color", new T.BufferAttribute(k, 3)); if (tam) g.setAttribute("isi", new T.BufferAttribute(new Float32Array(n).fill(o.material.emissiveIntensity || 0), 1)); L.push(g); var_ = 1; }); if (var_) sil.push(c); }
  if (!L.length) return null; const g = T.mergeGeometries(L); L.forEach(x => x.dispose()); sil.forEach(c => kok.remove(c)); const o = new T.Mesh(g, tam ? BIR2 : BIR); kok.add(o); return o;
}
/* Gerçekçi modellerin yanında gelen seyrek üçgen dizinleri (tasarim/3b/oyun/hafif/sade.mjs): aynı köşeler, daha az üçgen. kurk: kürk katmanları · <ad>_g: gölge geçişi · <ad>_u: uzaktaki bomba ve pense. Sahneden çıkarılır, dizinleri ada göre döner */
export function dizinAl(kok) { const D = {}, S = []; kok.traverse(o => { const m = o.isMesh && /^(kurk|\w+?_[gu])(?:_\d+)?$/.exec(o.name); if (m) { D[m[1]] = o.geometry.index; S.push(o); } }); S.forEach(o => o.removeFromParent()); return D; }
/* aynı köşeleri kullanan, daha az üçgenli ikinci biçim (masanın karşısındaki bomba ile pense) */
export function uzakBicim(g, uzak) { if (!uzak) return g; const u = new T.BufferGeometry(); for (const n in g.attributes) u.setAttribute(n, g.attributes[n]); u.setIndex(uzak); return u; }
/* golge: gölge haritası çizilirken, uzak: kamera "sinir" metreden uzaktayken kullanılacak dizin. yakinlik: kamera yakınlaşınca uzaklık da o oranda kısalır, seyrek biçim büyütülüp görülmez. Biçim ve bellek ortaktır, yalnızca hangi üçgenlerin çizileceği değişir */
const _u = new T.Vector3();
export function dizinle(m, golge, uzak, sinir = 0, yakinlik) {
  if (golge) { let d; m.onBeforeShadow = () => { d = m.geometry.index; m.geometry.index = golge; }; m.onAfterShadow = () => { m.geometry.index = d; }; }
  if (uzak) { let d; m.onBeforeRender = (r, s, c) => { d = m.geometry.index; if (m.userData.yakin) return; if (!sinir || _u.setFromMatrixPosition(m.matrixWorld).distanceTo(c.position) * (yakinlik ? 1.732 / c.projectionMatrix.elements[5] : 1) > sinir) m.geometry.index = uzak; }; m.onAfterRender = () => { m.geometry.index = d; }; }
}
/* Salondaki müşterinin yüzü dışındaki parçaları (beden, göz, ağız içi, saç, alt) tek ağa, üç malzeme tek malzemeye iner: beş çizim yerine bir.
   Parçaların kemik listesi ve ölçeği ayrıdır; hepsi bedenin bağlanma uzayına taşınır. tur: 0 beden kaplaması, 1 göz kaplaması, 2 düz renk */
export function parcalariBirlestir(kok, ag, dz, sinir) {
  const A = ["beden", "goz", "ic", "sac", "alt"].filter(n => ag[n]), S0 = ag.beden.skeleton, kem = S0.bones.slice(), ters = S0.boneInverses.map(m => m.clone()), top_ = A.reduce((t, n) => t + ag[n].geometry.attributes.position.count, 0), P = new Float32Array(top_ * 3), N = new Float32Array(top_ * 3), U = new Float32Array(top_ * 2), C = new Float32Array(top_ * 3), I = new Uint16Array(top_ * 4), W = new Float32Array(top_ * 4), R = new Float32Array(top_), ix = [], uz = [], v = new T.Vector3(); let t0 = 0;
  for (const n of A) {
    const o = ag[n], g = o.geometry, a = g.attributes, s = o.skeleton, D = new T.Matrix4(); if (n !== "beden") { const k = s.bones.findIndex(b => S0.bones.includes(b)); if (k < 0) return null; D.copy(S0.boneInverses[S0.bones.indexOf(s.bones[k])]).invert().multiply(s.boneInverses[k]); }
    const Dt = D.clone().invert(), nm = new T.Matrix3().getNormalMatrix(D), es = s.bones.map((b, i) => { let k = kem.indexOf(b); if (k < 0) { k = kem.length; kem.push(b); ters.push(new T.Matrix4().multiplyMatrices(s.boneInverses[i], Dt)); } return k; }), r = o.material.color, tur = n === "beden" ? 0 : n === "goz" ? 1 : 2, u = g.index.array, f = dz[n + "_u"] ? dz[n + "_u"].array : u;
    const E = D.elements, F_ = nm.elements, p = a.position, m = a.normal, w = a.skinWeight, k = a.skinIndex;
    for (let i = 0, q = t0; i < p.count; i++, q++) {
      const x = p.getX(i), y = p.getY(i), z = p.getZ(i), X = m.getX(i), Y = m.getY(i), Z = m.getZ(i); P[q * 3] = E[0] * x + E[4] * y + E[8] * z + E[12]; P[q * 3 + 1] = E[1] * x + E[5] * y + E[9] * z + E[13]; P[q * 3 + 2] = E[2] * x + E[6] * y + E[10] * z + E[14];
      v.set(F_[0] * X + F_[3] * Y + F_[6] * Z, F_[1] * X + F_[4] * Y + F_[7] * Z, F_[2] * X + F_[5] * Y + F_[8] * Z).normalize(); N[q * 3] = v.x; N[q * 3 + 1] = v.y; N[q * 3 + 2] = v.z; if (a.uv) { U[q * 2] = a.uv.getX(i); U[q * 2 + 1] = a.uv.getY(i); }
      C[q * 3] = tur < 2 ? r.r : r.r * a.color.getX(i); C[q * 3 + 1] = tur < 2 ? r.g : r.g * a.color.getY(i); C[q * 3 + 2] = tur < 2 ? r.b : r.b * a.color.getZ(i); R[q] = tur;
      I[q * 4] = es[k.getX(i)]; I[q * 4 + 1] = es[k.getY(i)]; I[q * 4 + 2] = es[k.getZ(i)]; I[q * 4 + 3] = es[k.getW(i)]; W[q * 4] = w.getX(i); W[q * 4 + 1] = w.getY(i); W[q * 4 + 2] = w.getZ(i); W[q * 4 + 3] = w.getW(i);
    }
    for (const i of u) ix.push(i + t0); for (const i of f) uz.push(i + t0); t0 += a.position.count;
  }
  const g = new T.BufferGeometry(), F = (n, d, k) => g.setAttribute(n, new T.BufferAttribute(d, k)); F("position", P, 3); F("normal", N, 3); F("uv", U, 2); F("color", C, 3); F("skinWeight", W, 4); F("tur", R, 1); g.setAttribute("skinIndex", new T.BufferAttribute(I, 4)); g.setIndex(new T.BufferAttribute(new Uint16Array(ix), 1));
  const gz = ag.goz.material, m = new T.MeshLambertMaterial({ map: ag.beden.material.map, vertexColors: true }), duz = ag.alt.material.emissive; m.gMap = gz.map; m.customProgramCacheKey = () => "musteri"; m.onBeforeCompile = s => { s.uniforms.gMap = { value: m.gMap }; s.uniforms.duzI = { value: duz }; s.vertexShader = "attribute float tur; varying float vTur;\n" + s.vertexShader.replace("#include <begin_vertex>", "#include <begin_vertex>\nvTur = tur;"); s.fragmentShader = "uniform sampler2D gMap; uniform vec3 duzI; varying float vTur;\n" + s.fragmentShader.replace("#include <map_fragment>", "{ vec4 bd = texture2D(map, vMapUv), gd = texture2D(gMap, vMapUv); if (vTur < 0.5) diffuseColor *= bd; else if (vTur < 1.5) diffuseColor *= gd; }").replace("#include <emissivemap_fragment>", "totalEmissiveRadiance = vTur < 1.5 ? diffuseColor.rgb * 0.34 : duzI;"); };
  const o = new T.SkinnedMesh(g, m); o.name = "govde"; o.frustumCulled = o.castShadow = o.receiveShadow = false; ag.beden.parent.add(o); o.updateMatrixWorld(true); o.bind(new T.Skeleton(kem, ters), new T.Matrix4()); dizinle(o, null, new T.BufferAttribute(new Uint16Array(uz), 1), sinir, 1);
  for (const n of A) { ag[n].removeFromParent(); ag[n].geometry.dispose(); if (n !== "beden") delete ag[n]; } ag.beden = o; return o;
}
