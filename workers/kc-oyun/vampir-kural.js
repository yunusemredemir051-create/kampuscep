// Vampir Köylü'nün kuralları: roller, gece, oylama, kazanma ve kimin neyi görebileceği. Yalnızca sunucuda çalışır, sayfaya hiç inmez.
// Rol yalnızca iki yere gider: oyuncunun kendi telefonuna ve hakeme. Öbür oyunculara ve tahtaya giden bilgi gorOyuncu() ile gorTahta()'da tek tek yazılır;
// oyun bitince bile rol gönderilmez. Kanıtı: test-vampir.mjs bütün iletileri okur.
const SAYI = [[7, 1, 1, 1], [11, 2, 1, 1], [16, 3, 1, 1], [23, 4, 1, 1], [32, 6, 2, 1], [45, 8, 2, 2], [60, 11, 3, 2]];
export const EN_AZ = 5, EN_COK = 60, SURE = { gece: [45, 20, 180], tartisma: [180, 30, 900], oylama: [45, 20, 180] };
export const oneri = n => { const s = SAYI.find(x => n <= x[0]) || SAYI.at(-1); return { vampir: s[1], doktor: s[2], buyucu: s[3] }; };
const GECIS = { rol: 25e3, safak: 9e3, karar: 9e3 }, BOT = ["Ayşe", "Hasan", "Zeynep", "Kemal", "Elif", "Murat", "Fatma", "Osman", "Derya", "Yusuf", "Selin", "İsmail", "Nazlı", "Cemal", "Gül", "Rıza"];
const tam = (x, a, b, y) => Number.isInteger(x) ? Math.max(a, Math.min(b, x)) : y;

export class Oyun {
  /* simdi(): ms · rast(n): 0..n-1 arası şifreleme düzeyinde rastgele sayı */
  constructor(o) { this.simdi = o.simdi; this.rast = o.rast; Object.assign(this, { k: [], no: 0, asama: "lobi", tur: 0, bitis: 0, kalan: 0, dur: "", kilit: false, elle: false, ayar: { ...oneri(EN_AZ), gece: SURE.gece[0], tartisma: SURE.tartisma[0], oylama: SURE.oylama[0] }, sec: {}, aday: null, olay: null, sonuc: "", gecmis: [], erken: 0 }); }
  yedek() { const { simdi, rast, ...d } = this; return JSON.parse(JSON.stringify(d)); }
  yukle(d) { Object.assign(this, d); return this; }

  bul(id) { return this.k.find(x => x.id === id); }
  sag() { return this.k.filter(x => x.sag); }
  rolde(r) { return this.sag().filter(x => x.rol === r); }
  oynaniyor() { return this.asama !== "lobi" && this.asama !== "son"; }

