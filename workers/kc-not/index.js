// KampüsCepte "Not gönder" sunucusu (Cloudflare Worker + SQLite'lı Durable Object). Kurulum: KURULUM.md
//   POST /gonder   gövde: dosyanın kendisi · X-Not: encodeURIComponent(JSON {ders, konu, ad, dosya, hak}) · Google girişi zorunlu → { id }
//   GET  /durum                       → girenin kendi gönderdikleri ve durumları
//   POST /sil      { id }             → gönderen, notunu ve kaydını siler (id yoksa hepsini)
//   GET  /incele/<anahtar>            → yalnızca e-postadaki gizli bağlantıyla: bilgiler, indirme ve karar düğmeleri (30 gün geçerli)
//   GET  /incele/<anahtar>/dosya      → dosya, her zaman "indir" olarak (tarayıcıda çalıştırılmaz)
//   POST /incele/<anahtar>/karar      → yayinlandi | uygun-degil
// Hiçbir dosya herkese açık değildir ve kendiliğinden yayınlanmaz. Anahtarın yalnızca özeti saklanır. Gönderenin e-postası kaydedilmez.
import { DurableObject } from "cloudflare:workers";
import { dosyaBak } from "./dosya.js";

const PROJE = "kampuscepte-2b0a1", IZIN = ["https://kampuscepte.com.tr", "https://www.kampuscepte.com.tr"];
const JWK = "https://www.googleapis.com/service_accounts/v1/jwk/securetoken@system.gserviceaccount.com";
const EN_BOY = 15e6, PARCA = 1e6, HAVUZ = 400e6, GUN = 864e5, SAKLA = 30 * GUN, KARAR_SONRA = 3 * GUN;      // ücretsiz nesne sınırı 1 GB
const KISI_GUN = 3, KISI_BEKLEYEN = 6, IP_GUN = 20, HERKES_GUN = 60;
const red = (kod, durum = 400) => Object.assign(new Error(kod), { durum });
const hex = b => [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, "0")).join("");
const ozet = async s => hex(await crypto.subtle.digest("SHA-256", typeof s === "string" ? new TextEncoder().encode(s) : s));
const kacis = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const yazi = (s, en) => String(s == null ? "" : s).normalize("NFC").replace(/[\p{Cc}\p{Cf}\p{Zl}\p{Zp}]/gu, " ").replace(/\s+/g, " ").trim().slice(0, en);

