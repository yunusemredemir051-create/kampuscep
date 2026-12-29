/* Oyunların bölümleri: kaç bölüm var, her bölümün görevi ne, kuralı nasıl işler. Ekranla ilgisi yoktur; testler de aynı dosyayı çalıştırır
   (node testler/bolum-test.mjs her bölümün bitirilebildiğini kanıtlar). Görünüm bolum-ekran.js'dedir.
   2048, Sudoku, Kelime Avı ve Bilgi bölümleri oyunlar/veri/bolum-*.json içindedir, tasarim/oyun/bolum/ betikleriyle üretilir. Hafıza ve Refleks burada hesaplanır.
   Bölüm sırası değişirse oyuncunun yıldızları yanlış bölümde görünür: yeni bölüm yalnızca sona eklenir. */
(function (K) {
  "use strict";
  var R = K.KC_KURAL;
  function ara(a, b, t) { return a + (b - a) * t; }
  function yuv(x) { return Math.round(x); }

  /* ---- 2048 ---- kare: 0 boş, −1 taş blok (yerinden oynamaz), −2 buz (yanında birleştirme olunca kırılır), + sayı.
     veri: [satır, sütun, bloklar, buzlar, görev, değer, adet, hamle, yıldız sınırı, tohum] ; görev "t" sayıya ulaş, "a" sayıdan n tane yap, "b" buzları kır */
  var B48 = {
    oku: function (x) { return { r: x[0], c: x[1], blok: x[2], buz: x[3], g: x[4], v: x[5], n: x[6], hamle: x[7], iyi: x[8], tohum: x[9] }; },
    kur: function (b, tohum) {
      var d = { b: b, k: new Array(b.r * b.c).fill(0), rnd: R.rastgele(tohum == null ? b.tohum : tohum), say: 0, hamle: 0 }; b.blok.forEach(function (i) { d.k[i] = -1; }); b.buz.forEach(function (i) { d.k[i] = -2; });
      B48.ekle(d); B48.ekle(d); return d;
    },
    ekle: function (d) { var b = []; d.k.forEach(function (v, i) { if (!v) b.push(i); }); if (!b.length) return -1; var i = b[Math.floor(d.rnd() * b.length)]; d.k[i] = d.rnd() < 0.9 ? 2 : 4; return i; },
    /* tek hamle; değişmediyse null. yol: [nereden, nereye, birleşti mi] (ekrandaki kayma için) */
    kay: function (d, y) {
      var b = d.b, k = d.k, dr = y[0], dc = y[1], n = k.map(function (v) { return v < 0 ? v : 0; }), yol = [], bir = [], oldu = false, H = dr ? b.c : b.r, L = dr ? b.r : b.c;
      for (var h = 0; h < H; h++) {
        var p = 0, son = 0, ilk = -1, at = function (q) { q = dr > 0 || dc > 0 ? L - 1 - q : q; return dr ? q * b.c + h : h * b.c + q; };
        for (var q = 0; q < L; q++) {
          var i = at(q), v = k[i]; if (v < 0) { p = q + 1; son = 0; continue; } if (!v) continue; var hd;
          if (son === v) { hd = ilk; son = 0; n[hd] = v * 2; bir.push(hd); yol.push([i, hd, 1]); } else { hd = at(p++); son = v; ilk = hd; n[hd] = v; yol.push([i, hd, 0]); }
          if (hd !== i) oldu = true;
        }
      }
      if (!oldu) return null; var kir = [];
      bir.forEach(function (i) { var r = Math.floor(i / b.c), c = i % b.c; [[r - 1, c], [r + 1, c], [r, c - 1], [r, c + 1]].forEach(function (x) { var j = x[0] * b.c + x[1]; if (x[0] >= 0 && x[1] >= 0 && x[0] < b.r && x[1] < b.c && n[j] === -2) { n[j] = 0; kir.push(j); } }); });
      d.k = n; d.hamle++; if (b.g === "a") bir.forEach(function (i) { if (n[i] === b.v) d.say++; });
      return { yol: yol, bir: bir, kir: kir };
    },
    tamam: function (d) { var b = d.b; return b.g === "t" ? d.k.some(function (v) { return v >= b.v; }) : b.g === "a" ? d.say >= b.n : d.k.indexOf(-2) < 0; },
    tikali: function (d) { return [[1, 0], [-1, 0], [0, 1], [0, -1]].every(function (y) { return !B48.kay({ b: d.b, k: d.k, hamle: 0, say: 0 }, y); }); },
    yildiz: function (b, h) { return h <= b.iyi ? 3 : h <= (b.iyi + b.hamle) / 2 ? 2 : 1; }
  };

  /* ---- Hafıza ---- { s sütun, r satır, grup: kaç kart aynı, hak: açma hakkı (0 sınırsız), sure sn (0 yok), degis: kaç yanlışta bir iki kart yer değiştirir (0 yok), cift: kaç çift yer değiştirir }
     Kanıt: her şeyi aklında tutan oyuncu en çok 2 × takım sayısı kadar açışta bitirir (önce hepsini gör, sonra topla). hak hiçbir bölümde bunun altına inmez. */
  function hafiza(n) {
    var B = Math.floor(n / 15), t = (n % 15) / 14, T, g = 2, hak = 0, sure = 0, degis = 0, cift = 1, sec = function (l) { return l[Math.min(l.length - 1, Math.floor(t * l.length))]; };
    if (B === 0) { T = sec([[2, 3], [2, 4], [3, 4], [3, 4], [4, 4]]); hak = 3.2; }
    else if (B === 1) { T = sec([[3, 4], [4, 4], [4, 4], [4, 5]]); hak = ara(3, 2.3, t); }
    else if (B === 2) { T = sec([[3, 4], [4, 4], [4, 4], [4, 5]]); degis = yuv(ara(5, 3, t)); hak = 3.2; }
    else if (B === 3) { T = sec([[4, 4], [4, 5], [4, 5], [4, 6]]); sure = ara(9, 6.5, t); }
    else if (B === 4) { g = 3; T = sec([[3, 3], [3, 4], [3, 5], [3, 6]]); hak = ara(4.5, 3.4, t); }
    else if (B === 5) { T = sec([[4, 6], [4, 6], [5, 6]]); hak = ara(2.7, 2.2, t); }
    else if (B === 6) { T = sec([[4, 5], [4, 6], [5, 6]]); degis = yuv(ara(4, 2, t)); sure = ara(9.5, 8, t); }
    else if (B === 7) { g = 3; T = sec([[3, 5], [3, 6], [4, 6]]); hak = ara(3.6, 3, t); degis = 4; }
    else if (B === 8) { T = sec([[5, 6], [5, 6], [5, 8]]); hak = ara(2.5, 2.2, t); sure = ara(9, 8, t); }
    else { T = sec([[5, 6], [4, 6], [5, 6], [5, 8]]); g = T[0] === 4 ? 3 : 2; hak = g === 3 ? 3.1 : ara(2.5, 2.2, t); degis = 3; cift = 2; }
    var m = T[0] * T[1] / g; return { s: T[0], r: T[1], grup: g, hak: hak && Math.max(2 * m, Math.ceil(m * hak)), sure: sure && Math.ceil(m * sure), degis: degis, cift: cift };
  }
  function hafizaKur(b, r) { var c = [], a = []; for (var i = 0; i < 20; i++) c.push(i); R.karistir(c, r).slice(0, b.s * b.r / b.grup).forEach(function (x) { for (var j = 0; j < b.grup; j++) a.push(x); }); return R.karistir(a, r); }
  /* yer değişecek kartlar: yalnız kapalı ve bulunmamış olanlar arasından. [[i, j], …] */
  function hafizaDegis(b, bulunan, r) { var l = []; for (var i = 0; i < b.s * b.r; i++) if (!bulunan[i]) l.push(i); l = R.karistir(l, r); var o = []; for (i = 0; i < b.cift && l.length >= 2 * i + 2; i++) o.push([l[2 * i], l[2 * i + 1]]); return o; }
  function hafizaYildiz(b, acis, sn) { var m = b.s * b.r / b.grup, x = b.hak ? (acis - m) / (b.hak - m) : sn / b.sure; return x <= 0.55 ? 3 : x <= 0.8 ? 2 : 1; }

  /* ---- Refleks ---- bölüm = sırayla geçilen aşamalar. Aşama:
       { t: "yesil", tur, ms }          ortalama ms'nin altında kal          { t: "ses", tur, ms, tuzak }  tiz sesi duyunca dokun, kalın sese dokunma
       { t: "renk", say, ms, renk, hak } yalnızca istenen şekle dokun         { t: "yazi", say, ms, renk, hak } yazı ile rengi aynıysa dokun
       { t: "sira", uz, kutu, ms, ters } yanan kutuları aynı (ya da ters) sırayla bas    { t: "sayi", say, sn, karis } sayılara küçükten büyüğe dokun
     Sınırlar insanın yapabileceğinin altına inmez; alt sınırlar REFSINIR'dadır ve testte denenir. */
  var REFSINIR = { yesil: 340, ses: 580, renk: 640, yazi: 1050, sira: 8, siraMs: 330, sayi: 1.3 };
  function refleks(n) {
    var B = Math.floor(n / 10), t = (n % 10) / 9, a = {
      yesil: function (z) { return { t: "yesil", tur: 3 + yuv(z * 2), ms: yuv(ara(650, 350, z) / 10) * 10 }; }, ses: function (z) { return { t: "ses", tur: 3 + yuv(z * 2), ms: yuv(ara(950, 600, z) / 10) * 10, tuzak: yuv(z * 3) }; },
      renk: function (z) { return { t: "renk", say: yuv(ara(8, 20, z)), ms: yuv(ara(1300, 680, z) / 10) * 10, renk: 2 + yuv(z * 4), hak: z < 0.5 ? 2 : 1 }; }, yazi: function (z) { return { t: "yazi", say: yuv(ara(8, 18, z)), ms: yuv(ara(2000, 1080, z) / 10) * 10, renk: 3 + yuv(z * 2), hak: z < 0.5 ? 2 : 1 }; },
      sira: function (z, ters) { return { t: "sira", uz: yuv(ara(3, ters ? 6 : 8, z)), kutu: z < 0.35 ? 4 : z < 0.75 ? 6 : 9, ms: yuv(ara(620, 350, z) / 10) * 10, ters: ters ? 1 : 0 }; }, sayi: function (z, k) { var s = yuv(ara(6, 20, z)); return { t: "sayi", say: s, sn: Math.ceil(s * ara(2.2, k ? 1.6 : 1.35, z)), karis: k ? 1 : 0 }; }
    };
    if (B === 0) return [a.yesil(t * 0.8)]; if (B === 1) return [a.renk(t * 0.6)]; if (B === 2) return [a.sira(t * 0.7)]; if (B === 3) return [a.sayi(t * 0.8)]; if (B === 4) return [a.yazi(t * 0.7)]; if (B === 5) return [a.ses(t * 0.8)];
    if (B === 6) return [a.renk(0.6 + t * 0.4), a.yesil(0.6 + t * 0.4)]; if (B === 7) return [a.sira(0.3 + t * 0.7, true)]; if (B === 8) return n % 2 ? [a.sayi(0.5 + t * 0.4, true), a.yazi(0.5 + t * 0.4)] : [a.ses(0.6 + t * 0.4), a.sira(0.5 + t * 0.4)];
    var z = 0.7 + t * 0.3; return [[a.renk(z), a.sira(z), a.sayi(z, true)], [a.yazi(z), a.yesil(z), a.sira(z, true)], [a.ses(z), a.sayi(z), a.yazi(z)]][n % 3];
  }
  /* renk ve yazı aşamalarında gelecekler: hedef oranı en az üçte bir, art arda en çok üç hedef */
  function refleksDizi(a, r) {
    var h = Math.floor(r() * a.renk), l = [], ust = 0, N = Math.ceil(a.say * 0.38), kal = N; for (var i = 0; i < a.say; i++) { var ol = kal > 0 && ust < 3 && (r() < kal / (a.say - i) || a.say - i <= kal), x; if (ol) { kal--; ust++; } else ust = 0; x = ol ? h : (h + 1 + Math.floor(r() * (a.renk - 1))) % a.renk; if (a.t === "yazi") { var y = Math.floor(r() * a.renk); x = ol ? [y, y] : [y, (y + 1 + Math.floor(r() * (a.renk - 1))) % a.renk]; } l.push({ x: x, hedef: ol }); }
    return { hedef: h, l: l };
  }
  function refleksSira(a, r) { var l = [], s = -1; for (var i = 0; i < a.uz; i++) { var x; do x = Math.floor(r() * a.kutu); while (x === s); l.push(s = x); } return l; }

  /* ---- Kelime Avı ---- veri: [konu, tahta, yön düzeyi (1 düz, 2 + çapraz, 3 + ters), kelimeler, gizli (1: listede yalnız ilk harf), süre sn (0 yok), tohum] */
  var YON = [[0, 1], [1, 0], [1, 1], [-1, 1], [0, -1], [-1, 0], [-1, -1], [1, -1]];
  var KEL = {
    oku: function (x) { return { konu: x[0], N: x[1], yon: x[2], w: x[3], gizli: !!x[4], sure: x[5], tohum: x[6] }; },
    kur: function (b) { var k = {}; k[b.konu] = b.w; return R.kelime.kur(R.rastgele(b.tohum), k, [b.N, b.w.length, YON.slice(0, [0, 2, 4, 8][b.yon]), 1, b.N, 1, 0], ""); },
    yildiz: function (b, ipucu, sn) { var iyi = b.w.length * (6 + b.yon * 3 + (b.gizli ? 5 : 0)); return Math.max(1, 3 - (ipucu ? 1 : 0) - (ipucu > 1 || sn > iyi * 1.6 ? 1 : 0) - (sn > iyi && ipucu < 2 ? 1 : 0)); }
  };

  /* ---- Sudoku ---- veri: 81 haneli bulmacalar, kolaydan zora. Bilgi ---- veri: [konu, geçmek için doğru sayısı, [[soru, doğru, yanlış ×3] ×5]] */
  function sudokuYildiz(hata, ipucu) { var x = hata + ipucu * 2; return x < 2 ? 3 : x < 6 ? 2 : 1; }
  function bilgiYildiz(dogru) { return dogru >= 5 ? 3 : dogru === 4 ? 2 : 1; }

  K.KC_BOLUM = {
    SAY: { "2048": 150, sudoku: 300, hafiza: 150, "kelime-avi": 200, refleks: 100, bilgi: 200, "elmas-yilan": 150 }, VERI: { "elmas-yilan": "bolum-yilan", "2048": "bolum-2048", sudoku: "bolum-sudoku", "kelime-avi": "bolum-kelime", bilgi: "bolum-bilgi" },
    /* bölümler takım takım gösterilir: [takımdaki bölüm sayısı, takım adları] */
    TAKIM: {
      "2048": [15, ["Isınma", "Hamle sınırı", "Küçük tahta", "Taş bloklar", "Buzları kır", "Uzun tahta", "Say ve birleştir", "Geniş tahta", "Dar geçit", "Usta"]],
      sudoku: [30, ["Başlangıç", "Kolay", "Rahat", "Orta", "Orta üstü", "Zorlu", "Zor", "Çok zor", "Uzman", "Usta"]],
      hafiza: [15, ["Isınma", "Sayılı hak", "Yer değiştirenler", "Zamana karşı", "Üçlüler", "Büyük tahta", "Hızlı değişim", "Karışan üçlüler", "Uzun tur", "Usta"]],
      "kelime-avi": [20, ["Isınma", "Düz yazılar", "Çapraz bakış", "Kalabalık tahta", "Tersten oku", "Gizli liste", "Geniş tahta", "Zamana karşı", "Gizli ve ters", "Usta"]],
      refleks: [10, ["Yeşili bekle", "Doğru şekil", "Sırayı hatırla", "Sayıları bul", "Yazı yanıltır", "Kulağını aç", "Çabuk karar", "Tersine sıra", "İki aşama", "Usta"]],
      bilgi: [20, ["Isınma", "Kolay", "Biraz düşün", "Orta", "Orta üstü", "Zorlu", "Zor", "Çok zor", "Uzman", "Usta"]],
      "elmas-yilan": [25, ["Orman yolu", "Çöl geçidi", "Buz gölü", "Eski tapınak", "Karanlık orman", "Son sınav"]]
    },
    b48: B48, hafiza: hafiza, hafizaKur: hafizaKur, hafizaDegis: hafizaDegis, hafizaYildiz: hafizaYildiz, refleks: refleks, refleksDizi: refleksDizi, refleksSira: refleksSira, REFSINIR: REFSINIR, kelime: KEL, sudokuYildiz: sudokuYildiz, bilgiYildiz: bilgiYildiz
  };
})(typeof globalThis !== "undefined" ? globalThis : window);
