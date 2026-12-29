/* KampüsCepte — özel gün temaları.
   O gün (ya da birkaç gün öncesinden) ana sayfa afişi, site renkleri ve süslemeler kendiliğinden değişir.
   ÖNİZLEME: herhangi bir sayfaya ?tarih=2026-10-29 eklenirse site o günü yaşıyormuş gibi görünür
   (yalnızca o tarayıcı sekmesinde; ?tarih=kapat ile çıkılır).
   Hicri takvime bağlı günler (kandiller, Ramazan, bayramlar) her yıl elle güncellenmelidir. */
(function () {
  "use strict";
  /* index.html afişi tema uygulanana kadar gizler (eski afişin bir an görünmesini önler) */
  setTimeout(function () {
    var ac = function () { document.documentElement.classList.remove("og-bekle"); };
    var im = document.querySelector(".afis img");
    if (im && !im.complete) { im.addEventListener("load", ac, { once: true }); im.addEventListener("error", ac, { once: true }); } else ac();
  }, 0);
  /* Tıp'ın akademik takvimi ayrıdır: güz vizesi 9 Kasım'a alınması Tıp'ı etkilemez. */
  function tipMi() {
    try { return (localStorage.getItem("kc-birim") || (localStorage.getItem("kc-bolum") === "tip" ? "Tıp" : "")) === "Tıp"; }
    catch (e) { return false; }
  }
  const IMG = "/gorseller/ozel/", GV = "?v=3";   // görseller tasarim/ozel/uret.py ile üretilir: <gün>.webp bilgisayar, <gün>-t.webp telefon
  /* sus: günün hareketli süsü (açılışta bir kez ya da afişte); anma: hareketsiz ve sade */
  const TUR = {
    milli:   { sus: "konfeti", renkler: ["#e30a17", "#ffffff", "#ff5a6a"] },
    anma:    { anma: true },
    dini:    {},
    bayram:  { sus: "konfeti", renkler: ["#ffd166", "#ff8fd0", "#a78bfa", "#7be3c0"] },
    yilbasi: { sus: "kar" },
    anne:    { sus: "yaprak", renkler: ["#ff9dbd", "#f06292", "#ffd3e1"] },
    baba:    {},
    okul:    {}
  };
  const pazar = (yil, ay, kacinci) => { const d = new Date(Date.UTC(yil, ay - 1, 1)); const ilk = (7 - d.getUTCDay()) % 7; return iso(new Date(Date.UTC(yil, ay - 1, 1 + ilk + 7 * (kacinci - 1)))); };
  const ILLER = "Kahramanmaraş · Hatay · Adıyaman · Malatya · Gaziantep · Osmaniye · Diyarbakır · Şanlıurfa · Adana · Kilis · Elazığ";

  /* gunler: "AA-GG" her yıl tekrar eder, "YYYY-AA-GG" tek seferlik, [bas, bit] aralık. once: kaç gün önceden başlasın. oncelik: çakışmada büyük olan kazanır */
  const TEMALAR = [
    { id: "cumhuriyet", ad: "29 Ekim Cumhuriyet Bayramı", tur: "milli", gunler: ["10-29"], oncelik: 5,
      baslik: "Cumhuriyet Bayramımız kutlu olsun!", alt: y => `Cumhuriyetimizin ${y - 1923}. yılı kutlu olsun.` },
    { id: "10-kasim", ad: "10 Kasım Atatürk'ü Anma", tur: "anma", gunler: ["11-10"], oncelik: 9,
      baslik: "Saygı ve özlemle anıyoruz", alt: y => `Ulu Önder Mustafa Kemal Atatürk'ü aramızdan ayrılışının ${y - 1938}. yılında rahmet, minnet ve özlemle anıyoruz.` },
    { id: "ogretmenler", ad: "24 Kasım Öğretmenler Günü", tur: "okul", gunler: ["11-24"], oncelik: 4,
      baslik: "Öğretmenler Günü kutlu olsun!", alt: "Bize emek veren tüm hocalarımıza teşekkürler." },
    { id: "regaip", ad: "Regaip Kandili", tur: "dini", gunler: ["2026-12-10"], oncelik: 7, baslik: "Regaip Kandiliniz mübarek olsun", alt: "Üç ayların ilk kandili; dualarınız kabul olsun." },
    { id: "yilbasi", ad: "Yılbaşı", tur: "yilbasi", gunler: ["01-01"], once: 3, oncelik: 5,
      onceBaslik: "Yeni yıla az kaldı!", baslik: "Mutlu yıllar!", alt: y => `${y} sana sağlık, başarı ve bol mutluluk getirsin.` },
    { id: "mirac", ad: "Miraç Kandili", tur: "dini", gunler: ["2027-01-04"], oncelik: 7, baslik: "Miraç Kandiliniz mübarek olsun", alt: "Bu mübarek gece dualarınıza vesile olsun." },
    { id: "berat", ad: "Berat Kandili", tur: "dini", gunler: ["2027-01-22"], oncelik: 7, baslik: "Berat Kandiliniz mübarek olsun", alt: "Bu mübarek gece hayırlara vesile olsun." },
    { id: "deprem", ad: "6 Şubat Depremleri Anma", tur: "anma", gunler: ["02-06"], oncelik: 9,
      baslik: "6 Şubat'ı unutmadık", alt: "6 Şubat 2023 depremlerinde hayatını kaybedenleri rahmetle anıyoruz.", iller: ILLER },
    { id: "ramazan-giris", ad: "Ramazan'a hoş geldin (ilk sahur)", tur: "dini", gunler: ["2027-02-07"], oncelik: 6,
      baslik: "Hoş geldin Ramazan", alt: "Bu gece ilk sahur. Hayırlı Ramazanlar!" },
    { id: "ramazan", ad: "Ramazan ayı", tur: "dini", gunler: [["2027-02-08", "2027-03-07"]], oncelik: 3, etiket: n => `Ramazan'ın ${n}. günü`,
      baslik: "Hayırlı Ramazanlar", alt: "On bir ayın sultanı bereket, huzur ve sağlık getirsin." },
    { id: "kadir", ad: "Kadir Gecesi", tur: "dini", gunler: ["2027-03-05"], oncelik: 7, baslik: "Kadir Geceniz mübarek olsun", alt: "Bin aydan hayırlı bu gecede dualarınız kabul olsun." },
    { id: "ramazan-bayrami", ad: "Ramazan Bayramı", tur: "bayram", gunler: [["2027-03-09", "2027-03-11"]], arife: "2027-03-08", oncelik: 6,
      onceBaslik: "Yarın bayram!", baslik: "Ramazan Bayramınız mübarek olsun!", alt: "Bayramın huzuru ve sevinci sevdiklerinizle birlikte olsun." },
    { id: "23-nisan", ad: "23 Nisan", tur: "milli", sus: "balon", renkler: ["#ff5a5f", "#ffd23f", "#3bb273", "#8b5cf6", "#ff8a3d"], gunler: ["04-23"], once: 1, oncelik: 5,
      onceBaslik: "Yarın 23 Nisan!", baslik: "23 Nisan kutlu olsun!", alt: y => `Ulusal Egemenlik ve Çocuk Bayramımızın ${y - 1920}. yılı kutlu olsun.` },
    { id: "anneler", ad: "Anneler Günü", tur: "anne", gunler: [y => pazar(y, 5, 2)], oncelik: 4, baslik: "Anneler Günü kutlu olsun!", alt: "Bugün annene bir telefon aç, bir sarıl." },
    { id: "kurban", ad: "Kurban Bayramı", tur: "bayram", sus: "",  gunler: [["2027-05-16", "2027-05-19"]], arife: "2027-05-15", oncelik: 6,
      onceBaslik: "Yarın bayram!", baslik: "Kurban Bayramınız mübarek olsun!", alt: "Bayramınız sevdiklerinizle birlikte, bereketli ve huzurlu geçsin." },
    { id: "19-mayis", ad: "19 Mayıs", tur: "milli", gunler: ["05-19"], once: 1, oncelik: 7,
      onceBaslik: "Yarın 19 Mayıs!", baslik: "19 Mayıs kutlu olsun!", alt: y => `Atatürk'ü Anma, Gençlik ve Spor Bayramımızın ${y - 1919}. yılı kutlu olsun.` },
    { id: "babalar", ad: "Babalar Günü", tur: "baba", gunler: [y => pazar(y, 6, 3)], oncelik: 4, baslik: "Babalar Günü kutlu olsun!", alt: "Bugün babana bir telefon aç, bir sarıl." },
    { id: "15-temmuz", ad: "15 Temmuz", tur: "anma", gunler: ["07-15"], oncelik: 9,
      baslik: "15 Temmuz Demokrasi ve Milli Birlik Günü", alt: "15 Temmuz şehitlerimizi rahmetle, gazilerimizi minnetle anıyoruz." },
    { id: "mevlid", ad: "Mevlid Kandili (tarih yaklaşık)", tur: "dini", gunler: ["2027-08-13"], oncelik: 7, baslik: "Mevlid Kandiliniz mübarek olsun", alt: "Bu mübarek gece hayırlara vesile olsun." },
    { id: "30-agustos", ad: "30 Ağustos Zafer Bayramı", tur: "milli", renkler: ["#e8b23a", "#e30a17", "#ffffff"], gunler: ["08-30"], once: 1, oncelik: 5,
      onceBaslik: "Yarın 30 Ağustos!", baslik: "Zafer Bayramımız kutlu olsun!", alt: y => `Büyük Zafer'in ${y - 1922}. yıl dönümü kutlu olsun.` },
    /* sınav haftaları (en düşük öncelik) */
    ...[["Vize haftası", tipMi() ? "2026-11-16" : "2026-11-09", "2026-11-25"], ["Final haftası", "2027-01-04", "2027-01-17"], ["Bütünleme haftası", "2027-01-25", "2027-01-31"],
        ["Vize haftası", "2027-03-29", "2027-04-11"], ["Final haftası", "2027-05-31", "2027-06-13"], ["Bütünleme haftası", "2027-06-21", "2027-06-27"]]
      .map(([ad, b, s]) => ({ id: "sinav", ad, tur: "okul", gunler: [[b, s]], oncelik: 1, etiket: n => `${ad} · ${n}. gün`,
        baslik: "Sınavlarında başarılar!", alt: "Notlar ve testler KampüsCepte'de seni bekliyor. Kolay gelsin!" }))
  ];

  /* ---------- tarih yardımcıları ---------- */
  function iso(d) { return d.toISOString().slice(0, 10); }
  function gun(s) { return new Date(s + "T00:00:00Z"); }
  function ekle(s, n) { const d = gun(s); d.setUTCDate(d.getUTCDate() + n); return iso(d); }
  function fark(a, b) { return Math.round((gun(b) - gun(a)) / 864e5); }
  function bugunTR() {
    try { return new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Istanbul", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date()); }
    catch (e) { return iso(new Date(Date.now() + 3 * 3600e3)); }
  }
  function yaz(s) { return gun(s).toLocaleDateString("tr-TR", { day: "numeric", month: "long", year: "numeric", weekday: "long", timeZone: "UTC" }); }

  function anaGunler(t, yil) {
    const l = [];
    for (const g of t.gunler) {
      if (typeof g === "function") l.push(g(yil));
      else if (Array.isArray(g)) { for (let d = g[0]; d <= g[1]; d = ekle(d, 1)) l.push(d); }
      else if (g.length === 5) l.push(yil + "-" + g);
      else l.push(g);
    }
    return [...new Set(l)].sort();
  }
  function arifesi(t, yil) { return t.arife ? (t.arife.length === 5 ? yil + "-" + t.arife : t.arife) : null; }

  function bul(tarih) {
    const yil = +tarih.slice(0, 4), adaylar = [];
    for (const t of TEMALAR) for (const y of [yil - 1, yil, yil + 1]) {
      const gl = anaGunler(t, y); if (!gl.length) continue;
      const ilk = gl[0], son = gl[gl.length - 1], arife = arifesi(t, y);
      if (tarih >= ilk && tarih <= son) adaylar.push({ t, y, durum: "ana", sira: gl.indexOf(tarih) + 1, cok: gl.length > 1, p: t.oncelik + .5 });
      else if (arife && tarih === arife) adaylar.push({ t, y, durum: "arife", p: t.oncelik + .4 });
      else if (t.once && tarih < ilk && fark(tarih, ilk) <= t.once) adaylar.push({ t, y, durum: "once", kalan: fark(tarih, ilk), p: t.oncelik });
    }
    adaylar.sort((a, b) => b.p - a.p);
    return adaylar;
  }

  /* ---------- önizleme ---------- */
  let tarih = bugunTR(), onizleme = false;
  try {
    const q = new URLSearchParams(location.search).get("tarih");
    if (q === "kapat") sessionStorage.removeItem("kc-tarih");
    else if (q && /^\d{4}-\d{2}-\d{2}$/.test(q)) sessionStorage.setItem("kc-tarih", q);
    const s = sessionStorage.getItem("kc-tarih");
    if (s) { tarih = s; onizleme = true; }
  } catch (e) {}

  const adaylar = bul(tarih);
  if (onizleme) {
    const n = document.createElement("div");
    n.style.cssText = "position:fixed;left:50%;bottom:calc(98px + env(safe-area-inset-bottom,0px));transform:translateX(-50%);z-index:70;box-sizing:border-box;max-width:calc(100vw - 24px);display:flex;gap:10px;background:#10131c;color:#fff;font:600 13px/1.3 var(--font);padding:9px 14px;border-radius:14px;white-space:nowrap";
    n.className = "oz-onizleme"; n.innerHTML = `<span style="overflow:hidden;text-overflow:ellipsis">Önizleme · ${adaylar[0] ? adaylar[0].t.ad : yaz(tarih) + ", özel gün yok"}</span><a href="?tarih=kapat" style="color:#b9c6ff">Kapat</a>`;
    document.body.appendChild(n);
  }
  if (!adaylar.length) return;

  const a = adaylar[0], t = a.t, T = Object.assign({}, TUR[t.tur] || {}, t);
  const deger = v => typeof v === "function" ? v(a.y) : v;
  const baslik = a.durum === "ana" ? T.baslik : (T.onceBaslik || T.baslik);
  const alt = deger(a.durum === "ana" ? T.alt : (T.onceAlt || T.alt));
  let etiket;
  if (a.durum === "arife") etiket = "Arife · " + yaz(tarih);
  else if (a.durum === "once") etiket = a.kalan === 1 ? "Yarın" : `${a.kalan} gün kaldı`;
  else etiket = T.etiket ? T.etiket(a.sira) : (a.cok ? `${a.sira}. gün · ${yaz(tarih)}` : yaz(tarih));
  if (t.id === "yilbasi" && a.durum === "once" && a.kalan === 1) etiket = "Bu gece yılbaşı";
  // aynı güne denk gelen ikinci bir bayram varsa küçük not olarak ekle (ör. 19 Mayıs + Kurban Bayramı 4. gün)
  const ikinci = adaylar.find(x => x.t.id !== t.id && x.durum === "ana" && x.t.tur !== "okul");
  if (ikinci) etiket += " · " + (ikinci.t.etiket ? ikinci.t.etiket(ikinci.sira) : ikinci.t.ad + (ikinci.cok ? " " + ikinci.sira + ". gün" : ""));

  /* ---------- uygula ---------- */
  const kok = document.documentElement;
  kok.classList.add("ozel", "ozel-" + t.id);
  if (T.anma) kok.classList.add("ozel-anma");
  if (onizleme) kok.classList.add("oz-gecici");
  if (T.anma || !/^(yilbasi|sinav)$/.test(t.id)) kok.classList.add("ozel-karsiz");   // hava.js: bu günlerde kar süsü çizilmez

  /* ---------- Günün kendi paleti ----------
     Her özel günün rengi, arka plan ışığı ve karşılama düzeni ayrıdır; açık ve koyu modda tema.js'in üreticisiyle uygulanır.
     hue/doygunluk (s) → sayfa zemini; a: vurgu, d: düğme, i: ikinci renk, m: Menü düğmesi, n: alt menü,
     h: karşılama kartında yazının arkası ve görsele değen kenar rengi (görselin kendi renginden seçilir), y: bilgisayarda görselin dikey yeri,
     duzen: telefonda yazının yeri (alta: görselin altında, uste: gökyüzünün üstünde, rz: Ramazan sayacı); sayfa arka planı ISIK tablosunda */
  const GUN = !window.kcRenk ? {} : {
    "cumhuriyet": { s: [356, 74], a: ["#b80f22", "#ff8d97"], d: ["#c8102e", "#fff", "#dd1f38", "#fff"], i: ["#c8102e", "#ffffff"], m: ["#ffffff", "#c8102e"], n: ["#8a0a1c", "#ffc9cf"],
      h: ["#33171c", "#33171c"], duzen: "alta", y: 55 },
    "10-kasim": { s: [220, 5], a: ["#2b2f38", "#d9dde6"], d: ["#23262e", "#fff", "#e6e8ee", "#14161b"], i: ["#5d636f", "#aeb4c0"], m: ["#e6e8ee", "#14161b"], n: ["#0c0e12", "#9aa0ac"],
      h: ["#1f2228", "#5c5f69"], duzen: "uste", y: 45 },
    "deprem": { s: [216, 7], a: ["#2f3640", "#d5dbe4"], d: ["#2b313b", "#fff", "#dfe4ec", "#14181f"], i: ["#5f6a7a", "#b3bdcb"], m: ["#dfe4ec", "#14181f"], n: ["#0e1116", "#9aa4b2"],
      h: ["#1f242d", "#525a69"], duzen: "uste", y: 78 },
    "15-temmuz": { s: [222, 30], a: ["#1d2f5e", "#b9c8ee"], d: ["#1d2f5e", "#fff", "#c22a38", "#fff"], i: ["#b3121f", "#ff7f89"], m: ["#c22a38", "#fff"], n: ["#0a1430", "#a3b0d4"],
      h: ["#0f142b", "#0f142b"], duzen: "alta", y: 8 },
    "ogretmenler": { s: [150, 26], a: ["#1f5b43", "#aee6cb"], d: ["#245c45", "#fff", "#b8e8d0", "#0f2e21"], i: ["#b9790c", "#ffd978"], m: ["#ffd978", "#1d4a37"], n: ["#173b2d", "#b4d3c4"],
      h: ["#33231a", "#33231a"], duzen: "alta", y: 45 },
    "regaip": { s: [188, 42], a: ["#0a5f6c", "#86e0ea"], d: ["#0b6673", "#fff", "#f2cf7a", "#0a2d35"], i: ["#a8760c", "#f2cf7a"], m: ["#f2cf7a", "#0b3a44"], n: ["#062a33", "#93bfc7"],
      h: ["#070c13", "#0b1118"], duzen: "uste", y: 12 },
    "mirac": { s: [236, 52], a: ["#2c37b0", "#aeb8ff"], d: ["#2f3bbd", "#fff", "#aeb8ff", "#11164a"], i: ["#7c5cd6", "#d7c4ff"], m: ["#e9e4ff", "#232c8f"], n: ["#0d1145", "#a4abe0"],
      h: ["#101a28", "#2a343c"], duzen: "uste", y: 40 },
    "berat": { s: [158, 38], a: ["#0b6248", "#8fe6c4"], d: ["#0c6b4f", "#fff", "#e9d08a", "#0a2f23"], i: ["#9a7412", "#e9d08a"], m: ["#e9d08a", "#0c3d2d"], n: ["#062b20", "#93c4b0"],
      h: ["#0d141d", "#1e2630"], duzen: "uste", y: 55 },
    "kadir": { s: [42, 48], a: ["#735100", "#ffdc8a"], d: ["#3a2b0c", "#ffdc8a", "#f3c65b", "#231803"], i: ["#a97a10", "#ffdc8a"], m: ["#f3c65b", "#231803"], n: ["#191106", "#c9b482"],
      h: ["#1f1613", "#1f1613"], duzen: "alta", y: 80 },
    "mevlid": { s: [344, 46], a: ["#98204a", "#ffb0c8"], d: ["#9c234d", "#fff", "#ffb0c8", "#430f22"], i: ["#a8760c", "#f2cf7a"], m: ["#f7c9d6", "#7a1839"], n: ["#3c0b1c", "#d9a8b8"],
      h: ["#281a1b", "#281a1b"], duzen: "alta", y: 30 },
    "ramazan-giris": { s: [264, 48], a: ["#5a35b0", "#cdb9ff"], d: ["#5f39ba", "#fff", "#ffcf7a", "#2a1758"], i: ["#c07a12", "#ffcf7a"], m: ["#ffcf7a", "#2a1758"], n: ["#1c0f42", "#b5a4de"],
      h: ["#2a2029", "#2a2029"], duzen: "rz", y: 45 },
    "ramazan": { s: [34, 62], a: ["#94420f", "#ffc88a"], d: ["#9a4712", "#fff", "#ffb45c", "#33170a"], i: ["#0f5c5c", "#8fd8cf"], m: ["#ffb45c", "#33170a"], n: ["#331a10", "#d8b9a0"], zk: [16, 34],
      h: ["#2d1a13", "#2d1a13"], duzen: "rz", y: 65 },
    "ramazan-bayrami": { s: [32, 56], a: ["#93374c", "#ffbfca"], d: ["#a03f55", "#fff", "#ffc9b8", "#4a1c22"], i: ["#2f5f9e", "#a9ccf7"], m: ["#ffe0b8", "#6e2a38"], n: ["#4a2024", "#e2bdb6"], zk: [350, 26],
      h: ["#452a20", "#452a20"], duzen: "alta", y: 70 },
    "kurban": { s: [82, 34], a: ["#46611a", "#d3e6a2"], d: ["#4d6a1d", "#fff", "#f0b35a", "#2b2408"], i: ["#b04e24", "#ff9f73"], m: ["#f0b35a", "#2b3a14"], n: ["#2a3912", "#c0cda0"],
      h: ["#2b3214", "#2b3214"], duzen: "alta", y: 35 },
    "23-nisan": { s: [203, 82], a: ["#0a64b5", "#8fd0ff"], d: ["#0b6cc4", "#fff", "#ffd23f", "#0b3766"], i: ["#e0491f", "#ff9a6b"], m: ["#ffd23f", "#0b4a8f"], n: ["#0b57a8", "#c4e2ff"],
      h: ["#20391a", "#20391a"], duzen: "alta", y: 50 },
    "19-mayis": { s: [212, 18], a: ["#c01424", "#ff929b"], d: ["#cf1628", "#fff", "#e5273a", "#fff"], i: ["#1b3a63", "#cfe0f7"], m: ["#e5273a", "#fff"], n: ["#14253f", "#b2c1d8"],
      h: ["#2a2523", "#2a2523"], duzen: "alta", y: 22 },
    "30-agustos": { s: [30, 44], a: ["#8c2410", "#ffbd8f"], d: ["#97230f", "#fff", "#e8b23a", "#3a1206"], i: ["#a87410", "#e8b23a"], m: ["#e8b23a", "#4a1206"], n: ["#3a1008", "#d9b09c"],
      h: ["#322a37", "#65636f"], duzen: "uste", y: 55 },
    "yilbasi": { s: [354, 30], a: ["#8f1c2c", "#ffc890"], d: ["#97202f", "#fff", "#f2b45c", "#2a1208"], i: ["#9a6410", "#ffc890"], m: ["#f2b45c", "#2a1208"], n: ["#2b1013", "#d3aeb0"],
      h: ["#150e0e", "#392a25"], duzen: "uste", y: 60 },
    "anneler": { s: [340, 78], a: ["#b8295f", "#ffb0cb"], d: ["#c2306b", "#fff", "#ffb0cb", "#551030"], i: ["#7846bd", "#d9c0ff"], m: ["#ffd3e1", "#a32057"], n: ["#5c1536", "#ebb4c8"],
      h: ["#442a26", "#442a26"], duzen: "alta", y: 50 },
    "babalar": { s: [28, 30], a: ["#6f431b", "#eec79b"], d: ["#6f431b", "#fff", "#e0a566", "#2a1a0c"], i: ["#5c6420", "#cdd39a"], m: ["#e0a566", "#2a1a0c"], n: ["#2c1c11", "#cdb59c"],
      h: ["#2a1a10", "#2a1a10"], duzen: "alta", y: 60 }
  };
  /* Sayfa arka planı: gün başına ışıklar [x%, y%, en%, boy%, "r,g,b", açık güç, koyu güç]. Desen yok; anma günlerinde tek, soluk ışık. */
  const ISIK = {
    "cumhuriyet": [[50, -14, 135, 44, "214,20,40", .2, .5], [106, 106, 85, 36, "255,120,60", .16, .22], [20, 54, 80, 32, "255,255,255", .8, 0]],
    "10-kasim": [[50, -16, 130, 42, "120,130,150", .12, .16]],
    "deprem": [[50, -16, 130, 42, "150,166,192", .14, .13]],
    "15-temmuz": [[-6, -8, 110, 46, "40,70,160", .18, .42], [106, 106, 80, 34, "194,42,56", .12, .28]],
    "ogretmenler": [[-8, 0, 95, 46, "50,140,100", .22, .38], [106, 62, 80, 42, "255,217,120", .32, .15]],
    "regaip": [[84, 6, 62, 30, "242,207,122", .34, .22], [-6, 62, 100, 50, "12,140,160", .22, .42]],
    "mirac": [[86, -8, 85, 46, "124,110,255", .28, .46], [-4, 104, 110, 44, "47,59,189", .18, .42]],
    "berat": [[50, 8, 82, 34, "233,208,138", .4, .2], [106, 92, 100, 46, "12,130,95", .22, .42]],
    "kadir": [[50, -12, 125, 46, "243,198,91", .4, .34], [-4, 106, 95, 38, "160,110,20", .15, .28]],
    "mevlid": [[12, 0, 80, 38, "242,207,122", .28, .16], [106, 48, 95, 52, "190,45,95", .2, .46]],
    "ramazan-giris": [[50, 112, 140, 46, "210,110,170", .26, .42], [18, -10, 95, 42, "95,57,186", .2, .48]],
    "ramazan": [[20, -6, 100, 44, "255,160,70", .4, .32], [106, 84, 100, 50, "150,60,60", .14, .34]],
    "ramazan-bayrami": [[12, -8, 105, 46, "255,214,150", .5, .16], [106, 78, 95, 48, "196,96,110", .16, .36]],
    "kurban": [[88, -6, 90, 38, "240,179,90", .38, .22], [-6, 84, 100, 50, "100,140,40", .22, .38]],
    "23-nisan": [[50, -14, 140, 48, "43,143,234", .3, .5], [106, 106, 85, 34, "255,210,63", .36, .18], [-6, 66, 85, 36, "255,255,255", .85, 0]],
    "19-mayis": [[-8, -6, 95, 46, "216,27,46", .16, .44], [106, 92, 95, 46, "40,80,140", .15, .38]],
    "30-agustos": [[50, 112, 140, 46, "232,120,40", .28, .44], [-4, -8, 90, 40, "232,178,58", .28, .2]],
    "yilbasi": [[88, -8, 95, 42, "255,190,110", .34, .2], [-6, 70, 100, 52, "150,36,50", .15, .4]],
    "anneler": [[-4, -8, 100, 46, "255,150,190", .38, .3], [106, 72, 90, 48, "150,90,210", .18, .38]],
    "babalar": [[8, -8, 95, 42, "240,180,100", .4, .24], [106, 82, 100, 50, "120,78,38", .16, .36]]
  };
  const S = GUN[t.id];
  const [KOYU, KENAR] = S ? S.h : ["#2a211d", "#2a211d"];
  if (S) {
    S.h = `linear-gradient(118deg,${KOYU} 24%,${S.d[0]})`;   // tema.js bunu öteki sayfaların renkli kartlarına (--sahne) verir: geçerli bir arka plan olmalı
    const hs = (h, s, l) => `hsl(${h} ${Math.round(s)}% ${l}%)`, [H, D] = S.s, [KH, KD] = S.zk || S.s;
    S.id = "oz-" + t.id; S.c = [S.a[0], S.i[1]];
    S.z = [hs(H, D, 93), hs(H, D, 99), hs(H, D, 96), hs(H, D * .7, 83), hs(H, Math.min(60, D + 15), 9), hs(H, Math.min(20, D), 37)];
    S.zk = [hs(KH, KD * .8, 4), hs(KH, KD * .7, 9), hs(KH, KD * .65, 13), hs(KH, KD * .6, 21), hs(KH, Math.min(40, KD), 96), hs(KH, Math.min(22, KD), 72)];
    const isik = n => ISIK[t.id].filter(k => k[n]).map(k => [k[0], k[1], k[2], k[3], k[4], k[n]]);
    S.bg = [{ z: [hs(H, D, 98), hs(H, D, 95.5), hs(H, D, 91)], i: isik(5) }, { z: [hs(KH, KD * .85, 8), hs(KH, KD * .8, 4.5), hs(KH, KD * .8, 3)], i: isik(6) }];
    S.s = "";
    if (window.kcRenk && kcRenk.ozel) kcRenk.ozel(S);
    kok.classList.add("oz", "oz-" + S.duzen, "oz-" + t.id);
  } else if (t.id === "sinav") kok.classList.add("oz", "oz-alta", "oz-sinav");   // sınav haftaları: öğrencinin kendi teması kalır

  const css = document.createElement("style");
  css.textContent = `
  .ozel-serit{position:relative;z-index:5;padding:10px 16px;text-align:center;color:#fff;font:700 13.5px/1.4 var(--font);background:${S ? KOYU : "var(--sahne)"}}
  .ozel-serit span{font-weight:500;opacity:.9;margin-inline-start:6px}
  html.ozel-anma *,html.ozel-anma *::before,html.ozel-anma *::after{animation:none!important;transition:none!important}
  .ozel-sus{position:absolute;inset:0;overflow:hidden;pointer-events:none;z-index:1}
  .ozel-sus i{position:absolute;display:block}
  .ozel-kar i{top:-10px;border-radius:50%;background:#fff;opacity:.85;animation:oz-kar linear infinite}
  .ozel-yagmur{position:fixed;inset:0;overflow:hidden;pointer-events:none;z-index:60}
  .ozel-yagmur i{position:absolute;top:-30px;display:block;animation:oz-dus linear forwards}
  .ozel-yagmur.cikar i{top:auto;bottom:-60px;animation-name:oz-yuksel}
  @keyframes oz-kar{to{transform:translate(20px,560px)}}
  @keyframes oz-dus{to{transform:translate(var(--x),112vh) rotate(var(--d,540deg));opacity:.9}}
  @keyframes oz-yuksel{0%{opacity:0}12%{opacity:.95}to{transform:translate(var(--x),-115vh);opacity:.2}}

  /* Telefon: görsel kartın bütün enini kaplar ve yazının arkasındaki renge erir, arada çizgi ya da ayrı panel görünmez.
     alta: sahne üstte, yazı altta · uste: yazı gökyüzünde, sahne altta */
  html.oz:not(.rz) body #ana>.afis{position:relative;display:flex;flex-direction:column;align-items:stretch;justify-content:flex-start;height:auto;min-height:0;padding:0;border:0;overflow:hidden;background:${KOYU}!important}
  html.oz:not(.rz) body #ana>.afis img{position:relative;inset:auto;display:block;width:100%;max-width:none;height:auto;aspect-ratio:6/5;object-fit:cover;object-position:center;z-index:0;-webkit-mask:linear-gradient(#000 54%,transparent 93%);mask:linear-gradient(#000 54%,transparent 93%)}
  html.oz:not(.rz) body #ana>.afis::before,html.oz:not(.rz) body #ana>.afis::after{content:none}
  html.oz:not(.rz) body #ana>.afis .ust-bilgi{position:relative;z-index:3;display:block;max-width:none;margin:-46px 0 0;padding:0 20px 24px}
  html.oz:not(.rz) body #ana>.afis .ust-bilgi small{display:block;padding:0;color:${S && !T.anma ? S.i[1] : "#ffffffd9"};font:600 14px/1.35 var(--font)}
  html.oz:not(.rz) body #ana>.afis .ust-bilgi h1{margin:6px 0 0;color:#fff;font:800 28px/1.12 var(--font-b);letter-spacing:-.03em;text-wrap:balance;white-space:normal}
  html.oz:not(.rz) body #ana>.afis .ust-bilgi p{display:block;max-width:none;margin:9px 0 0;color:#ffffffe0!important;font:500 14.5px/1.5 var(--font);text-wrap:pretty}
  .oz-sayi{display:block;margin:0 0 10px;color:#fff;font:800 64px/.9 var(--font-b);letter-spacing:-.05em;font-variant-numeric:tabular-nums}
  html.oz.oz-uste:not(.rz) body #ana>.afis{background:linear-gradient(${KOYU},${KENAR} 74%)!important}
  html.oz.oz-uste:not(.rz) body #ana>.afis img{order:2;margin-top:-34px;-webkit-mask:linear-gradient(transparent 0,#000 34%);mask:linear-gradient(transparent 0,#000 34%)}
  html.oz.oz-uste:not(.rz) body #ana>.afis .ust-bilgi{margin:0;padding:22px 20px 0}

  /* anma: ortalı, sessiz, hareketsiz */
  html.oz.ozel-anma:not(.rz) body #ana>.afis .ust-bilgi{padding:28px 24px 0;text-align:center}
  html.oz.ozel-anma.oz-deprem:not(.rz) body #ana>.afis .ust-bilgi{padding-bottom:22px}   /* iller enkazın üstüne binmesin */
  html.oz.ozel-anma.oz-alta:not(.rz) body #ana>.afis .ust-bilgi{margin:-34px 0 0;padding:0 24px 26px}
  html.oz.ozel-anma:not(.rz) body .oz-sayi{margin-bottom:14px;font-weight:500;font-size:46px;letter-spacing:.02em}
  html.oz.ozel-anma:not(.rz) body #ana>.afis .ust-bilgi h1{font-weight:700;font-size:23px;line-height:1.2;letter-spacing:-.015em}
  .ozel-iller{display:block;margin-top:14px;padding-top:14px;border-top:1px solid #ffffff2e;font-size:13px;line-height:1.7;color:#ffffffb8}


  html.ozel-anma body .afis .afis-chips,html.ozel-anma body .kc-oyun,html.oz-gecici body .afis .afis-chips{display:none!important}   /* anma günlerinde sayaç etiketi ve oyun kartı yok; önizlemede sayaç bugünü gösterdiği için gizlenir */
  .oz-donem{display:block;margin-top:14px;color:#fff;font:600 13.5px/1.4 var(--font)} .oz-donem i{display:block;height:6px;margin-top:8px;border-radius:3px;background:linear-gradient(90deg,#fff var(--oran),#ffffff3d 0)} html[dir="rtl"] .oz-donem i{transform:scaleX(-1)}
  html.oz.oz-yilbasi:not(.rz) .oz-sayi{color:#ffd79a;font-size:48px}
  html.oz.oz-sinav:not(.rz) body #ana>.afis .ust-bilgi{padding-bottom:52px}   /* kar kümesi ilerleme çubuğunu örtmesin */
  html.oz.oz-cumhuriyet:not(.rz) .oz-sayi,html.oz.oz-30-agustos:not(.rz) .oz-sayi{font-size:78px}

  @media (min-width:821px){
    html.oz.oz.oz:not(.rz) body #ana>.afis{min-height:400px;border-radius:var(--r-4);justify-content:center;text-align:start;background:${KOYU}!important}
    html.oz.oz.oz:not(.rz) body #ana>.afis img{position:absolute;inset:0 0 0 auto;width:74%;height:100%;aspect-ratio:auto;margin:0;object-position:right ${S ? S.y : 60}%;-webkit-mask:linear-gradient(90deg,transparent 4%,#000 54%);mask:linear-gradient(90deg,transparent 4%,#000 54%)}
    html.oz.oz.oz:not(.rz) body #ana>.afis .ust-bilgi{max-width:500px;margin:0;padding:44px 0 44px 52px;text-align:start}
    html.oz.oz.oz:not(.rz) body #ana>.afis .ust-bilgi h1{font-size:44px;line-height:1.08}
    html.oz.oz.oz:not(.rz) body #ana>.afis .ust-bilgi small{font-size:15.5px}
    html.oz.oz.oz:not(.rz) body #ana>.afis .ust-bilgi p{font-size:17px}
    html.oz.oz.oz:not(.rz) body .oz-sayi{margin:0 0 16px;font-size:92px}
    html.oz.ozel-anma.oz:not(.rz) body #ana>.afis .ust-bilgi h1{font-size:36px}
    html.oz.ozel-anma.oz:not(.rz) body .oz-sayi{font-size:64px}
    html[dir="rtl"].oz.oz.oz:not(.rz) body #ana>.afis img{inset:0 auto 0 0;transform:scaleX(-1)}
    html[dir="rtl"].oz.oz.oz:not(.rz) body #ana>.afis .ust-bilgi{padding:44px 52px 44px 0}
    html[dir="rtl"].oz.oz.oz:not(.rz) body .oz-sayi{text-align:right}
  }
  @media (prefers-reduced-motion:reduce){.ozel-sus,.ozel-yagmur{display:none}}`;
  document.head.appendChild(css);

  /* büyük sayı: yıl dönümü, saat ya da geri sayım (yalnızca anlamı olan günlerde) */
  const SAYI = { "cumhuriyet": y => y - 1923, "30-agustos": y => y - 1922, "19-mayis": () => "1919", "10-kasim": () => "09.05", "deprem": () => "04.17" };

  const afis = document.querySelector(".afis");
  if (afis) {
    const img = afis.querySelector("img");
    if (img) { const dar = matchMedia("(max-width:820px)"), sec = () => { img.src = IMG + t.id + (dar.matches ? "-t" : "") + ".webp" + GV; };
      sec(); if (dar.addEventListener) dar.addEventListener("change", sec); }
    const k = afis.querySelector("#tarih"), h = afis.querySelector("#selam"), p = afis.querySelector(".ust-bilgi p");
    if (k) k.textContent = etiket;
    if (h) h.textContent = baslik;
    const sayi = SAYI[t.id] && a.durum === "ana" ? SAYI[t.id](a.y) : (t.id === "yilbasi" && a.durum === "once" && a.kalan === 1 ? "--:--:--" : "");
    if (sayi && k) {
      const e = document.createElement("b"); e.className = "oz-sayi"; e.setAttribute("data-ceviri-yok", ""); e.textContent = sayi; k.parentNode.insertBefore(e, k);
      if (sayi === "--:--:--") {   // yılın son günü: gece yarısına geri sayım (Türkiye saati)
        const say = () => { const s = 86400 - Math.floor((Date.now() + 3 * 3600e3) / 1000) % 86400; e.textContent = [s / 3600, s % 3600 / 60, s % 60].map(x => String(Math.floor(x)).padStart(2, "0")).join(":"); };
        say(); setInterval(say, 1000);
      }
    }
    if (p) { p.textContent = alt; if (T.iller) { const s = document.createElement("span"); s.className = "ozel-iller"; s.textContent = T.iller; p.appendChild(s); }
      if (t.id === "sinav") {   // sınav haftaları: dönemin neresindeyiz
        const top = anaGunler(t, a.y).length, kal = top - a.sira, s = document.createElement("span"); s.className = "oz-donem"; s.style.setProperty("--oran", a.sira / top * 100 + "%");
        s.innerHTML = "<span></span><i></i>"; s.firstChild.textContent = kal ? `Bitmesine ${kal} gün kaldı` : "Bugün son gün"; p.after(s);
      } }
  } else if (document.body) {
    const s = document.createElement("div"); s.className = "ozel-serit";
    s.innerHTML = `<b></b><span></span>`; s.querySelector("b").textContent = baslik; s.querySelector("span").textContent = T.anma ? "" : alt;
    document.body.prepend(s);
  }

  /* ---------- Ramazan: iftar / imsak sayacı, imsakiye, fener süsü ---------- */
  ramazan();
  function ramazan() {
    const BAS = "2027-02-08", SON = "2027-03-08";   // ilk oruç ve son oruç (Diyanet 2027 takvimi)
    if (tarih < ekle(BAS, -1) || tarih > SON) return;
    /* Diyanet verisi vakitler.json'dan gelir (her gün otomatik güncellenir, ~30 gün ileriyi kapsar).
       O güne ait veri henüz yoksa aşağıdaki yaklaşık değerler kullanılır ve "yaklaşık" yazılır. */
    const YAKLASIK = {"2027-02-07":["05:53","17:58"],"2027-02-08":["05:52","17:59"],"2027-02-09":["05:52","18:01"],"2027-02-10":["05:51","18:02"],
      "2027-02-11":["05:50","18:03"],"2027-02-12":["05:49","18:04"],"2027-02-13":["05:48","18:05"],"2027-02-14":["05:47","18:06"],"2027-02-15":["05:45","18:07"],
      "2027-02-16":["05:44","18:08"],"2027-02-17":["05:43","18:10"],"2027-02-18":["05:42","18:11"],"2027-02-19":["05:41","18:12"],"2027-02-20":["05:40","18:13"],
      "2027-02-21":["05:38","18:14"],"2027-02-22":["05:37","18:15"],"2027-02-23":["05:36","18:16"],"2027-02-24":["05:35","18:17"],"2027-02-25":["05:33","18:18"],
      "2027-02-26":["05:32","18:19"],"2027-02-27":["05:31","18:20"],"2027-02-28":["05:29","18:21"],"2027-03-01":["05:28","18:23"],"2027-03-02":["05:26","18:24"],
      "2027-03-03":["05:25","18:25"],"2027-03-04":["05:24","18:26"],"2027-03-05":["05:22","18:27"],"2027-03-06":["05:21","18:28"],"2027-03-07":["05:19","18:29"],
      "2027-03-08":["05:18","18:30"]};
    let V = null;
    const vakit = g => (V && V[g]) ? { imsak: V[g][0], aksam: V[g][4], kesin: true } : (YAKLASIK[g] ? { imsak: YAKLASIK[g][0], aksam: YAKLASIK[g][1], kesin: false } : null);
    const sn = t => +t.slice(0, 2) * 3600 + +t.slice(3, 5) * 60;
    const saniyeTR = () => {
      try { const p = new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Istanbul", hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false }).format(new Date()).split(":"); return (+p[0] % 24) * 3600 + +p[1] * 60 + +p[2]; }
      catch (e) { const d = new Date(Date.now() + 3 * 3600e3); return d.getUTCHours() * 3600 + d.getUTCMinutes() * 60 + d.getUTCSeconds(); }
    };
    const iki = n => String(n).padStart(2, "0");
    const sure = x => `${iki(Math.floor(x / 3600))}:${iki(Math.floor(x % 3600 / 60))}:${iki(x % 60)}`;
    const toplam = fark(BAS, SON) + 1;

    kok.classList.add("rz");
    const st = document.createElement("style");
    st.textContent = `
    .rz .afis .ust-bilgi h1{font-size:24px}
    html.rz body #ana>.afis::after{content:none}
    .rz-kutu{margin-top:10px;color:#fff}
    .rz-kutu .rz-et{font-size:13px;font-weight:700;color:#f6d77e;}
    .rz-kutu .rz-sayac{font:700 40px/1.05 var(--font);color:#ffe08a;text-shadow:0 2px 18px rgba(246,196,83,.45);font-variant-numeric:tabular-nums}
    .rz-ust{display:flex;align-items:flex-end;gap:14px;flex-wrap:wrap}
    .rz-hap{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:4px}
    .rz-hap span{background:rgba(255,255,255,.14);border:1px solid rgba(255,255,255,.18);border-radius:var(--r-1);padding:5px 9px;font-size:12.5px;font-weight:700;color:#fff}
    .rz-hap span b{color:#ffe08a;margin-left:4px}
    .rz-alt{display:flex;align-items:center;gap:10px;margin-top:12px;font-size:12px;font-weight:600;color:rgba(255,255,255,.85)}
    .rz-cubuk{flex:1;max-width:220px;height:5px;border-radius:var(--r-1);background:rgba(255,255,255,.2);overflow:hidden}
    .rz-cubuk i{display:block;height:100%;border-radius:var(--r-1);background:linear-gradient(90deg,#f6c453,#ffe08a)}
    .rz-imsakiye{flex:none;border:1px solid rgba(255,224,138,.55);background:rgba(0,0,0,.18);color:#ffe08a;font:700 12.5px var(--font);padding:6px 12px;border-radius:var(--r-hap);cursor:pointer}
    .rz-not{font-size:11px;color:rgba(255,255,255,.6);margin-top:6px}.rz-not:empty{display:none}
    @media (min-width:821px){html.rz body #ana>.afis{min-height:400px;background:${KOYU}!important}html.rz body #ana>.afis img{position:absolute;inset:0 0 0 auto;width:74%;height:100%;object-fit:cover;object-position:right ${S ? S.y : 60}%;-webkit-mask:linear-gradient(90deg,transparent 4%,#000 54%);mask:linear-gradient(90deg,transparent 4%,#000 54%)}html[dir="rtl"].rz body #ana>.afis img{inset:0 auto 0 0;transform:scaleX(-1)}}
    .rz-dlg{border:0;border-radius:var(--r-3);padding:0;max-width:440px;width:calc(100% - 32px);box-shadow:var(--golge)}
    .rz-dlg::backdrop{background:rgba(14,18,60,.55)}
    .rz-dlg header{display:flex;justify-content:space-between;align-items:center;padding:16px 18px;background:var(--gece);color:#fff}
    .rz-dlg header b{font-size:17px}.rz-dlg header small{display:block;color:#f6d77e;font-weight:600;font-size:12px}
    .rz-dlg header button{border:0;background:rgba(255,255,255,.15);color:#fff;width:32px;height:32px;border-radius:50%;font-size:18px;cursor:pointer}
    .rz-dlg .rz-tablo{max-height:60vh;overflow:auto}
    .rz-dlg table{width:100%;border-collapse:collapse;font-size:14px}
    .rz-dlg th,.rz-dlg td{padding:9px 14px;text-align:left;border-bottom:1px solid var(--cizgi)}
    .rz-dlg th{position:sticky;top:0;background:var(--kart-2);font-size:13px;color:var(--soluk)}
    .rz-dlg tr.bugun td{background:var(--mavi-acik);color:var(--mavi);font-weight:700}
    @media (max-width:820px){
      .rz .afis{display:flex;flex-direction:column;align-items:stretch;padding:0;min-height:0;background:${KOYU}!important}
      .rz .afis .ust-bilgi{display:contents}
      .rz .afis::before{content:"";position:absolute;left:0;right:0;top:0;height:132px;z-index:1;pointer-events:none;background:linear-gradient(180deg,${KOYU}e6,${KOYU}b3 52%,${KOYU}00)}
      .rz .afis #tarih{position:absolute;top:16px;left:18px;right:18px;z-index:2}
      .rz .afis #selam{position:absolute;top:36px;left:18px;right:18px;margin:0;z-index:2}
      html.rz body #ana>.afis img{order:1}
      .rz .afis .rz-kutu{order:4;margin:-52px 0 0;padding:0 18px 18px;position:relative;z-index:2}
      html.rz body #ana>.afis img{position:relative;display:block;width:100%;height:auto;aspect-ratio:6/5;object-fit:cover;object-position:center;-webkit-mask-image:linear-gradient(180deg,#000 60%,transparent 98%);mask-image:linear-gradient(180deg,#000 60%,transparent 98%)}
      .rz .afis .ust-bilgi h1{font-size:22px}
      .rz-ust{justify-content:space-between;flex-wrap:nowrap}
      .rz-kutu .rz-sayac{font-size:34px}
      .rz-hap{flex-direction:column;gap:6px;align-items:stretch}
      .rz-hap span{text-align:right}
    }`;
    document.head.appendChild(st);

    const afisKutu = document.querySelector(".afis .ust-bilgi");
    let kutu = null, seritYazi = null;
    if (afisKutu) {
      const p = afisKutu.querySelector("p"); if (p) p.style.display = "none";
      kutu = document.createElement("div"); kutu.className = "rz-kutu";
      kutu.innerHTML = `<div class="rz-ust"><div><div class="rz-et"></div><div class="rz-sayac">--:--:--</div></div>
          <div class="rz-hap"><span>İmsak<b class="rz-i">--:--</b></span><span>İftar<b class="rz-a">--:--</b></span></div></div>
        <div class="rz-alt"><span class="rz-gun"></span><div class="rz-cubuk"><i></i></div><button class="rz-imsakiye" type="button">İmsakiye ›</button></div>
        <div class="rz-not"></div>`;
      afisKutu.appendChild(kutu);
      kutu.querySelector(".rz-imsakiye").onclick = imsakiyeAc;
    } else {
      const serit = document.querySelector(".ozel-serit");
      if (serit) { const a = serit.querySelector("span"); if (a) a.textContent = ""; seritYazi = document.createElement("span"); serit.appendChild(seritYazi); }
    }

    function guncelle() {
      const s = saniyeTR();
      let et = null, kalan = 0, gosterGun = tarih;
      if (tarih < BAS) { const v = vakit(BAS); if (v) { et = "İlk sahurun bitişine (imsak)"; kalan = 86400 - s + sn(v.imsak); gosterGun = BAS; } }
      else {
        const v = vakit(tarih);
        if (v) {
          if (s < sn(v.imsak)) { et = "İmsaka kalan"; kalan = sn(v.imsak) - s; }
          else if (s < sn(v.aksam)) { et = "İftara kalan"; kalan = sn(v.aksam) - s; }
          else if (tarih < SON) { const v2 = vakit(ekle(tarih, 1)); if (v2) { et = "İmsaka kalan"; kalan = 86400 - s + sn(v2.imsak); gosterGun = ekle(tarih, 1); } }
        }
      }
      const gv = vakit(gosterGun);
      const gunNo = Math.min(toplam, Math.max(0, fark(BAS, tarih) + 1));
      if (kutu) {
        kutu.style.display = et ? "" : "none";
        if (!et) return;
        kutu.querySelector(".rz-et").textContent = et;
        kutu.querySelector(".rz-sayac").textContent = sure(kalan);
        kutu.querySelector(".rz-i").textContent = gv.imsak;
        kutu.querySelector(".rz-a").textContent = gv.aksam;
        kutu.querySelector(".rz-gun").textContent = "Elazığ · " + (gunNo ? `${gunNo}/${toplam}. gün` : "yarın ilk oruç");
        kutu.querySelector(".rz-cubuk i").style.width = (gunNo / toplam * 100) + "%";
        kutu.querySelector(".rz-not").textContent = gv.kesin ? "" : "Vakitler yaklaşık";
      } else if (seritYazi) {
        seritYazi.textContent = et ? `${et.replace("İlk sahurun bitişine (imsak)", "İlk imsaka kalan")}: ${sure(kalan)}` : "";
      }
    }
    function imsakiyeAc() {
      let d = document.querySelector(".rz-dlg");
      if (!d) {
        d = document.createElement("dialog"); d.className = "rz-dlg";
        document.body.appendChild(d);
        d.addEventListener("click", e => { if (e.target === d) d.close(); });
      }
      let satir = "", tum = true;
      for (let g = BAS, n = 1; g <= SON; g = ekle(g, 1), n++) {
        const v = vakit(g); if (!v.kesin) tum = false;
        satir += `<tr class="${g === tarih ? "bugun" : ""}"><td>${n}</td><td>${gun(g).toLocaleDateString("tr-TR", { day: "numeric", month: "short", weekday: "short", timeZone: "UTC" })}</td><td>${v.imsak}</td><td>${v.aksam}</td></tr>`;
      }
      d.innerHTML = `<header><div><b>Elazığ İmsakiyesi</b><small>Ramazan 1448 · ${tum ? "Diyanet" : "kesinleşmeyen günler yaklaşıktır"}</small></div><button aria-label="Kapat">×</button></header>
        <div class="rz-tablo"><table><thead><tr><th>Gün</th><th>Tarih</th><th>İmsak</th><th>İftar</th></tr></thead><tbody>${satir}</tbody></table></div>`;
      d.querySelector("header button").onclick = () => d.close();
      if (d.showModal) d.showModal(); else d.setAttribute("open", "");
      const b = d.querySelector("tr.bugun"); if (b) b.scrollIntoView({ block: "center" });
    }
    fetch("/vakitler.json", { cache: "no-cache" }).then(r => r.json()).then(j => { V = j.gunler || null; }).catch(() => {})
      .finally(() => { guncelle(); setInterval(guncelle, 1000); });
  }

  /* ---------- süsleme ---------- */
  if (T.anma || !T.sus) return;
  try { if (matchMedia("(prefers-reduced-motion: reduce)").matches) return; } catch (e) {}
  const rnd = (a, b) => a + Math.random() * (b - a);
  if (T.sus === "kar" && afis) {
    const k = document.createElement("div"); k.className = "ozel-sus ozel-kar";
    for (let i = 0; i < 26; i++) {
      const e = document.createElement("i"), b = rnd(2, 6);
      e.style.left = rnd(0, 100) + "%"; e.style.width = e.style.height = b + "px"; e.style.animationDuration = rnd(7, 13) + "s"; e.style.animationDelay = -rnd(0, 13) + "s";
      k.appendChild(e);
    }
    afis.insertBefore(k, afis.querySelector(".ust-bilgi"));
  }
  if (/^(konfeti|yaprak|balon)$/.test(T.sus)) {
    const anahtar = "kc-sus-" + t.id + "-" + tarih, depo = onizleme ? sessionStorage : localStorage;
    try { if (depo.getItem(anahtar)) return; depo.setItem(anahtar, "1"); } catch (e) { return; }
    const balon = T.sus === "balon", yaprak = T.sus === "yaprak";
    const y = document.createElement("div"); y.className = "ozel-yagmur" + (balon ? " cikar" : ""); y.setAttribute("aria-hidden", "true");
    for (let i = 0; i < (balon ? 9 : yaprak ? 16 : 24); i++) {
      const e = document.createElement("i"), rk = T.renkler[i % T.renkler.length], b = balon ? rnd(24, 38) : yaprak ? rnd(10, 17) : rnd(5, 9);
      e.style.left = rnd(2, 96) + "vw"; e.style.setProperty("--x", rnd(-60, 60) + "px");
      e.style.animationDuration = (balon ? rnd(6, 9) : rnd(3.5, 6.5)) + "s"; e.style.animationDelay = rnd(0, 1.8) + "s";
      e.style.width = b + "px"; e.style.height = b * (balon ? 1.22 : yaprak ? .8 : 1.6) + "px"; e.style.background = rk;
      e.style.borderRadius = balon ? "50% 50% 48% 48%/56% 56% 44% 44%" : yaprak ? "80% 0 80% 20%" : "2px";
      if (balon) e.innerHTML = '<u style="position:absolute;left:50%;top:100%;width:1px;height:26px;background:rgba(120,120,140,.6)"></u>';
      y.appendChild(e);
    }
    document.body.appendChild(y);
    setTimeout(() => y.remove(), 9500);
  }
})();