/* ---- Firebase kimlik jetonu (kc-oyun ile aynı denetim) ---- */
let anahtarlar = null, anahtarBit = 0;
const b64 = s => Uint8Array.from(atob(s.replace(/-/g, "+").replace(/_/g, "/")), c => c.charCodeAt(0));
async function kimlik(req, env) {
  const p = (req.headers.get("Authorization") || "").replace(/^Bearer /, "").split("."); if (p.length !== 3) return "";
  try {
    const h = JSON.parse(new TextDecoder().decode(b64(p[0]))), y = JSON.parse(new TextDecoder().decode(b64(p[1]))), sn = Date.now() / 1000;
    if (h.alg !== "RS256" || y.aud !== PROJE || y.iss !== "https://securetoken.google.com/" + PROJE || !(y.exp > sn) || !(y.iat <= sn + 60) || !y.sub || typeof y.sub !== "string") return "";
    if (!anahtarlar || Date.now() > anahtarBit || !anahtarlar.some(k => k.kid === h.kid) && Date.now() > anahtarBit - 3000e3) { const r = await fetch(env.JWK_ADRES || JWK); if (!r.ok) throw red("anahtar", 503); anahtarlar = (await r.json()).keys; anahtarBit = Date.now() + 3600e3; }
    const jwk = anahtarlar.find(k => k.kid === h.kid); if (!jwk) return "";
    const k = await crypto.subtle.importKey("jwk", jwk, { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" }, false, ["verify"]);
    if (!await crypto.subtle.verify("RSASSA-PKCS1-v1_5", k, b64(p[2]), new TextEncoder().encode(p[0] + "." + p[1]))) return "";
    return y.firebase && y.firebase.sign_in_provider === "google.com" ? y.sub : "";
  } catch (e) { if (e.durum) throw e; return ""; }
}

export class Kutu extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env); this.sql = ctx.storage.sql;
    this.sql.exec(`CREATE TABLE IF NOT EXISTS gonderi (id TEXT PRIMARY KEY, uid TEXT NOT NULL, ders TEXT NOT NULL, konu TEXT NOT NULL, ad TEXT NOT NULL, dosya TEXT NOT NULL, tur TEXT NOT NULL, boy INTEGER NOT NULL, iz TEXT NOT NULL, durum TEXT NOT NULL, zaman INTEGER NOT NULL, sil INTEGER NOT NULL, anahtar TEXT NOT NULL UNIQUE);
      CREATE TABLE IF NOT EXISTS parca (id TEXT NOT NULL, n INTEGER NOT NULL, veri BLOB NOT NULL, PRIMARY KEY (id, n));
      CREATE TABLE IF NOT EXISTS hak (kim TEXT NOT NULL, gun INTEGER NOT NULL, n INTEGER NOT NULL, PRIMARY KEY (kim, gun));`);
  }
  tum(q, ...a) { return this.sql.exec(q, ...a).toArray(); }
  /* Dosya okunmadan önce sorulur; denemeler de sayılır ki bozuk dosyalarla sunucu yorulmasın */
  async hak(uid, ip) {
    if (!await this.ctx.storage.getAlarm()) await this.ctx.storage.setAlarm(Date.now() + GUN);
    const g = Math.floor(Date.now() / GUN), say = k => (this.tum("SELECT n FROM hak WHERE kim=? AND gun=?", k, g)[0] || { n: 0 }).n;
    if (say("u:" + uid) >= KISI_GUN * 4 || say("i:" + ip) >= IP_GUN * 2) return "cok";
    for (const k of ["u:" + uid, "i:" + ip]) this.sql.exec("INSERT INTO hak VALUES (?,?,1) ON CONFLICT DO UPDATE SET n=n+1", k, g);
    const son = Date.now() - GUN, n = (q, ...a) => this.tum("SELECT COUNT(*) n FROM gonderi WHERE " + q, ...a)[0].n;
    if (say("k:" + uid) >= KISI_GUN || say("p:" + ip) >= IP_GUN) return "cok"; if (n("uid=? AND durum='incelemede'", uid) >= KISI_BEKLEYEN) return "bekleyen"; if (n("zaman>?", son) >= HERKES_GUN) return "dolu";
    return "";
  }
  async koy(g, uid, ip, veri, anahtar) {
    if (this.tum("SELECT 1 FROM gonderi WHERE iz=? AND durum<>'suresi-doldu'", g.iz)[0]) return "ayni";
    if (this.tum("SELECT COALESCE(SUM(LENGTH(veri)),0) n FROM parca")[0].n + veri.length > HAVUZ) return "dolu";
    const z = Date.now(), gn = Math.floor(z / GUN);
    this.ctx.storage.transactionSync(() => {
      this.sql.exec("INSERT INTO gonderi VALUES (?,?,?,?,?,?,?,?,?,'incelemede',?,?,?)", g.id, uid, g.ders, g.konu, g.ad, g.dosya, g.tur, veri.length, g.iz, z, z + SAKLA, anahtar);
      for (let i = 0, n = 0; i < veri.length; i += PARCA, n++) this.sql.exec("INSERT INTO parca VALUES (?,?,?)", g.id, n, veri.slice(i, i + PARCA));
      for (const k of ["k:" + uid, "p:" + ip]) this.sql.exec("INSERT INTO hak VALUES (?,?,1) ON CONFLICT DO UPDATE SET n=n+1", k, gn);
    });
    return "";
  }
  durum(uid) { return this.tum("SELECT id, ders, konu, durum, zaman FROM gonderi WHERE uid=? ORDER BY zaman DESC LIMIT 50", uid); }
  sil(uid, id) { for (const x of this.tum("SELECT id FROM gonderi WHERE uid=?" + (id ? " AND id=?" : ""), ...(id ? [uid, id] : [uid]))) this.at(x.id); }
  at(id) { this.sql.exec("DELETE FROM parca WHERE id=?", id); this.sql.exec("DELETE FROM gonderi WHERE id=?", id); }
  bak(anahtar) { return this.tum("SELECT id, ders, konu, ad, dosya, tur, boy, durum, zaman FROM gonderi WHERE anahtar=? AND zaman>?", anahtar, Date.now() - SAKLA)[0] || null; }
  veri(id) { const l = this.tum("SELECT veri FROM parca WHERE id=? ORDER BY n", id); if (!l.length) return null; const n = l.reduce((t, x) => t + x.veri.byteLength, 0), c = new Uint8Array(n); let y = 0; for (const x of l) { c.set(new Uint8Array(x.veri), y); y += x.veri.byteLength; } return c; }
  karar(id, d) { this.sql.exec("UPDATE gonderi SET durum=?, sil=? WHERE id=?", d, Date.now() + KARAR_SONRA, id); }
  /* Her gün: süresi dolan dosyalar silinir. Karar verilmemişse durumu "süresi doldu" olur; kayıtlar bir yıl sonra kalkar */
  async alarm() {
    const z = Date.now(); for (const x of this.tum("SELECT id, durum FROM gonderi WHERE sil<?", z)) { this.sql.exec("DELETE FROM parca WHERE id=?", x.id); if (x.durum === "incelemede") this.sql.exec("UPDATE gonderi SET durum='suresi-doldu' WHERE id=?", x.id); }
    this.sql.exec("DELETE FROM gonderi WHERE zaman<?", z - 365 * GUN); this.sql.exec("DELETE FROM hak WHERE gun<?", Math.floor(z / GUN));
    if (this.tum("SELECT 1 FROM gonderi UNION ALL SELECT 1 FROM hak LIMIT 1")[0]) await this.ctx.storage.setAlarm(z + GUN);
  }
}
const kutu = env => env.KUTU.get(env.KUTU.idFromName("kutu"));

