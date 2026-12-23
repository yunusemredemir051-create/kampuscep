/* VİRAL — oyun içeriği ve oyun motoru.
   Motor yalnızca büyük ekranda (ekran/) çalışır: aşamaları ilerletir, puanları hesaplar, sonucu oyun belgesine yazar.
   Telefonlar yalnızca oyun belgesini okur ve kendi cevabını gönderir. */

export const AVATARLAR = "a01 a02 a03 a04 a05 a06 a07 a08 a09 a10 a12 a13 a14 a15 a16 a17 a18 a19 a20 a21 a22 a23 a24 a25 a26 a27 b01 b02 b03 b04 b05 b06 b07 b08 b09 b10 b11 b12 b13 b14 b15 b16 b17 b18 b19 b20 b21 b22 b23 b24 b25 b26 b27 b28 b29 b30".split(" ");

/* İzlenmeler gerçektir: HALK EKRANI ve FİNANS EKRANI hesapları, 22 Aralık 2026.
   Yalnızca tasarlanmış kapağı olan videolar kullanılır. "neden" satırları bizim yorumumuzdur, ölçüm değildir. */
export const SORULAR = [
  { soru: "Hangisi daha çok izlendi?", yer: "TikTok", neden: "Herkesin bildiği bir marka ile merak edilen bir soru birleşti: Köfteci Yusuf ne kadar kazanıyor?", secenek: [
    { g: "kedi", ad: "Kedi kediye masaj yapıyor", n: 183 },
    { g: "kofte", ad: "Köfteci Yusuf’un cirosu", n: 25014 },
    { g: "gta", ad: "GTA’daki araba kaç maaş?", n: 241 }] },
  { soru: "Bu video nerede patladı?", yer: "", neden: "Video aynı, kapak aynı. Değişen tek şey platform. Bu yüzden her videoyu dört platforma da koyuyoruz.", secenek: [
    { g: "laptop", ad: "Instagram", n: 79, p: "ig" },
    { g: "laptop", ad: "TikTok", n: 98502, p: "tt" },
    { g: "laptop", ad: "YouTube", n: 24938, p: "yt" }] },
  { soru: "Hangisi daha çok izlendi?", yer: "Instagram", neden: "Kurtlar Vadisi’ni herkes tanıyor. Video da tek bir soru soruyor: Polat’ın ekmek parası bugün kaç lira?", secenek: [
    { g: "milyar", ad: "2000’deki 500 milyar bugün kaç lira?", n: 5156 },
    { g: "nokia", ad: "Nokia 3310 kaç maaştı?", n: 214 },
    { g: "polat", ad: "Polat’ın 30 yıllık ekmek parası", n: 34721 }] },
  { soru: "Hangisi daha çok izlendi?", yer: "TikTok", neden: "Milyonlarca emekliyi doğrudan ilgilendiriyor. İzleyen kendi parasını düşündü.", secenek: [
    { g: "emekli", ad: "Emekli promosyonu 40 bin lira oldu", n: 36515 },
    { g: "squid", ad: "Squid Game kumbarası kaç maaş?", n: 197 },
    { g: "spotify", ad: "Motive’in şarkıları saniyede kaç kez çalıyor?", n: 1895 }] }
];
/* Isınma: puan yok, doğru cevap yok; herkes telefonunu öğrensin diye */
export const DENEME = { soru: "Bu sınıfta en çok kim uyuyor?", yer: "", deneme: 1, secenek: [{ ad: "Ön sıra", renk: "#D9281C" }, { ad: "Orta sıra", renk: "#007A4D" }, { ad: "Arka sıra", renk: "#17161a" }] };
export const soruAl = i => i < 0 ? DENEME : SORULAR[i];

export const KONULAR = [
  "Bir öğrenci 100 lirayla bir hafta geçiriyor",
  "Yurtta gece 3’te gelen garip ses",
  "Hiç çalışmadan finalden 95 alan öğrenci",
  "Kantindeki tostun içinden çıkan şey",
  "Hocanın yanlışlıkla sınıf grubuna attığı mesaj"
];

/* Çark: tanım + puanı değiştiren işlem */
export const CARK = [
  { ad: "x3", alt: "Keşfete düştün", f: p => p * 3, iyi: 1 },
  { ad: "YARI", alt: "Gölge ban yedin", f: p => p * .5 },
  { ad: "+20 BİN", alt: "Hocan videonu beğendi", f: p => p + 20000, iyi: 1 },
  { ad: "-%30", alt: "Telif yedin", f: p => p * .7 },
  { ad: "x2", alt: "Ünlü biri paylaştı", f: p => p * 2, iyi: 1 },
  { ad: "YARI", alt: "İnternet gitti", f: p => p * .5 },
  { ad: "+35 BİN", alt: "Annen herkese gönderdi", f: p => p + 35000, iyi: 1 },
  { ad: "-%30", alt: "Videoyu yatay çektin", f: p => p * .7 }
];