  /* ---- bekleme odası ---- */
  ekle(ad, bot) {
    if (this.asama !== "lobi") return { hata: "basladi" }; if (this.k.length >= EN_COK) return { hata: "dolu" }; const k = a => a.toLocaleLowerCase("tr-TR");
    if (this.k.some(x => k(x.ad) === k(ad))) return { hata: "adVar" }; const x = { id: ++this.no, ad, bot: !!bot, bagli: true, sag: true, rol: "", gordu: false, sonKoru: 0, bilgi: [], z: 0 }; this.k.push(x); this.oner(); return x;
  }
  botEkle(n) { let s = 0; for (const a of BOT.flatMap((_, i, l) => [l[i]]).concat(BOT.map(a => a + " 2"), BOT.map(a => a + " 3"), BOT.map(a => a + " 4"))) { if (s >= n) break; if (this.ekle(a, true).id) s++; } return s; }
  cikar(id) {
    const x = this.bul(id); if (!x) return; this.gecmis.push({ o: "cikti", ad: x.ad, tur: this.tur });
    if (!this.oynaniyor()) { this.k = this.k.filter(y => y !== x); if (this.asama === "lobi") this.oner(); return; }
    x.sag = false; x.cikti = true; x.bagli = false; delete this.sec[id]; for (const s of Object.values(this.sec)) if (s.id === id) { s.id = 0; s.onay = false; } if (this.aday) this.aday = this.aday.filter(y => y !== id);
    if (!this.kazanan()) { this.herkesBagliMi(); this.erkenBak(); }
  }
  oner() { if (!this.elle) Object.assign(this.ayar, oneri(Math.max(EN_AZ, this.k.length))); }
  ayarla(a) {
    if (this.asama !== "lobi" || !a) return; const y = this.ayar; if (a.oner) { this.elle = false; this.oner(); }
    for (const r of ["vampir", "doktor", "buyucu"]) if (a[r] !== undefined) { this.elle = true; y[r] = tam(a[r], r === "vampir" ? 1 : 0, r === "vampir" ? 20 : 6, y[r]); }
    for (const s in SURE) if (a[s] !== undefined) y[s] = tam(a[s], SURE[s][1], SURE[s][2], y[s]);
  }
  /* başlamaya engel olan durum; yoksa "" */
  engel() { const n = this.k.length, a = this.ayar; return n < EN_AZ ? "az" : a.vampir * 2 >= n ? "vampir" : a.vampir + a.doktor + a.buyucu > n ? "rol" : ""; }
  basla() {
    if (this.asama !== "lobi" || this.engel()) return false; const a = this.ayar, l = [...Array(a.vampir).fill("vampir"), ...Array(a.doktor).fill("doktor"), ...Array(a.buyucu).fill("buyucu")]; while (l.length < this.k.length) l.push("koylu");
    for (let i = l.length - 1; i > 0; i--) { const j = this.rast(i + 1); [l[i], l[j]] = [l[j], l[i]]; }
    this.k.forEach((x, i) => Object.assign(x, { rol: l[i], sag: true, gordu: !!x.bot, sonKoru: 0, bilgi: [] })); this.tur = 1; this.gecmis = []; this.olay = null; this.sonuc = ""; this.gec("rol", GECIS.rol); this.herkesBagliMi(); return true;
  }
  bastan() { if (this.asama !== "son") return; this.k = this.k.filter(x => !x.cikti); this.k.forEach(x => Object.assign(x, { rol: "", sag: true, gordu: false, bilgi: [], sonKoru: 0 })); Object.assign(this, { asama: "lobi", tur: 0, bitis: 0, kalan: 0, dur: "", sec: {}, aday: null, olay: null, sonuc: "", gecmis: [], erken: 0 }); this.oner(); }

  /* ---- süre ---- */
  gec(asama, ms) { this.asama = asama; this.sec = {}; this.erken = 0; const z = this.simdi(); if (this.dur) this.kalan = ms; else this.bitis = z + ms; for (const x of this.k) if (x.bot) x.z = z + 1500 + this.rast(5000); }
  kala() { return !this.oynaniyor() ? 0 : Math.max(0, this.dur ? this.kalan : this.bitis - this.simdi()); }
  durdur(neden) { if (!this.oynaniyor() || this.dur === neden) return; if (!this.dur) this.kalan = Math.max(0, this.bitis - this.simdi()); this.dur = neden; }
  surdur() { if (!this.dur) return; this.dur = ""; this.bitis = this.simdi() + this.kalan; this.erken = 0; this.erkenBak(); }
  uzat(sn) { if (!this.oynaniyor()) return; sn = tam(sn, 5, 300, 30) * 1000; if (this.dur) this.kalan += sn; else this.bitis += sn; this.erken = 0; }
  /* bağlantı: kopan beklenecekse oyun durur, hepsi dönünce kendiliğinden sürer */
  baglanti(id, v) { const x = this.bul(id); if (!x) return; x.bagli = v; this.herkesBagliMi(); if (v) return; if (this.bekleAcik && this.oynaniyor() && x.sag && !this.dur) this.durdur("bekle"); }
  bekle(v) { this.bekleAcik = !!v; if (v && this.oynaniyor() && !this.dur && this.sag().some(x => !x.bagli)) this.durdur("bekle"); if (!v && this.dur === "bekle") this.surdur(); }
  herkesBagliMi() { if (this.dur === "bekle" && this.sag().every(x => x.bagli)) this.surdur(); }
  hakem(v) { if (!v) { if (this.dur !== "durdu") this.durdur("hakem"); } else if (this.dur === "hakem") { this.surdur(); if (this.bekleAcik) this.bekle(true); } }