/* Bildirilen boya güvenilmez: okurken sayılır, sınır geçilince bırakılır */
async function govde(req) {
  if (+req.headers.get("Content-Length") > EN_BOY) throw red("buyuk", 413); if (!req.body) throw red("bozuk");
  const o = req.body.getReader(), l = []; let n = 0;
  for (;;) { const { done, value } = await o.read(); if (done) break; n += value.length; if (n > EN_BOY) { await o.cancel().catch(() => {}); throw red("buyuk", 413); } l.push(value); }
  const c = new Uint8Array(n); let y = 0; for (const x of l) { c.set(x, y); y += x.length; } return c;
}
async function gonder(req, env, uid, ip, kok) {
  let g; try { g = JSON.parse(decodeURIComponent(req.headers.get("X-Not") || "")); } catch (e) { throw red("bilgi"); }
  if (!g || typeof g !== "object") throw red("bilgi"); if (g.hak !== true) throw red("hak");
  const n = { id: hex(crypto.getRandomValues(new Uint8Array(8))), ders: yazi(g.ders, 80), konu: yazi(g.konu, 120), ad: yazi(g.ad, 60) }; if (n.ders.length < 2 || n.konu.length < 2) throw red("bilgi");
  if (!env.POSTA_URL || !env.POSTA_ANAHTAR) throw red("kapali", 503);
  const k = kutu(env), h = await k.hak(uid, ip); if (h) throw red(h, h === "dolu" ? 503 : 429);
  const b = await govde(req); n.tur = await dosyaBak(b); n.iz = await ozet(b);
  n.dosya = (yazi(g.dosya, 90).replace(/\.[^.]*$/, "").replace(/[^\p{L}\p{N} _-]/gu, "").trim() || "not") + "." + n.tur;
  const a = hex(crypto.getRandomValues(new Uint8Array(32))), s = await k.koy(n, uid, ip, b, await ozet("kc-not:" + a)); if (s) throw red(s, s === "dolu" ? 503 : 409);
  /* E-posta gitmezse kayıt da kalmaz: öğrenciye "gönderildi" denip not ortada kalmasın */
  try {
    /* Bildirimi site sahibinin Google hesabındaki küçük betik yollar (posta.gs); alıcı adresi oradadır */
    const r = await fetch(env.POSTA_URL, { method: "POST", signal: AbortSignal.timeout(20000), headers: { "Content-Type": "application/json" }, body: JSON.stringify({ anahtar: env.POSTA_ANAHTAR, konu: "Yeni not: " + n.ders + ", " + n.konu,
      metin: `KampüsCepte'ye yeni bir not geldi.\n\nDers: ${n.ders}\nKonu: ${n.konu}\nGönderen: ${n.ad || "Adını yazmadı"}\nDosya: ${n.dosya} (${(b.length / 1e6).toFixed(1)} MB)\n\nİndirmek ve karar vermek için:\n${kok}/incele/${a}\n\nBağlantı 30 gün geçerli. Bu bağlantıyı kimseyle paylaşma. Sen siteye eklemeden not yayınlanmaz.\n` }) });
    if ((await r.text()).trim() !== "tamam") throw new Error("betik " + r.status);
  } catch (e) { console.error("posta", e && e.message); await k.sil(uid, n.id); throw red("posta", 503); }
  return { id: n.id };
}

