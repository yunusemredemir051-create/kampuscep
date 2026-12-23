// Yalancılar Kahvesi sunucu testi: 4 ayrı hesapla gerçek maç. Önce test.mjs'deki 1. ve 2. adımla yerel sunucu açılır (canlıya bağlanmaz).
import assert from "node:assert/strict"; import { execFileSync } from "node:child_process";
const S = "127.0.0.1:8787", O = "http://localhost:8900", J = u => execFileSync("node", [new URL("./test.mjs", import.meta.url).pathname, "jeton", u]).toString().trim(), ek = Date.now().toString(36).slice(-5);
const iste = async (y, g, j) => { const r = await fetch("http://" + S + y, { method: g ? "POST" : "GET", headers: { Origin: O, ...(j ? { Authorization: "Bearer " + j } : {}) }, body: g && JSON.stringify(g) }); return r.json(); }, bekle = ms => new Promise(r => setTimeout(r, ms));
const N = globalThis.WebSocket; class Oyuncu {
  constructor(ad, kar, jeton) { Object.assign(this, { ad, kar, jeton, kim: crypto.randomUUID(), el: [], olay: [], bekleyen: [] }); }
  gir(kod) { return new Promise((r, h) => { this.ws = new N("ws://" + S + "/masa/" + kod, { headers: { Origin: O } }); this.ws.onopen = () => this.ws.send(JSON.stringify({ t: "gir", kim: this.kim, kar: this.kar, jeton: this.jeton })); this.ws.onerror = h; this.ws.onmessage = e => { const m = JSON.parse(e.data); this.olay.push(m); this.al(m); if (["liste", "masa", "hata"].includes(m.t)) r(m); }; }); }
  de(m) { this.ws.send(JSON.stringify(m)); }
  al(m) {
    if (m.t === "masa") this.yer = m.yer; if (m.t === "dagit" || m.t === "durum") { this.el = m.el; this.masa = m.masa; } if (m.t === "at" && m.kim === this.yer) this.el = m.el;
    if (this.pasif) return;
    if (m.t === "sira" && m.kim === this.yer) setTimeout(() => { if (m.zorunlu || m.itiraz && Math.random() < 0.55) this.de({ t: "itiraz" }); else this.de({ t: "at", k: [Math.floor(Math.random() * this.el.length)] }); }, 50);
    if (m.t === "sec" && m.kim === this.yer) setTimeout(() => { for (let n = 0; n < 6; n++) this.de({ t: "ic", n }); }, 50);
  }
}
const js = ["a", "b", "c", "d"].map(x => J("m" + x + ek)), adlar = ["Ada", "Bora", "Cem", "Defne"].map(x => x + " " + ek), kar = ["hamdi", "selin", "selin", "nermin"]; for (let i = 0; i < 4; i++) await iste("/ad", { ad: adlar[i], av: "" }, js[i]);
const { kod } = await iste("/masa", { tur: "ozel" }); assert.match(kod, /^[A-Z0-9]{5}$/); const P = adlar.map((a, i) => new Oyuncu(a, kar[i], js[i])); for (const p of P) assert.equal((await p.gir(kod)).t, "liste");
const fazla = new Oyuncu("x", "tarik", J("mx" + ek)); assert.equal((await fazla.gir(kod)).m, "dolu"); console.log("✓ kodla 4 kişi oturdu, beşinci alınmadı");
P[1].de({ t: "basla" }); await bekle(300); assert.ok(!P[0].olay.some(m => m.t === "basla")); P[0].de({ t: "basla" }); await bekle(2500); assert.equal(new Set(P.map(p => p.yer)).size, 4); const kk = P[0].olay.find(m => m.t === "basla").kisi.map(x => x.kar); assert.equal(new Set(kk).size, 4); console.log("✓ yalnızca kuran başlattı, dört ayrı karakter");
await bekle(700); for (const p of P) { const d = p.olay.find(m => m.t === "dagit"); assert.equal(d.el.length, 5); assert.ok(!JSON.stringify(d.kisi).match(/"el"|tuzlu/)); } console.log("✓ herkese yalnızca kendi eli gitti");
// kural dışı hamleler
const o1 = P[0].olay.length; P[0].de({ t: "at", k: [0, 0, 9, -1, "a"] }); P[2].de({ t: "ic", n: 0 }); P[3].de({ t: "itiraz" });
// kopan oyuncu: yerine bot, sonra geri dönüş
await bekle(6000); P[2].ws.close(); await bekle(1200); assert.ok(P[0].olay.some(m => m.t === "bot" && m.kim === P[2].yer && m.bot)); await bekle(3000); assert.equal((await P[2].gir(kod)).t, "masa"); await bekle(400); assert.ok(P[2].olay.some(m => m.t === "durum")); assert.ok(P[0].olay.some(m => m.t === "bot" && m.kim === P[2].yer && !m.bot)); console.log("✓ kopanın yerine bot geçti, dönünce koltuğunu aldı");
const t0 = Date.now(); while (!P[0].olay.some(m => m.t === "bitti")) { await bekle(500); if (Date.now() - t0 > 15 * 6e4) throw new Error("bitmedi"); } await bekle(1500);
const b = P[0].olay.find(m => m.t === "bitti"); for (const m of P[0].olay.filter(m => m.t === "ac")) assert.equal(m.yalan, m.kart.some(c => c !== m.masa && c !== "J")); assert.equal(b.sira.length, 4); const kz = P.find(p => p.yer === b.kazanan), pu = P.map(p => p.olay.find(m => m.t === "puan")); assert.equal(kz.olay.find(m => m.t === "puan").puan, 100); assert.deepEqual(pu.map(x => x.puan).sort((a, b) => a - b), [0, 25, 50, 100]); console.log("✓ maç sonuna kadar oynandı, puanlar:", P.map((p, i) => p.ad.split(" ")[0] + " " + pu[i].puan).join(", "), "·", P[0].olay.filter(m => m.t === "dagit").length, "el");
const tb = await iste("/tablo?oyun=yalancilar-kahvesi", null, js[0]); assert.ok(tb.ilk.some(x => x.ad === kz.ad && x.puan === 100)); console.log("✓ tabloya yazıldı"); assert.equal((await iste("/bitir", { oyun: "yalancilar-kahvesi", bilet: "x", kayit: {} }, js[0])).hata, "bilet");
const a1 = await iste("/masa", { tur: "acik" }), a2 = await iste("/masa", { tur: "acik" }); assert.equal(a1.kod, a2.kod); const m1 = new Oyuncu("g", "tarik", ""); assert.match((await m1.gir(a1.kod)).kisi[0].ad, /^Misafir \d+$/); console.log("✓ rastgele eşleşme aynı masaya oturttu, misafir adı verildi"); process.exit(0);
