/* Taslak sayfaların verisi: gerçek menü, fotoğraf eşleşmesi ve fiyatlar siteden okunur. node tasarim/yon/veri_uret.mjs [ilk gün] */
import fs from "node:fs"; import vm from "node:vm";
const oku = f => fs.readFileSync(f, "utf8");
const bos = new Proxy(function () {}, { get: (h, k) => k === Symbol.toPrimitive ? () => "" : k === Symbol.iterator ? function* () {} : k === "length" ? 0 : k === "then" ? undefined : bos, set: () => true, apply: () => bos, construct: () => bos, has: () => true });
const w = { document: bos, localStorage: bos, sessionStorage: bos, navigator: { userAgent: "", language: "tr" }, location: { pathname: "/", href: "/", search: "", hash: "" }, console, setTimeout: () => 0, setInterval: () => 0, clearTimeout() {}, addEventListener() {}, matchMedia: () => bos, MutationObserver: class { observe() {} disconnect() {} }, IntersectionObserver: class { observe() {} }, Image: class {}, requestAnimationFrame: () => 0, fetch: () => new Promise(() => {}) };
w.window = w; w.self = w; w.globalThis = w; vm.createContext(w);
vm.runInContext(oku("veri.js") + ";window.__V={yurtMenuleri,uniEviMenuleri,takvim};", w);
const yf = oku("yemekfoto.js"); vm.runInContext(yf, w);
const a = yf.indexOf("const KYK_KAHVALTI"), b = yf.indexOf("function tlYaz"); vm.runInContext("window.__F=(function(){" + yf.slice(a, b) + "return kykFiyat})();", w);
const { yurtMenuleri, uniEviMenuleri, takvim } = w.__V, F = w.KC_FOTO, ilk = process.argv[2] || "2026-12-27", gunler = Object.keys(yurtMenuleri["ahmet-kabakli"]).filter(k => /^\d{4}/.test(k) && k >= ilk).sort();
const dosya = new Set(), yemek = (ad, yer, ogun) => { const f = F.bul(ad.trim(), yer), y = f.startsWith("temsili/") ? "gorseller/" + f : "gorseller/yemek/" + f; dosya.add(y + ".webp"); const o = { ad: ad.trim(), f: y + ".webp" }; if (f.startsWith("temsili/")) o.t = 1; if (yer === "yurt") { const p = w.__F(ad, ogun); if (p) { o.tl = p.tl; o.g = p.g; } } return o; };
const grup = (l, yer, ogun) => l.map(s => Array.from(F.ayir(s)).map(x => yemek(x, yer, ogun)));
const c = { yurt: {}, evi: {}, takvim: takvim.filter(o => (o.bit || o.bas) >= ilk).slice(0, 8) };
for (const g of gunler) { const m = yurtMenuleri["ahmet-kabakli"][g]; c.yurt[g] = { kahvalti: grup(m.kahvalti, "yurt", "kahvalti"), aksam: grup(m.aksam, "yurt", "aksam"), not: m.aksamNotu }; const u = uniEviMenuleri[g]; if (Array.isArray(u)) c.evi[g] = grup(u, "unievi", ""); }
const yok = [...dosya].filter(f => !fs.existsSync(f)); if (yok.length) throw new Error("Eksik görsel: " + yok);
fs.writeFileSync("tasarim/yon/veri-yon.js", "/* veri_uret.mjs üretir, elle düzenlenmez */\nwindow.YON_VERI = " + JSON.stringify(c) + ";\n");
fs.writeFileSync("tasarim/yon/gorsel-listesi.txt", [...dosya].sort().join("\n") + "\n");
console.log(gunler.length, "gün", dosya.size, "görsel"); console.log(JSON.stringify(c.yurt[gunler[0]].aksam)); console.log(JSON.stringify(c.yurt[gunler[0]].kahvalti));
