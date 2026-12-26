// kc-oyun kötüye kullanım testi: gizli bilgi sızıntısı, bozuk iletiler, altın/ödül/eşya, fotoğraf, oda ve istek sınırları.
// Önce test.mjs'deki 1. ve 2. adımla yerel sunucu açılır (canlıya bağlanmaz). node test-kotu.mjs
import assert from "node:assert/strict"; import { execFileSync } from "node:child_process"; import { Oyuncu } from "./test-oda.mjs";
const S = "127.0.0.1:8787", O = "http://localhost:8900", ek = Date.now().toString(36).slice(-5), bekle = ms => new Promise(r => setTimeout(r, ms)), J = u => execFileSync("node", [new URL("./test.mjs", import.meta.url).pathname, "jeton", u]).toString().trim(), ag = "10." + Math.floor(Math.random() * 200 + 20) + "."; let ip = 0;
const istek = (y, g, j, bas = {}) => fetch("http://" + S + y, { method: "POST", headers: { Origin: O, "CF-Connecting-IP": ag + (++ip >> 8) + "." + (ip & 255), ...(j ? { Authorization: "Bearer " + j } : {}), ...bas }, body: typeof g === "string" ? g : JSON.stringify(g) }), iste = async (...a) => (await istek(...a)).json();
const tamam = m => console.log("✓ " + m), cihaz = () => crypto.randomUUID() + "-" + crypto.randomUUID();
/* iletinin içinde, derinlikte nerede olursa olsun yasak alan ya da değer var mı */
const GIZLI = new Set(["patlar", "att", "atilan", "uid", "an", "jeton", "cihaz", "ice", "sohbet", "email", "yedek"]);
function sizinti(m, yol = "") { if (!m || typeof m !== "object") return ""; for (const [k, v] of Object.entries(m)) { if (GIZLI.has(k)) return yol + "." + k; const d = sizinti(v, yol + "." + k); if (d) return d; } return ""; }