const DURUM = { "incelemede": "İncelemede", "yayinlandi": "Yayınlandı", "uygun-degil": "Uygun bulunmadı", "suresi-doldu": "Süresi doldu" };
const KORU = { "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff", "Referrer-Policy": "no-referrer", "X-Robots-Tag": "noindex, nofollow", "X-Frame-Options": "DENY" };
function sayfa(ic, d = 200) {
  return new Response(`<!DOCTYPE html><html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Gelen not</title><style>body{margin:0;padding:32px 20px;background:#eef1f8;color:#0a1024;font:500 16px/1.5 system-ui,sans-serif}main{max-width:480px;margin:auto;padding:26px;border-radius:24px;background:#fff}h1{margin:0 0 14px;font-size:24px}dt{margin-top:10px;font-size:14px;color:#5a6480}dd{margin:0;font-weight:700;overflow-wrap:anywhere}a,button{box-sizing:border-box;display:block;width:100%;min-height:52px;margin-top:12px;padding:14px;border:0;border-radius:16px;background:#e6eafb;color:#0a1024;font:700 16px system-ui,sans-serif;text-align:center;text-decoration:none;cursor:pointer}.a{background:#2f4fe0;color:#fff}p{color:#5a6480}</style></head><body><main>${ic}</main></body></html>`,
    { status: d, headers: { ...KORU, "Content-Type": "text/html; charset=utf-8", "Content-Security-Policy": "default-src 'none'; style-src 'unsafe-inline'; form-action 'self'; frame-ancestors 'none'; base-uri 'none'" } });
}
async function incele(req, env, a, is) {
  const k = kutu(env), g = await k.bak(await ozet("kc-not:" + a)); if (!g) return sayfa("<h1>Bağlantı geçersiz</h1><p>Süresi dolmuş ya da gönderen notunu geri çekmiş olabilir.</p>", 404);
  if (is === "/dosya" && req.method === "GET") {
    const b = await k.veri(g.id); if (!b) return sayfa("<h1>Dosya silinmiş</h1><p>Dosyalar karardan 3 gün sonra silinir.</p>", 404);
    return new Response(b, { headers: { ...KORU, "Content-Type": "application/octet-stream", "Content-Disposition": `attachment; filename="not.${g.tur}"; filename*=UTF-8''${encodeURIComponent(g.dosya)}`, "Content-Security-Policy": "default-src 'none'; sandbox" } });
  }
  if (is === "/karar" && req.method === "POST") {
    const d = new URLSearchParams((await req.text()).slice(0, 200)).get("d"); if (d !== "yayinlandi" && d !== "uygun-degil") return sayfa("<h1>Geçersiz karar</h1>", 400);
    await k.karar(g.id, d); return new Response(null, { status: 303, headers: { ...KORU, Location: "/incele/" + a } });
  }
  if (is || req.method !== "GET") return sayfa("<h1>Bulunamadı</h1>", 404);
  const s = (ad, v) => `<dt>${ad}</dt><dd>${kacis(v)}</dd>`, f = (d, ad, c) => `<form method="post" action="/incele/${a}/karar"><input type="hidden" name="d" value="${d}"><button class="${c}">${ad}</button></form>`;
  return sayfa(`<h1>Gelen not</h1><dl>${s("Ders", g.ders)}${s("Konu", g.konu)}${s("Gönderen", g.ad || "Adını yazmadı")}${s("Dosya", g.dosya + " · " + (g.boy / 1e6).toFixed(1) + " MB")}${s("Durum", DURUM[g.durum])}</dl><a class="a" href="/incele/${a}/dosya">Dosyayı indir</a>${f("yayinlandi", "Yayınlandı olarak işaretle", "")}${f("uygun-degil", "Uygun bulunmadı", "")}<p>İşaretlemek yalnızca gönderenin gördüğü durumu değiştirir, notu siteye kendiliğinden eklemez. Karardan 3 gün sonra dosya silinir.</p>`);
}