  /* ---- seçimler ---- */
  secebilir(x, id) {
    const h = this.bul(id); if (!h || !h.sag || !x.sag || this.dur) return false;
    if (this.asama === "gece") return x.rol === "vampir" ? h.rol !== "vampir" : x.rol === "doktor" ? id !== x.sonKoru : id !== x.id;
    return this.asama === "oylama" && id !== x.id && (!this.aday || this.aday.includes(id));
  }
  secti(kim, id, onay) {
    const x = this.bul(kim); if (!x || (this.sec[kim] || {}).onay) return "gec"; if (!this.secebilir(x, id)) return "olmaz";
    this.sec[kim] = { id, onay: !!onay }; if (onay && this.asama === "gece" && x.rol === "buyucu") this.ogren(x, id); this.erkenBak(); return "";
  }
  ogren(x, id) { x.bilgi.push({ id, rol: this.bul(id).rol, tur: this.tur }); }
  gordum(kim) { const x = this.bul(kim); if (x && this.asama === "rol") { x.gordu = true; this.erkenBak(); } }
  /* herkes bitirince süre beklenmez; büyücü kartına bakabilsin diye gecede biraz daha uzun durur */
  erkenBak() {
    if (this.dur || this.erken) return; const s = this.sag(); if (!s.length) return;
    const tamam = this.asama === "rol" ? s.every(x => x.gordu) : ["gece", "oylama"].includes(this.asama) && s.every(x => (this.sec[x.id] || {}).onay); if (!tamam) return; this.erken = 1; this.bitis = Math.min(this.bitis, this.simdi() + (this.asama === "gece" ? 8000 : 2500));
  }
  sayim() { const s = this.sag(); return [this.asama === "rol" ? s.filter(x => x.gordu).length : s.filter(x => (this.sec[x.id] || {}).onay).length, s.length]; }
  enCok(l) { const n = {}; l.forEach(x => { const s = this.sec[x.id]; if (s && s.id) n[s.id] = (n[s.id] || 0) + 1; }); const e = Math.max(0, ...Object.values(n)); return { n, l: e ? Object.keys(n).filter(i => n[i] === e).map(Number) : [] }; }

