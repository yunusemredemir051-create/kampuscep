// Karşılıklı oyunlar (2048, Sudoku, Hafıza, Kelime Avı, Refleks, Bilgi, Yılan): odalar, rastgele eşleşme ve hakemlik.
//   POST /duello { oyun, sev, tur: "ozel" | "acik" } → { kod }    oda kurar ya da bekleyen rakibin odasını bulur
//   GET  /duello/KOD (WebSocket)  ilk ileti { t:"gir", kim, ad?, jeton?, cihaz? } ; kim: gizli koltuk anahtarı, kopan oyuncu bununla yerine döner
//   oda iletileri: { t:"basla" } yalnızca kuran, çok kişilik oyunda · { t:"tekrar" } rövanş · { t:"cik" } · { t:"q", n } nabız cevabı · { t:"esitle" }
//   öbür iletiler hamledir; kuralları ve puanı oyunlar/karsi.js uygular. Sayfa puan ya da sonuç gönderemez.
// Bütün odalar tek nesnede durur: Cloudflare nesne başına açık kalma süresi saydığı için oda başına nesne açmak ücretsiz sınırı boşuna harcar.
// Bu maçlar "En iyi 10" tablosuna ve altına yazılmaz.
import { DurableObject } from "cloudflare:workers";
import "../../oyunlar/kurallar.js";
import "../../oyunlar/elmas-yilan/cekirdek.js";
import "../../oyunlar/karsi.js";
const { AYAR, Mac } = globalThis.KC_KARSI, HARF = "ABCDEFGHJKLMNPRSTUVYZ23456789";
const NABIZ = 5000, OLU = 16000, DONUS = 60000, BEKLE = 6e5, TOPLAN = 8000, ODA_COK = 600, SAKLA = 5000;
const kodUret = () => [...crypto.getRandomValues(new Uint8Array(5))].map(x => HARF[x % HARF.length]).join("");
export class Duello extends DurableObject {
  odalar = new Map(); dk = 0; hiz = new Map(); gun = 0; gunluk = new Map(); nabiz = null;
  constructor(ctx, env) { super(ctx, env); ctx.blockConcurrencyWhile(() => this.geriYukle().catch(e => this.kaza("duello-geri", e))); }
  kaza(yer, e) { console.error(yer, e); try { this.env.hataYaz && this.env.hataYaz({ yer: "sunucu:" + yer, m: String(e && e.message || e), iz: String(e && e.stack || "").split("\n")[1] || "", cihaz: "sunucu" }).catch(() => { }); } catch (h) { } }
  sinir(ip, ad, dk, gunde) { const z = Date.now(), d = Math.floor(z / 6e4), g = Math.floor(z / 864e5); if (d !== this.dk) { this.dk = d; this.hiz.clear(); } if (g !== this.gun) { this.gun = g; this.gunluk.clear(); } const a = ad + ip, n = (this.hiz.get(a) || 0) + 1, k = (this.gunluk.get(a) || 0) + 1; this.hiz.set(a, n); this.gunluk.set(a, k); return n <= dk && k <= gunde; }
  /* yurt ve okul ağında çok kişi aynı adresten çıkar: sınırlar ona göre geniştir */
  bul({ oyun, sev, tur }, ip) {
    if (typeof oyun !== "string" || !Object.prototype.hasOwnProperty.call(AYAR, oyun)) return { hata: "oyun" }; const A = AYAR[oyun]; if (!this.sinir(ip, "a", 40, 1500)) return { hata: "yavas" };
    tur = tur === "acik" ? "acik" : "ozel"; sev = tur === "acik" ? A.acik : A.sev.includes(sev) ? sev : A.acik;
    if (tur === "acik") for (const o of this.odalar.values()) if (o.tur === "acik" && o.oyun === oyun && !o.mac && !o.bitti && (o.k.some(x => x.ws) || !o.k.length && Date.now() - o.z < 5000) && o.k.length + o.soz < A.en) { this.sozVer(o); return { kod: o.kod }; }   /* kodu alıp henüz bağlanmamış oyuncunun yeri 5 saniye tutulur */
    if (this.odalar.size >= ODA_COK) return { hata: "yogun" }; let kod; do kod = kodUret(); while (this.odalar.has(kod));
    this.odalar.set(kod, { kod, oyun, sev, tur, k: [], mac: null, bitti: false, soz: 0, z: Date.now(), sz: 0, bos: Date.now() }); this.sozVer(this.odalar.get(kod)); this.nabizKur(); return { kod };
  }
  sozVer(o) { o.soz++; setTimeout(() => { o.soz = Math.max(0, o.soz - 1); }, 5000); }
  nabizKur() { if (!this.nabiz) this.nabiz = setInterval(() => { try { this.yokla(); } catch (e) { this.kaza("duello-yokla", e); } }, NABIZ); }
  yokla() {
    const z = Date.now();
    for (const o of [...this.odalar.values()]) {
      for (const x of [...o.k]) {
        if (x.ws) { if (z - x.gz > OLU) { const w = x.ws; this.koptu(o, x); try { w.close(1001, "nabiz"); } catch (e) { } } else this.ver(x, { t: "p", n: z }); }
        else if (z - x.kopuk > (o.mac ? DONUS : 20000)) this.ayril(o, x);
      }
      if (o.k.some(x => x.ws)) o.bos = 0; else if (!o.bos) o.bos = z;
      if (!this.odalar.has(o.kod)) continue; if (!o.mac && z - o.z > BEKLE) { o.k.forEach(x => this.ver(x, { t: "hata", m: "sure" })); this.sil(o); } else if (o.bos && z - o.bos > (o.mac ? DONUS : 40000)) this.sil(o);
    }
    if (!this.odalar.size) { clearInterval(this.nabiz); this.nabiz = null; }
  }
  sil(o) { clearTimeout(o.top); if (o.mac) o.mac.kapat(); o.mac = null; o.k.forEach(x => { const w = x.ws; x.ws = null; try { w && w.close(1000, "bitti"); } catch (e) { } }); this.odalar.delete(o.kod); this.ctx.storage.delete("m:" + o.kod).catch(() => { }); }
  ver(x, e) { try { if (x.ws) x.ws.send(JSON.stringify(e)); } catch (h) { } }
  oda(o) { const A = AYAR[o.oyun]; o.k.forEach((x, i) => this.ver(x, { t: "oda", kod: o.kod, oyun: o.oyun, sev: o.sev, tur: o.tur, en: A.en, ben: i, bitti: o.bitti, kisi: o.k.map(y => ({ ad: y.ad, av: y.av, kopuk: !y.ws, tekrar: !!y.tekrar })) })); }
  async fetch(req) {
    const [a, b] = Object.values(new WebSocketPair()); b.accept(); const cevap = new Response(null, { status: 101, webSocket: a }), hata = m => { try { b.send(JSON.stringify({ t: "hata", m })); b.close(1008, m); } catch (e) { } };
    const ip = req.headers.get("CF-Connecting-IP") || "", o = this.odalar.get(new URL(req.url).pathname.split("/").pop()); if (!this.sinir(ip, "g", 90, 5000)) { hata("yavas"); return cevap; } if (!o) { hata("yok"); return cevap; }
    let ben = null, son = 0, say = 0; const kapali = setTimeout(() => { if (!ben) hata("sure"); }, 9000);
    b.addEventListener("message", async e => { try {
      if (typeof e.data !== "string" || e.data.length > 8000) return; const z = Date.now(); if (z - son > 1000) { son = z; say = 0; } if (++say > 40) return; let m; try { m = JSON.parse(e.data); } catch (x) { return; } if (!m || typeof m !== "object") return;
      if (!ben) { if (m.t !== "gir" || ben === false) return; ben = false; const kim = await this.env.kimdir(m.jeton, m.cihaz); if (this.odalar.get(o.kod) !== o) return hata("yok"); const g = this.gir(o, b, m, kim); if (typeof g === "string") return hata(g); ben = g; clearTimeout(kapali); return; }
      if (ben.ws !== b) return; ben.gz = z; if (m.t === "q") { if (typeof m.n === "number" && z >= m.n && z - m.n < 5000) ben.rtt = ben.rtt ? ben.rtt * .6 + (z - m.n) * .4 : z - m.n; return; }
      if (m.t === "cik") { this.ayril(o, ben); return b.close(1000, "cik"); }
      if (m.t === "esitle") { if (z - (ben.es || 0) < 700) return; ben.es = z; return o.mac ? this.ver(ben, o.mac.durum(ben.yer)) : this.oda(o); }
      if (o.mac) { o.mac.hamle(ben.yer, m); return this.sakla(o); }
      if (m.t === "tekrar" && o.bitti) { ben.tekrar = true; this.oda(o); return this.hazirMi(o); }
      if (m.t === "basla" && o.k[0] === ben && o.tur === "ozel" && !o.bitti && o.k.filter(x => x.ws).length > 1) return this.baslat(o);
    } catch (h) { this.kaza("duello", h); } });
    const git = () => { clearTimeout(kapali); if (ben && ben.ws === b) this.koptu(o, ben); }; b.addEventListener("close", git); b.addEventListener("error", git);
    return cevap;
  }
  gir(o, ws, m, kim) {
    const an = String(m.kim || "").slice(0, 60), z = Date.now(); if (an.length < 16) return "sure"; let x = o.k.find(y => y.an === an) || kim && o.k.find(y => y.uid === kim.uid);
    if (x) { x.an = an; const w = x.ws; if (w) { this.ver(x, { t: "hata", m: "yeni" }); x.ws = null; try { w.close(1000, "yeni"); } catch (e) { } } x.ws = ws; x.gz = z; x.kopuk = 0; this.ver(x, { t: "p", n: z }); if (o.mac) { o.mac.kopuk(x.yer, false); this.ver(x, o.mac.durum(x.yer)); } else { this.oda(o); this.hazirMi(o); } return x; }
    if (o.mac || o.bitti) return "basladi"; const A = AYAR[o.oyun]; if (o.k.length >= A.en) return "dolu";
    x = { an, ws, gz: z, kopuk: 0, rtt: 0, uid: kim && kim.uid || "", ad: kim && kim.ad || this.env.adBak(m.ad) || "Misafir " + (100 + crypto.getRandomValues(new Uint16Array(1))[0] % 900), av: kim && kim.av || "", y: kim && kim.yilan || 0, tekrar: false };
    o.k.push(x); o.soz = Math.max(0, o.soz - 1); o.z = z; this.ver(x, { t: "p", n: z }); this.oda(o); this.hazirMi(o); return x;
  }
  /* iki kişilik oyun ikinci oyuncu gelince; rastgele bilgi yarışması iki kişi olunca 8 saniye bekleyip; arkadaş yarışması kuran deyince başlar */
  hazirMi(o) {
    const A = AYAR[o.oyun], v = o.k.filter(x => x.ws); if (o.mac) return; if (o.bitti) { if (v.length > 1 && v.length === o.k.length && v.every(x => x.tekrar)) this.baslat(o); return; }
    if (v.length === A.en) return this.baslat(o); if (o.tur === "acik" && v.length > 1 && !o.top) { o.top = setTimeout(() => { o.top = null; if (!o.mac && !o.bitti && o.k.filter(x => x.ws).length > 1) this.baslat(o); }, TOPLAN); o.k.forEach(x => this.ver(x, { t: "toplan", ms: TOPLAN })); }
  }
  motor(o, ek) {
    return new Mac({ ...ek, veri: this.env.veri, simdi: () => Date.now(), sonra: (ms, f) => setTimeout(() => { try { f(); this.sakla(o); } catch (e) { this.kaza("duello-motor", e); } }, ms), iptal: n => clearTimeout(n), rtt: i => (o.k.find(x => x.yer === i) || {}).rtt,
      gonder: (i, e) => { const x = o.k.find(y => y.yer === i); if (x) this.ver(x, e); },
      bitti: () => { o.mac = null; o.bitti = true; o.z = Date.now(); o.k.forEach(x => { x.tekrar = false; }); this.ctx.storage.delete("m:" + o.kod).catch(() => { }); } });
  }
  baslat(o) {
    clearTimeout(o.top); o.top = null; o.bitti = false; o.k = o.k.filter(x => x.ws); o.k.forEach((x, i) => { x.yer = i; x.tekrar = false; }); const t = crypto.getRandomValues(new Int32Array(1))[0];
    o.mac = this.motor(o, { oyun: o.oyun, sev: o.sev, tohum: t, kisi: o.k.map(x => ({ ad: x.ad, av: x.av, y: x.y })) }); o.mac.basla(); o.sz = 0; this.sakla(o);
  }
  koptu(o, x) { x.ws = null; x.kopuk = Date.now(); if (o.mac) o.mac.kopuk(x.yer, true); else this.oda(o); }
  ayril(o, x) { const m = o.mac; x.ws = null; o.k = o.k.filter(y => y !== x); if (m) { m.ayril(x.yer); this.oda(o); } else { if (o.k.length) { this.oda(o); this.hazirMi(o); } } if (!o.k.length) this.sil(o); }
  /* Sunucu yeniden başlarsa maç son saklanan hâlinden sürer; oyuncular kendiliğinden yeniden bağlanır */
  sakla(o) { const z = Date.now(); if (!o.mac || z - o.sz < SAKLA) return; o.sz = z; this.ctx.storage.put("m:" + o.kod, { z, kod: o.kod, oyun: o.oyun, sev: o.sev, tur: o.tur, k: o.k.map(({ ws, ...x }) => x), d: structuredClone(o.mac.yedek()) }).catch(e => this.kaza("duello-sakla", e)); }
  async geriYukle() {
    const z = Date.now(); for (const [a, y] of await this.ctx.storage.list({ prefix: "m:" })) {
      if (z - y.z > DONUS) { await this.ctx.storage.delete(a); continue; }
      const o = { kod: y.kod, oyun: y.oyun, sev: y.sev, tur: y.tur, k: y.k.map(x => ({ ...x, ws: null, gz: z, kopuk: z })), mac: null, bitti: false, soz: 0, z, sz: z, bos: z }; y.d.kop = y.d.kop.map(() => true); o.mac = this.motor(o, {}).yukle(y.d); this.odalar.set(o.kod, o);
    } if (this.odalar.size) this.nabizKur();
  }
}