export default {
  async fetch(req, env) {
    const u = new URL(req.url), i = u.pathname.match(/^\/incele\/([0-9a-f]{64})(\/dosya|\/karar)?$/);
    if (i) { try { return await incele(req, env, i[1], i[2] || ""); } catch (e) { console.error(e); return sayfa("<h1>Bir sorun oldu</h1><p>Biraz sonra yeniden dene.</p>", 500); } }
    const o = req.headers.get("Origin") || "", izin = IZIN.concat((env.EK_IZIN || "").split(",").filter(Boolean));
    const bas = { "Access-Control-Allow-Origin": izin.includes(o) ? o : IZIN[0], "Vary": "Origin", "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff" }, ver = (v, d = 200) => new Response(JSON.stringify(v), { status: d, headers: bas });
    if (req.method === "OPTIONS") return new Response(null, { headers: { ...bas, "Access-Control-Allow-Methods": "GET, POST", "Access-Control-Allow-Headers": "Authorization, Content-Type, X-Not", "Access-Control-Max-Age": "86400" } });
    try {
      const yol = req.method + " " + u.pathname; if (!["POST /gonder", "GET /durum", "POST /sil"].includes(yol)) return ver({ hata: "yol" }, 404);
      if (req.method === "POST" && !izin.includes(o)) return ver({ hata: "kaynak" }, 403);
      const uid = await kimlik(req, env); if (!uid) return ver({ hata: "giris" }, 401);
      if (yol === "GET /durum") return ver({ l: await kutu(env).durum(uid) });
      if (yol === "POST /sil") { const g = JSON.parse((await req.text()).slice(0, 200) || "{}"), id = g && g.id; if (id !== undefined && !/^[0-9a-f]{16}$/.test(id)) return ver({ hata: "bilgi" }, 400); await kutu(env).sil(uid, id || ""); return ver({}); }
      return ver(await gonder(req, env, uid, req.headers.get("CF-Connecting-IP") || "", u.origin));
    } catch (e) { if (!e.durum) console.error(e); return ver({ hata: e.durum ? e.message : "sunucu" }, e.durum || 500); }
  }
};
