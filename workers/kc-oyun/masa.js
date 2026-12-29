// Yalancılar Kahvesi odaları. Kartları burada, sunucuda dağıtırız: her oyuncuya yalnızca kendi eli gönderilir.
//   POST /masa  { tur: "ozel" | "acik", yer? }  → { kod }      özel masa açar ya da boş yeri olan açık masayı bulur
//   GET  /masa/KOD  (WebSocket)                       ilk ileti: { t:"gir", kim, kar, jeton?, cihaz? } ; kim: gizli koltuk anahtarı, cihaz: girişsiz oyuncunun gizli cihaz anahtarı
// Ek iletiler: { t:"bak", y, p, g } baş yönü ve kartlarını eline alma (kaydedilmez, yalnızca aktarılır) · { t:"yaz", m } mesaj (yalnızca giriş yapan, 5 sn'de 1)
//   { t:"esya", kime, e } altınla eşya atma · { t:"sikayet", kim, neden } yöneticiye bildirim · { t:"altin" } bakiyeyi sorar
// Bekleme odası: { t:"hazir", v } · { t:"kar", kar } · yalnızca kuran: { t:"botEkle" } · { t:"botSil", i } · { t:"at-disari", i } · { t:"basla" }
// Bağlantı: { t:"yasa" } nabız (22 sn gelmezse kopmuş sayılır) · { t:"arka", v } telefon arka plana alındı / geri geldi · { t:"esitle" } masanın o anki hâlini yeniden ister
// Hata iletileri: yok (böyle bir masa yok) · dolu · basladi · yeni (aynı oyuncu başka yerden girdi) · atildi · sure
// Oyun iletileri: { t:"at", k:[…] } · { t:"itiraz" } · { t:"kes", n } · { t:"cik" }
import { DurableObject } from "cloudflare:workers";
import "../../oyunlar/yalancilar-kahvesi/kural.js";
const Y = globalThis.KC_YALANCI, HARF = "ABCDEFGHJKLMNPRSTUVYZ23456789", ACIK_BEKLE = 15000;
export const ESYA = { domates: 5, yumurta: 5, gul: 5, terlik: 5, pasta: 5, simit: 5, yogurt: 5, cay: 5 }, ODUL = [20, 15, 10, 5], NEDEN = ["kufur", "taciz", "spam", "hile", "diger"], YAZ_ARA = 5000;
/* mesaj düz metindir: denetim karakterleri ve bağlantılar ayıklanır; sayfa da textContent ile basar */
export const duzMetin = s => String(s == null ? "" : s).normalize("NFC").replace(/[\p{Cc}\p{Cf}\p{Zl}\p{Zp}]+/gu, " ").replace(/(?:https?:\/\/|www\.)\S*/giu, "").replace(/\b[\p{L}\d-]+(?:\.[\p{L}\d-]+)*\.(?:com|net|org|io|me|co|tr|gg|ly|xyz|info|app|dev|link|site|online)\b\S*/giu, "").replace(/\s+/g, " ").trim().slice(0, 120);
const AD_RE = /^[\p{L}0-9][\p{L}0-9 ._-]{0,18}[\p{L}0-9.]$/u, misafirAd = a => { a = String(a || "").normalize("NFC").replace(/\s+/g, " ").trim(); return AD_RE.test(a) && !/admin|y[oö]netici|moderat|kampüscepte|kampuscepte/i.test(a) ? a : ""; };
const ozet = async s => [...new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode("kc-masa:" + s)))].slice(0, 8).map(x => x.toString(16).padStart(2, "0")).join("");
export const kodUret = () => [...crypto.getRandomValues(new Uint8Array(5))].map(x => HARF[x % HARF.length]).join("");

