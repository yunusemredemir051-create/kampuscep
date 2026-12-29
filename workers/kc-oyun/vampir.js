// Vampir Köylü: odalar, bağlantılar ve hakemlik. Kurallar ve kimin neyi göreceği vampir-kural.js'dedir.
//   POST /vampir { kod? }  (Google girişi şart) → { kod, an }   oda kurar; kod verilirse ve oda o hesabınsa hakem anahtarını yeniden verir
//   GET  /vampir/KOD (WebSocket)  ilk ileti: { t:"gir", an, ad } oyuncu (giriş istemez) · { t:"hakem", an } · { t:"tahta" }
//   oyuncu: { t:"sec", id, onay } · { t:"gordum" } · { t:"cik" }
//   hakem:  { t:"ayar", a } · kilit · cikar · bot · basla · dur · surdur · uzat · gec · bekle · bastan · kapat
//   an: oyuncunun telefonunda duran gizli anahtar; kopan aynı yere, aynı role bununla döner. Başka kimseye gönderilmez.
// Bütün odalar tek nesnededir (bkz. duello.js). Oda kapanınca saklanan her şey silinir; adlar ve roller başka yere yazılmaz.
import { DurableObject } from "cloudflare:workers";
import { Oyun, EN_COK } from "./vampir-kural.js";
const HARF = "ABCDEFGHJKLMNPRSTUVYZ23456789", NABIZ = 8000, OLU = 26000, BOS = 10 * 6e4, OMUR = 4 * 36e5, ODA_COK = 150, SAKLA = 4000, TAHTA_COK = 4, AN = /^[a-z0-9]{24,64}$/;
const cek = n => { const s = Math.floor(4294967296 / n) * n, a = new Uint32Array(1); do crypto.getRandomValues(a); while (a[0] >= s); return a[0] % n; };
const anahtar = () => [...crypto.getRandomValues(new Uint8Array(20))].map(x => x.toString(16).padStart(2, "0")).join("");
export class Koy extends DurableObject {
  odalar = new Map(); dk = 0; hiz = new Map(); saat = null; pz = 0;
  constructor(ctx, env) { super(ctx, env); ctx.blockConcurrencyWhile(() => this.geriYukle().catch(e => this.kaza("vampir-geri", e))); }
  kaza(yer, e) { console.error(yer, e); try { this.env.hataYaz && this.env.hataYaz({ yer: "sunucu:" + yer, m: String(e && e.message || e), iz: String(e && e.stack || "").split("\n")[1] || "", cihaz: "sunucu" }).catch(() => { }); } catch (h) { } }
  sinir(a, n) { const d = Math.floor(Date.now() / 6e4); if (d !== this.dk) { this.dk = d; this.hiz.clear(); } const k = (this.hiz.get(a) || 0) + 1; this.hiz.set(a, k); return k <= n; }

  /* uid: doğrulanmış Google hesabı (index.js) */
  kur(uid, kod) {
    if (!uid) return { hata: "giris" }; if (!this.sinir("k" + uid, 8)) return { hata: "yavas" };
    if (kod) { const o = this.odalar.get(kod); return o && o.uid === uid ? { kod, an: o.an } : { hata: "yok" }; }
    const l = [...this.odalar.values()].filter(o => o.uid === uid); if (l.length >= 3) this.sil(l.sort((a, b) => a.z - b.z)[0], "kapandi"); if (this.odalar.size >= ODA_COK) return { hata: "yogun" };
    do kod = Array.from({ length: 5 }, () => HARF[cek(HARF.length)]).join(""); while (this.odalar.has(kod));
    const o = this.oda({ kod, uid, an: anahtar(), z: Date.now(), yer: {} }); this.odalar.set(kod, o); this.saatKur(); this.sakla(o, true); return { kod, an: o.an };
  }
  oda(o) { return Object.assign(o, { oyun: new Oyun({ simdi: () => Date.now(), rast: cek }), hakem: null, tahta: new Set(), uc: new Map(), bos: Date.now(), sz: 0, kirli: null }); }
  saatKur() { if (!this.saat) this.saat = setInterval(() => { for (const o of [...this.odalar.values()]) try { this.yokla(o); } catch (e) { this.kaza("vampir-yokla", e); } if (!this.odalar.size) { clearInterval(this.saat); this.saat = null; } }, 400); }
  baglar(o) { return [...(o.hakem ? [o.hakem] : []), ...o.tahta, ...o.uc.values()]; }
  yokla(o) {
    const z = Date.now(), b = this.baglar(o); if (o.oyun.tik()) { this.yay(o, "hep"); this.sakla(o, true); }
    if (z - (o.pz || 0) > NABIZ) { o.pz = z; for (const c of b) if (z - c.gz > OLU) { this.koptu(o, c); try { c.ws.close(1001, "nabiz"); } catch (e) { } } else this.ver(c, { t: "p" }); }
    if (b.length) o.bos = 0; else if (!o.bos) o.bos = z; if (o.bos && z - o.bos > BOS || z - o.z > OMUR) this.sil(o, "kapandi");
  }
  sil(o, neden) { for (const c of this.baglar(o)) { this.ver(c, { t: "hata", m: neden }); c.bitti = true; try { c.ws.close(1000, neden); } catch (e) { } } clearTimeout(o.yt); this.odalar.delete(o.kod); this.ctx.storage.delete("v:" + o.kod).catch(() => { }); }
  ver(c, e) { try { c.ws.send(JSON.stringify(e)); } catch (h) { } }