/* Her turun anlatımı tahtada adım adım açılır; "ders" turun sonunda sunuma bağlanan cümledir */
export const BOLUM = {
  1: { ad: "Hangisi tuttu?", renk: "mavi", adim: ["Tahtada üç gerçek videomuz çıkacak.", "En çok izleneni bul, telefonundan seç.", "Doğru bilen 9.000 izlenme alır. Hızlı olana 9.000’e kadar ek var."], ders: "Aynı video her platformda aynı sonucu vermez. Tahmin etme, dene ve ölç." },
  2: { ad: "3 saniye savaşı", renk: "kirmizi", adim: ["Tahtada bir video konusu göreceksin. İlk cümlesini telefonuna yaz.", "Cümleler isimsiz karışır. Beğendiğini sağa, sıkıldığını sola kaydır.", "Cümleni ne kadar çok kişi izlerse o kadar izlenme kazanırsın."], ders: "İzleyici ilk 3 saniyede karar verir. Videonun ilk cümlesi bu yüzden çok önemli." },
  3: { ad: "Algoritma çarkı", renk: "yesil", adim: ["Çark dönmeden önce karar ver: gir ya da bekle.", "Girersen çarktan çıkan sana uygulanır. Üçe de katlayabilir, yarısı da gidebilir.", "Beklersen hiçbir şey değişmez, izlenmen sende kalır."], ders: "Tek bir video bütün ayı değiştirebilir. O yüzden ortalamaya değil, medyana da bak." },
  4: { ad: "Sabotaj", renk: "siyah", adim: ["Herkesin tek kartı var. Kartını bir kez oynarsın.", "Gölge ban hedefin dörtte birini siler. İzlenme çal, hedefin bir parçasını sana verir.", "Kalkan açarsan sana saldıran kendisi zarar görür."], ders: "Sayılar bir günde değişebilir. Karar vermeden önce tek güne değil, bütün aya bak." },
  5: { ad: "Canlı yayın", renk: "pembe", adim: ["İlk üç kanal tahtaya çıkar.", "Sınıf birini seçer ve 20 saniye boyunca kalbe basar.", "En çok kalbi alan en büyük payı kazanır. Sıralama son saniyede değişebilir."] }
};
export const SURE = { soru: 25, yaz: 75, kaydir: 60, cark: 20, sabotaj: 45, kalp: 20 };
export const BOY = { tam: { ad: "Tam oyun", alt: "4 soru, 3 çark. Yaklaşık 25 dakika", soru: 4, cark: 3 }, kisa: { ad: "Kısa oyun", alt: "2 soru, 2 çark. Yaklaşık 20 dakika", soru: 2, cark: 2 } };

const ENAZ = { "soru-oku": 2.2, "soru-sonuc": 1, "soru-sonuc1": 6, "cark-don": 7.4, "kaydir-sonuc": 5.5, tablo: 2.4, tanitim: .6, "sabotaj-sonuc": 3 };

export const binli = n => Math.round(n || 0).toLocaleString("tr-TR");
export const sirala = puan => Object.entries(puan || {}).sort((a, b) => b[1] - a[1] || (a[0] < b[0] ? -1 : 1)).map(x => x[0]);
const tam = n => Math.max(0, Math.round(n));

