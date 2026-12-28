// Yalnızca bilgisayarda deneme içindir: duello.js'i Cloudflare aracı kurmadan Node üzerinde açar. Yayında kullanılmaz; asıl deneme GitHub'da gerçek araçla yapılır.
//   node taklit.mjs [kapı=8787]     sonra: node test-duello.mjs   ya da sayfada window.KC_MASA_SUNUCU = "http://127.0.0.1:8787"
import http from "node:http"; import { createHash } from "node:crypto"; import { registerHooks } from "node:module"; import { readFileSync } from "node:fs"; import { DatabaseSync } from "node:sqlite";
registerHooks({ resolve: (a, b, c) => a === "cloudflare:workers" ? { url: "data:text/javascript,export class DurableObject{constructor(c,e){this.ctx=c;this.env=e}}", shortCircuit: true } : a.endsWith(".json") ? { url: new URL(a, b.parentURL).href + "?j", shortCircuit: true } : c(a, b),
  load: (u, c, n) => u.endsWith(".json?j") ? { format: "module", shortCircuit: true, source: "export default " + readFileSync(new URL(u.slice(0, -2)), "utf8") } : u.startsWith("file:") && u.endsWith(".js") ? { format: "module", shortCircuit: true, source: readFileSync(new URL(u), "utf8") } : n(u, c) });
class Uc { constructor() { this.d = {}; } accept() { } addEventListener(t, f) { (this.d[t] ||= []).push(f); } vur(t, e = {}) { (this.d[t] || []).forEach(f => f(e)); } send(v) { this.karsi?.cik(v); } close() { this.karsi?.kapat(); } }
globalThis.WebSocketPair = class { constructor() { this[0] = {}; this[1] = new Uc(); this[0].uc = this[1]; } }; globalThis.Response = class { constructor(b, o) { Object.assign(this, o); } };
/* Cloudflare gibi: bu işlevler bir nesnenin üyesi olarak çağrılırsa hata verir */
for (const a of ["setTimeout", "clearTimeout", "setInterval", "clearInterval"]) { const f = globalThis[a]; globalThis[a] = function (...x) { if (this !== undefined && this !== globalThis) throw new TypeError("Illegal invocation"); return f(...x); }; }
const { Duello } = await import("./duello.js"), V = Object.fromEntries(["kelimeler", "sorular", "sudoku"].map(x => [x, JSON.parse(readFileSync(new URL("../../oyunlar/veri/" + x + ".json", import.meta.url)))]));
/* puan tablosu ve elmas hesabı: aynı Tablo sınıfı, bellekte açılan veritabanıyla */
const { Tablo } = await import("./index.js"), db = new DatabaseSync(":memory:"), TBL = new Tablo({ storage: { getAlarm: async () => 1, setAlarm: async () => {}, sql: { exec(s, ...a) { if (/;\s*\S/.test(s)) { db.exec(s); return { toArray: () => [] }; } const q = db.prepare(s), l = /^\s*SELECT|RETURNING/i.test(s) ? q.all(...a) : (q.run(...a), []); return { toArray: () => l }; } } } }, {});
const kutu = new Map(), depo = { put: async (k, v) => { kutu.set(k, structuredClone(v)); }, delete: async k => kutu.delete(k), list: async () => new Map(kutu) };
const yeni = () => new Duello({ storage: depo, blockConcurrencyWhile: f => f() }, { veri: V, adBak: a => /^[\p{L}\d ]{2,24}$/u.test(a || "") ? a : "", kimdir: async (j, c) => c ? TBL.masaKisi(null, "m:" + c) : null, hataYaz: async h => console.log("HATA", h) });
let N = yeni(); const uclar = new Set();
const s = http.createServer(async (q, r) => {
  const b = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "*", "Content-Type": "application/json" }; if (q.method === "OPTIONS") return r.writeHead(204, b).end(); let g = ""; for await (const x of q) g += x;
  if (q.url === "/duello") { const v = N.bul(JSON.parse(g), q.headers["cf-connecting-ip"] || "yerel"); return r.writeHead(v.kod ? 200 : 429, b).end(JSON.stringify(v)); }
  const u = new URL(q.url, "http://x"), yol = { "/tablo": "tablo", "/basla": "basla", "/yilan": "yilan", "/ad": "ad" }[u.pathname]; if (yol) { const y = g ? JSON.parse(g) : { oyun: u.searchParams.get("oyun") }, v = await TBL.istek(yol, y, null, "yerel", y.cihaz ? "m:" + y.cihaz : ""); return r.writeHead(v.d || 200, b).end(JSON.stringify(v.h ? { hata: v.h } : v.v)); }
  if (u.pathname === "/elmas") { TBL.ylVer("m:" + u.searchParams.get("cihaz"), +u.searchParams.get("n")); return r.writeHead(200, b).end("{}"); }
  /* sunucunun yeniden başlaması: bütün bağlantılar kopar, bellek boşalır, saklanandan kurulur */
  if (q.url === "/yeniden") { clearInterval(N.nabiz); for (const o of N.odalar.values()) { o.mac?.kapat(); clearTimeout(o.top); } N.odalar = new Map(); for (const u of [...uclar]) { u.d = {}; u.karsi.kapat(); } N = yeni(); return r.writeHead(200, b).end("{}"); }
  r.writeHead(404, b).end('{"hata":"yol"}');
});
s.on("upgrade", async (q, k) => {
  k.write("HTTP/1.1 101 Switching Protocols\r\nUpgrade: websocket\r\nConnection: Upgrade\r\nSec-WebSocket-Accept: " + createHash("sha1").update(q.headers["sec-websocket-key"] + "258EAFA5-E914-47DA-95CA-C5AB0DC85B11").digest("base64") + "\r\n\r\n"); let uc, bek = [], t = Buffer.alloc(0), bitti = false;
  const cik = v => { if (k.destroyed) return; const d = Buffer.from(v), h = d.length < 126 ? Buffer.from([0x81, d.length]) : d.length < 65536 ? Buffer.from([0x81, 126, d.length >> 8, d.length & 255]) : null; k.write(Buffer.concat([h, d])); }, kapat = () => { if (bitti) return; bitti = true; uclar.delete(uc); if (!k.destroyed) { k.write(Buffer.from([0x88, 0])); k.end(); } uc?.vur("close"); };
  k.on("error", kapat).on("close", kapat).on("data", x => { t = Buffer.concat([t, x]); for (;;) { if (t.length < 6) return; let n = t[1] & 127, i = 2; if (n === 126) { n = t.readUInt16BE(2); i = 4; } else if (n === 127) return kapat(); if (t.length < i + 4 + n) return; const m = t.subarray(i, i + 4), d = Buffer.from(t.subarray(i + 4, i + 4 + n)); for (let j = 0; j < n; j++) d[j] ^= m[j & 3]; const op = t[0] & 15; t = t.subarray(i + 4 + n); if (op === 8) return kapat(); if (op === 1) uc ? uc.vur("message", { data: d.toString() }) : bek.push(d.toString()); } });
  const c = await N.fetch({ url: "http://x" + q.url, headers: { get: a => q.headers[a.toLowerCase()] || "yerel" } }); uc = c.webSocket.uc; uc.karsi = { cik, kapat }; uclar.add(uc); if (N.odalar.get(q.url.split("/").pop()) == null) { cik('{"t":"hata","m":"yok"}'); return kapat(); } bek.forEach(d => uc.vur("message", { data: d }));
});
s.listen(+(process.argv[2] || 8787), "127.0.0.1", () => console.log("deneme sunucusu açık"));
