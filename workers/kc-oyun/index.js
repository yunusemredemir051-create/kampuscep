// kc-oyun — Oyunlar rekor tablosu sunucusu (Cloudflare Worker + SQLite'lı Durable Object, ücretsiz plan yeter).
// Tarayıcı puan göndermez: hamleleri gönderir. Sunucu, verdiği tohumla oyunu baştan oynatıp puanı kendisi hesaplar
// (kurallar sayfayla ortak: oyunlar/kurallar.js). Veritabanına dışarıdan yazma yolu yoktur.
// Yanıtlarda e-posta ya da hesap kimliği bulunmaz; yalnızca oyuncunun seçtiği ad ve avatar.
//   POST /basla  { oyun, bilet? }        → { bilet }   verilen bileti başlatır, sıradaki oyun için yenisini döndürür (giriş gerekmez)
//   GET  /tablo?oyun=                    → { ilk, ben } ben yalnızca girişliyse
//   POST /ad     { ad, av }              → { ad, av }   istenildiği kadar değiştirilir; başkasında olan ya da uygunsuz ad alınamaz
//   POST /oturum                          → { j }  Google girişi (Firebase jetonu) doğrulanan oyuncuya 90 günlük oyun oturumu. Yalnızca bu sunucuda geçer, yönetici yetkisi taşımaz.
//     Sunucu yalnızca özetini saklar; kullanıldıkça uzar. Sonraki isteklerde Firebase jetonunun yerine "Authorization: Bearer kco_…" olarak gelir. Geçersizse 401 oturumBitti
//   POST /cikis                           → bu oturumu iptal eder
//   POST /bitir  { oyun, sev, bilet, kayit } → { puan, yeni, sira, ilk10, girdi, kalan, ilk }
//   POST /sil                            → oyuncunun bütün kayıtlarını siler
//   POST /altin  { cihaz?, kar? }        → { bakiye, ad, av, kar, puan, misafir, hediye, tasinan }  oyuncunun profili ve altını (yalnızca oyun içinde harcanır; satın alınmaz, paraya çevrilmez)
//     cihaz: girişsiz oyuncunun tarayıcısında duran gizli anahtar. Sunucu yalnızca özetini saklar. Google ile girilince o cihazın kazancı hesaba taşınır.
//   POST /gunluk { cihaz?, hafta: true }  → haftalık 100 altın. Haftayı da sunucu belirler: pazartesi 00.00'da (Türkiye) yenilenir, haftada bir kez verilir, günlük sıradan bağımsızdır
//   POST /gunluk { cihaz?, al? }        → { gun, alindi, oduller, bakiye, kazanc? }  7 günlük giriş ödülü. Günü sunucu Türkiye saatine göre belirler; günde bir kez verilir
//   POST /foto   { resim | sil }         → { av }  profil fotoğrafı (yalnızca Google ile giren). resim: 256×256 JPEG, base64. Konum ve cihaz bilgisi burada da ayıklanır
//   GET  /foto/KİMLİK                    → JPEG
//   POST /fotosikayet { foto, cihaz? }   → uygunsuz fotoğraf bildirimi
//   POST /fotokaldir { foto }            → yalnızca yönetici: fotoğrafı siler, sahibi 30 gün yeni fotoğraf yükleyemez
//   POST /sikayetler { sil? }            → yalnızca yönetici: masalardan gelen şikâyetler
//   POST /duello { oyun, sev, tur }      → { kod } ; GET /duello/KOD (WebSocket)  karşılıklı oyunlar, bkz. duello.js
//   POST /vampir { kod? } (giriş şart) → { kod, an } ; GET /vampir/KOD (WebSocket)  Vampir Köylü, bkz. vampir.js
//   POST /cikar  { ad }                  → yalnızca yönetici (Firebase hesabındaki admin yetki kaydı; bkz. firebase/yonetici/OKU.md): oyuncuyu tablodan çıkarır, yeniden yazmasını engeller
import { DurableObject } from "cloudflare:workers";
import "../../oyunlar/kurallar.js";
import "../../oyunlar/yilan/cekirdek.js";
import yilanBolum from "../../oyunlar/veri/bolum-yilan.json";
import kelimeler from "../../oyunlar/veri/kelimeler.json";
import sorular from "../../oyunlar/veri/sorular.json";
import { Masa as MasaTemel, Salon } from "./masa.js";
import { Koy as KoyTemel } from "./vampir.js";
import { Duello as DuelloTemel } from "./duello.js";
import sudoku from "../../oyunlar/veri/sudoku.json";

const PROJE = "kampuscepte-2b0a1";
const IZIN = ["https://kampuscepte.com.tr", "https://www.kampuscepte.com.tr"];
const JWK = "https://www.googleapis.com/service_accounts/v1/jwk/securetoken@system.gserviceaccount.com";
// Yalancılar Kahvesi'nin puanı oyun kaydından değil, maçı yöneten masadan gelir; bu yüzden dogrula her gönderimi reddeder
const OYUNLAR = { ...globalThis.KC_KURAL.oyunlar, "yalancilar-kahvesi": { dogrula() { throw new Error("masadan"); } } };
const TB = o => OYUNLAR[o].tablo || o, YILAN = globalThis.KC_YILAN;          // kuralı değişen oyunun puanları yeni adla tutulur (yilan → yilan-2), eskileri silinmez ama karışmaz
const BILET_GUN = 30, ILK = 10;
const BASLANGIC = 100, HEDIYE = 100, KAR = ["aslan", "kedi", "tilki", "ayi", "kurt", "panda"], KAHVE = "yalancilar-kahvesi";
const ODUL = [20, 25, 30, 40, 45, 50, 60], HAFTALIK = 100, trGun = (z = Date.now()) => Math.floor((z + 3 * 36e5) / 864e5), trHafta = g => Math.floor((g + 3) / 7);        // Türkiye bütün yıl UTC+3
const OTURUM_GUN = 90, OTURUM_COK = 10, OT_RE = /^kco_[0-9a-f]{64}$/;
const AKTAR_AY = 7000, AKTAR_GUN = 10;
const FOTO_BOY = 256, FOTO_EN = 90e3;
const red = (kod, durum = 400) => Object.assign(new Error(kod), { durum });

/* ---- Firebase kimlik jetonu ---- */
let anahtarlar = null, anahtarBit = 0;
const b64 = s => Uint8Array.from(atob(s.replace(/-/g, "+").replace(/_/g, "/")), c => c.charCodeAt(0));
const kimlik = (req, env) => jetonCoz((req.headers.get("Authorization") || "").replace(/^Bearer /, ""), env);
const oturumOzet = async j => [...new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode("kc-oturum:" + j)))].map(x => x.toString(16).padStart(2, "0")).join("");
async function jetonCoz(j, env) {
  if (!j || typeof j !== "string") return null;
  if (j.startsWith("kco_")) { const ozet = OT_RE.test(j) ? await oturumOzet(j) : "", uid = ozet && await tabloN(env).oturumBak(ozet); if (!uid) throw red("oturumBitti", 401); return { uid, yonetici: false, ozet }; }
  try {
    const p = j.split("."), h = JSON.parse(new TextDecoder().decode(b64(p[0]))), y = JSON.parse(new TextDecoder().decode(b64(p[1]))), sn = Date.now() / 1000;
    if (p.length !== 3 || h.alg !== "RS256" || y.aud !== PROJE || y.iss !== "https://securetoken.google.com/" + PROJE || !(y.exp > sn) || !(y.iat <= sn + 60) || !y.sub || typeof y.sub !== "string") return null;
    if (!anahtarlar || Date.now() > anahtarBit || !anahtarlar.some(k => k.kid === h.kid) && Date.now() > anahtarBit - 3000e3) {
      const r = await fetch(env.JWK_ADRES || JWK); if (!r.ok) throw red("anahtar", 503); anahtarlar = (await r.json()).keys; anahtarBit = Date.now() + 3600e3;
    }
    const jwk = anahtarlar.find(k => k.kid === h.kid); if (!jwk) return null;
    const k = await crypto.subtle.importKey("jwk", jwk, { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" }, false, ["verify"]);
    if (!await crypto.subtle.verify("RSASSA-PKCS1-v1_5", k, b64(p[2]), new TextEncoder().encode(p[0] + "." + p[1]))) return null;
    if (!y.firebase || y.firebase.sign_in_provider === "anonymous") return null;        // misafir tabloya yazamaz
    return { uid: y.sub, yonetici: y.admin === true };
  } catch (e) { if (e.durum) throw e; return null; }
}

/* girişsiz oyuncu: gizli cihaz anahtarının özeti. "m:" ile başladığı için bir Google hesabıyla karışmaz */
async function cihazCoz(c) { if (typeof c !== "string" || !/^[a-z0-9-]{40,80}$/.test(c)) return ""; return "m:" + [...new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode("kc-cihaz:" + c)))].slice(0, 16).map(x => x.toString(16).padStart(2, "0")).join(""); }