/* açık masaları tutan tek nesne: rastgele eşleşme */
export class Salon extends DurableObject {
  acik = null; hiz = new Map(); dk = 0; gun = 0; gunluk = new Map();
  bul(tur, ip) {
    const z = Date.now(), d = Math.floor(z / 60e3); if (d !== this.dk) { this.dk = d; this.hiz.clear(); } const n = (this.hiz.get(ip) || 0) + 1; this.hiz.set(ip, n); if (n > 12) return null; const g = Math.floor(z / 864e5); if (g !== this.gun) { this.gun = g; this.gunluk = new Map(); } if (tur !== "acik" || !this.acik || this.acik.n >= 4 || z - this.acik.z >= ACIK_BEKLE - 2500) { const t = (this.gunluk.get(ip) || 0) + 1; if (t > 150) return null; this.gunluk.set(ip, t); }   /* yeni masa: bağlantı başına dakikada 12, günde 150 */
    if (tur !== "acik") return { kod: kodUret(), yeni: true };
    if (this.acik && this.acik.n < 4 && z - this.acik.z < ACIK_BEKLE - 2500) { this.acik.n++; return { kod: this.acik.kod }; }
    this.acik = { kod: kodUret(), n: 1, z }; return { kod: this.acik.kod, yeni: true };
  }
}