  /* 60 telefonda her dokunuşta herkese her şeyi yollamamak için iletiler 120 ms biriktirilir:
     "hep" herkese tam durum · "say" yalnızca kaç kişinin seçtiği · sayı ise yalnızca o oyuncuya. Hakem her değişiklikte tam durumu alır */
  yay(o, ne) { const k = o.kirli || (o.kirli = { hep: false, say: false, kim: new Set() }); if (ne === "hep") k.hep = true; else if (ne === "say") k.say = true; else k.kim.add(ne); if (!o.yt) o.yt = setTimeout(() => { o.yt = null; try { this.bosalt(o); } catch (e) { this.kaza("vampir-yay", e); } }, 120); }
  bosalt(o) {
    const k = o.kirli, O = o.oyun; o.kirli = null; if (!k) return; if (o.hakem) this.ver(o.hakem, { ...O.gorHakem(), kod: o.kod, tahta: o.tahta.size }); const s = { t: "say", say: O.sayim(), kalan: O.kala() };
    for (const c of o.tahta) this.ver(c, k.hep ? { ...O.gorTahta(), kod: o.kod, kilit: O.kilit } : s); for (const [id, c] of o.uc) if (k.hep || k.kim.has(id)) this.ver(c, { ...O.gorOyuncu(id), kod: o.kod }); else this.ver(c, s);
  }