/* ---- Puanlama (saf fonksiyonlar; tek başına denenebilir) ---- */
export function soruPuan(puan, cevaplar, soru, acilisMs, sure) {
  const dogru = soru.secenek.reduce((e, s, i, a) => s.n > a[e].n ? i : e, 0);
  const y = { ...puan }, bilen = [];
  for (const c of cevaplar) {
    if (!(c.uid in y)) continue;
    if (c.deger === dogru) {
      const hiz = 1 - Math.min(1, Math.max(0, (c.ms - acilisMs) / (sure * 1000)));
      y[c.uid] = tam(y[c.uid] + 9000 + 9000 * hiz); bilen.push([c.uid, c.ms]);
    } else y[c.uid] = tam(y[c.uid] + 500);
  }
  return { puan: y, dogru, bilen: bilen.sort((a, b) => a[1] - b[1]).map(x => x[0]) };
}
export function kaydirPuan(puan, cumleler, oylar) {
  const y = { ...puan }, say = {};
  for (const id in cumleler) say[id] = { izle: 0, gec: 0 };
  for (const o of oylar) for (const id in (o.deger || {})) {
    if (!say[id] || id === o.uid) continue;
    say[id][o.deger[id] ? "izle" : "gec"]++;
  }
  for (const o of oylar) if (o.uid in y) y[o.uid] = tam(y[o.uid] + 2000);
  const sonuc = Object.keys(cumleler).map(id => {
    const { izle, gec } = say[id], t = izle + gec;
    return { uid: id, metin: cumleler[id], izle, gec, oran: t ? izle / t : 0 };
  }).sort((a, b) => b.oran - a.oran || b.izle - a.izle);
  for (const s of sonuc) if (s.uid in y) y[s.uid] = tam(y[s.uid] + 3000 + 27000 * s.oran);
  return { puan: y, sonuc };
}
export function carkPuan(puan, girenler, dilim) {
  const y = { ...puan };
  for (const u of girenler) if (u in y) y[u] = tam(CARK[dilim].f(y[u]));
  return y;
}
export function sabotajPuan(puan, kartlar) {
  const y = { ...puan }, akis = [], kayip = {};
  const kalkan = new Set(kartlar.filter(k => k.deger.t === "kalkan").map(k => k.uid));
  const vur = (u, oran) => {            // bir kanal toplamda en fazla %60 kaybeder
    const kalan = tam(puan[u] * .6) - (kayip[u] || 0), m = Math.min(tam(puan[u] * oran), Math.max(0, kalan));
    kayip[u] = (kayip[u] || 0) + m; y[u] = tam(y[u] - m); return m;
  };
  for (const k of kartlar) {
    const { t, h } = k.deger;
    if (t === "kalkan" || !(h in y) || !(k.uid in y) || h === k.uid) continue;
    if (kalkan.has(h)) { akis.push({ k: k.uid, h, t, geri: 1, m: vur(k.uid, .2) }); continue; }
    const m = vur(h, t === "ban" ? .25 : .15);
    if (t === "cal") y[k.uid] = tam(y[k.uid] + m);
    akis.push({ k: k.uid, h, t, m });
  }
  return { puan: y, akis };
}
export function kalpPuan(puan, kalpler, finalist) {
  const say = Object.fromEntries(finalist.map(u => [u, 0]));
  for (const k of kalpler) if (k.hedef in say) say[k.hedef] += k.adet;
  const toplam = Object.values(say).reduce((a, b) => a + b, 0), y = { ...puan };
  const havuz = Math.max(...finalist.map(u => puan[u] || 0), 10000) * 1.5;
  if (toplam) for (const u of finalist) y[u] = tam((y[u] || 0) + havuz * say[u] / toplam);
  return { puan: y, say };
}