async function macta() {
  const kod = (await iste("/masa", { tur: "ozel" })).kod, P = ["aslan", "kedi", "tilki"].map((k, i) => new Oyuncu("K" + i, k)); for (const p of P) await p.gir(kod); P[0].de({ t: "botEkle" }); await bekle(200); P.slice(1).forEach(p => p.de({ t: "hazir", v: true })); await bekle(200); P[0].de({ t: "basla", v: 2 });
  while (!P[0].son("dagit")) await bekle(100);
  /* bozuk ve sırası gelmemiş hamleler: maç boyunca, sırası olmayan oyuncudan */
  const kotu = [null, 5, "x", [], {}, { t: null }, { t: "at" }, { t: "at", k: "0" }, { t: "at", k: [0, 1, 2, 3] }, { t: "at", k: [-1, 1.5, 99, "0", null] }, { t: "at", k: { length: 1, 0: 0 } }, { t: "itiraz", kim: 0 }, { t: "kes", n: "0" }, { t: "kes", n: -1 }, { t: "kes", n: { valueOf: 1 } }, { t: "kes", n: 0, sonu: true }, { t: "__proto__" }, { t: "constructor" }, { t: "durum" }, { t: "yedek" }, { t: "dagit" }, { t: "bitti" }, { t: "basla" }, { t: "botEkle" }, { t: "at-disari", i: 0 }, { t: "botSil", i: "length" }, { t: "kar", kar: "kurt" }, { t: "gir", kim: "baska-anahtar-000000000" }, { t: "bak", y: "1e9", p: null, g: {} }, { t: "esya", kime: "0", e: "gul" }, { t: "esya", kime: 0, e: "__proto__" }, { t: "sikayet", kim: "x", neden: "constructor" }, { t: "yaz", m: { toString: 1 } }, { t: "rtc", kime: 0, d: { o: "v=0", n: 1 } }, { t: "acildi", yer: 3 }];
  const sabit = new Map(); let n = 0; const don = setInterval(() => { const sira = P[0].son("sira"), sec = P[0].son("sec"); const p = P[n % 3], evre = P[0].olay.filter(m => ["sira", "sec"].includes(m.t)).at(-1); if (evre && evre.kim !== p.yer) { p.de(kotu[n % kotu.length]); } n++; void sira; void sec; void sabit; }, 60);
  const z = Date.now(); while (!P[0].son("bitti")) { await bekle(300); if (Date.now() - z > 15 * 6e4) throw new Error("maç bitmedi"); } clearInterval(don); await bekle(800);
  for (const p of P) {
    for (const m of p.olay) { const s = sizinti(m); assert.equal(s, "", "gizli alan: " + s + " · " + m.t); if ("el" in m) assert.ok(m.t === "dagit" || m.t === "durum" || m.t === "at" && m.kim === p.yer, "başkasının eli: " + m.t); if (m.t === "at" && m.kim !== p.yer) assert.ok(!("idx" in m) && !("kart" in m)); }
    /* kart yalnızca itiraz edilince, o atışınki açılır; kesilecek kablo yalnızca botta ve son kabloda bellidir */
    p.olay.forEach((m, i) => { if (m.t === "ac") assert.ok(p.olay.slice(0, i).some(x => x.t === "itiraz")); if (m.t === "sec" && m.niyet !== undefined) assert.ok(m.son || !P.some(q => q.yer === m.kim), "gerçek oyuncunun niyeti sızdı"); });
  }
  /* el ve atılan kart sayıları kurala uygun kaldı: bozuk hamle hiçbir şeyi değiştirmedi */
  for (const m of P[0].olay.filter(m => m.t === "at")) assert.ok(m.adet >= 1 && m.adet <= 3 && m.kalan >= 0 && m.kalan <= 4); const kes = P[0].olay.filter(m => m.t === "kesti"); assert.equal(new Set(kes.map(m => m.kim + ":" + m.kablo)).size, kes.length); assert.equal(P[0].son("bitti").sira.length, 4);
  P.forEach(p => p.cik()); tamam("maç boyunca " + n + " bozuk ileti: başkasının eli, patlayan kablo ve kimlik hiç gelmedi, oyun kurala uygun bitti");
}
async function altin() {
  const c = cihaz(), v = await Promise.all([...Array(15)].map(() => iste("/gunluk", { cihaz: c, al: true, hafta: true, gun: 7, kazanc: 9999, bakiye: 9999 }))); assert.equal(v.filter(x => x.kazanc > 0).reduce((t, x) => t + x.kazanc, 0), 120); assert.equal((await iste("/altin", { cihaz: c })).bakiye, 220);
  for (const g of [{ cihaz: c, kar: "x'; DROP TABLE altin;--" }, { cihaz: c, n: 500, bakiye: 500, bas: -500 }]) assert.equal((await iste("/altin", g)).bakiye, 220); for (const k of ["m:abc", "kisa", { a: 1 }, 5, null, "a".repeat(200), "' OR 1=1 --".padEnd(50, "a")]) assert.equal((await iste("/altin", { cihaz: k })).hata, "giris");
  /* aynı anda birçok eşya: bakiye eksiye inmez, aralık sınırı aşılamaz */
  const kod = (await iste("/masa", { tur: "ozel" })).kod, a = new Oyuncu("Esya", "kedi"); a.pasif = true; a.cihaz = c; await a.gir(kod); for (let i = 0; i < 3; i++) { a.de({ t: "botEkle" }); await bekle(120); } a.de({ t: "basla", v: 2 }); while (!a.son("dagit")) await bekle(100); for (let i = 0; i < 20; i++) a.de({ t: "esya", kime: (a.yer + 1) % 4, e: "gul" }); await bekle(700);
  assert.equal(a.olay.filter(m => m.t === "esya").length, 1); for (const e of [{ kime: (a.yer + 1) % 4, e: "gul", n: -100, f: -5 }, { kime: 9, e: "gul" }, { kime: 1.5, e: "gul" }]) { await bekle(1600); a.de({ t: "esya", ...e }); } await bekle(400); assert.equal((await iste("/altin", { cihaz: c })).bakiye, 210); a.cik();
  tamam("günlük ve haftalık altın aynı anda 15 istekte bir kez; uydurma tutar, kimlik ve eşya fiyatı işe yaramadı");
}
async function foto() {
  const j = J("kf" + ek), b = s => Buffer.from(s).toString("base64"); await iste("/altin", {}, j);
  for (const r of ["<svg onload=alert(1)>", b("<svg xmlns='http://www.w3.org/2000/svg' onload='alert(1)'/>".padEnd(400)), b("<script>alert(1)</script>".padEnd(500)), b(Buffer.concat([Buffer.from([255, 216, 255, 224, 0, 16]), Buffer.from("<script>alert(1)</script>".padEnd(600))])), "A".repeat(200000), 5, { a: 1 }, null, ""]) { const c = await istek("/foto", { resim: r }, j); assert.ok(c.status === 422 || c.status === 413, "kabul edildi: " + c.status); }
  assert.equal((await istek("/foto", { resim: "x", uid: "baskasi" }, "")).status, 401); assert.equal((await iste("/fotokaldir", { foto: "0".repeat(24) }, j)).hata, "yetki"); assert.equal((await fetch("http://" + S + "/foto/" + "f".repeat(24))).status, 404); assert.equal((await fetch("http://" + S + "/foto/../tablo")).status, 400 && (await fetch("http://" + S + "/foto/../tablo")).status);
  for (const y of ["/sikayetler", "/hatalar", "/cikar", "/fotokaldir"]) { assert.equal((await iste(y, { ad: "x", sil: true, yonetici: true, admin: true }, j)).hata, "yetki"); assert.equal((await iste(y, {}, "")).hata, "yetki"); }
  tamam("fotoğraf yerine kod, SVG, bozuk ve büyük dosya reddedildi; yönetici yolları kapalı");
}
async function govde() {
  for (const g of ["", "[]", "null", "5", "{", '{"__proto__":{"yonetici":true}}']) { const r = await istek("/basla", g); assert.ok(r.status === 400, g + " " + r.status); } assert.equal((await istek("/basla", "x".repeat(400001))).status, 413);
  for (const o of ["constructor", "__proto__", "toString", 5, null, ["yilan"]]) { const r = await istek("/basla", { oyun: o }); assert.ok(r.status === 400 || Array.isArray(o), String(o)); } assert.equal((await istek("/masa", { tur: "ozel" }, "", { Origin: "https://kotu.ornek" })).status, 403);
  tamam("bozuk gövde, uydurma oyun adı ve başka siteden gelen istek reddedildi");
}
async function sinir() {
  const ipx = { "CF-Connecting-IP": ag + "250.1" }, r = []; for (let i = 0; i < 16; i++) r.push((await istek("/masa", { tur: "ozel" }, "", ipx)).status); assert.ok(r.slice(0, 11).every(x => x === 200) && r.slice(-3).every(x => x === 429), r.join());
  const kod = (await iste("/masa", { tur: "ozel" })).kod; await bekle(43000); const p = new Oyuncu("Gec"); assert.equal((await p.gir(kod)).m, "yok"); const k2 = (await iste("/masa", { tur: "ozel" })).kod, q = new Oyuncu("Var"); await q.gir(k2); await bekle(43000); assert.ok(!q.son("hata")); q.cik();
  tamam("aynı bağlantıdan oda yağmuru kesildi; kimsenin oturmadığı masa 40 saniyede kapandı, içinde oyuncu olan kapanmadı");
}
const s = await Promise.allSettled([macta(), altin(), foto(), govde(), sinir()]); s.forEach(x => { if (x.status === "rejected") { process.exitCode = 1; console.log("✗", x.reason && x.reason.stack || x.reason); } }); process.exit();