/* ---- ad ---- (yorumlardaki takma ad kuralının aynısı) */
const AD_RE = /^[\p{L}0-9][\p{L}0-9 ._-]{0,22}[\p{L}0-9.]$/u;
const AD_YASAK = ["anonim", "admin", "yönetici", "yonetici", "kampuscepte", "kampüscepte", "moderatör", "moderator"];
const KUFUR = /bubiryorum|amc[ıi]k|orospu|porno|yarrak|siktir|sikik|sikiş|götveren|(?:^|[^\p{L}])(?:s+i+k+|piç|göt|ibne|amk|aq|kahpe|puşt|y+a+r+a*k+\p{L}*)(?:[^\p{L}]|$)/iu;
const kucuk = a => a.toLocaleLowerCase("tr-TR").replace(/ı/g, "i").replace(/[ ._-]/g, "");
function adBak(a) { a = String(a || "").normalize("NFC").trim().replace(/\s+/g, " "); if (!AD_RE.test(a) || AD_YASAK.some(y => kucuk(y) === kucuk(a)) || KUFUR.test(a.toLocaleLowerCase("tr-TR"))) throw red("ad"); return a; }

/* Yalnızca 256×256 JPEG kabul edilir. Dosya parça parça yeniden yazılır: konum, cihaz, açıklama gibi bütün ek bilgi parçaları (APP1–APP15, COM) ve resmin bitişinden sonrası atılır. Uymayan dosyada null döner. */
export function jpegTemizle(b) {
  if (!(b instanceof Uint8Array) || b.length < 200 || b[0] !== 0xff || b[1] !== 0xd8) return null; const c = [b.subarray(0, 2)]; let i = 2, olcu = false;
  while (i + 4 <= b.length) {
    if (b[i] !== 0xff) return null; const m = b[i + 1]; if (m === 0xff) { i++; continue; } if (m === 0xd8 || m === 0xd9 || m >= 0xd0 && m <= 0xd7 || m === 1) return null;
    const n = b[i + 2] << 8 | b[i + 3]; if (n < 2 || i + 2 + n > b.length) return null; const p = b.subarray(i, i + 2 + n);
    if (m >= 0xc0 && m <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(m)) { if (n < 8 || olcu || (p[5] << 8 | p[6]) !== FOTO_BOY || (p[7] << 8 | p[8]) !== FOTO_BOY) return null; olcu = true; }
    if (!(m >= 0xe1 && m <= 0xef || m === 0xfe)) c.push(p); i += 2 + n;
    if (m === 0xda) { if (!olcu) return null; let j = i; for (; j + 1 < b.length; j++) if (b[j] === 0xff && b[j + 1] !== 0 && !(b[j + 1] >= 0xd0 && b[j + 1] <= 0xd7)) break; if (j + 1 >= b.length) return null; c.push(b.subarray(i, j)); i = j; if (b[i + 1] === 0xd9) { c.push(b.subarray(i, i + 2)); const t = new Uint8Array(c.reduce((a, x) => a + x.length, 0)); let k = 0; for (const x of c) { t.set(x, k); k += x.length; } return t; } }
  }
  return null;
}

