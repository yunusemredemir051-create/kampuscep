// Yalancılar Kahvesi odaları. Kartları burada, sunucuda dağıtırız: her oyuncuya yalnızca kendi eli gönderilir.
//   POST /masa  { tur: "ozel" | "acik", yer? }  → { kod }      özel masa açar ya da boş yeri olan açık masayı bulur
//   GET  /masa/KOD  (WebSocket)                       ilk ileti: { t:"gir", kim, kar, jeton? } ; kim: tarayıcının tuttuğu gizli koltuk anahtarı
// İletiler: { t:"at", k:[…] } · { t:"itiraz" } · { t:"kes", n } · { t:"soz", n } · { t:"basla" } (özel masada kuran) · { t:"cik" }
import { DurableObject } from "cloudflare:workers";
import "../../oyunlar/yalancilar-kahvesi/kural.js";
const Y = globalThis.KC_YALANCI, HARF = "ABCDEFGHJKLMNPRSTUVYZ23456789", ACIK_BEKLE = 15000;
export const kodUret = () => [...crypto.getRandomValues(new Uint8Array(5))].map(x => HARF[x % HARF.length]).join("");

/* açık masaları tutan tek nesne: rastgele eşleşme */
export class Salon extends DurableObject {
  acik = null; hiz = new Map(); dk = 0;
  bul(tur, ip) {
    const z = Date.now(), d = Math.floor(z / 60e3); if (d !== this.dk) { this.dk = d; this.hiz.clear(); } const n = (this.hiz.get(ip) || 0) + 1; this.hiz.set(ip, n); if (n > 40) return null;
    if (tur !== "acik") return { kod: kodUret(), yeni: true };
    if (this.acik && this.acik.n < 4 && z - this.acik.z < ACIK_BEKLE - 2500) { this.acik.n++; return { kod: this.acik.kod }; }
    this.acik = { kod: kodUret(), n: 1, z }; return { kod: this.acik.kod, yeni: true };
  }
}

