/* VİRAL — internetsiz deneme. Aynı arka uç arayüzü, veri yalnızca bu sayfanın belleğinde; sınıfı botlar doldurur. */
import { AVATARLAR, soruAl, KONULAR, sirala } from "./oyun.js";
const kopya = x => x === undefined ? x : JSON.parse(JSON.stringify(x));

export class Merkez {
  constructor(oyun) { this.oyun = { ...oyun, acilisMs: Date.now() }; this.oyuncular = {}; this.cevap = {}; this.kalpler = {}; this.din = { oyun: new Set(), oyuncu: new Set(), cevap: new Set(), kalp: new Set(), komut: new Set() }; }
  haber(k, v) { for (const f of [...this.din[k]]) setTimeout(() => this.din[k].has(f) && f(kopya(v)), 0); }
  arka(uid) {
    const M = this, ekle = (k, f, ilk) => { M.din[k].add(f); if (ilk !== undefined) setTimeout(() => M.din[k].has(f) && f(kopya(ilk)), 0); return () => M.din[k].delete(f); };
    return {
      kod: M.oyun.kod, uid,
      dinleOyun: cb => ekle("oyun", cb, M.oyun),
      yazOyun: async (y, ac) => { Object.assign(M.oyun, kopya(y)); if (ac) M.oyun.acilisMs = Date.now(); M.haber("oyun", M.oyun); },
      dinleOyuncular: cb => ekle("oyuncu", cb, M.oyuncular),
      katil: async o => { M.oyuncular[uid] = o; M.haber("oyuncu", M.oyuncular); },
      ben: async () => M.oyuncular[uid] || null,
      cevapla: async (tur, deger) => { const t = M.cevap[tur] = M.cevap[tur] || {}; if (t[uid] || !M.oyun.kabul || M.oyun.tur !== tur) return; t[uid] = { deger: kopya(deger), ms: Date.now() }; for (const f of M.din.cevap) f(); },
      cevabim: async tur => M.cevap[tur] && M.cevap[tur][uid] ? M.cevap[tur][uid].deger : undefined,
      dinleCevaplar: (tur, cb) => ekle("cevap", () => cb(kopya(M.cevap[tur] || {})), null),
      cevaplariAl: async tur => kopya(M.cevap[tur] || {}),
      kalp: async (hedef, adet) => { M.kalpler[uid] = { uid, hedef, adet }; M.haber("kalp", M.kalpler); },
      dinleKalpler: cb => ekle("kalp", cb, M.kalpler),
      komut: async k => M.haber("komut", k),
      dinleKomut: cb => ekle("komut", cb),
      temizle: async () => {}
    };
  }
}
const ADLAR = ["Yurt Kaçağı", "Vizesiz", "Tost Bükücü", "Gece Kuşu", "Çay Bağımlısı", "Ders Kaçkını", "Bütçe Sıfır", "Kahve Molası", "Uykusuz Kanal", "Not Dilencisi", "Kampüs Kedisi", "Sıfır Çekti", "Finale Kalan", "Kantin FM", "Wi-Fi Avcısı", "Sessiz Mod", "Kopya Yok", "Alttan Geliyor", "Büt Hazırlığı", "Yoklama Var", "Simit Ekonomi", "Şarjım Bitti", "Harput Haber", "Çorap Kayıp"];
const CUMLE = ["Bunu yapan ilk öğrenci benim, sonuncu da olabilirim.", "Annem bu videoyu görmesin.", "Üçüncü gün makarna bana cevap verdi.", "Sonunu izlemeden kaydırma, ben de inanamadım.", "Hocam izliyorsanız lütfen kapatın.", "Herkes kaçtı, bir tek ben kaldım.", "Bu taktiği okulda anlatmıyorlar.", "Saat 03.12 ve kapı çalıyor.", "Merhaba arkadaşlar kanalıma hoş geldiniz.", "Abone olmayı unutmayın.", "Bakın şimdi ne olacak.", "Bir liram kaldı, onu da yedim."];

/* Botlar: gerçekçi gecikmelerle her aşamada bir şey yapar */
export function botlar(M, adet = 23, r = Math.random) {
  const zs = new Set(), sonra = (f, ms) => { const z = setTimeout(() => { zs.delete(z); f(); }, ms); zs.add(z); };
  const B = Array.from({ length: adet }, (_, i) => ({ uid: "bot" + i, a: M.arka("bot" + i), i }));
  const av = [...AVATARLAR].sort(() => r() - .5);
  B.forEach(b => sonra(() => b.a.katil({ ad: ADLAR[b.i % ADLAR.length] + (b.i >= ADLAR.length ? " " + b.i : ""), av: av[b.i % av.length] }), 500 + b.i * 330));
  let no = 0;
  const birak = M.arka("botlar").dinleOyun(d => {
    if (!d || d.no === no) return; no = d.no; if (!d.kabul) return;
    B.forEach(b => {
      const g = (min, max) => (min + r() * (max - min)) * 1000;
      if (d.asama === "hazir") sonra(() => b.a.cevapla(d.tur, 1), g(1, 7));
      if (d.asama === "soru") { const q = soruAl(d.veri.i).secenek; sonra(() => b.a.cevapla(d.tur, q[0].n && r() < .5 ? q.reduce((e, s, i, a) => s.n > a[e].n ? i : e, 0) : Math.floor(r() * 3)), g(3, 16)); }
      if (d.asama === "yaz") sonra(() => b.a.cevapla(d.tur, CUMLE[b.i % CUMLE.length]), g(8, 32));
      if (d.asama === "kaydir") sonra(() => { const ids = Object.keys(d.veri.cumle).filter(x => x !== b.uid).sort(() => r() - .5).slice(0, 8); b.a.cevapla(d.tur, Object.fromEntries(ids.map(x => [x, r() < (CUMLE.indexOf(d.veri.cumle[x]) + 14) % 12 / 14 + .1 ? 1 : 0]))); }, g(10, 32));
      if (d.asama === "cark") sonra(() => b.a.cevapla(d.tur, r() < .55 ? 1 : 0), g(2, 13));
      if (d.asama === "sabotaj") sonra(() => { const s = sirala(d.puan).filter(x => x !== b.uid), t = r() < .2 ? "kalkan" : r() < .5 ? "ban" : "cal"; b.a.cevapla(d.tur, t === "kalkan" ? { t } : { t, h: s[Math.floor(r() * r() * s.length)] }); }, g(4, 24));
      if (d.asama === "kalp") { const h = d.veri.finalist[Math.floor(r() * r() * 3)]; let n = 0; for (let k = 1; k < 12; k++) sonra(() => { n += Math.floor(4 + r() * 9); if (M.oyun.asama === "kalp") b.a.kalp(h, n); }, k * 1600 + r() * 600); }
    });
  });
  return () => { birak(); zs.forEach(clearTimeout); };
}