  /* ---- akış ---- */
  ileri() {
    if (!this.oynaniyor()) return; const a = this.ayar, s = this.asama; if (this.dur && this.dur !== "hakem") this.dur = "";
    if (s === "rol") return this.gec("gece", a.gece * 1000 + 4000); if (s === "gece") return this.sabah(); if (s === "safak") return this.kazanan() || this.gec("tartisma", a.tartisma * 1000);
    if (s === "tartisma") { this.aday = null; return this.gec("oylama", a.oylama * 1000); } if (s === "oylama") return this.oySay(); if (s === "karar") { if (this.kazanan()) return; this.tur++; this.aday = null; this.gec("gece", a.gece * 1000 + 4000); }
  }
  sabah() {
    const v = this.enCok(this.rolde("vampir")).l, kurban = v.length ? v[this.rast(v.length)] : 0, koru = [];
    for (const x of this.rolde("doktor")) { const s = this.sec[x.id]; x.sonKoru = s && s.id || 0; if (x.sonKoru) koru.push(x.sonKoru); }
    for (const x of this.rolde("buyucu")) { const s = this.sec[x.id]; if (s && s.id && !s.onay) this.ogren(x, s.id); }
    const giden = kurban && !koru.includes(kurban) ? this.bul(kurban) : null; this.gecmis.push({ o: "gece", tur: this.tur, kurban: kurban && this.bul(kurban).ad, koru: koru.map(i => this.bul(i).ad), gor: this.rolde("buyucu").flatMap(x => x.bilgi.filter(b => b.tur === this.tur).map(b => [this.bul(b.id).ad, b.rol])), giden: giden ? giden.ad : "" });
    if (giden) giden.sag = false; this.olay = { t: "gece", id: giden ? giden.id : 0 }; this.gec("safak", GECIS.safak);
  }
  oySay() {
    const { n, l } = this.enCok(this.sag()), oy = Object.entries(n).map(([i, a]) => [+i, a]).sort((a, b) => b[1] - a[1]); this.gecmis.push({ o: "oy", tur: this.tur, ikinci: !!this.aday, oy: oy.map(([i, a]) => [this.bul(i).ad, a]), kim: this.sag().map(x => [x.ad, (this.bul((this.sec[x.id] || {}).id) || {}).ad || ""]) });
    if (l.length > 1 && !this.aday) { this.aday = l; return this.gec("oylama", this.ayar.oylama * 1000); }
    const giden = l.length === 1 ? this.bul(l[0]) : null; if (giden) giden.sag = false; this.gecmis.push({ o: "karar", tur: this.tur, giden: giden ? giden.ad : "" }); this.olay = { t: "oy", id: giden ? giden.id : 0, oy }; this.gec("karar", GECIS.karar);
  }
  kazanan() {
    const v = this.rolde("vampir").length, n = this.sag().length, s = !v ? "koy" : v * 2 >= n ? "vampir" : ""; if (!s) return false;
    this.sonuc = s; this.asama = "son"; this.dur = ""; this.sec = {}; this.gecmis.push({ o: "son", s }); return true;
  }
  /* saniyede birkaç kez çağrılır; bir şey değiştiyse true */
  tik() {
    if (!this.oynaniyor() || this.dur) return false; const z = this.simdi(); let d = false;
    if (this.asama === "gece" || this.asama === "oylama") for (const x of this.sag()) if (x.bot && !this.sec[x.id] && z >= x.z) {
      let l = this.sag().filter(y => this.secebilir(x, y.id)); const es = x.rol === "vampir" && this.asama === "gece" && this.rolde("vampir").map(y => this.sec[y.id]).find(s => s && s.id); if (es) l = l.filter(y => y.id === es.id); if (l.length) { this.secti(x.id, l[this.rast(l.length)].id, true); d = true; } }
    if (z >= this.bitis) { this.ileri(); d = true; } return d;
  }

  /* ---- kim neyi görür ---- */
  ortak() { return { asama: this.asama, tur: this.tur, kalan: this.kala(), dur: this.dur, say: this.sayim(), aday: this.aday, olay: this.asama === "safak" || this.asama === "karar" || this.asama === "son" ? this.olay : null, sonuc: this.sonuc }; }
  acik() { return this.k.filter(x => !x.cikti).map(x => [x.id, x.ad, x.sag ? 1 : 0]); }
  gorTahta() { return { t: "d", ...this.ortak(), kisi: this.acik() }; }
  gorOyuncu(id) {
    const x = this.bul(id), s = this.sec[id], b = { id, ad: x.ad, sag: x.sag, gordu: x.gordu, sec: s ? s.id : 0, onay: !!(s && s.onay) }; if (this.asama !== "lobi") b.rol = x.rol; if (x.bilgi.length) b.bilgi = x.bilgi;
    if (this.asama === "gece" && x.sag && x.rol === "vampir") b.es = this.rolde("vampir").filter(y => y !== x).map(y => [y.id, (this.sec[y.id] || {}).id || 0]); if (x.rol === "doktor" && x.sonKoru) b.son = x.sonKoru;
    return { t: "d", ...this.ortak(), kisi: this.acik(), ben: b };
  }
  gorHakem() { return { t: "h", ...this.ortak(), kilit: this.kilit, bekle: !!this.bekleAcik, elle: this.elle, ayar: this.ayar, oneri: oneri(Math.max(EN_AZ, this.k.length)), engel: this.engel(), kisi: this.k.map(x => { const s = this.sec[x.id]; return { id: x.id, ad: x.ad, sag: x.sag, rol: x.rol, bagli: x.bagli, bot: x.bot, cikti: !!x.cikti, gordu: x.gordu, sec: s ? s.id : 0, onay: !!(s && s.onay) }; }), gecmis: this.gecmis.slice(-60) }; }
}