export class Masa extends DurableObject {
  tur = null; k = []; oyun = null; zaman = null; kod = "";
  ac(kod, tur) { if (this.tur) return false; this.tur = tur; this.kod = kod; this.kapan = setTimeout(() => this.kapat(), 6e5); return true; }
  kapat() { clearTimeout(this.kapan); clearTimeout(this.zaman); if (this.oyun) this.oyun.durdur(); this.k.forEach(x => { try { x.ws && x.ws.close(1000, "bitti"); } catch (e) {} }); this.oyun = null; this.k = []; this.tur = null; }
  async fetch(req) {
    if (!this.tur) return new Response("yok", { status: 404 }); const [a, b] = Object.values(new WebSocketPair()); b.accept(); let ben = null, son = 0, say = 0;
    const kapali = setTimeout(() => { if (!ben) b.close(1008, "sure"); }, 9000), hata = m => { try { b.send(JSON.stringify({ t: "hata", m })); b.close(1008, m); } catch (e) {} };
    b.addEventListener("message", async e => {
      if (typeof e.data !== "string" || e.data.length > 4000) return; const z = Date.now(); if (z - son > 1000) { son = z; say = 0; } if (++say > 12) return; let m; try { m = JSON.parse(e.data); } catch (x) { return; } if (!m || typeof m !== "object") return;
      if (!ben) { if (m.t !== "gir" || ben === false) return; ben = false; const kim = await this.env.kimdir(m.jeton); ben = this.gir(b, m, kim); if (!ben) return hata(this.oyun ? "basladi" : "dolu"); clearTimeout(kapali); return; }
      if (ben.ws !== b) return; if (m.t === "yasa") return b.send('{"t":"yasa"}'); if (m.t === "cik") { this.cik(ben, true); return b.close(1000, "cik"); }
      if (m.t === "kar" && !this.oyun && Y.KAR.includes(m.kar)) { ben.kar = m.kar; return this.liste(); }
      if (m.t === "basla" && this.tur === "ozel" && this.k[0] === ben && !this.oyun) return this.baslat();
      if (m.t === "soz" && Number.isInteger(m.n) && m.n >= 0 && m.n < Y.SOZ.length && z - (ben.sz || 0) > 2500) { ben.sz = z; return this.yay({ t: "soz", kim: this.oyun ? ben.yer : this.k.indexOf(ben), n: m.n }); }
      if (this.oyun && ben.yer != null) this.oyun.hamle(ben.yer, m);
    });
    const git = () => { clearTimeout(kapali); if (ben && ben.ws === b) this.cik(ben, false); }; b.addEventListener("close", git); b.addEventListener("error", git);
    return new Response(null, { status: 101, webSocket: a });
  }
  gir(ws, m, kim) {
    const an = String(m.kim || "").slice(0, 60); if (an.length < 16) return null; let x = this.k.find(y => y.an === an);
    if (x) { try { x.ws && x.ws.close(1000, "yeni"); } catch (e) {} x.ws = ws; if (this.oyun) { this.oyun.botYap(x.yer, false); this.ver(x, { t: "masa", yer: x.yer, kod: this.kod, tur: this.tur }); this.ver(x, this.oyun.durum(x.yer)); } else this.liste(); return x; }
    if (this.oyun || this.k.length >= 4) return null; if (kim && this.k.some(y => y.uid === kim.uid)) return null;     // bir hesap masaya bir kez oturur
    x = { an, ws, uid: kim && kim.uid, ad: kim && kim.ad || "Misafir " + (100 + crypto.getRandomValues(new Uint16Array(1))[0] % 900), av: kim && kim.av || "", kar: Y.KAR.includes(m.kar) ? m.kar : Y.KAR[0] }; this.k.push(x);
    if (this.tur === "acik") { if (this.k.length === 4) { clearTimeout(this.zaman); this.zaman = setTimeout(() => this.baslat(), 1500); } else if (!this.zaman) { this.dolum = Date.now() + ACIK_BEKLE; this.zaman = setTimeout(() => this.baslat(), ACIK_BEKLE); } }
    this.liste(); return x;
  }
  ver(x, e) { try { if (x.ws) x.ws.send(JSON.stringify(e)); } catch (h) {} }
  yay(e) { this.k.forEach(x => this.ver(x, e)); }
  liste() { this.k.forEach((x, i) => this.ver(x, { t: "liste", kod: this.kod, tur: this.tur, ben: i, kuran: i === 0, sn: this.dolum ? Math.max(0, Math.ceil((this.dolum - Date.now()) / 1000)) : 0, kisi: this.k.map(y => ({ ad: y.ad, av: y.av, kar: y.kar })) })); }
  cik(x, tam) {
    if (!this.oyun) { this.k = this.k.filter(y => y !== x); if (!this.k.length) return this.kapat(); return this.liste(); }
    x.ws = null; if (tam) x.an = "-"; this.oyun.botYap(x.yer, true); if (!this.k.some(y => y.ws)) { clearTimeout(this.kapan); this.kapan = setTimeout(() => { if (!this.k.some(y => y.ws)) this.kapat(); }, 45000); }
  }
  baslat() {
    clearTimeout(this.zaman); this.zaman = null; if (this.oyun || !this.k.length) return; clearTimeout(this.kapan); this.kapan = setTimeout(() => this.kapat(), 45 * 6e4);
    // aynı karakteri seçenlerden sonrakine boştaki verilir; boş koltuklara bot oturur
    const bos = new Set(Y.KAR), kt = this.k.map(x => { const kar = bos.has(x.kar) ? x.kar : [...bos][0]; bos.delete(kar); return { ad: x.ad, kar, x }; }); for (const kar of [...bos].sort(() => crypto.getRandomValues(new Int8Array(1))[0])) if (kt.length < 4) kt.push({ ad: Y.AD[kar], kar, bot: true });
    for (let i = 3; i > 0; i--) { const j = crypto.getRandomValues(new Uint8Array(1))[0] % (i + 1); [kt[i], kt[j]] = [kt[j], kt[i]]; } kt.forEach((y, i) => { if (y.x) y.x.yer = i; });
    this.gercek = this.k.filter(x => x.uid).length; this.k.forEach(x => this.ver(x, { t: "masa", yer: x.yer, kod: this.kod, tur: this.tur }));
    this.oyun = new Y.Oyun({ koltuk: kt.map(y => ({ ad: y.ad, kar: y.kar, bot: y.bot })), gonder: (i, e) => { const x = this.k.find(y => y.yer === i); if (x) this.ver(x, e); }, sonra: (ms, f) => setTimeout(f, ms), bitti: s => this.bitti(s) }); this.oyun.basla();
  }
  /* puan: yalnızca en az iki girişli gerçek oyuncu varken; geçilen her gerçek rakip 25, birincilik ayrıca 25 */
  async bitti(sira) {
    if (this.gercek >= 2) for (const x of this.k) if (x.uid && x.an !== "-") {
      const yer = sira.indexOf(x.yer), gec = this.k.filter(y => y !== x && y.uid && sira.indexOf(y.yer) > yer).length, puan = gec * 25 + (yer === 0 ? 25 : 0);
      try { const s = await this.env.puanYaz(x.uid, puan, this.k.filter(y => y !== x && y.uid).map(y => y.uid)); this.ver(x, { t: "puan", puan, ...s }); } catch (e) { console.error(e); }
    }
    this.kapan2 = setTimeout(() => this.kapat(), 4000);
  }
}
