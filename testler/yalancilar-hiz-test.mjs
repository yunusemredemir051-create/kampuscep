/* Yalancılar Kahvesi hız ayarının denemesi: sahne.js'deki otoKalite gerçek koduyla, sahte bir telefonla çalıştırılır.
   Çalıştırma: node testler/yalancilar-hiz-test.mjs */
import fs from "fs";
const s = fs.readFileSync(new URL("../oyunlar/yalancilar-kahvesi/sahne.js", import.meta.url), "utf8"), al = (a, b) => { const i = s.indexOf(a), j = s.indexOf(b, i); if (i < 0 || j < 0) throw new Error("bulunamadı: " + a); return s.slice(i, j); };
let saat = 0; const S = new Function("performance", "document", "window", "kurkAyar", al("const KADEME", "export class Sahne") + "return class {" + al("  kademe(n) {", "  /* Yükleme ekranının ardında") + al("  otoKalite(ham) {", "  adim(dt) {") + " boyut() {} };")({ now: () => saat }, { hidden: false }, {}, {});
/* tel(kademe, dk) → kare/sn */
const kos = (oto, kal, sn, tel, her) => { const o = Object.assign(new S(), { sayac: { t: 0, n: 0 }, oto, kal, duzeyN: kal, bas: 0, lamba: { shadow: {} }, tavan: 1, oran: 1 }), iz = []; let son = 0, deg = 0; const z0 = saat; while (saat - z0 < sn * 1e3) { let ms = 1e3 / tel(o.bas, (saat - z0) / 6e4); if (her) ms = her(ms, saat - z0); saat += ms; o.otoKalite(ms / 1e3); if (o.bas !== son) { deg++; iz.push([Math.round((saat - z0) / 100) / 10, o.bas]); son = o.bas; } } return { o, iz, deg }; };
let kaldi = 0; const dene = (ad, k, ek = "") => { console.log((k ? "✓ " : "✗ ") + ad, ek); if (!k) kaldi++; };
{ const r = kos(false, 2, 1200, () => 60); dene("60 kare veren telefonda görüntü hiç kısılmaz (20 dakika)", !r.deg); }
{ const r = kos(false, 2, 120, k => [36, 42, 48, 55, 58, 60, 60, 60][k]); dene("elle Yüksek seçiliyken de kısılır, ilk adım yarım saniye dolunca gelir", r.iz[0][0] <= .7 && r.iz[r.iz.length - 1][1] <= 3, JSON.stringify(r.iz.slice(0, 5))); dene("Yüksek'ten Düşük'e geçmez, sahne yeniden kurulmaz", !r.o.hafifIste && r.o.kal === 2); }
{ const r = kos(false, 2, 60, () => 60, (ms, z) => z % 5000 < ms ? 180 : ms); dene("tek tük takılma kısma sayılmaz", !r.deg, JSON.stringify(r.iz)); }
{ const r = kos(false, 2, 1200, (k, dk) => dk < 6 ? 60 : dk < 14 ? [40, 46, 52, 58, 60, 60, 60, 60][k] : 60), ilk = r.iz.find(x => x[0] > 360); dene("ısınan telefonda kısar, soğuyunca başa döner", !!ilk && ilk[0] < 362 && r.o.bas === 0); dene("20 dakikada sürekli gidip gelmez", r.deg < 45, r.deg + " değişim"); }
{ const r = kos(false, 2, 40, () => 30); dene("30 kareye kilitli ekranda boşuna bozulmaz", r.o.bas === 0, JSON.stringify(r.iz)); }
{ const r = kos(true, 2, 60, k => [12, 13, 14, 15, 16, 17, 18, 19][k]); dene("Otomatikte en alt kademe de yetmezse hafif görüntü istenir", r.o.hafifIste === true); const q = kos(false, 2, 60, k => [12, 13, 14, 15, 16, 17, 18, 19][k]); dene("elle seçimde istenmez", !q.o.hafifIste); }
{ const o = Object.assign(new S(), { kal: 2, lamba: { shadow: {} } }), K = []; for (let i = 0; i < 8; i++) { const k = {}; o.kademe(i); K.push([o.oran, -o.golgeN]); } dene("önce çözünürlük, sonra gölge kısılır", K[1][0] < 1 && K[1][1] === -1 && K[3][1] === -1 && K[4][1] === -2 && K[4][0] === K[3][0]); }
console.log(kaldi ? kaldi + " deneme başarısız" : "Hepsi geçti"); process.exit(kaldi ? 1 : 0);