  async fetch(req) {
    const [a, b] = Object.values(new WebSocketPair()); b.accept(); const cevap = new Response(null, { status: 101, webSocket: a }), hata = m => { try { b.send(JSON.stringify({ t: "hata", m })); b.close(1008, m); } catch (e) { } };
    const ip = req.headers.get("CF-Connecting-IP") || "", o = this.odalar.get(new URL(req.url).pathname.split("/").pop()); if (!this.sinir("g" + ip, 400)) { hata("yavas"); return cevap; } if (!o) { hata(this.sinir("y" + ip, 40) ? "yok" : "yavas"); return cevap; }   /* bütün sınıf aynı ağdan çıkar: sınır geniştir */
    let ben = null, son = 0, say = 0; const kapali = setTimeout(() => { if (!ben) hata("sure"); }, 9000);
    b.addEventListener("message", e => { try {
      if (typeof e.data !== "string" || e.data.length > 600) return; const z = Date.now(); if (z - son > 1000) { son = z; say = 0; } if (++say > 20) return; let m; try { m = JSON.parse(e.data); } catch (x) { return; } if (!m || typeof m !== "object" || Array.isArray(m)) return;
      if (!ben) { if (this.odalar.get(o.kod) !== o) return hata("yok"); const g = this.gir(o, b, m); if (typeof g === "string") return hata(g); ben = g; clearTimeout(kapali); return; }
      if (ben.bitti) return; ben.gz = z; if (m.t === "q") return; if (ben.tur === "h") this.hakemden(o, m); else if (ben.tur === "o") this.oyuncudan(o, ben, m);
    } catch (h) { this.kaza("vampir", h); } });
    const git = () => { clearTimeout(kapali); if (ben) this.koptu(o, ben); }; b.addEventListener("close", git); b.addEventListener("error", git); return cevap;
  }
  /* aynı kişi ikinci kez bağlanırsa eski bağlantı kapanır */
  degistir(c) { if (!c) return; c.bitti = true; this.ver(c, { t: "hata", m: "yeni" }); try { c.ws.close(1000, "yeni"); } catch (e) { } }
  gir(o, ws, m) {
    const O = o.oyun, c = { ws, gz: Date.now(), tur: "", bitti: false };
    if (m.t === "tahta") { if (o.tahta.size >= TAHTA_COK) return "dolu"; c.tur = "t"; o.tahta.add(c); this.ver(c, { ...O.gorTahta(), kod: o.kod, kilit: O.kilit }); this.yay(o, "say"); return c; }
    if (m.t === "hakem") { if (m.an !== o.an) return "yok"; this.degistir(o.hakem); c.tur = "h"; o.hakem = c; O.hakem(true); this.yay(o, "hep"); return c; }
    if (m.t !== "gir" || typeof m.an !== "string" || !AN.test(m.an)) return "sure"; c.tur = "o"; let id = +Object.keys(o.yer).find(i => o.yer[i] === m.an) || 0;
    if (id) { const x = O.bul(id); if (!x || x.cikti) return "cikarildin"; this.degistir(o.uc.get(id)); }
    else { const ad = this.env.adBak(m.ad); if (!ad) return "ad"; if (O.asama !== "lobi") return "basladi"; if (O.kilit) return "kilitli"; const x = O.ekle(ad); if (x.hata) return x.hata; id = x.id; o.yer[id] = m.an; }
    c.id = id; o.uc.set(id, c); O.baglanti(id, true); this.yay(o, "hep"); this.sakla(o); return c;
  }
  koptu(o, c) {
    if (c.bitti) return; c.bitti = true; if (c.tur === "t") { o.tahta.delete(c); return this.yay(o, "say"); } if (c.tur === "h") { if (o.hakem === c) o.hakem = null; o.oyun.hakem(false); return this.yay(o, "hep"); }
    if (o.uc.get(c.id) === c) { o.uc.delete(c.id); o.oyun.baglanti(c.id, false); this.yay(o, o.oyun.dur === "bekle" ? "hep" : "say"); }
  }
  at(o, id, neden) { const c = o.uc.get(id); o.oyun.cikar(id); if (c) { this.ver(c, { t: "hata", m: neden }); c.bitti = true; o.uc.delete(id); try { c.ws.close(1000, neden); } catch (e) { } } if (neden === "ciktin" && !o.oyun.bul(id)) delete o.yer[id]; this.yay(o, "hep"); }
  oyuncudan(o, c, m) {
    const O = o.oyun, id = Number.isInteger(m.id) ? m.id : 0; if (m.t === "cik") { this.at(o, c.id, "ciktin"); return this.sakla(o); }
    if (m.t === "gordum") { O.gordum(c.id); this.yay(o, "say"); return this.sakla(o); } if (m.t !== "sec") return; const h = O.secti(c.id, id, m.onay === true); if (h) this.ver(c, { t: "olmaz", m: h }); this.yay(o, c.id); this.yay(o, "say");
    if (!h && O.asama === "gece" && O.bul(c.id).rol === "vampir") for (const y of O.rolde("vampir")) this.yay(o, y.id); this.sakla(o);   /* ortak kurban: seçim yalnızca öbür vampirlerin telefonunda görünür */
  }
  hakemden(o, m) {
    const O = o.oyun, t = m.t, id = Number.isInteger(m.id) ? m.id : 0;
    if (t === "ayar") O.ayarla(m.a && typeof m.a === "object" ? m.a : null); else if (t === "kilit") O.kilit = m.v === true; else if (t === "cikar") { if (O.bul(id)) this.at(o, id, "cikarildin"); }
    else if (t === "bot") O.botEkle(Math.max(1, Math.min(EN_COK, id || 1))); else if (t === "basla") O.basla(); else if (t === "dur") O.durdur("durdu"); else if (t === "surdur") O.surdur(); else if (t === "uzat") O.uzat(m.sn);
    else if (t === "gec") { if (m.a === O.asama && m.tur === O.tur) O.ileri(); } else if (t === "bekle") O.bekle(m.v === true); else if (t === "bastan") O.bastan(); else if (t === "kapat") return this.sil(o, "kapandi"); else return;
    this.yay(o, "hep"); this.sakla(o, true);
  }

  /* sunucu yeniden başlarsa oyun kaldığı yerden sürer; hakem dönene kadar süre durur */
  sakla(o, simdi) { const z = Date.now(); if (!simdi && z - o.sz < SAKLA) return; o.sz = z; this.ctx.storage.put("v:" + o.kod, { z, kod: o.kod, uid: o.uid, an: o.an, kur: o.z, yer: { ...o.yer }, d: o.oyun.yedek() }).catch(e => this.kaza("vampir-sakla", e)); }
  async geriYukle() {
    const z = Date.now(); for (const [a, y] of await this.ctx.storage.list({ prefix: "v:" })) {
      if (z - y.z > BOS) { await this.ctx.storage.delete(a); continue; } const o = this.oda({ kod: y.kod, uid: y.uid, an: y.an, z: y.kur, yer: y.yer }); o.oyun.yukle(y.d); o.oyun.k.forEach(x => { x.bagli = !!x.bot; }); if (o.oyun.oynaniyor() && !o.oyun.dur) { o.oyun.bitis = Math.max(o.oyun.bitis, z + 5000); o.oyun.durdur("hakem"); } this.odalar.set(o.kod, o);
    } if (this.odalar.size) this.saatKur();
  }
}