const NABIZ = 4000, OLU = 22000, ODA_KOPUK = 45000, ARKA_BOT = 6000;
export class Masa extends DurableObject {
  tur = null; k = []; oyun = null; zaman = null; kod = ""; sohbet = []; izler = []; mac = ""; botlar = []; kuran = "";
  ac(kod, tur) { if (this.tur) return false; this.tur = tur; this.kod = kod; this.sureKur(4e4); /* 40 saniyede kimse oturmazsa masa kapanır; açık kalan boş masa günlük süreyi harcar */ this.nabizKur(); return true; }
  sureKur(ms) { clearTimeout(this.kapan); this.kapan = setTimeout(() => this.kapat(), ms); }
  nabizKur() { clearInterval(this.nabiz); this.nabiz = setInterval(() => { try { this.yokla(); } catch (e) { this.kaza("yokla", e); } }, NABIZ); }
  kapat() {
    clearTimeout(this.kapan); clearTimeout(this.zaman); clearInterval(this.nabiz); this.zaman = null; if (this.oyun) this.oyun.durdur(); this.k.forEach(x => { try { x.ws && x.ws.close(1000, "bitti"); } catch (e) {} });
    this.oyun = null; this.k = []; this.botlar = []; this.tur = null; this.kuran = ""; try { this.ctx.storage.deleteAll().catch(() => { }); } catch (e) { }
  }
  /* oyunda beklenmeyen hata: kişisel bilgi olmadan kaydedilir, maç sürer */
  kaza(yer, e) { console.error(yer, e); try { this.env.hataYaz && this.env.hataYaz({ yer: "sunucu:" + yer, m: String(e && e.message || e), iz: String(e && e.stack || "").split("\n")[1] || "", cihaz: "sunucu" }).catch(() => { }); } catch (h) { } }
  /* Sunucu yeniden başlarsa (yeni sürüm yayını, bakım) masa saklanan son hâlinden kurulur; oyuncular kendiliğinden yeniden bağlanır */
  sakla() { if (!this.oyun || !this.mac) return; try { this.ctx.storage.put("masa", { z: Date.now(), kod: this.kod, tur: this.tur, kuran: this.kuran, botlar: this.botlar, mac: this.mac, izler: this.izler, k: this.k.map(({ ws, ...x }) => x), oyun: this.oyun.yedek() }).catch(e => this.kaza("sakla", e)); } catch (e) { this.kaza("sakla", e); } }
  async geriYukle() {
    const y = await this.ctx.storage.get("masa"); if (!y || this.tur) return; if (Date.now() - y.z > 18e4) { await this.ctx.storage.deleteAll(); return; }
    Object.assign(this, { kod: y.kod, tur: y.tur, kuran: y.kuran, botlar: y.botlar, mac: y.mac, izler: y.izler, k: y.k.map(x => ({ ...x, ws: null, mik: false, ice: null, iz: 0, atiyor: false, kopuk: Date.now() })) }); this.oyun = this.motor(y.oyun.k.map(x => ({ ad: x.ad, kar: x.kar, bot: x.bot }))); this.oyun.yukle(y.oyun); this.k.forEach(x => { if (x.yer != null) this.oyun.k[x.yer].bot = true; }); this.sureKur(45 * 6e4); this.nabizKur(); this.oyun.devam();
  }
  /* nabzı kesilen bağlantı kapanmış sayılır; bekleme odasında kopan 45 saniye yerini korur; kuran koparsa ya da çıkarsa masa sıradaki oyuncuya geçer */
  yokla() {
    const z = Date.now(); for (const x of [...this.k]) if (x.ws && z - x.gz > OLU) { const w = x.ws; this.cik(x, false); try { w.close(1001, "nabiz"); } catch (e) { } }
    if (this.oyun) { for (const x of this.k) if (x.ws && x.arka && z - x.arka > ARKA_BOT) this.oyun.botYap(x.yer, true); return; }
    const n = this.k.length; this.k = this.k.filter(x => x.ws || z - x.kopuk < ODA_KOPUK); if (this.tur && !this.k.length && n) return this.kapat(); if (this.k.length !== n || this.kuranBak()) this.liste();
  }
  kuranBak() { const x = this.k.find(y => y.an === this.kuran), z = Date.now(); if (x && (x.ws || z - x.kopuk < 8000)) return false; const s = this.k.find(y => y.ws); if (!s || s === x) return false; this.kuran = s.an; return true; }
  async fetch(req) {
    const [a, b] = Object.values(new WebSocketPair()); b.accept(); const cevap = new Response(null, { status: 101, webSocket: a }), hata = m => { try { b.send(JSON.stringify({ t: "hata", m })); b.close(1008, m); } catch (e) {} };
    if (!this.tur) await this.ctx.blockConcurrencyWhile(() => this.geriYukle().catch(e => this.kaza("geri", e))); if (!this.tur) { hata("yok"); return cevap; } let ben = null, son = 0, say = 0;
    const kapali = setTimeout(() => { if (!ben) hata("sure"); }, 9000);
    b.addEventListener("message", async e => { try {
      if (typeof e.data !== "string" || e.data.length > 9000) return; const z = Date.now(); if (ben && ben.ws === b) ben.gz = z; if (z - son > 1000) { son = z; say = 0; } if (++say > 24) return; let m; try { m = JSON.parse(e.data); } catch (x) { return; } if (!m || typeof m !== "object") return;
      if (!ben) { if (m.t !== "gir" || ben === false) return; ben = false; const kim = await this.env.kimdir(m.jeton, m.cihaz); if (kim) kim.kn = await ozet(kim.uid); if (!this.tur) return hata("yok"); const g = this.gir(b, m, kim); if (typeof g === "string") return hata(g); ben = g; clearTimeout(kapali); return; }
      if (ben.ws !== b) return; if (m.t === "yasa") return b.send('{"t":"yasa"}'); if (m.t === "cik") { this.cik(ben, true); return b.close(1000, "cik"); }
      if (m.t === "arka") { ben.arka = m.v ? z : 0; if (m.v) this.mikKapa(ben); if (!m.v && this.oyun) { this.oyun.botYap(ben.yer, false); this.halGonder(ben); this.dinleyen(ben); } return; }
      if (m.t === "acildi") { if (this.oyun && ben.yer != null) this.oyun.acildi(ben.yer); return; }   /* sahnesi açıldı: herkes açınca kart dağıtılır */
      if (m.t === "esitle") { if (z - (ben.es || 0) < 1500) return; ben.es = z; return this.oyun ? this.halGonder(ben) : this.liste(); }
      if (!this.oyun) return this.odada(ben, m); if (ben.yer != null) return await this.ozel(ben, m, z);
    } catch (h) { this.kaza("ileti", h); } });
    const git = () => { clearTimeout(kapali); if (ben && ben.ws === b) this.cik(ben, false); }; b.addEventListener("close", git); b.addEventListener("error", git);
    return cevap;
  }
  /* bekleme odası */
  /* boş karakterler: masada her hayvandan bir kişi. Önbellekteki eski sayfa yeni altı karakteri tanımaz (gir iletisinde y yoktur); öyle biri varken yalnızca eski altısı dağıtılır */
  bosKar(haric) { const d = new Set([...this.k.filter(y => y !== haric).map(y => Y.tur(y.kar)), ...this.botlar.map(Y.tur)]), eski = this.k.some(y => y.eski); return Y.KAR.filter(k => !d.has(Y.tur(k)) && !(eski && Y.TUR[k])); }
  uyum() { if (this.k.some(y => y.eski)) { this.k.forEach(y => { y.kar = Y.tur(y.kar); }); this.botlar = this.botlar.map(Y.tur); } }
  odada(x, m) {
    const kr = this.kuran === x.an && this.tur === "ozel";
    if (m.t === "hazir") { x.hazir = !!m.v; return this.liste(); }
    if (m.t === "kar" && Y.KAR.includes(m.kar) && !this.k.some(y => y !== x && Y.tur(y.kar) === Y.tur(m.kar))) { const eski = x.kar, i = this.botlar.findIndex(b => Y.tur(b) === Y.tur(m.kar)); x.kar = m.kar; if (i >= 0) this.botlar[i] = Y.tur(eski) === Y.tur(m.kar) ? this.botlar[i] : eski; this.uyum(); return this.liste(); }
    if (!kr) return; if (m.t === "botEkle" && this.k.length + this.botlar.length < 4) { const b = this.bosKar(); this.botlar.push(b[crypto.getRandomValues(new Uint8Array(1))[0] % b.length]); return this.liste(); }
    if (m.t === "botSil" && Number.isInteger(m.i) && this.botlar[m.i]) { this.botlar.splice(m.i, 1); return this.liste(); }
    if (m.t === "at-disari") { const y = Number.isInteger(m.i) && this.k[m.i]; if (!y || y === x) return; this.k = this.k.filter(q => q !== y); this.ver(y, { t: "hata", m: "atildi" }); try { y.ws && y.ws.close(1000, "atildi"); } catch (e) { } y.ws = null; return this.liste(); }
    if (m.t === "basla") { if (!m.v) return this.baslat(); /* eski sayfa: boş yerler kendiliğinden bot */ if (this.k.length + this.botlar.length < 4) return this.ver(x, { t: "baslaHata", m: "eksik" }); if (this.k.some(y => y !== x && (!y.hazir || !y.ws))) return this.ver(x, { t: "baslaHata", m: "hazir" }); return this.baslat(); }
  }
  async ozel(x, m, z) {
    if (m.t === "bak") { if (z - (x.bz || 0) < 90) return; x.bz = z; const s = (v, a) => typeof v === "number" && isFinite(v) ? Math.round(Math.max(-a, Math.min(a, v)) * 100) / 100 : 0, e = { t: "bak", kim: x.yer, y: s(m.y, 2.5), p: s(m.p, 1), g: m.g ? 1 : 0 }; this.k.forEach(o => { if (o !== x) this.ver(o, e); }); return; }
    if (m.t === "yaz") { if (!x.uye) return this.ver(x, { t: "yazHata", m: "giris" }); const kal = YAZ_ARA - (z - (x.yz || 0)); if (kal > 0) return this.ver(x, { t: "yazHata", m: "bekle", ms: kal }); const y = duzMetin(m.m); if (!y) return; x.yz = z; this.sohbet.push({ z, ad: x.ad, uid: x.uid, m: y }); if (this.sohbet.length > 40) this.sohbet.shift(); return this.yay({ t: "yaz", kim: x.yer, kn: x.kn, m: y }); }
    if (m.t === "mik" || m.t === "dinle" || m.t === "rtc" || m.t === "aktar") return this.sesli(x, m, z);
    if (m.t === "altin") { if (x.uid) this.ver(x, { t: "altin", bakiye: await this.env.altinBak(x.uid) }); return; }
    if (m.t === "esya") {
      const f = Object.prototype.hasOwnProperty.call(ESYA, m.e) ? ESYA[m.e] : 0; if (!f || !Number.isInteger(m.kime) || m.kime < 0 || m.kime > 3 || m.kime === x.yer) return; if (!x.uid) return this.ver(x, { t: "esyaHata", m: "giris" }); const var_ = i => { const k = this.oyun.k[i]; return !!(k && k.var); }; if (!var_(x.yer) || !var_(m.kime)) return this.ver(x, { t: "esyaHata", m: "elendi" }); if (x.atiyor || z - (x.ez || 0) < 1500) return; x.atiyor = true;
      try { const b = await this.env.altinHarca(x.uid, f); if (b == null) return this.ver(x, { t: "esyaHata", m: "altin" }); x.ez = Date.now(); this.ver(x, { t: "altin", bakiye: b }); const r = crypto.getRandomValues(new Uint32Array(1))[0] % 1e6; if (this.izler.length < 80) this.izler.push([m.kime, m.e, r]); this.yay({ t: "esya", kim: x.yer, kime: m.kime, e: m.e, r }); } finally { x.atiyor = false; } return;
    }
    if (m.t === "sikayet") { const o = this.k.find(y => y.yer === m.kim); if (!x.uid || !o || o === x || !NEDEN.includes(m.neden) || (x.sk || 0) >= 5) return; x.sk = (x.sk || 0) + 1; await this.env.sikayetYaz({ eden: x.uid, edenAd: x.ad, kim: o.uid || "", kimAd: o.ad, neden: m.neden, mac: this.mac, masa: this.kod, mesajlar: this.sohbet.slice(-20).map(s => ({ z: s.z, ad: s.ad, m: s.m })) }); return this.ver(x, { t: "sikayetTamam" }); }
    this.oyun.hamle(x.yer, m);
  }
  halGonder(x) { if (!this.oyun || x.yer == null) return; this.ver(x, { t: "masa", yer: x.yer, kod: this.kod, tur: this.tur }); this.ver(x, { ...this.oyun.durum(x.yer), izler: this.izler }); this.ver(x, this.kimlik()); this.k.forEach(o => { if (o !== x && o.mik) this.ver(x, { t: "mik", kim: o.yer, v: true }); }); }
  gir(ws, m, kim) {
    const an = String(m.kim || "").slice(0, 60), z = Date.now(); if (an.length < 16) return "sure"; let x = this.k.find(y => y.an === an) || kim && this.k.find(y => y.uid === kim.uid);   // uygulaması kapanan oyuncu aynı hesapla ya da aynı cihazla koltuğuna döner
    if (x) { if (this.kuran === x.an) this.kuran = an; x.an = an; if (!this.oyun) { x.eski = m.y !== 2; this.uyum(); } if (x.ws) { this.ver(x, { t: "hata", m: "yeni" }); try { x.ws.close(1000, "yeni"); } catch (e) {} } this.mikKapa(x); x.mz = 0; x.ws = ws; x.gz = z; x.arka = 0; x.kopuk = 0; x.cikti = false; if (!this.oyun && kim && kim.ad) { x.ad = kim.ad; x.av = kim.av || ""; } if (this.oyun) { clearTimeout(this.bosta); this.oyun.botYap(x.yer, false); this.halGonder(x); this.kimlikler(); this.dinleyen(x); } else this.liste(); return x; }
    if (this.oyun) return "basladi"; if (this.k.length >= 4) return "dolu"; if (this.k.length + this.botlar.length >= 4) this.botlar.pop();   // gerçek oyuncu gelince bot yerini verir
    const bos = this.bosKar(), kar = Y.KAR.includes(m.kar) ? m.kar : Y.KAR[0]; x = { an, ws, gz: z, arka: 0, kopuk: 0, hazir: false, uid: kim && kim.uid, uye: !!(kim && kim.uye), kn: kim && kim.kn, ad: kim && kim.ad || misafirAd(m.ad) || "Misafir " + (100 + crypto.getRandomValues(new Uint16Array(1))[0] % 900), av: kim && kim.av || "", eski: m.y !== 2, kar: bos.includes(kar) ? kar : bos.includes(Y.tur(kar)) ? Y.tur(kar) : bos[0] };
    if (!this.k.length) this.sureKur(6e5); this.k.push(x); this.uyum(); if (!this.kuran || !this.k.some(y => y.an === this.kuran)) this.kuran = an;
    if (this.tur === "acik") { if (this.k.length === 4) { clearTimeout(this.zaman); this.zaman = setTimeout(() => this.baslat(), 1500); } else if (!this.zaman) { this.dolum = z + ACIK_BEKLE; this.zaman = setTimeout(() => this.baslat(), ACIK_BEKLE); } }
    this.liste(); return x;
  }
  ver(x, e) { try { if (x.ws) x.ws.send(JSON.stringify(e)); } catch (h) {} }
  yay(e) { this.k.forEach(x => this.ver(x, e)); }
  /* koltuktaki gerçek oyuncuların takma kimliği: engelleme bununla hatırlanır, hesaba geri çevrilemez */
  kimlik() { return { t: "kimlik", k: this.k.map(x => ({ yer: x.yer, kn: x.kn || "", uye: !!x.uye, cuz: !!x.uid, av: x.av || "" })) }; }
  kimlikler() { this.yay(this.kimlik()); }
  liste() { this.k.forEach((x, i) => this.ver(x, { t: "liste", kod: this.kod, tur: this.tur, ben: i, kuran: x.an === this.kuran, sn: this.dolum ? Math.max(0, Math.ceil((this.dolum - Date.now()) / 1000)) : 0, kisi: this.k.map(y => ({ ad: y.ad, av: y.av, kar: y.kar, hazir: y.an === this.kuran || !!y.hazir, kuran: y.an === this.kuran, kopuk: !y.ws })), bot: this.botlar })); }
  /* ---- sesli konuşma ---- Ses bu sunucudan geçmez; masa yalnızca kimin mikrofonunun açık olduğunu bildirir ve iki telefonun bağlantı bilgisini taşır.
     Arkadaş masasında herkes dinler. Rastgele masada bağlantı, yalnızca kendi mikrofonunu açan ya da "Sesini dinle" diyen oyuncuyla kurulur: tanımadığı birine internet adresini istemeden göstermesin */
  dinler(o) { return !!o.ws && !o.arka && o.yer != null && (this.tur === "ozel" || !!o.dinle); }
  mikKapa(x) { if (!x.mik) return; x.mik = false; this.yay({ t: "mik", kim: x.yer, v: false }); }
  dinleyen(x) { if (this.dinler(x)) this.k.forEach(o => { if (o !== x && o.mik) this.ver(o, { t: "dinle", kim: x.yer }); }); }
  sesli(x, m, z) {
    /* iki telefon doğrudan bağlanamazsa sesi taşıyacak aracının geçici anahtarı: yalnızca girişli oyuncuya, masada açık mikrofon varken, 50 dakikada bir. Alınamazsa eskisi gibi doğrudan bağlantı denenir */
    if (m.t === "aktar") { const v = l => this.ver(x, { t: "aktar", ice: l || [] }); if (!x.uye || !this.k.some(o => o.mik)) return v(); if (x.ice && z - x.iz < 3e6) return v(x.ice); if (z - (x.iz || 0) < 2e4) return v(); x.iz = z; x.ice = null; return this.env.aktarici(x.uid).then(l => { x.ice = l; v(l); }).catch(e => { this.kaza("aktarici", e); v(); }); }
    if (m.t === "mik") { if (!m.v) return this.mikKapa(x); if (!x.uye) return this.ver(x, { t: "mikHata", m: "giris" }); if (x.arka || z - (x.mz || 0) < 600) return; x.mz = z; const d = () => this.ver(x, { t: "mikTamam", d: this.k.filter(o => o !== x && this.dinler(o)).map(o => o.yer) }); if (x.mik) return d(); const yeni = !this.dinler(x); x.mik = x.dinle = true; this.yay({ t: "mik", kim: x.yer, v: true }); if (yeni) this.dinleyen(x); return d(); }
    if (m.t === "dinle") { if (x.dinle || this.tur === "ozel") return; x.dinle = true; return this.dinleyen(x); }
    const o = this.k.find(y => y.yer === m.kime), d = m.d; if (!o || o === x || !d || typeof d !== "object" || !Number.isInteger(d.n)) return; if (z - (x.rz || 0) > 1e4) { x.rz = z; x.rn = 0; } if (++x.rn > 24) return;
    const s = a => typeof a === "string" && a.length < 7000 && a.startsWith("v=0") && !/m=(video|application)/.test(a); if (s(d.o) && x.mik && this.dinler(o)) this.ver(o, { t: "rtc", kim: x.yer, d: { o: d.o, n: d.n } }); else if (s(d.c) && o.mik && this.dinler(x)) this.ver(o, { t: "rtc", kim: x.yer, d: { c: d.c, n: d.n } });
  }
  cik(x, tam) {
    this.mikKapa(x);
    x.ws = null; x.kopuk = Date.now(); x.arka = 0;
    if (!this.oyun) { if (tam) this.k = this.k.filter(y => y !== x); if (!this.k.length) return this.kapat(); if (tam) this.kuranBak(); return this.liste(); }
    x.cikti = tam; this.oyun.botYap(x.yer, true); if (!this.k.some(y => y.ws)) { clearTimeout(this.bosta); this.bosta = setTimeout(() => { if (!this.k.some(y => y.ws)) this.kapat(); }, 9e4); }
  }
  motor(kt) { return new Y.Oyun({ kapi: true, koltuk: kt, gonder: (i, e) => { const x = this.k.find(y => y.yer === i); if (x) this.ver(x, e); if (i === 3 && (e.t === "sira" || e.t === "sec" || e.t === "dagit" || e.t === "kesti")) this.sakla(); }, sonra: (ms, f) => setTimeout(() => { try { f(); } catch (e) { this.kaza("motor", e); } }, ms), bitti: s => this.bitti(s).catch(e => this.kaza("bitti", e)) }); }
  baslat() {
    clearTimeout(this.zaman); this.zaman = null; this.dolum = 0; if (this.oyun || !this.k.length) return; this.mac = crypto.randomUUID(); this.sohbet = []; this.izler = []; this.sureKur(45 * 6e4);
    const kt = this.k.map(x => ({ ad: x.ad, kar: x.kar, bot: !x.ws, x })); while (kt.length + this.botlar.length < 4) { const b = this.bosKar(); this.botlar.push(b[crypto.getRandomValues(new Uint8Array(1))[0] % b.length]); } this.botlar.slice(0, 4 - this.k.length).forEach(kar => kt.push({ ad: Y.AD[kar], kar, bot: true }));
    for (let i = 3; i > 0; i--) { const j = crypto.getRandomValues(new Uint8Array(1))[0] % (i + 1); [kt[i], kt[j]] = [kt[j], kt[i]]; } kt.forEach((y, i) => { if (y.x) y.x.yer = i; });
    this.k.forEach(x => { x.hazir = false; this.ver(x, { t: "masa", yer: x.yer, kod: this.kod, tur: this.tur }); });
    this.oyun = this.motor(kt.map(y => ({ ad: y.ad, kar: y.kar, bot: y.bot }))); this.kimlikler(); this.oyun.basla();
  }
  /* altın: sıraya göre 20, 15, 10, 5. Maç bittiğinde masada olmayan altın almaz. Maç kimliği kaydedildiği için aynı maça ikinci kez verilmez, günde en çok 25 maç sayılır.
     puan: masada en az iki gerçek oyuncu varsa yazılır. Geçilen her gerçek rakip 25, birincilik ayrıca 25 */
  async bitti(sira) {
    const mac = this.mac; for (const x of [...this.k]) if (x.uid) {
      const yer = sira.indexOf(x.yer); if (x.ws && yer >= 0) try { const a = await this.env.altinVer(x.uid, mac, ODUL[yer] || 0, this.k.filter(y => y !== x && y.uid).map(y => y.uid)); this.ver(x, { t: "altin", bakiye: a.bakiye, kazanc: a.kazanc }); } catch (e) { this.kaza("altin", e); }
      const rk = this.k.filter(y => y !== x && y.uid); if (!rk.length) continue; const gec = rk.filter(y => sira.indexOf(y.yer) > yer).length, puan = gec * 25 + (yer === 0 ? 25 : 0);
      try { const s = await this.env.puanYaz(x.uid, puan, rk.map(y => y.uid)); this.ver(x, { t: "puan", puan, ...s }); } catch (e) { this.kaza("puan", e); }
    }
    if (this.mac !== mac) return; this.mac = ""; try { await this.ctx.storage.deleteAll(); } catch (e) { this.kaza("sil", e); }
    if (this.tur !== "ozel") { this.kapan2 = setTimeout(() => this.kapat(), 4000); return; }
    /* arkadaş masası dağılmaz: oyuncular bekleme odasına döner, isterlerse aynı kodla yeniden oynarlar */
    this.oyun = null; this.k = this.k.filter(x => x.ws); if (!this.k.length) return this.kapat(); this.k.forEach(x => { x.yer = null; x.hazir = false; x.mik = false; }); this.botlar = this.botlar.slice(0, 4 - this.k.length); this.kuranBak(); this.sureKur(6e5); this.liste();
  }
}