export class Tablo extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env); this.sql = ctx.storage.sql; this.hiz = new Map();
    this.sql.exec(`CREATE TABLE IF NOT EXISTS kisi (uid TEXT PRIMARY KEY, ad TEXT NOT NULL, anahtar TEXT NOT NULL UNIQUE, av TEXT NOT NULL DEFAULT '', adZaman INTEGER NOT NULL);
      CREATE TABLE IF NOT EXISTS yasak (uid TEXT PRIMARY KEY, zaman INTEGER NOT NULL);
      CREATE TABLE IF NOT EXISTS skor (oyun TEXT NOT NULL, uid TEXT NOT NULL, puan INTEGER NOT NULL, sev TEXT NOT NULL, zaman INTEGER NOT NULL, PRIMARY KEY (oyun, uid));
      CREATE INDEX IF NOT EXISTS skorSira ON skor (oyun, puan, zaman);
      CREATE TABLE IF NOT EXISTS bilet (id TEXT PRIMARY KEY, oyun TEXT NOT NULL, tohum INTEGER NOT NULL, verildi INTEGER NOT NULL, basladi INTEGER);
      CREATE TABLE IF NOT EXISTS mac (uid TEXT NOT NULL, rakip TEXT NOT NULL, gun INTEGER NOT NULL, n INTEGER NOT NULL, PRIMARY KEY (uid, rakip, gun));
      CREATE TABLE IF NOT EXISTS altin (uid TEXT PRIMARY KEY, n INTEGER NOT NULL CHECK (n >= 0));
      CREATE TABLE IF NOT EXISTS profil (uid TEXT PRIMARY KEY, bas INTEGER NOT NULL, hediye INTEGER NOT NULL DEFAULT 0, ad TEXT NOT NULL DEFAULT '', av TEXT NOT NULL DEFAULT '', kar TEXT NOT NULL DEFAULT '', zaman INTEGER NOT NULL);
      CREATE TABLE IF NOT EXISTS mskor (uid TEXT PRIMARY KEY, puan INTEGER NOT NULL);
      CREATE TABLE IF NOT EXISTS altinMac (mac TEXT NOT NULL, uid TEXT NOT NULL, gun INTEGER NOT NULL, PRIMARY KEY (mac, uid));
      CREATE TABLE IF NOT EXISTS sikayet (id INTEGER PRIMARY KEY AUTOINCREMENT, zaman INTEGER NOT NULL, eden TEXT NOT NULL, kim TEXT NOT NULL, neden TEXT NOT NULL, veri TEXT NOT NULL);
      CREATE TABLE IF NOT EXISTS aktar (ay TEXT NOT NULL, uid TEXT NOT NULL, gun INTEGER NOT NULL, n INTEGER NOT NULL, PRIMARY KEY (ay, uid, gun));
      CREATE TABLE IF NOT EXISTS haftalik (uid TEXT PRIMARY KEY, hafta INTEGER NOT NULL, toplam INTEGER NOT NULL);
      CREATE TABLE IF NOT EXISTS gunluk (uid TEXT PRIMARY KEY, gun INTEGER NOT NULL, seri INTEGER NOT NULL, toplam INTEGER NOT NULL);
      CREATE TABLE IF NOT EXISTS foto (uid TEXT PRIMARY KEY, id TEXT NOT NULL UNIQUE, veri BLOB NOT NULL, zaman INTEGER NOT NULL);
      CREATE TABLE IF NOT EXISTS fotoHak (uid TEXT PRIMARY KEY, gun INTEGER NOT NULL, n INTEGER NOT NULL, yasak INTEGER NOT NULL DEFAULT 0);
      CREATE TABLE IF NOT EXISTS fotoSik (eden TEXT NOT NULL, foto TEXT NOT NULL, gun INTEGER NOT NULL, PRIMARY KEY (eden, foto));
      CREATE TABLE IF NOT EXISTS hata (iz TEXT PRIMARY KEY, yer TEXT NOT NULL, m TEXT NOT NULL, surum TEXT NOT NULL, cihaz TEXT NOT NULL, ilk INTEGER NOT NULL, son INTEGER NOT NULL, n INTEGER NOT NULL);
      CREATE TABLE IF NOT EXISTS oturum (ozet TEXT PRIMARY KEY, uid TEXT NOT NULL, bit INTEGER NOT NULL);
      CREATE TABLE IF NOT EXISTS yl (uid TEXT PRIMARY KEY, n INTEGER NOT NULL CHECK (n >= 0), acik INTEGER NOT NULL DEFAULT 1, tak INTEGER NOT NULL DEFAULT 0, zaman INTEGER NOT NULL);
      CREATE TABLE IF NOT EXISTS ylb (uid TEXT NOT NULL, b INTEGER NOT NULL, y INTEGER NOT NULL, e INTEGER NOT NULL, PRIMARY KEY (uid, b));
      CREATE TABLE IF NOT EXISTS ylg (uid TEXT PRIMARY KEY, gun INTEGER NOT NULL, sonsuz INTEGER NOT NULL DEFAULT 0, tabak INTEGER NOT NULL DEFAULT 0, bolum INTEGER NOT NULL DEFAULT 0, puan INTEGER NOT NULL DEFAULT 0, alinan INTEGER NOT NULL DEFAULT 0);
      CREATE INDEX IF NOT EXISTS oturumKisi ON oturum (uid);
      CREATE INDEX IF NOT EXISTS biletYas ON bilet (verildi);`);
  }
  tek(s, ...a) { return this.sql.exec(s, ...a).toArray()[0] || null; }
  sinir(ip) {                                                   // aynı bağlantıdan dakikada en çok 240 istek (yurtlarda ortak internet var)
    const d = Math.floor(Date.now() / 60e3); if (this.dk !== d) { this.dk = d; this.hiz.clear(); }
    const n = (this.hiz.get(ip) || 0) + 1; this.hiz.set(ip, n); if (n > 240) throw red("yavas", 429);
  }
  /* günlük yazma hakkı ücretsiz planda sınırlıdır: tek bağlantı günde en çok 3000 bilet ve 400 yeni misafir kaydı açabilir (yurtların ortak bağlantısına yeter) */
  gunSinir(ip, ne, enCok) { const g = trGun(); if (this.gunNo !== g) { this.gunNo = g; this.gunSay = new Map(); } const a = ne + ip, n = (this.gunSay.get(a) || 0) + 1; if (n > enCok) throw red("yavas", 429); this.gunSay.set(a, n); }
  sira(oyun, uid) {
    const o = TB(oyun), s = this.tek("SELECT puan, zaman FROM skor WHERE oyun=? AND uid=?", o, uid); if (!s) return null;
    const y = OYUNLAR[oyun].ters ? "<" : ">";
    return { puan: s.puan, sira: this.tek(`SELECT COUNT(*) n FROM skor WHERE oyun=? AND (puan ${y} ? OR puan = ? AND zaman < ?)`, o, s.puan, s.puan, s.zaman).n + 1 };
  }
  ilk(oyun, uid) {
    return this.sql.exec(`SELECT s.uid, s.puan, s.sev, k.ad, CASE WHEN f.id IS NULL THEN k.av ELSE 'foto:' || f.id END av FROM skor s JOIN kisi k ON k.uid = s.uid LEFT JOIN foto f ON f.uid = s.uid WHERE s.oyun=? ORDER BY s.puan ${OYUNLAR[oyun].ters ? "ASC" : "DESC"}, s.zaman ASC LIMIT ${ILK}`, TB(oyun))
      .toArray().map((x, i) => ({ sira: i + 1, ad: x.ad, av: x.av, puan: x.puan, sev: x.sev, ...(uid && x.uid === uid ? { ben: true } : {}) }));
  }
  kalan(oyun, puan, sira, ilk) { if (sira && sira <= ILK || ilk.length < ILK) return 0; const s = ilk[ILK - 1].puan; return puan == null ? null : OYUNLAR[oyun].ters ? puan - s + 1 : s - puan + 1; }
  async istek(yol, g, kim, ip, mis) {
    try { this.sinir(ip); if (yol === "basla") this.gunSinir(ip, "b", 3000); if (!kim && mis && ["ad", "altin", "gunluk", "fotosikayet"].includes(yol) && !this.tek("SELECT 1 FROM profil WHERE uid=?", mis)) this.gunSinir(ip, "m", 400); return { v: await this[yol](g, kim, mis) }; } catch (e) { if (!e.durum) console.error(e); return { h: e.durum ? e.message : "sunucu", d: e.durum || 500 }; }
  }
  /* ---- oyun oturumu ---- */
  async oturum(g, kim) {
    if (!kim || kim.ozet) throw red("giris", 401); const z = Date.now(), j = "kco_" + [...crypto.getRandomValues(new Uint8Array(32))].map(x => x.toString(16).padStart(2, "0")).join(""), ozet = await oturumOzet(j);
    this.sql.exec("DELETE FROM oturum WHERE bit < ?", z); this.sql.exec("DELETE FROM oturum WHERE ozet IN (SELECT ozet FROM oturum WHERE uid=? ORDER BY bit DESC LIMIT -1 OFFSET ?)", kim.uid, OTURUM_COK - 1);
    this.sql.exec("INSERT INTO oturum (ozet, uid, bit) VALUES (?,?,?)", ozet, kim.uid, z + OTURUM_GUN * 864e5); return { j };
  }
  /* geçerliyse sahibinin kimliği; süresi haftada bir uzatılır (her istekte yazılmaz) */
  oturumBak(ozet) { const z = Date.now(), o = this.tek("SELECT uid, bit FROM oturum WHERE ozet=? AND bit>?", ozet, z); if (!o) return ""; if (o.bit < z + (OTURUM_GUN - 7) * 864e5) this.sql.exec("UPDATE oturum SET bit=? WHERE ozet=?", z + OTURUM_GUN * 864e5, ozet); return o.uid; }
  cikis(g, kim) { if (kim && kim.ozet) this.sql.exec("DELETE FROM oturum WHERE ozet=?", kim.ozet); return { tamam: true }; }
  tablo({ oyun }, kim) {
    const ilk = this.ilk(oyun, kim && kim.uid), c = { ilk, sayi: this.tek("SELECT COUNT(*) n FROM skor WHERE oyun=?", TB(oyun)).n };
    if (kim) { const k = this.tek("SELECT ad, av FROM kisi WHERE uid=?", kim.uid), s = this.sira(oyun, kim.uid); c.ben = { ad: k && k.ad, av: k && k.av, foto: this.fotoNo(kim.uid), altin: this.altinBak(kim.uid), ...(s || {}), kalan: this.kalan(oyun, s && s.puan, s && s.sira, ilk) }; if (kim.yonetici) c.yonetici = true; }
    return c;
  }
  basla({ oyun, bilet }) {
    const z = Date.now(); if (typeof bilet === "string") this.sql.exec("UPDATE bilet SET basladi=? WHERE id=? AND oyun=? AND basladi IS NULL", z, bilet, oyun);
    if (Math.random() < 0.02) this.sql.exec("DELETE FROM bilet WHERE verildi < ? OR basladi IS NULL AND verildi < ?", z - BILET_GUN * 864e5, z - 2 * 864e5);
    const id = crypto.randomUUID(), tohum = crypto.getRandomValues(new Int32Array(1))[0];
    this.sql.exec("INSERT INTO bilet (id, oyun, tohum, verildi) VALUES (?,?,?,?)", id, oyun, tohum, z); return { bilet: { id, tohum } };
  }
  ad({ ad, av }, kim, mis) {
    if (!kim && !mis) throw red("giris", 401); ad = adBak(ad); av = /^img:[a-z0-9]{1,12}$/.test(av || "") ? av : ""; if (!kim) { this.profil(null, mis); this.sql.exec("UPDATE profil SET ad=?, av=? WHERE uid=?", ad, av, mis); return { ad, av }; } const an = kucuk(ad), z = Date.now();
    if (this.tek("SELECT 1 FROM kisi WHERE anahtar=? AND uid<>?", an, kim.uid)) throw red("alinmis", 409);
    this.sql.exec("INSERT INTO kisi (uid, ad, anahtar, av, adZaman) VALUES (?,?,?,?,?) ON CONFLICT(uid) DO UPDATE SET adZaman = CASE WHEN ad = excluded.ad THEN adZaman ELSE excluded.adZaman END, ad = excluded.ad, anahtar = excluded.anahtar, av = excluded.av", kim.uid, ad, an, av, z);
    this.skorTasi(kim.uid); return { ad, av };
  }
  /* Profil ve cüzdan. Yeni oyuncu 100 altınla başlar; Google hesabı ilk girişinde bir kez 100 altın hediye alır. Aynı istekte cihaz da geldiyse
     o cihazda KAZANILAN altın, en iyi puan, ad ve karakter hesaba taşınır ve cihazın cüzdanı boşalır: başlangıç altını ikinci kez eklenmez, aynı istek yeniden gelse de bir şey değişmez. */
  profil(kim, mis, kar) {
    const z = Date.now(), uid = kim ? kim.uid : mis, bak = u => this.tek("SELECT * FROM profil WHERE uid=?", u), cuz = (u, n) => this.sql.exec("INSERT INTO altin (uid, n) VALUES (?,?) ON CONFLICT(uid) DO UPDATE SET n = MAX(0, n + excluded.n)", u, n);
    let p = bak(uid), hediye = 0, tasinan = 0; const yeni = !p; if (yeni) { this.sql.exec("INSERT INTO profil (uid, bas, zaman) VALUES (?,?,?)", uid, BASLANGIC, z); cuz(uid, BASLANGIC); }
    if (kim) {
      const m = mis && bak(mis); if (m) {
        const gm = this.tek("SELECT * FROM gunluk WHERE uid=?", mis), hm = this.tek("SELECT * FROM haftalik WHERE uid=?", mis), ek = yeni ? (gm ? gm.toplam : 0) + (hm ? hm.toplam : 0) : 0, net = this.altinBak(mis) - m.bas + ek; if (gm) { if (yeni) this.sql.exec("INSERT OR IGNORE INTO gunluk (uid, gun, seri, toplam) VALUES (?,?,?,0)", uid, gm.gun, gm.seri); this.sql.exec("UPDATE gunluk SET toplam = 0 WHERE uid=?", mis); } if (hm) { if (yeni) this.sql.exec("INSERT OR IGNORE INTO haftalik (uid, hafta, toplam) VALUES (?,?,0)", uid, hm.hafta); this.sql.exec("UPDATE haftalik SET toplam = 0 WHERE uid=?", mis); } tasinan = Math.max(0, net); if (yeni ? net : tasinan) this.sql.exec("UPDATE altin SET n = MAX(0, n + ?) WHERE uid=?", yeni ? net : tasinan, uid); this.sql.exec("UPDATE altin SET n = 0 WHERE uid=?", mis); this.sql.exec("UPDATE profil SET bas = 0 WHERE uid=?", mis);
        this.sql.exec("UPDATE profil SET kar = CASE WHEN kar = '' THEN ? ELSE kar END WHERE uid=?", m.kar, uid); const s = this.tek("SELECT puan FROM mskor WHERE uid=?", mis); if (s) { this.sql.exec("INSERT INTO mskor (uid, puan) VALUES (?,?) ON CONFLICT(uid) DO UPDATE SET puan = MAX(puan, excluded.puan)", uid, s.puan); this.sql.exec("DELETE FROM mskor WHERE uid=?", mis); }
        if (m.ad && !this.tek("SELECT 1 FROM kisi WHERE uid=?", uid)) for (let i = 0; i < 30; i++) try { this.ad({ ad: i ? m.ad.slice(0, 20) + " " + (i + 1) : m.ad, av: m.av }, kim); break; } catch (e) { if (e.message !== "alinmis") break; }
      }
      hediye = this.sql.exec("UPDATE profil SET hediye = 1 WHERE uid=? AND hediye = 0 RETURNING uid", uid).toArray().length ? HEDIYE : 0; if (hediye) cuz(uid, hediye); this.skorTasi(uid);
    }
    this.sql.exec("UPDATE profil SET zaman=?, kar = CASE WHEN ? = '' THEN kar ELSE ? END WHERE uid=?", z, KAR.includes(kar) ? kar : "", KAR.includes(kar) ? kar : "", uid); p = bak(uid); const k = kim ? this.tek("SELECT ad, av FROM kisi WHERE uid=?", uid) : p, s = kim ? this.sira(KAHVE, uid) : this.tek("SELECT puan FROM mskor WHERE uid=?", uid);
    if (Math.random() < .01) for (const x of this.sql.exec("SELECT uid FROM profil WHERE uid LIKE 'm:%' AND zaman < ? LIMIT 200", z - 400 * 864e5).toArray()) this.unut(x.uid);
    return { bakiye: this.altinBak(uid), ad: k ? k.ad : "", av: k ? k.av : "", foto: this.fotoNo(uid), kar: p.kar, puan: s ? s.puan : 0, misafir: !kim, hediye, tasinan };
  }
  unut(u) { for (const t of ["altin", "altinMac", "mskor", "profil", "gunluk", "haftalik", "foto", "yl", "ylb", "ylg"]) this.sql.exec("DELETE FROM " + t + " WHERE uid=?", u); }
  /* ---- günlük giriş ödülü ---- 7. günden sonra ya da gün atlanınca yeniden 1. günden başlar. Girişsiz oyuncunun ödülü "bas"a da yazılır:
     böylece sınırsız yeni cihaz açıp ödülü bir hesaba toplamak işe yaramaz; yalnızca hesabın ilk girişinde, o cihazın ödülü ve sırası bir kez taşınır. */
  gunluk({ al, hafta }, kim, mis) {
    if (!kim && !mis) throw red("giris", 401); this.profil(kim, mis); const uid = kim ? kim.uid : mis, gun = trGun(), e = this.tek("SELECT gun, seri FROM gunluk WHERE uid=?", uid), alindi = !!e && e.gun >= gun, seri = !e ? 1 : alindi ? e.seri : e.gun === gun - 1 ? e.seri % 7 + 1 : 1; let kazanc = 0;
    if (al === true && !alindi) {
      const y = this.sql.exec("INSERT INTO gunluk (uid, gun, seri, toplam) VALUES (?,?,?,?) ON CONFLICT(uid) DO UPDATE SET gun = excluded.gun, seri = excluded.seri, toplam = toplam + excluded.toplam WHERE gun < excluded.gun RETURNING uid", uid, gun, seri, ODUL[seri - 1]).toArray().length;
      if (y) { kazanc = ODUL[seri - 1]; this.sql.exec("INSERT INTO altin (uid, n) VALUES (?,?) ON CONFLICT(uid) DO UPDATE SET n = n + excluded.n", uid, kazanc); if (!kim) this.sql.exec("UPDATE profil SET bas = bas + ? WHERE uid=?", kazanc, uid); }
    }
    const gunAl = alindi || kazanc > 0, hf = trHafta(gun), he = this.tek("SELECT hafta FROM haftalik WHERE uid=?", uid); let ha = !!he && he.hafta >= hf;
    if (hafta === true && !ha && this.sql.exec("INSERT INTO haftalik (uid, hafta, toplam) VALUES (?,?,?) ON CONFLICT(uid) DO UPDATE SET hafta = excluded.hafta, toplam = toplam + excluded.toplam WHERE hafta < excluded.hafta RETURNING uid", uid, hf, HAFTALIK).toArray().length) { ha = true; kazanc += HAFTALIK; this.sql.exec("INSERT INTO altin (uid, n) VALUES (?,?) ON CONFLICT(uid) DO UPDATE SET n = n + excluded.n", uid, HAFTALIK); if (!kim) this.sql.exec("UPDATE profil SET bas = bas + ? WHERE uid=?", HAFTALIK, uid); }
    return { gun: seri, alindi: gunAl, oduller: ODUL, bakiye: this.altinBak(uid), kazanc, haftalik: { n: HAFTALIK, alindi: ha, kalan: 7 - (gun + 3) % 7 } };
  }
  /* ---- profil fotoğrafı ---- */
  fotoNo(uid) { const f = this.tek("SELECT id FROM foto WHERE uid=?", uid); return f ? f.id : ""; }
  avatar(uid, av) { const f = this.fotoNo(uid); return f ? "foto:" + f : av || ""; }
  foto({ resim, sil }, kim) {
    if (!kim) throw red("giris", 401); if (this.tek("SELECT 1 FROM yasak WHERE uid=?", kim.uid)) throw red("yasak", 403); if (sil === true) { this.sql.exec("DELETE FROM foto WHERE uid=?", kim.uid); return { foto: "" }; }
    const z = Date.now(), gun = trGun(z), h = this.tek("SELECT * FROM fotoHak WHERE uid=?", kim.uid); if (h && h.yasak > z) throw red("fotoYasak", 403); if (h && h.gun === gun && h.n >= 10) throw red("fotoHak", 429);
    if (typeof resim !== "string" || resim.length > FOTO_EN * 4 / 3 + 8) throw red("foto", 422); let b = null; try { b = jpegTemizle(b64(resim)); } catch (e) { } if (!b) throw red("foto", 422);
    const id = [...crypto.getRandomValues(new Uint8Array(12))].map(x => x.toString(16).padStart(2, "0")).join(""); this.profil(kim, "");
    this.sql.exec("INSERT INTO fotoHak (uid, gun, n) VALUES (?,?,1) ON CONFLICT(uid) DO UPDATE SET n = CASE WHEN gun = excluded.gun THEN n + 1 ELSE 1 END, gun = excluded.gun", kim.uid, gun);
    this.sql.exec("INSERT INTO foto (uid, id, veri, zaman) VALUES (?,?,?,?) ON CONFLICT(uid) DO UPDATE SET id = excluded.id, veri = excluded.veri, zaman = excluded.zaman", kim.uid, id, b, z); return { foto: id };
  }
  fotoOku(id) { const f = this.tek("SELECT veri FROM foto WHERE id=?", id); return f ? f.veri : null; }
  async fotosikayet({ foto }, kim, mis) {
    const eden = kim ? kim.uid : mis; if (!eden) throw red("giris", 401); const f = typeof foto === "string" && this.tek("SELECT uid FROM foto WHERE id=?", foto); if (!f) throw red("yok", 404); if (f.uid === eden) throw red("kendin", 409);
    const gun = trGun(); this.sql.exec("DELETE FROM fotoSik WHERE gun < ?", gun - 90); if (this.tek("SELECT COUNT(*) n FROM fotoSik WHERE eden=? AND gun=?", eden, gun).n >= 10) throw red("yavas", 429);
    if (!this.sql.exec("INSERT OR IGNORE INTO fotoSik (eden, foto, gun) VALUES (?,?,?) RETURNING foto", eden, foto, gun).toArray().length) return { tamam: true };
    const ad = u => { const k = this.tek("SELECT ad FROM kisi WHERE uid=?", u) || this.tek("SELECT ad FROM profil WHERE uid=?", u); return k && k.ad || "Misafir"; }; await this.sikayetYaz({ eden, edenAd: ad(eden), kim: f.uid, kimAd: ad(f.uid), neden: "foto", mac: "", masa: "", mesajlar: [], foto }); return { tamam: true };
  }
  fotokaldir({ foto }, kim) {
    if (!kim || !kim.yonetici) throw red("yetki", 403); const f = this.tek("SELECT uid FROM foto WHERE id=?", String(foto || "")); if (!f) throw red("yok", 404); this.sql.exec("DELETE FROM foto WHERE uid=?", f.uid);
    this.sql.exec("INSERT INTO fotoHak (uid, gun, n, yasak) VALUES (?,0,0,?) ON CONFLICT(uid) DO UPDATE SET yasak = excluded.yasak", f.uid, Date.now() + 30 * 864e5); return { tamam: true };
  }
  /* girişsiz oynanırken toplanan puan, hesabın adı olunca tabloya geçer; iyi olan kalır */
  skorTasi(uid) { const s = this.tek("SELECT puan FROM mskor WHERE uid=?", uid); if (!s || !this.kisi(uid)) return; if (s.puan > 0) this.sql.exec("INSERT INTO skor (oyun, uid, puan, sev, zaman) VALUES (?,?,?,'',?) ON CONFLICT(oyun, uid) DO UPDATE SET zaman = CASE WHEN excluded.puan > puan THEN excluded.zaman ELSE zaman END, puan = MAX(puan, excluded.puan)", KAHVE, uid, s.puan, Date.now()); this.sql.exec("DELETE FROM mskor WHERE uid=?", uid); }
  /* masaya oturan oyuncu: uid cüzdanı, uye adı kayıtlı Google hesabını gösterir */
  masaKisi(kim, mis) { if (!kim && !mis) return null; if (kim && this.tek("SELECT 1 FROM yasak WHERE uid=?", kim.uid)) return null; const p = this.profil(kim, mis); const u = kim ? kim.uid : mis; return { uid: u, ad: p.ad, av: this.avatar(u, p.av), uye: !!kim && !!p.ad, yilan: (this.tek("SELECT tak FROM yl WHERE uid=?", u) || { tak: 0 }).tak }; /* ortak alanda görünen yılan: sayfa söylemez */ }
  /* Her bilet bir kez kullanılır; hatalı kayıt da bileti yakar. Yılan'da aynı oyun hem tabloya hem elmas hesabına gider: ikisi birer kez, hangi sırayla gelirse gelsin */
  biletAl(id, oyun, is, z) {
    const iki = oyun === "yilan", b = typeof id === "string" && this.tek("SELECT oyun, tohum, verildi, basladi FROM bilet WHERE id=? AND oyun IN (?,?)", id, oyun, iki ? oyun + "+" + is : oyun);
    if (!b || !b.basladi || z - b.verildi > BILET_GUN * 864e5) throw red("bilet", 409);
    if (iki && b.oyun === oyun) this.sql.exec("UPDATE bilet SET oyun=? WHERE id=?", oyun + "+" + (is === "puan" ? "elmas" : "puan"), id); else this.sql.exec("DELETE FROM bilet WHERE id=?", id); return b;
  }
  /* ---- Yılan: elmas ve mağaza ---- Elmas yalnızca burada artar: sayfa kaç elmas topladığını söylemez, oyun kaydını yollar, sunucu oyunu baştan oynatıp sayar.
     Bölümde yalnızca ilk kez alınan yıldız (2'şer) ve elmas sayılır; sonsuz modun günlük sınırı vardır. Satılmaz, paraya çevrilmez. yl: cüzdan ve açık yılanlar (bit bit), ylb: bölüm başına en iyi, ylg: günün sayaçları */
  ylBak(uid) {
    const E = YILAN.ELMAS, w = this.tek("SELECT n, acik, tak FROM yl WHERE uid=?", uid) || { n: 0, acik: 1, tak: 0 }, g = this.ylGun(uid), acik = []; for (let i = 0; i < 24; i++) if (w.acik >> i & 1) acik.push(i);
    return { elmas: w.n, acik, tak: w.tak, gun: { tabak: g.tabak, bolum: g.bolum, puan: g.puan, alinan: g.alinan, kalan: E.gunSonsuz - g.sonsuz } };
  }
  ylGun(uid) { const gun = trGun(), g = this.tek("SELECT * FROM ylg WHERE uid=?", uid); return g && g.gun === gun ? g : { gun, sonsuz: 0, tabak: 0, bolum: 0, puan: 0, alinan: 0 }; }
  ylGunYaz(uid, g) { this.sql.exec("INSERT OR REPLACE INTO ylg (uid, gun, sonsuz, tabak, bolum, puan, alinan) VALUES (?,?,?,?,?,?,?)", uid, g.gun, g.sonsuz, g.tabak, g.bolum, g.puan, g.alinan); }
  ylVer(uid, n) { this.sql.exec("INSERT INTO yl (uid, n, zaman) VALUES (?,?,?) ON CONFLICT(uid) DO UPDATE SET n = n + excluded.n, zaman = excluded.zaman", uid, n, Date.now()); }
  /* bölümün en iyisini yazar, ilk kez alınan yıldız ve elmasın karşılığını döndürür */
  ylBolum(uid, b, y, e) {
    const s = this.tek("SELECT y, e FROM ylb WHERE uid=? AND b=?", uid, b) || { y: 0, e: 0 }, ny = Math.max(y, s.y), ne = Math.max(e, s.e); if (ny === s.y && ne === s.e) return 0;
    this.sql.exec("INSERT OR REPLACE INTO ylb (uid, b, y, e) VALUES (?,?,?,?)", uid, b, ny, ne); return (ny - s.y) * YILAN.ELMAS.yildiz + ne - s.e;
  }
  /* girişsiz oynanan cihaz hesaba bağlanınca: hesapta Yılan yoksa her şey taşınır; varsa yalnızca hesapta alınmamış bölüm ödülleri eklenir (yeni cihazlar açıp elmas toplamak işe yaramaz) */
  ylTasi(uid, mis) {
    const m = this.tek("SELECT * FROM yl WHERE uid=?", mis); if (!m) return; if (!this.tek("SELECT 1 FROM yl WHERE uid=?", uid)) for (const t of ["yl", "ylb", "ylg"]) { this.sql.exec("DELETE FROM " + t + " WHERE uid=?", uid); this.sql.exec("UPDATE " + t + " SET uid=? WHERE uid=?", uid, mis); }
    else { let n = 0; for (const b of this.sql.exec("SELECT b, y, e FROM ylb WHERE uid=?", mis).toArray()) n += this.ylBolum(uid, b.b, b.y, b.e); if (n) this.ylVer(uid, n); for (const t of ["yl", "ylb", "ylg"]) this.sql.exec("DELETE FROM " + t + " WHERE uid=?", mis); }
  }
  /* Yılan'da her yılanın bir gücü vardır (sıra % 6). Hesapta o gücün yılanı yoksa kayıt kabul edilmez; ilk yılan (güç 0) herkeste vardır */
  ylGuc(uid, k) { const g = k.g == null ? 0 : k.g; if (!Number.isInteger(g) || g < 0 || g > 5) throw red("gecersiz", 422); if (g && !uid.some(u => u && (this.tek("SELECT acik FROM yl WHERE uid=?", u) || { acik: 1 }).acik & 0b000001000001000001000001 << g)) throw red("gecersiz", 422); }
  yilan(g, kim, mis) {
    if (!kim && !mis) throw red("giris", 401); const uid = kim ? kim.uid : mis, E = YILAN.ELMAS, z = Date.now(); if (kim && mis) this.ylTasi(uid, mis); let kazanc = 0, sinir = false;
    if (g.is === "bolum" || g.is === "sonsuz") {
      const bol = g.is === "bolum", B = bol && Number.isInteger(g.n) ? yilanBolum[g.n] : null, k = g.kayit && typeof g.kayit === "object" ? g.kayit : {}; if (bol && !B) throw red("gecersiz", 422); this.ylGuc([uid], k); const b = this.biletAl(g.bilet, "yilan", "elmas", z); let s;
      try { s = bol ? YILAN.dogrulaBolum(B, k) : YILAN.dogrula(b.tohum, String(g.sev), k); } catch (e) { throw red("gecersiz", 422); } if (s.enAzMs > z - b.basladi + 2500 || bol && !s.gecti) throw red("gecersiz", 422);
      const y = this.ylGun(uid); y.tabak += s.ye; if (bol) { y.bolum++; kazanc = this.ylBolum(uid, g.n, s.yildiz, s.elmas); } else { y.puan = Math.max(y.puan, s.puan); kazanc = Math.max(0, Math.min(s.elmas, E.gunSonsuz - y.sonsuz)); sinir = s.elmas > kazanc; y.sonsuz += kazanc; } this.ylGunYaz(uid, y); if (kazanc) this.ylVer(uid, kazanc);
    } else if (g.is === "gorev") {
      const y = this.ylGun(uid), G = Number.isInteger(g.i) && E.gorev[g.i]; if (!G || y[G[0]] < G[1] || y.alinan >> g.i & 1) throw red("gorev", 409); y.alinan |= 1 << g.i; this.ylGunYaz(uid, y); this.ylVer(uid, kazanc = G[2]);
    } else if (g.is === "al" || g.is === "tak") {
      const i = g.no; if (!Number.isInteger(i) || i < 0 || i > 23) throw red("gecersiz", 422);
      if (g.is === "tak" && i === 0) this.sql.exec("UPDATE yl SET tak=0 WHERE uid=?", uid); else if (g.is === "tak") { if (!this.sql.exec("UPDATE yl SET tak=? WHERE uid=? AND acik & ? RETURNING tak", i, uid, 1 << i).toArray().length) throw red("yok", 409); }
      /* tek SQL cümlesi: iki istek aynı elması harcayamaz, açık yılan ikinci kez satın alınmaz */
      else if (!this.sql.exec("UPDATE yl SET n = n - ?, acik = acik | ?, tak = ?, zaman = ? WHERE uid = ? AND n >= ? AND NOT acik & ? RETURNING n", YILAN.FIYAT[i], 1 << i, i, z, uid, YILAN.FIYAT[i], 1 << i).toArray().length) throw red((this.tek("SELECT acik FROM yl WHERE uid=?", uid) || { acik: 1 }).acik >> i & 1 ? "acik" : "yetmez", 409);
    } return { ...this.ylBak(uid), kazanc, ...(sinir ? { sinir } : {}) };
  }
  bitir({ oyun, sev, bilet, kayit }, kim) {
    if (!kim) throw red("giris", 401); if (this.tek("SELECT 1 FROM yasak WHERE uid=?", kim.uid)) throw red("yasak", 403);
    if (!this.tek("SELECT 1 FROM kisi WHERE uid=?", kim.uid)) throw red("adYok", 409);
    const z = Date.now(); if (oyun === "yilan") this.ylGuc([kim.uid], kayit && typeof kayit === "object" ? kayit : {}); const b = this.biletAl(bilet, oyun, "puan", z);
    let s; try { s = OYUNLAR[oyun].dogrula(b.tohum, String(sev), kayit && typeof kayit === "object" ? kayit : {}, { kelimeler, sorular, sudoku }); } catch (e) { throw red("gecersiz", 422); }
    if (!Number.isSafeInteger(s.puan) || s.puan < 0 || s.enAzMs > z - b.basladi + 2500) throw red("gecersiz", 422);
    const ters = OYUNLAR[oyun].ters, eski = this.sira(oyun, kim.uid), yeni = (ters || s.puan > 0) && (!eski || (ters ? s.puan < eski.puan : s.puan > eski.puan));
    if (yeni) this.sql.exec("INSERT INTO skor (oyun, uid, puan, sev, zaman) VALUES (?,?,?,?,?) ON CONFLICT(oyun, uid) DO UPDATE SET puan=excluded.puan, sev=excluded.sev, zaman=excluded.zaman", TB(oyun), kim.uid, s.puan, String(sev), z);
    const y = this.sira(oyun, kim.uid), ilk = this.ilk(oyun, kim.uid);
    return { puan: s.puan, yeni, enIyi: y && y.puan, sira: y && y.sira, onceki: eski && eski.sira, ilk10: !!y && y.sira <= ILK, girdi: yeni && y.sira <= ILK && (!eski || eski.sira > ILK || y.sira < eski.sira), kalan: this.kalan(oyun, y && y.puan, y && y.sira, ilk), ilk };
  }
  kisi(uid) { return this.tek("SELECT 1 FROM yasak WHERE uid=?", uid) ? null : this.tek("SELECT ad, av FROM kisi WHERE uid=?", uid); }
  /* Yalancılar Kahvesi: puanlar toplanır. Anlaşmalı puan toplamayı sınırlamak için aynı rakiple günde 5, toplamda günde 25 maç sayılır */
  macPuan(uid, puan, rakip) {
    const o = "yalancilar-kahvesi", gun = Math.floor(Date.now() / 864e5); this.sql.exec("DELETE FROM mac WHERE gun < ?", gun);
    const mi = uid.startsWith("m:"); if (!mi && !this.kisi(uid)) return { yazildi: false }; const say = r => (this.tek("SELECT n FROM mac WHERE uid=? AND rakip=? AND gun=?", uid, r, gun) || { n: 0 }).n, tekrar = rakip.every(r => say(r) >= 5);
    for (const r of [...rakip, "*"]) this.sql.exec("INSERT INTO mac (uid, rakip, gun, n) VALUES (?,?,?,1) ON CONFLICT(uid, rakip, gun) DO UPDATE SET n = n + 1", uid, r, gun);
    if (tekrar || say("*") > 25) return { yazildi: false, sinir: true }; if (mi) { if (puan > 0) this.sql.exec("INSERT INTO mskor (uid, puan) VALUES (?,?) ON CONFLICT(uid) DO UPDATE SET puan = puan + excluded.puan", uid, puan); return { yazildi: false, misafir: true, toplam: (this.tek("SELECT puan FROM mskor WHERE uid=?", uid) || { puan: 0 }).puan }; } const eski = this.sira(o, uid);
    if (puan > 0) this.sql.exec("INSERT INTO skor (oyun, uid, puan, sev, zaman) VALUES (?,?,?,'',?) ON CONFLICT(oyun, uid) DO UPDATE SET puan = puan + excluded.puan, zaman = excluded.zaman", o, uid, puan, Date.now());
    const y = this.sira(o, uid), ilk = this.ilk(o, uid); return { yazildi: puan > 0, toplam: y && y.puan, sira: y && y.sira, onceki: eski && eski.sira, kalan: this.kalan(o, y && y.puan, y && y.sira, ilk) };
  }
  altinBak(uid) { const a = this.tek("SELECT n FROM altin WHERE uid=?", uid); return a ? a.n : 0; }
  /* bakiye yetmiyorsa null; tek SQL cümlesi olduğu için iki istek aynı altını harcayamaz ve bakiye eksiye inmez */
  altinHarca(uid, f) { if (!(f > 0)) return null; const s = this.sql.exec("UPDATE altin SET n = n - ? WHERE uid = ? AND n >= ? RETURNING n", f, uid, f).toArray()[0]; return s ? s.n : null; }
  altinVer(uid, mac, n, rakip) {
    const gun = Math.floor(Date.now() / 864e5); this.sql.exec("DELETE FROM altinMac WHERE gun < ?", gun - 3); if (!this.tek("SELECT 1 FROM profil WHERE uid=?", uid) || !mac) return { bakiye: this.altinBak(uid), kazanc: 0 };
    const say = this.tek("SELECT COUNT(*) n FROM altinMac WHERE uid=? AND gun=?", uid, gun).n, ayni = (rakip || []).length && rakip.every(r => this.tek("SELECT COUNT(*) n FROM altinMac a JOIN altinMac b ON a.mac = b.mac WHERE a.uid=? AND b.uid=? AND a.gun=?", uid, r, gun).n >= 10);
    const y = this.sql.exec("INSERT OR IGNORE INTO altinMac (mac, uid, gun) VALUES (?,?,?) RETURNING uid", mac, uid, gun).toArray().length; if (!y || say >= 25 || ayni) return { bakiye: this.altinBak(uid), kazanc: 0 };
    this.sql.exec("INSERT INTO altin (uid, n) VALUES (?,?) ON CONFLICT(uid) DO UPDATE SET n = n + excluded.n", uid, n); return { bakiye: this.altinBak(uid), kazanc: n };
  }
  altin(g, kim, mis) { if (!kim && !mis) throw red("giris", 401); return this.profil(kim, mis, g.kar); }
  /* şikâyet kayıtları 90 gün sonra kendiliğinden silinir */
  async alarm() { this.sql.exec("DELETE FROM sikayet WHERE zaman < ?", Date.now() - 90 * 864e5); const e = this.tek("SELECT MIN(zaman) z FROM sikayet"); if (e && e.z) await this.ctx.storage.setAlarm(e.z + 90 * 864e5 + 6e4); }
  async sikayetYaz(s) { if (this.tek("SELECT COUNT(*) n FROM sikayet WHERE eden=? AND zaman>?", s.eden, Date.now() - 864e5).n >= 20) return; if (!(await this.ctx.storage.getAlarm())) await this.ctx.storage.setAlarm(Date.now() + 90 * 864e5 + 6e4); this.sql.exec("INSERT INTO sikayet (zaman, eden, kim, neden, veri) VALUES (?,?,?,?,?)", Date.now(), s.eden, s.kim, s.neden, JSON.stringify({ edenAd: s.edenAd, kimAd: s.kimAd, mac: s.mac, masa: s.masa, mesajlar: s.mesajlar, foto: s.foto || "" })); }
  sikayetler({ sil }, kim) {
    if (!kim || !kim.yonetici) throw red("yetki", 403); if (Number.isInteger(sil)) this.sql.exec("DELETE FROM sikayet WHERE id=?", sil);
    return { l: this.sql.exec("SELECT id, zaman, neden, veri FROM sikayet ORDER BY id DESC LIMIT 100").toArray().map(x => ({ id: x.id, zaman: x.zaman, neden: x.neden, ...JSON.parse(x.veri) })) };
  }
  /* ---- oyun hata kaydı ---- Ad, hesap, cihaz anahtarı, internet adresi, masa kodu tutulmaz. Aynı hata tek satırda sayılır; en çok 300 satır, 30 gün. */
  /* ses aracısı için ay ve kişi sınırı. Bir anahtar bir saat geçerlidir; üç kişiye giden ses o sürede yaklaşık 65 MB, iki taraf da aracıdaysa 130 MB tutar (hesap). Ayda 7 bin anahtar olağan kullanımda ücretsiz 1000 GB'ın altında kalır. Sınır dolunca ay sonuna kadar yalnızca doğrudan bağlantı denenir */
  aktarHak(uid) {
    const g = trGun(), ay = new Date(Date.now()).toISOString().slice(0, 7); this.sql.exec("DELETE FROM aktar WHERE ay<>?", ay); const t = this.tek("SELECT COALESCE(SUM(n),0) t FROM aktar").t, k = this.tek("SELECT n FROM aktar WHERE ay=? AND uid=? AND gun=?", ay, uid, g);
    if (t >= AKTAR_AY || k && k.n >= AKTAR_GUN) return false; this.sql.exec("INSERT INTO aktar (ay, uid, gun, n) VALUES (?,?,?,1) ON CONFLICT(ay, uid, gun) DO UPDATE SET n=n+1", ay, uid, g); return true;
  }
  hataYaz(h) {
    const z = Date.now(), t = (x, n) => String(x == null ? "" : x).replace(/[\p{Cc}\p{Cf}]+/gu, " ").replace(/[\w.+-]+@[\w.-]+/g, "(e-posta)").replace(/[?#][^\s)]*/g, "").replace(/\/masa\/\w+/g, "/masa").replace(/[A-Za-z0-9_-]{28,}/g, "(gizli)").slice(0, n), yer = t(h.yer, 40), m = t(h.m, 200), iz = t(h.iz, 160), surum = t(h.surum, 12), cihaz = ["android", "iphone", "bilgisayar", "sunucu"].includes(h.cihaz) ? h.cihaz : "diger"; if (!m) return { tamam: true };
    this.sql.exec("INSERT INTO hata (iz, yer, m, surum, cihaz, ilk, son, n) VALUES (?,?,?,?,?,?,?,1) ON CONFLICT(iz) DO UPDATE SET son = excluded.son, n = n + 1", [yer, m, iz, surum, cihaz].join("|"), yer, m + (iz ? " · " + iz : ""), surum, cihaz, z, z);
    this.sql.exec("DELETE FROM hata WHERE son < ?", z - 30 * 864e5); if (this.tek("SELECT COUNT(*) n FROM hata").n > 300) this.sql.exec("DELETE FROM hata WHERE iz IN (SELECT iz FROM hata ORDER BY n ASC, son ASC LIMIT 20)"); return { tamam: true };
  }
  hata(g) { const d = Math.floor(Date.now() / 60e3); if (this.hdk !== d) { this.hdk = d; this.hn = 0; } const hg = trGun(); if (this.hgun !== hg) { this.hgun = hg; this.hgn = 0; } if (++this.hn > 60 || ++this.hgn > 3000) return { tamam: true }; return this.hataYaz({ ...g, cihaz: g.cihazTur }); }
  hatalar({ sil }, kim) { if (!kim || !kim.yonetici) throw red("yetki", 403); if (sil === true) this.sql.exec("DELETE FROM hata"); return { l: this.sql.exec("SELECT yer, m, surum, cihaz, ilk, son, n FROM hata ORDER BY son DESC LIMIT 100").toArray() }; }
  /* silinen hesap yeniden girerse hediye ve başlangıç altını bir daha verilmez */
  sil(g, kim, mis) { if (!kim) throw red("giris", 401); if (mis) this.unut(mis); this.unut(kim.uid); this.sql.exec("INSERT INTO profil (uid, bas, hediye, zaman) VALUES (?,0,1,?)", kim.uid, Date.now()); this.sql.exec("DELETE FROM sikayet WHERE eden=?", kim.uid); this.sql.exec("DELETE FROM skor WHERE uid=?", kim.uid); this.sql.exec("DELETE FROM kisi WHERE uid=?", kim.uid); this.sql.exec("DELETE FROM oturum WHERE uid=?", kim.uid); return { tamam: true }; }
  cikar({ ad }, kim) {
    if (!kim || !kim.yonetici) throw red("yetki", 403); const k = this.tek("SELECT uid FROM kisi WHERE anahtar=?", kucuk(String(ad || ""))); if (!k) throw red("yok", 404);
    this.sql.exec("INSERT OR IGNORE INTO yasak (uid, zaman) VALUES (?,?)", k.uid, Date.now()); this.sql.exec("DELETE FROM skor WHERE uid=?", k.uid); this.sql.exec("DELETE FROM foto WHERE uid=?", k.uid); this.sql.exec("DELETE FROM kisi WHERE uid=?", k.uid); return { tamam: true };
  }
}

const tabloN = env => env.TABLO.get(env.TABLO.idFromName("tablo"));
export { Salon };
/* Cloudflare ses aracısı (TURN). Anahtarlar yalnızca Cloudflare gizli değişkenlerinde durur: TURN_ID, TURN_ANAHTAR. İkisi yoksa özellik kapalıdır, sesli konuşma doğrudan bağlantıyla çalışır */
async function aktarici(env, uid) {
  if (!env.TURN_ID || !env.TURN_ANAHTAR || !uid || !(await tabloN(env).aktarHak(uid))) return null;
  const r = await fetch((env.TURN_ADRES || "https://rtc.live.cloudflare.com") + "/v1/turn/keys/" + encodeURIComponent(env.TURN_ID) + "/credentials/generate-ice-servers", { method: "POST", headers: { Authorization: "Bearer " + env.TURN_ANAHTAR, "Content-Type": "application/json" }, body: JSON.stringify({ ttl: 3600 }), signal: AbortSignal.timeout(3000) });
  if (!r.ok) throw new Error("aktarici " + r.status); const l = (await r.json()).iceServers;
  return [].concat(l || []).map(s => ({ urls: [].concat(s.urls).filter(u => typeof u === "string" && /^(stun|turns?):/.test(u) && !/:53(\?|$)/.test(u)), ...(s.username ? { username: s.username, credential: s.credential } : {}) })).filter(s => s.urls.length);
}
export class Masa extends MasaTemel {
  constructor(ctx, env) {
    super(ctx, { ...env, kimdir: async (j, c) => { const [k, m] = await Promise.all([jetonCoz(j, env).catch(e => { if (e.message === "oturumBitti") return null; throw e; }), cihazCoz(c)]); return k || m ? tabloN(env).masaKisi(k, m) : null; }, puanYaz: (uid, puan, rakip) => tabloN(env).macPuan(uid, puan, rakip), altinVer: (...a) => tabloN(env).altinVer(...a), altinHarca: (uid, f) => tabloN(env).altinHarca(uid, f), altinBak: uid => tabloN(env).altinBak(uid), sikayetYaz: s => tabloN(env).sikayetYaz(s), hataYaz: h => tabloN(env).hataYaz(h), aktarici: uid => aktarici(env, uid) });
  }
}

/* karşılıklı oyunlar: bütün odalar tek nesnede (duello.js) */
export class Duello extends DuelloTemel {
  constructor(ctx, env) {
    super(ctx, { ...env, veri: { kelimeler, sorular, sudoku }, adBak: a => { try { return adBak(a); } catch (e) { return ""; } }, kimdir: async (j, c) => { const [k, m] = await Promise.all([jetonCoz(j, env).catch(e => { if (e.message === "oturumBitti") return null; throw e; }), cihazCoz(c)]); return k || m ? tabloN(env).masaKisi(k, m) : null; }, hataYaz: h => tabloN(env).hataYaz(h) });
  }
}
const duelloN = env => env.DUELLO.get(env.DUELLO.idFromName("duello"));
/* Vampir Köylü odaları (vampir.js) */
export class Koy extends KoyTemel { constructor(ctx, env) { super(ctx, { adBak: a => { try { return adBak(a); } catch (e) { return ""; } }, hataYaz: h => tabloN(env).hataYaz(h) }); } }
const koyN = env => env.KOY.get(env.KOY.idFromName("koy"));

const YOLLAR = { "GET /tablo": "tablo", "POST /basla": "basla", "POST /ad": "ad", "POST /oturum": "oturum", "POST /cikis": "cikis", "POST /bitir": "bitir", "POST /sil": "sil", "POST /cikar": "cikar", "POST /altin": "altin", "POST /sikayetler": "sikayetler", "POST /gunluk": "gunluk", "POST /foto": "foto", "POST /fotosikayet": "fotosikayet", "POST /fotokaldir": "fotokaldir", "POST /hata": "hata", "POST /hatalar": "hatalar", "POST /yilan": "yilan" };
export default {
  async fetch(req, env) {
    const o = req.headers.get("Origin") || "", izin = IZIN.concat((env.EK_IZIN || "").split(",").filter(Boolean)), u = new URL(req.url);
    const bas = { "Access-Control-Allow-Origin": izin.includes(o) ? o : IZIN[0], "Vary": "Origin", "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" };
    if (req.method === "OPTIONS") return new Response(null, { headers: { ...bas, "Access-Control-Allow-Methods": "GET, POST", "Access-Control-Allow-Headers": "Authorization, Content-Type", "Access-Control-Max-Age": "86400" } });
    const ver = (v, d = 200) => new Response(JSON.stringify(v), { status: d, headers: bas });
    try {
      const fk = req.method === "GET" && u.pathname.match(/^\/foto\/([0-9a-f]{24})$/);
      if (fk) { const v = await tabloN(env).fotoOku(fk[1]); return v ? new Response(v, { headers: { "Content-Type": "image/jpeg", "Cache-Control": "public, max-age=3600", "X-Content-Type-Options": "nosniff", "Content-Security-Policy": "default-src 'none'", "Cross-Origin-Resource-Policy": "cross-origin" } }) : ver({ hata: "yok" }, 404); }
      const mk = u.pathname.match(/^\/masa\/([A-Z0-9]{5})$/);
      if (mk && req.headers.get("Upgrade") === "websocket") return izin.includes(o) ? env.MASA.get(env.MASA.idFromName(mk[1])).fetch(req) : ver({ hata: "kaynak" }, 403);
      if (req.method === "POST" && u.pathname === "/masa") {
        if (!izin.includes(o)) return ver({ hata: "kaynak" }, 403); const g = await req.json().catch(() => ({})), tur = g && g.tur === "acik" ? "acik" : "ozel";
        const s = await env.SALON.get(env.SALON.idFromName("salon")).bul(tur, req.headers.get("CF-Connecting-IP") || ""); if (!s) return ver({ hata: "yavas" }, 429);
        if (s.yeni) await env.MASA.get(env.MASA.idFromName(s.kod)).ac(s.kod, tur); return ver({ kod: s.kod });
      }
      if (/^\/duello\/[A-Z0-9]{5}$/.test(u.pathname) && req.headers.get("Upgrade") === "websocket") return izin.includes(o) ? duelloN(env).fetch(req) : ver({ hata: "kaynak" }, 403);
      if (req.method === "POST" && u.pathname === "/duello") {
        if (!izin.includes(o)) return ver({ hata: "kaynak" }, 403); const g = await req.json().catch(() => null) || {}, s = await duelloN(env).bul({ oyun: g.oyun, sev: g.sev, tur: g.tur }, req.headers.get("CF-Connecting-IP") || "");
        return s.kod ? ver(s) : ver(s, s.hata === "oyun" ? 400 : 429);
      }
      if (/^\/vampir\/[A-Z0-9]{5}$/.test(u.pathname) && req.headers.get("Upgrade") === "websocket") return izin.includes(o) ? koyN(env).fetch(req) : ver({ hata: "kaynak" }, 403);
      if (req.method === "POST" && u.pathname === "/vampir") {
        if (!izin.includes(o)) return ver({ hata: "kaynak" }, 403); const k = await kimlik(req, env); if (!k || !await tabloN(env).masaKisi(k, null)) return ver({ hata: "giris" }, 401);
        const g = await req.json().catch(() => null) || {}, s = await koyN(env).kur(k.uid, typeof g.kod === "string" ? g.kod.slice(0, 5) : ""); return ver(s, s.hata ? s.hata === "yok" ? 404 : 429 : 200);
      }
      const yol = YOLLAR[req.method + " " + u.pathname]; if (!yol) return ver({ hata: "yol" }, 404);
      let g = { oyun: u.searchParams.get("oyun") };
      if (req.method === "POST") {
        if (!izin.includes(o)) return ver({ hata: "kaynak" }, 403);
        const m = await req.text(); if (m.length > 400e3) return ver({ hata: "buyuk" }, 413);
        try { g = JSON.parse(m || "{}"); } catch (e) { g = null; } if (!g || typeof g !== "object") return ver({ hata: "kayit" }, 400);
      }
      if (["tablo", "basla", "bitir"].includes(yol) && !Object.prototype.hasOwnProperty.call(OYUNLAR, g.oyun)) return ver({ hata: "oyun" }, 400);
      const s = await env.TABLO.get(env.TABLO.idFromName("tablo")).istek(yol, g, await kimlik(req, env), req.headers.get("CF-Connecting-IP") || "", await cihazCoz(g.cihaz));
      return s.h ? ver({ hata: s.h }, s.d) : ver(s.v);
    } catch (e) { if (!e.durum) console.error(e); return ver({ hata: e.durum ? e.message : "sunucu" }, e.durum || 500); }
  }
};