/* ---- Motor ---- */
export class Motor {
  constructor(arka, { rastgele = Math.random, hiz = 1 } = {}) {
    this.a = arka; this.r = rastgele; this.hiz = hiz;
    this.d = null; this.oyuncular = {}; this.cevap = {}; this.kalp = {}; this.birak = null; this.mesgul = false;
  }
  baslat() {
    this.a.dinleOyuncular(o => { this.oyuncular = o; this.yeniler(); this.kontrol(); });
    this.a.dinleOyun(d => {
      const ilk = !this.d; this.d = d; if (!d) return;
      if (ilk || d.no !== this.sonNo) { this.sonNo = d.no; this.girdi(ilk); }
      this.yeniler();
    });
    this.a.dinleKomut(k => this.komut(k));
  }
  dur() { clearTimeout(this.zaman); if (this.birak) this.birak(); this.bitti = true; }
  /* Sonradan katılanlara başlangıç puanı ver */
  yeniler() {
    if (!this.d || this.mesgul) return;
    const eksik = Object.keys(this.oyuncular).filter(u => !(u in this.d.puan) && !this.d.atilan.includes(u));
    if (!eksik.length || this.d.asama === "lobi") return;
    const s = Object.values(this.d.puan).sort((a, b) => a - b), orta = s.length ? s[Math.floor(s.length / 2)] : 1000;
    const puan = { ...this.d.puan }; eksik.forEach(u => puan[u] = orta);
    this.a.yazOyun({ puan }); this.d.puan = puan;
  }
  aktif() { return Object.keys(this.oyuncular).filter(u => !this.d.atilan.includes(u)); }
  async gec(asama, veri = {}, { tur = "", sure = 0, puan, bolum } = {}) {
    this.mesgul = true; clearTimeout(this.zaman);
    const y = { asama, veri, tur, sure, kabul: !!tur, no: (this.d.no || 0) + 1, bolum: bolum ?? this.d.bolum };
    if (puan) { y.onceki = this.d.puan; y.puan = puan; }
    try { await this.a.yazOyun(y, !!tur); } finally { this.mesgul = false; }
  }
  /* Yeni bir aşamaya girildi (ya da ekran yenilendi): zamanlayıcıyı ve dinlemeyi kur */
  girdi() {
    const d = this.d; this.giris = Date.now(); clearTimeout(this.zaman); if (this.birak) { this.birak(); this.birak = null; }
    this.cevap = {}; this.kalp = {};
    if (d.tur) this.birak = d.asama === "kalp"
      ? this.a.dinleKalpler(k => { this.kalp = k; this.degisti && this.degisti(); })
      : this.a.dinleCevaplar(d.tur, c => { this.cevap = c; this.degisti && this.degisti(); this.kontrol(); });
    const kur = sn => { this.zaman = setTimeout(() => this.ilerle(d.no), sn * 1000 / this.hiz); };
    if (d.kabul && d.sure) kur(Math.max(3, d.sure - (d.acilisMs ? Math.max(0, (Date.now() - d.acilisMs) / 1000) : 0)) + 1.2);
    else if (d.asama === "sayim") kur(3.4);          // tek otomatik geçiş: 3-2-1. Diğer her adımı sunucu ilerletir
  }
  /* Herkes cevapladıysa süreyi bekleme */
  kontrol() {
    const d = this.d; if (!d || !d.kabul || !d.sure || d.asama === "kalp") return;
    const n = this.aktif().length;
    if (n && Object.keys(this.cevap).length >= n) { clearTimeout(this.zaman); this.zaman = setTimeout(() => this.ilerle(d.no), 700 / this.hiz); }
  }
  async komut(k) {
    if (!this.d) return;
    if (k.ad === "ilerle") this.ilerle(k.no);
    if (k.ad === "at" && !this.d.atilan.includes(k.uid)) {
      const puan = { ...this.d.puan }; delete puan[k.uid];
      this.a.yazOyun({ atilan: [...this.d.atilan, k.uid], puan });
    }
    if (k.ad === "sil" && this.d.asama === "onay") this.a.yazOyun({ veri: { ...this.d.veri, silinen: [...new Set([...(this.d.veri.silinen || []), k.uid])] } });
    if (k.ad === "geri" && this.d.asama === "onay") this.a.yazOyun({ veri: { ...this.d.veri, silinen: (this.d.veri.silinen || []).filter(x => x !== k.uid) } });
    if (k.ad === "konu" && /^(tanitim|hazir)$/.test(this.d.asama) && this.d.bolum === 2) this.a.yazOyun({ veri: { ...this.d.veri, konu: ((this.d.veri.konu || 0) + 1) % KONULAR.length } });
    if (k.ad === "boy" && this.d.asama === "lobi" && BOY[k.v]) this.a.yazOyun({ boy: k.v });
  }
  /* Aynı dilim iki kez gelmez; bütün dönüşlerde en az bir iyi, bir kötü sonuç çıkar */
  dilimSec(cikan, toplam) {
    let a = CARK.map((_, i) => i).filter(i => !cikan.includes(i));
    if (cikan.length === toplam - 1 && cikan.every(i => !!CARK[i].iyi === !!CARK[cikan[0]].iyi)) a = a.filter(i => !!CARK[i].iyi !== !!CARK[cikan[0]].iyi);
    return a[Math.floor(this.r() * a.length)];
  }
  liste() { const at = this.d.atilan; return Object.entries(this.cevap).filter(([u]) => !at.includes(u)).map(([uid, c]) => ({ uid, ...c })); }
  tanit(b, veri = {}, ek = {}) { return this.gec("tanitim", { adim: 0, ...veri }, { bolum: b, ...ek }); }
  oku(i) { return this.gec("soru-oku", { i }); }
  async ilerle(no) {
    const d = this.d; if (!d || this.mesgul || this.bitti || (no !== undefined && no !== d.no)) return;
    if (Date.now() - this.giris < (ENAZ[d.asama + (d.asama === "soru-sonuc" && (d.veri || {}).adim === 1 ? 1 : "")] || .4) * 1000 / this.hiz) return;     // sonuç açıklanmadan geçilmesin
    const v = d.veri || {}, B = BOY[d.boy] || BOY.tam;
    switch (d.asama) {
      case "lobi": {
        const u = this.aktif(); if (u.length < 3) return;
        return this.tanit(1, {}, { puan: Object.fromEntries(u.map(x => [x, 1000])) });
      }
      case "tanitim":
        if (v.adim < BOLUM[d.bolum].adim.length) return this.gec("tanitim", { ...v, adim: v.adim + 1 });
        return this.gec("hazir", v, { tur: "hazir" + d.bolum });
      case "hazir": return this.gec("sayim", v);
      case "sayim":
        if (d.bolum === 1) return this.oku(-1);
        if (d.bolum === 2) return this.gec("yaz", { konu: v.konu || 0 }, { tur: "yaz", sure: SURE.yaz });
        if (d.bolum === 3) return this.gec("cark", { i: 0 }, { tur: "cark0", sure: SURE.cark });
        if (d.bolum === 4) return this.gec("sabotaj", {}, { tur: "sabotaj", sure: SURE.sabotaj });
        return this.gec("kalp", { finalist: v.finalist }, { tur: "kalp", sure: SURE.kalp });
      case "soru-oku": return this.gec("soru", { i: v.i }, { tur: v.i < 0 ? "deneme" : "soru" + v.i, sure: SURE.soru });
      case "soru": {
        const l = this.liste(), say = [0, 0, 0]; l.forEach(c => { if (c.deger in say) say[c.deger]++; });
        if (v.i < 0) return this.gec("soru-sonuc", { i: v.i, adim: 0, say });
        const s = soruPuan(d.puan, l, SORULAR[v.i], d.acilisMs || 0, d.sure);
        return this.gec("soru-sonuc", { i: v.i, adim: 0, dogru: s.dogru, bilen: s.bilen, say }, { puan: s.puan });
      }
      case "soru-sonuc":
        if (v.i >= 0 && v.adim < 2) return this.gec("soru-sonuc", { ...v, adim: v.adim + 1 });
        return v.i + 1 < B.soru ? this.oku(v.i + 1) : this.gec("tablo");
      case "yaz":
        return this.gec("onay", { konu: v.konu, silinen: [], adet: this.liste().length });
      case "onay": {
        const c = await this.a.cevaplariAl("yaz"), cumle = {};
        for (const u in c) if (!(v.silinen || []).includes(u) && !d.atilan.includes(u) && String(c[u].deger).trim()) cumle[u] = String(c[u].deger).trim();
        if (Object.keys(cumle).length < 2) return this.gec("tablo");
        return this.gec("kaydir", { konu: v.konu, cumle }, { tur: "kaydir", sure: SURE.kaydir });
      }
      case "kaydir": {
        const s = kaydirPuan(d.puan, v.cumle, this.liste());
        return this.gec("kaydir-sonuc", { konu: v.konu, ilk: s.sonuc.slice(0, 3), son: s.sonuc.length > 3 ? s.sonuc[s.sonuc.length - 1].metin : "", oran: Object.fromEntries(s.sonuc.map(x => [x.uid, Math.round(x.oran * 100)])) }, { puan: s.puan });
      }
      case "cark": {
        const gir = this.liste().filter(c => c.deger === 1).map(c => c.uid), dilim = this.dilimSec(v.cikan || [], B.cark);
        return this.gec("cark-don", { i: v.i, dilim, gir, cikan: [...(v.cikan || []), dilim] }, { puan: carkPuan(d.puan, gir, dilim) });
      }
      case "cark-don":
        return v.i + 1 < B.cark ? this.gec("cark", { i: v.i + 1, cikan: v.cikan }, { tur: "cark" + (v.i + 1), sure: SURE.cark }) : this.gec("tablo");
      case "sabotaj": {
        const k = this.liste().filter(c => c.deger && c.deger.t).sort((a, b) => a.ms - b.ms), s = sabotajPuan(d.puan, k);
        return this.gec("sabotaj-sonuc", { akis: s.akis.sort((a, b) => a.m - b.m).slice(-40), adet: s.akis.length }, { puan: s.puan });
      }
      case "kaydir-sonuc": case "sabotaj-sonuc": return this.gec("tablo");
      case "tablo": return this.gec("ders");
      case "ders": return d.bolum < 4 ? this.tanit(d.bolum + 1) : this.tanit(5, { finalist: sirala(d.puan).slice(0, 3) });
      case "kalp": {
        const s = kalpPuan(d.puan, Object.values(this.kalp).filter(k => !d.atilan.includes(k.uid)), v.finalist);
        return this.gec("podyum", { finalist: sirala(s.puan).slice(0, 3), say: s.say }, { puan: s.puan });
      }
    }
  }
}
/* Boş oyun belgesi */
export const yeniOyun = (kod, sahip, ekran) => ({ kod, sahip, ekran, asama: "lobi", bolum: 0, no: 1, veri: {}, tur: "", sure: 0, kabul: false, puan: {}, onceki: {}, atilan: [], boy: "tam" });
