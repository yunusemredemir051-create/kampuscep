// Yalancılar Kahvesi odaları. Kartları burada, sunucuda dağıtırız: her oyuncuya yalnızca kendi eli gönderilir.
//   POST /masa  { tur: "ozel" | "acik", yer? }  → { kod }      özel masa açar ya da boş yeri olan açık masayı bulur
//   GET  /masa/KOD  (WebSocket)                       ilk ileti: { t:"gir", kim, kar, jeton?, cihaz? } ; kim: gizli koltuk anahtarı, cihaz: girişsiz oyuncunun gizli cihaz anahtarı
// Ek iletiler: { t:"bak", y, p, g } baş yönü ve kartlarını eline alma (kaydedilmez, yalnızca aktarılır) · { t:"yaz", m } mesaj (yalnızca giriş yapan, 5 sn'de 1)
//   { t:"esya", kime, e } altınla eşya atma · { t:"sikayet", kim, neden } yöneticiye bildirim · { t:"altin" } bakiyeyi sorar
// İletiler: { t:"at", k:[…] } · { t:"itiraz" } · { t:"kes", n } · { t:"basla" } (özel masada kuran) · { t:"cik" }
import { DurableObject } from "cloudflare:workers";
import "../../oyunlar/yalancilar-kahvesi/kural.js";
const Y = globalThis.KC_YALANCI, HARF = "ABCDEFGHJKLMNPRSTUVYZ23456789", ACIK_BEKLE = 15000;
export const ESYA = { domates: 10, yumurta: 10, gul: 10 }, ODUL = [20, 15, 10, 5], NEDEN = ["kufur", "taciz", "spam", "hile", "diger"], YAZ_ARA = 5000;
/* mesaj düz metindir: denetim karakterleri ve bağlantılar ayıklanır; sayfa da textContent ile basar */
export const duzMetin = s => String(s == null ? "" : s).normalize("NFC").replace(/[\p{Cc}\p{Cf}\p{Zl}\p{Zp}]+/gu, " ").replace(/(?:https?:\/\/|www\.)\S*/giu, "").replace(/\b[\p{L}\d-]+(?:\.[\p{L}\d-]+)*\.(?:com|net|org|io|me|co|tr|gg|ly|xyz|info|app|dev|link|site|online)\b\S*/giu, "").replace(/\s+/g, " ").trim().slice(0, 120);
const AD_RE = /^[\p{L}0-9][\p{L}0-9 ._-]{0,18}[\p{L}0-9.]$/u, misafirAd = a => { a = String(a || "").normalize("NFC").replace(/\s+/g, " ").trim(); return AD_RE.test(a) && !/admin|y[oö]netici|moderat|kampüscepte|kampuscepte/i.test(a) ? a : ""; };
const ozet = async s => [...new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode("kc-masa:" + s)))].slice(0, 8).map(x => x.toString(16).padStart(2, "0")).join("");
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
  tur = null; k = []; oyun = null; zaman = null; kod = ""; sohbet = []; izler = []; mac = "";
  ac(kod, tur) { if (this.tur) return false; this.tur = tur; this.kod = kod; this.kapan = setTimeout(() => this.kapat(), 6e5); return true; }
  kapat() { clearTimeout(this.kapan); clearTimeout(this.zaman); if (this.oyun) this.oyun.durdur(); this.k.forEach(x => { try { x.ws && x.ws.close(1000, "bitti"); } catch (e) {} }); this.oyun = null; this.k = []; this.tur = null; }
  async fetch(req) {
    if (!this.tur) return new Response("yok", { status: 404 }); const [a, b] = Object.values(new WebSocketPair()); b.accept(); let ben = null, son = 0, say = 0;
    const kapali = setTimeout(() => { if (!ben) b.close(1008, "sure"); }, 9000), hata = m => { try { b.send(JSON.stringify({ t: "hata", m })); b.close(1008, m); } catch (e) {} };
    b.addEventListener("message", async e => {
      if (typeof e.data !== "string" || e.data.length > 4000) return; const z = Date.now(); if (z - son > 1000) { son = z; say = 0; } if (++say > 24) return; let m; try { m = JSON.parse(e.data); } catch (x) { return; } if (!m || typeof m !== "object") return;
      if (!ben) { if (m.t !== "gir" || ben === false) return; ben = false; const kim = await this.env.kimdir(m.jeton, m.cihaz); if (kim) kim.kn = await ozet(kim.uid); ben = this.gir(b, m, kim); if (!ben) return hata(this.oyun ? "basladi" : "dolu"); clearTimeout(kapali); return; }
      if (ben.ws !== b) return; if (m.t === "yasa") return b.send('{"t":"yasa"}'); if (m.t === "cik") { this.cik(ben, true); return b.close(1000, "cik"); }
      if (m.t === "kar" && !this.oyun && Y.KAR.includes(m.kar)) { ben.kar = m.kar; return this.liste(); }
      if (m.t === "basla" && this.tur === "ozel" && this.k[0] === ben && !this.oyun) return this.baslat();
      if (this.oyun && ben.yer != null) return this.ozel(ben, m, z);
    });
    const git = () => { clearTimeout(kapali); if (ben && ben.ws === b) this.cik(ben, false); }; b.addEventListener("close", git); b.addEventListener("error", git);
    return new Response(null, { status: 101, webSocket: a });
  }
  async ozel(x, m, z) {
    if (m.t === "bak") { if (z - (x.bz || 0) < 60) return; x.bz = z; const s = (v, a) => typeof v === "number" && isFinite(v) ? Math.round(Math.max(-a, Math.min(a, v)) * 100) / 100 : 0, e = { t: "bak", kim: x.yer, y: s(m.y, 2.5), p: s(m.p, 1), g: m.g ? 1 : 0 }; this.k.forEach(o => { if (o !== x) this.ver(o, e); }); return; }
    if (m.t === "yaz") { if (!x.uye) return this.ver(x, { t: "yazHata", m: "giris" }); const kal = YAZ_ARA - (z - (x.yz || 0)); if (kal > 0) return this.ver(x, { t: "yazHata", m: "bekle", ms: kal }); const y = duzMetin(m.m); if (!y) return; x.yz = z; this.sohbet.push({ z, ad: x.ad, uid: x.uid, m: y }); if (this.sohbet.length > 40) this.sohbet.shift(); return this.yay({ t: "yaz", kim: x.yer, kn: x.kn, m: y }); }
    if (m.t === "altin") { if (x.uid) this.ver(x, { t: "altin", bakiye: await this.env.altinBak(x.uid) }); return; }
    if (m.t === "esya") {
      const f = Object.prototype.hasOwnProperty.call(ESYA, m.e) ? ESYA[m.e] : 0; if (!f || !Number.isInteger(m.kime) || m.kime < 0 || m.kime > 3 || m.kime === x.yer) return; if (!x.uid) return this.ver(x, { t: "esyaHata", m: "giris" }); const var_ = i => { const k = this.oyun.k[i]; return !!(k && k.var); }; if (!var_(x.yer) || !var_(m.kime)) return this.ver(x, { t: "esyaHata", m: "elendi" }); if (x.atiyor || z - (x.ez || 0) < 1500) return; x.atiyor = true;
      try { const b = await this.env.altinHarca(x.uid, f); if (b == null) return this.ver(x, { t: "esyaHata", m: "altin" }); x.ez = Date.now(); this.ver(x, { t: "altin", bakiye: b }); const r = crypto.getRandomValues(new Uint32Array(1))[0] % 1e6; if (this.izler.length < 80) this.izler.push([m.kime, m.e, r]); this.yay({ t: "esya", kim: x.yer, kime: m.kime, e: m.e, r }); } finally { x.atiyor = false; } return;
    }
    if (m.t === "sikayet") { const o = this.k.find(y => y.yer === m.kim); if (!x.uid || !o || o === x || !NEDEN.includes(m.neden) || (x.sk || 0) >= 5) return; x.sk = (x.sk || 0) + 1; await this.env.sikayetYaz({ eden: x.uid, edenAd: x.ad, kim: o.uid || "", kimAd: o.ad, neden: m.neden, mac: this.mac, masa: this.kod, mesajlar: this.sohbet.slice(-20).map(s => ({ z: s.z, ad: s.ad, m: s.m })) }); return this.ver(x, { t: "sikayetTamam" }); }
    this.oyun.hamle(x.yer, m);
  }
  gir(ws, m, kim) {
    const an = String(m.kim || "").slice(0, 60); if (an.length < 16) return null; let x = this.k.find(y => y.an === an) || kim && this.k.find(y => y.uid === kim.uid && !y.ws && y.an !== "-"); if (x) x.an = an;   // sekmesi kapanan oyuncu aynı hesapla koltuğuna döner
    if (x) { try { x.ws && x.ws.close(1000, "yeni"); } catch (e) {} x.ws = ws; if (this.oyun) { this.oyun.botYap(x.yer, false); this.ver(x, { t: "masa", yer: x.yer, kod: this.kod, tur: this.tur }); this.ver(x, { ...this.oyun.durum(x.yer), izler: this.izler }); this.kimlikler(); } else this.liste(); return x; }
    if (this.oyun || this.k.length >= 4) return null; if (kim && this.k.some(y => y.uid === kim.uid)) return null;     // bir hesap masaya bir kez oturur
    x = { an, ws, uid: kim && kim.uid, uye: !!(kim && kim.uye), kn: kim && kim.kn, ad: kim && kim.ad || misafirAd(m.ad) || "Misafir " + (100 + crypto.getRandomValues(new Uint16Array(1))[0] % 900), av: kim && kim.av || "", kar: Y.KAR.includes(m.kar) ? m.kar : Y.KAR[0] }; this.k.push(x);
    if (this.tur === "acik") { if (this.k.length === 4) { clearTimeout(this.zaman); this.zaman = setTimeout(() => this.baslat(), 1500); } else if (!this.zaman) { this.dolum = Date.now() + ACIK_BEKLE; this.zaman = setTimeout(() => this.baslat(), ACIK_BEKLE); } }
    this.liste(); return x;
  }
  ver(x, e) { try { if (x.ws) x.ws.send(JSON.stringify(e)); } catch (h) {} }
  yay(e) { this.k.forEach(x => this.ver(x, e)); }
  /* koltuktaki gerçek oyuncuların takma kimliği: engelleme bununla hatırlanır, hesaba geri çevrilemez */
  kimlikler() { this.yay({ t: "kimlik", k: this.k.map(x => ({ yer: x.yer, kn: x.kn || "", uye: !!x.uye, cuz: !!x.uid, av: x.av || "" })) }); }
  liste() { this.k.forEach((x, i) => this.ver(x, { t: "liste", kod: this.kod, tur: this.tur, ben: i, kuran: i === 0, sn: this.dolum ? Math.max(0, Math.ceil((this.dolum - Date.now()) / 1000)) : 0, kisi: this.k.map(y => ({ ad: y.ad, av: y.av, kar: y.kar })) })); }
  cik(x, tam) {
    if (!this.oyun) { this.k = this.k.filter(y => y !== x); if (!this.k.length) return this.kapat(); return this.liste(); }
    x.ws = null; if (tam) x.an = "-"; this.oyun.botYap(x.yer, true); if (!this.k.some(y => y.ws)) { clearTimeout(this.kapan); this.kapan = setTimeout(() => { if (!this.k.some(y => y.ws)) this.kapat(); }, 45000); }
  }
  baslat() {
    clearTimeout(this.zaman); this.zaman = null; if (this.oyun || !this.k.length) return; this.mac = crypto.randomUUID(); this.sohbet = []; this.izler = []; clearTimeout(this.kapan); this.kapan = setTimeout(() => this.kapat(), 45 * 6e4);
    // aynı karakteri seçenlerden sonrakine boştaki verilir; boş koltuklara bot oturur
    const bos = new Set(Y.KAR), kt = this.k.map(x => { const kar = bos.has(x.kar) ? x.kar : [...bos][0]; bos.delete(kar); return { ad: x.ad, kar, x }; }); for (const kar of [...bos].sort(() => crypto.getRandomValues(new Int8Array(1))[0])) if (kt.length < 4) kt.push({ ad: Y.AD[kar], kar, bot: true });
    for (let i = 3; i > 0; i--) { const j = crypto.getRandomValues(new Uint8Array(1))[0] % (i + 1); [kt[i], kt[j]] = [kt[j], kt[i]]; } kt.forEach((y, i) => { if (y.x) y.x.yer = i; });
    this.k.forEach(x => this.ver(x, { t: "masa", yer: x.yer, kod: this.kod, tur: this.tur }));
    this.oyun = new Y.Oyun({ koltuk: kt.map(y => ({ ad: y.ad, kar: y.kar, bot: y.bot })), gonder: (i, e) => { const x = this.k.find(y => y.yer === i); if (x) this.ver(x, e); }, sonra: (ms, f) => setTimeout(f, ms), bitti: s => this.bitti(s) }); this.kimlikler(); this.oyun.basla();
  }
  /* altın: sıraya göre 20, 15, 10, 5. Maç bittiğinde masada olmayan (maçı yarıda bırakan) altın almaz. Maç kimliği kaydedildiği için aynı maça ikinci kez verilmez, günde en çok 25 maç sayılır.
     puan: geçilen her gerçek rakip 25, en az bir gerçek rakip varken birincilik ayrıca 25 */
  async bitti(sira) {
    for (const x of this.k) if (x.uid && x.an !== "-") {
      const yer = sira.indexOf(x.yer); if (x.ws && yer >= 0) try { const a = await this.env.altinVer(x.uid, this.mac, ODUL[yer] || 0, this.k.filter(y => y !== x && y.uid).map(y => y.uid)); this.ver(x, { t: "altin", bakiye: a.bakiye, kazanc: a.kazanc }); } catch (e) { console.error(e); }
      const rk = this.k.filter(y => y !== x && (x.uye ? y.uye : y.uid)); if (!rk.length) continue; const gec = rk.filter(y => sira.indexOf(y.yer) > yer).length, puan = gec * 25 + (yer === 0 ? 25 : 0);
      try { const s = await this.env.puanYaz(x.uid, puan, rk.map(y => y.uid)); this.ver(x, { t: "puan", puan, ...s }); } catch (e) { console.error(e); }
    }
    this.kapan2 = setTimeout(() => this.kapat(), 4000);
  }
}
