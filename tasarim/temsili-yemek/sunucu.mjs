/* Temsili yemek görselleri: node tasarim/temsili-yemek/sunucu.mjs → tarayıcıda http://127.0.0.1:8123/tasarim/temsili-yemek/
   Sayfa bütün tarifleri çizer ve PNG'leri buraya yollar; sonra `python tasarim/temsili-yemek/kucult.py` webp kopyaları üretir. */
import http from "node:http"; import fs from "node:fs"; import path from "node:path";
const KOK = process.cwd(), CIK = process.argv[2] || path.join(KOK, "tasarim/temsili-yemek/cikti");
fs.mkdirSync(CIK, { recursive: true });
const TUR = { ".html": "text/html;charset=utf-8", ".js": "text/javascript;charset=utf-8", ".webp": "image/webp" };
http.createServer((q, c) => {
  const u = new URL(q.url, "http://x");
  if (q.method === "POST") {
    const ad = (u.searchParams.get("ad") || "").replace(/[^a-z0-9-]/g, ""), p = [];
    q.on("data", d => p.push(d)).on("end", () => { fs.writeFileSync(path.join(CIK, ad + ".png"), Buffer.concat(p)); c.end("tamam"); }); return;
  }
  let f = path.join(KOK, decodeURIComponent(u.pathname)); if (f.endsWith(path.sep)) f += "index.html";
  if (!f.startsWith(KOK) || !fs.existsSync(f)) { c.statusCode = 404; return c.end(); }
  c.setHeader("Content-Type", TUR[path.extname(f)] || "application/octet-stream"); c.setHeader("Cache-Control", "no-store"); fs.createReadStream(f).pipe(c);
}).listen(8123, "127.0.0.1", () => console.log("http://127.0.0.1:8123/tasarim/temsili-yemek/"));
