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
  const IMG = "/yunusemredemir051-create/kampuscep/onizleme-100/gorseller/ozel/";
  /* sus: günün hareketli süsü (açılışta bir kez ya da afişte); anma: hareketsiz ve sade */
  const TUR = {
    milli:   { sus: "konfeti", renkler: ["#e30a17", "#ffffff", "#ff5a6a"] },
    anma:    { anma: true },
    dini:    { sus: "yildiz" },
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
  if (T.anma || !/^(yilbasi|sinav)$/.test(t.id)) kok.classList.add("ozel-karsiz");   // hava.js: bu günlerde kar süsü çizilmez

  /* ---------- Günün kendi paleti ----------
     Her özel günün rengi, deseni ve karşılama düzeni ayrıdır; açık ve koyu modda tema.js'in üreticisiyle uygulanır.
     hue/doygunluk (s) → sayfa zemini; a: vurgu, d: düğme, i: ikinci renk, m: Menü düğmesi, n: alt menü,
     h: karşılama kartı geçişi, t: görsele verilen renk tonu ve gücü, duzen: kartın telefondaki düzeni, p: sayfa deseni */
  const C = (window.kcRenk && kcRenk.cizim) || null;
  const BOS = [40, 40, ""];
  const GUN = !C ? {} : {
    "cumhuriyet": { s: [356, 74], a: ["#b80f22", "#ff8d97"], d: ["#c8102e", "#fff", "#dd1f38", "#fff"], i: ["#c8102e", "#ffffff"], m: ["#ffffff", "#c8102e"], n: ["#8a0a1c", "#ffc9cf"],
      h: "linear-gradient(180deg,#c8102e,#7d0717)", duzen: "tam",
      p: [120, 70, C.cizgi("M0 8q60 26 120 0", "R", 1.5) + C.yol("M12 13l16 5-10 15zM44 20h17l-8 17zM78 19l16-4-5 17z", "R", ".7")] },
    "10-kasim": { s: [220, 5], a: ["#2b2f38", "#d9dde6"], d: ["#23262e", "#fff", "#e6e8ee", "#14161b"], i: ["#5d636f", "#aeb4c0"], m: ["#e6e8ee", "#14161b"], n: ["#0c0e12", "#9aa0ac"],
      h: "linear-gradient(180deg,#0b0d11,#14171d)", duzen: "anma", p: BOS },
    "deprem": { s: [30, 6], a: ["#3a332c", "#e2d8cc"], d: ["#332d27", "#fff", "#e8dfd4", "#1a1613"], i: ["#766a5d", "#c4b7a7"], m: ["#e8dfd4", "#1a1613"], n: ["#13100d", "#ab9f92"],
      h: "linear-gradient(180deg,#100d0a,#1a1613)", duzen: "anma", p: BOS },
    "15-temmuz": { s: [222, 30], a: ["#1d2f5e", "#b9c8ee"], d: ["#1d2f5e", "#fff", "#c22a38", "#fff"], i: ["#b3121f", "#ff7f89"], m: ["#c22a38", "#fff"], n: ["#0a1430", "#a3b0d4"],
      h: "linear-gradient(180deg,#0a1430,#14204a)", duzen: "ust", kenar: "duz", p: BOS },
    "ogretmenler": { s: [150, 26], a: ["#1f5b43", "#aee6cb"], d: ["#245c45", "#fff", "#b8e8d0", "#0f2e21"], i: ["#b9790c", "#ffd978"], m: ["#ffd978", "#1d4a37"], n: ["#173b2d", "#b4d3c4"],
      h: "linear-gradient(180deg,#1d4a37,#245c45)", duzen: "tahta",
      p: [150, 120, C.cizgi("M14 26h20M24 16v20M62 20l6 14 10-24h18M118 18h20M118 28h20M16 84l18-24 18 24zM86 74a12 12 0 1 0 .1 0M116 96q8-26 14-14t16-16", "R", 2)] },
    "regaip": { s: [188, 42], a: ["#0a5f6c", "#86e0ea"], d: ["#0b6673", "#fff", "#f2cf7a", "#0a2d35"], i: ["#a8760c", "#f2cf7a"], m: ["#f2cf7a", "#0b3a44"], n: ["#062a33", "#93bfc7"],
      h: "linear-gradient(180deg,#07323c,#0b4a57)", t: ["#0c7d8e", .5], duzen: "kandil", kemer: "160px 160px 18px 18px",
      p: [96, 96, C.cizgi("M48 8l11 29 29 11-29 11-11 29-11-29L8 48l29-11zM20 20l56 0 0 56-56 0z", "R", 1.5)] },
    "mirac": { s: [236, 52], a: ["#2c37b0", "#aeb8ff"], d: ["#2f3bbd", "#fff", "#aeb8ff", "#11164a"], i: ["#7c5cd6", "#d7c4ff"], m: ["#e9e4ff", "#232c8f"], n: ["#0d1145", "#a4abe0"],
      h: "linear-gradient(180deg,#080b34,#1c2380)", t: ["#2836c9", .35], duzen: "tam", konum: "84% center",
      p: [160, 160, C.cizgi("M20 150Q60 70 150 10M50 158Q90 90 158 50", "R", 1.2) + [[22, 30], [60, 60], [96, 22], [130, 84], [40, 110], [108, 130]].map(x => C.yol(`M${x[0]} ${x[1] - 6}l1.600 4.400 4.400 1.600-4.400 1.600-1.600 4.400-1.600-4.400-4.400-1.600 4.400-1.600z`, "R")).join("")] },
    "berat": { s: [158, 38], a: ["#0b6248", "#8fe6c4"], d: ["#0c6b4f", "#fff", "#e9d08a", "#0a2f23"], i: ["#9a7412", "#e9d08a"], m: ["#e9d08a", "#0c3d2d"], n: ["#062b20", "#93c4b0"],
      h: "linear-gradient(180deg,#06382a,#0c5a43)", t: ["#0b7c59", .5], duzen: "kandil", kemer: "26px", sekil: "polygon(50% 0,64% 9%,88% 12%,100% 30%,100% 100%,0 100%,0 30%,12% 12%,36% 9%)",
      p: [84, 146, C.cizgi("M42 2l40 23v46L42 94 2 71V25zM42 94v50M42 24l20 12v24L42 72 22 60V36z", "R", 1.4)] },
    "kadir": { s: [42, 48], a: ["#735100", "#ffdc8a"], d: ["#3a2b0c", "#ffdc8a", "#f3c65b", "#231803"], i: ["#a97a10", "#ffdc8a"], m: ["#f3c65b", "#231803"], n: ["#191106", "#c9b482"],
      h: "linear-gradient(180deg,#120c04,#3a2a0a)", t: ["#a8781a", .55], duzen: "rz", 
      p: [180, 180, C.cok(12, i => `<path d="M90 20l1.500 40-3 0z" fill="R" transform="rotate(${i * 30} 90 90)"/>`) + C.daire(90, 90, 9, "R", ".6")] },
    "mevlid": { s: [344, 46], a: ["#98204a", "#ffb0c8"], d: ["#9c234d", "#fff", "#ffb0c8", "#430f22"], i: ["#a8760c", "#f2cf7a"], m: ["#f7c9d6", "#7a1839"], n: ["#3c0b1c", "#d9a8b8"],
      h: "linear-gradient(180deg,#4c0f25,#7d1c3e)", t: ["#a8274f", .42], duzen: "kandil", kemer: "50%", madalyon: 1, konum: "84% center",
      p: [110, 110, C.cizgi("M34 34m-14 0a14 14 0 1 0 28 0a14 14 0 1 0-28 0M34 34m-7 0a7 7 0 1 0 14 0M24 24q10-12 20 0M46 28q8 12-4 18M88 86m-9 0a9 9 0 1 0 18 0a9 9 0 1 0-18 0M88 86m-4 0a4 4 0 1 0 8 0", "R", 1.6) + C.yol("M52 52q14 2 16 16q-14-2-16-16z", "R", ".6")] },
    "ramazan-giris": { s: [264, 48], a: ["#5a35b0", "#cdb9ff"], d: ["#5f39ba", "#fff", "#ffcf7a", "#2a1758"], i: ["#c07a12", "#ffcf7a"], m: ["#ffcf7a", "#2a1758"], n: ["#1c0f42", "#b5a4de"],
      h: "linear-gradient(180deg,#160c38,#4a2a8f 70%,#a4508c)", t: ["#5b2fa8", .4], duzen: "rz",
      p: [120, 110, C.yol("M34 18a15 15 0 1 0 10 27A12 12 0 1 1 34 18z", "R") + C.daire(86, 30, 2, "R") + C.daire(98, 74, 2, "R") + C.daire(62, 86, 2, "R")] },
    "ramazan": { s: [38, 58], a: ["#0f5c5c", "#ffd489"], d: ["#0f5c5c", "#fff", "#ffc561", "#0b2f30"], i: ["#c06f12", "#ffb95c"], m: ["#ffc561", "#0b3536"], n: ["#0b3536", "#a9c9c3"], zk: [178, 45],
      h: "linear-gradient(180deg,#082c2d,#0f5152)", t: ["#0f6a68", .42], duzen: "rz",
      p: [110, 120, C.cizgi("M30 0v18M22 18h16M20 26h20v30H20zM30 26v30M24 62h12M82 0v44M76 44h12M74 50h16v24H74zM82 50v24M78 80h8", "R", 1.8)] },
    "ramazan-bayrami": { s: [318, 64], a: ["#a12384", "#ffb5ea"], d: ["#b02a90", "#fff", "#ffb5ea", "#4b1240"], i: ["#d9780a", "#ffd166"], m: ["#ffd166", "#7a1d63"], n: ["#4b1240", "#dfaed3"],
      h: "linear-gradient(160deg,#7a3bd0,#c93a9e)", duzen: "ust", kenar: "fisto",
      p: [130, 100, C.yol("M20 26l-10-7v14zM40 26l10-7v14z", "R", ".8") + C.daire(30, 26, 10, "R") + C.cizgi("M92 66m-9 0a9 9 0 1 0 18 0a9 9 0 1 0-18 0M92 75v18", "R", 3)] },
    "kurban": { s: [82, 34], a: ["#46611a", "#d3e6a2"], d: ["#4d6a1d", "#fff", "#f0b35a", "#2b2408"], i: ["#b04e24", "#ff9f73"], m: ["#f0b35a", "#2b3a14"], n: ["#2a3912", "#c0cda0"],
      h: "linear-gradient(180deg,#3a4d17,#59752a)", t: ["#7a6a20", .2], duzen: "ust", kenar: "kilim",
      p: [72, 60, C.cizgi("M0 12l12-10 12 10 12-10 12 10 12-10 12 10M36 24l14 14-14 14-14-14zM36 32l6 6-6 6-6-6z", "R", 1.8)] },
    "23-nisan": { s: [203, 82], a: ["#0a64b5", "#8fd0ff"], d: ["#0b6cc4", "#fff", "#ffd23f", "#0b3766"], i: ["#e0491f", "#ff9a6b"], m: ["#ffd23f", "#0b4a8f"], n: ["#0b57a8", "#c4e2ff"],
      h: "linear-gradient(180deg,#2b8fea,#7cc4fb)", duzen: "alt",
      p: [150, 130, C.yol("M22 34a12 12 0 0 1 22-7 10 10 0 0 1 16 8 7 7 0 0 1-2 13H26a8 8 0 0 1-4-14zM112 70l14 18-14 24-14-24z", "R", ".8") + C.cizgi("M112 112q-8 8 0 14", "R", 1.6)] },
    "19-mayis": { s: [212, 18], a: ["#c01424", "#ff929b"], d: ["#cf1628", "#fff", "#e5273a", "#fff"], i: ["#1b3a63", "#cfe0f7"], m: ["#e5273a", "#fff"], n: ["#14253f", "#b2c1d8"],
      h: "linear-gradient(115deg,#8d0c1a,#d81b2e)", duzen: "capraz",
      p: [160, 60, C.yol("M0 10h70l-8 5H0zM40 34h110l-8 5H40z", "R", ".8")] },
    "30-agustos": { s: [30, 44], a: ["#8c2410", "#ffbd8f"], d: ["#97230f", "#fff", "#e8b23a", "#3a1206"], i: ["#a87410", "#e8b23a"], m: ["#e8b23a", "#4a1206"], n: ["#3a1008", "#d9b09c"],
      h: "linear-gradient(180deg,#5e1408,#a5310f)", t: ["#a8541a", .25], duzen: "tam",
      p: [200, 120, C.cizgi("M0 100q40-60 90-50t110-20M0 118q50-56 96-44t104-20M0 78q36-54 84-46t116-20M20 60q30-34 62-32t60-8", "R", 1.4)] },
    "yilbasi": { s: [160, 26], a: ["#0f5a3c", "#a5ebc9"], d: ["#b81c2c", "#fff", "#d42a3c", "#fff"], i: ["#b81c2c", "#ff8b97"], m: ["#d42a3c", "#fff"], n: ["#0a2c20", "#a6cbbb"],
      h: "linear-gradient(180deg,#1b1f6b 0,#0a2c20 52%,#0d3a2c)", duzen: "ust", kenar: "duz",
      p: [110, 110, C.cizgi("M34 12v44M15 23l38 22M53 23L15 45M34 18l-5-5M34 18l5-5M34 50l-5 5M34 50l5 5M84 66v28M72 73l24 14M96 73L72 87", "R", 1.7)] },
    "anneler": { s: [340, 78], a: ["#b8295f", "#ffb0cb"], d: ["#c2306b", "#fff", "#ffb0cb", "#551030"], i: ["#7846bd", "#d9c0ff"], m: ["#ffd3e1", "#a32057"], n: ["#5c1536", "#ebb4c8"],
      h: "linear-gradient(160deg,#d6457f,#8f3fa8)", duzen: "ust", kenar: "dalga",
      p: [120, 110, C.cok(5, i => `<ellipse cx="34" cy="22" rx="7" ry="12" fill="R" opacity=".75" transform="rotate(${i * 72} 34 36)"/>`) + C.yol("M88 78c-6-9-19-2-12 8l12 12 12-12c7-10-6-17-12-8z", "R")] },
    "babalar": { s: [214, 30], a: ["#1f4a7a", "#aecdf2"], d: ["#1f4a7a", "#fff", "#e0a566", "#1c2638"], i: ["#96591d", "#e0a566"], m: ["#e0a566", "#14253b"], n: ["#14253b", "#a9b9cd"],
      h: "linear-gradient(180deg,#14253b,#234a75)", duzen: "alt",
      p: [28, 28, C.cizgi("M0 14L14 0l14 14M0 28l14-14 14 14", "R", 2)] }
  };
  const S = GUN[t.id];
  if (S) {
    const hs = (h, s, l) => `hsl(${h} ${Math.round(s)}% ${l}%)`, [H, D] = S.s, [KH, KD] = S.zk || S.s;
    S.id = "oz-" + t.id; S.c = [S.a[0], S.i[1]];
    S.z = [hs(H, D, 93), hs(H, D, 99), hs(H, D, 96), hs(H, D * .7, 83), hs(H, Math.min(60, D + 15), 9), hs(H, Math.min(20, D), 37)];
    S.zk = [hs(KH, KD * .8, 4), hs(KH, KD * .7, 9), hs(KH, KD * .65, 13), hs(KH, KD * .6, 21), hs(KH, Math.min(40, KD), 96), hs(KH, Math.min(22, KD), 72)];
    S.s = "";
    if (window.kcRenk && kcRenk.ozel) kcRenk.ozel(S);
    kok.classList.add("oz", "oz-" + S.duzen, "oz-" + t.id);
  } else if (t.id === "sinav") kok.classList.add("oz", "oz-ust", "oz-sinav");   // sınav haftaları: öğrencinin kendi teması kalır

  /* tüm sitenin arka plan görseli (temaya özel; gorseller/arka/<id>.webp) */
  const ARKA = { "sinav": "/yunusemredemir051-create/kampuscep/onizleme-100/gorseller/arka/sinav.webp?v=31017" };
  if (ARKA[t.id]) {
    const st = document.createElement("style");
    st.textContent = `html.ozel-arkali{background:var(--zemin)}html.ozel-arkali body{background:transparent!important}
    .ozel-arka{position:fixed;inset:0;z-index:-1;pointer-events:none;background:url("${ARKA[t.id]}") center/cover no-repeat}
    @media (max-width:700px){.ozel-arka{background-size:auto 100%}}
    html[data-tema="koyu"] .ozel-arka{opacity:.14;filter:saturate(1.4)}`;
    document.head.appendChild(st);
    const a = document.createElement("div"); a.className = "ozel-arka"; a.setAttribute("aria-hidden", "true");
    document.body.prepend(a); kok.classList.add("ozel-arkali");
  }

  const css = document.createElement("style");
  css.textContent = `
  .ozel-serit{position:relative;z-index:5;padding:10px 16px;text-align:center;color:#fff;font:700 13.5px/1.4 var(--font);background:${S ? S.h.replace("180deg", "90deg") : "var(--sahne)"}}
  .ozel-serit span{font-weight:500;opacity:.9;margin-inline-start:6px}
  html.ozel-anma *,html.ozel-anma *::before,html.ozel-anma *::after{animation:none!important;transition:none!important}
  html.ozel-anma[data-renk] body::before{display:none}
  .ozel-sus{position:absolute;inset:0;overflow:hidden;pointer-events:none;z-index:1}
  .ozel-sus i{position:absolute;display:block}
  .ozel-yildiz i{width:3px;height:3px;border-radius:50%;background:#ffe6a3;animation:oz-parla ease-in-out infinite}
  .ozel-kar i{top:-10px;border-radius:50%;background:#fff;opacity:.85;animation:oz-kar linear infinite}
  .ozel-yagmur{position:fixed;inset:0;overflow:hidden;pointer-events:none;z-index:60}
  .ozel-yagmur i{position:absolute;top:-30px;display:block;animation:oz-dus linear forwards}
  .ozel-yagmur.cikar i{top:auto;bottom:-60px;animation-name:oz-yuksel}
  @keyframes oz-kar{to{transform:translate(20px,340px)}}
  @keyframes oz-parla{0%,100%{opacity:.15;transform:scale(.6)}50%{opacity:1;transform:scale(1.2)}}
  @keyframes oz-dus{to{transform:translate(var(--x),112vh) rotate(var(--d,540deg));opacity:.9}}
  @keyframes oz-yuksel{0%{opacity:0}12%{opacity:.95}to{transform:translate(var(--x),-115vh);opacity:.2}}

  /* ortak iskelet: görsel, renk tonu (::after) ve yazı ayrı katman */
  html.oz:not(.rz) body #ana>.afis{position:relative;display:flex;flex-direction:column;align-items:stretch;height:auto;min-height:0;padding:0;border:0;overflow:hidden;background:${S ? S.h : "var(--gece)"}!important}
  html.oz:not(.rz) body #ana>.afis img{position:relative;inset:auto;display:block;width:100%;max-width:none;height:200px;object-fit:cover;object-position:${S && S.konum || "right center"};z-index:0}
  html.oz:not(.rz) body #ana>.afis::after{content:"";position:absolute;left:0;right:0;top:0;height:200px;z-index:1;pointer-events:none;background:${S && S.t ? S.t[0] : "transparent"};opacity:${S && S.t ? S.t[1] : 0};mix-blend-mode:color}
  html.oz:not(.rz) body #ana>.afis::before{content:none}
  html.oz:not(.rz) body #ana>.afis .ust-bilgi{position:relative;z-index:3;display:block;max-width:none;margin:0;padding:18px 20px 22px}
  html.oz:not(.rz) body #ana>.afis .ust-bilgi small{padding:0;color:#ffffffd9;font:700 14px/1.35 var(--font)}
  html.oz:not(.rz) body #ana>.afis .ust-bilgi h1{margin:5px 0 0;color:#fff;font:800 26px/1.14 var(--font-b);letter-spacing:-.03em;text-wrap:balance;white-space:normal}
  html.oz:not(.rz) body #ana>.afis .ust-bilgi p{display:block;max-width:none;margin:9px 0 0;color:#ffffffde!important;font:500 14.5px/1.5 var(--font);text-wrap:pretty}
   .oz-sayi{display:block;color:#fff;font:800 64px/.9 var(--font-b);letter-spacing:-.06em;font-variant-numeric:tabular-nums}

  /* tam: görsel bütün kartı kaplar, yazı altta */
  html.oz.oz-tam:not(.rz) body #ana>.afis{min-height:336px;justify-content:flex-end}
  html.oz.oz-tam:not(.rz) body #ana>.afis img{position:absolute;inset:0;height:78%}
  html.oz.oz-tam:not(.rz) body #ana>.afis::after{height:78%}
  html.oz.oz-tam:not(.rz) body #ana>.afis .ust-bilgi{padding-top:120px;background:linear-gradient(180deg,transparent,var(--oz-alt) 48%)}
  html.oz.oz-tam:not(.rz)  .oz-sayi{position:absolute;top:auto;bottom:100%;inset-inline-start:20px;margin-bottom:-104px;opacity:.96}

  /* kandil: kemer ya da madalyon içinde görsel, ortalı yazı, altın çizgi */
  html.oz.oz-kandil:not(.rz) body #ana>.afis{padding:16px 16px 0;text-align:center}
  html.oz.oz-kandil:not(.rz) body #ana>.afis img,html.oz.oz-kandil:not(.rz) body #ana>.afis::after{width:${S && S.madalyon ? "206px" : "calc(100% - 32px)"};height:206px;margin-inline:auto;border-radius:${S && S.kemer || 0};${S && S.sekil ? "clip-path:" + S.sekil + ";" : ""}}
  html.oz.oz-kandil:not(.rz) body #ana>.afis img{width:${S && S.madalyon ? "206px" : "100%"};${S && !S.sekil ? "box-shadow:0 0 0 1px #f2cf7a,0 0 0 6px transparent;outline:1px solid #f2cf7a55;outline-offset:5px;" : ""}}
  html.oz.oz-kandil:not(.rz) body #ana>.afis::after{top:16px}
  html.oz.oz-kandil:not(.rz) body #ana>.afis .ust-bilgi{padding:18px 8px 24px}
  html.oz.oz-kandil:not(.rz) body #ana>.afis .ust-bilgi small{color:#f2cf7a}

  /* ust: görsel üstte, alt kenarı günün biçiminde; yazı renkli panelde */
  html.oz.oz-ust:not(.rz) body #ana>.afis img{height:216px}
  html.oz.oz-ust:not(.rz) body #ana>.afis::after{height:216px}
  html.oz.oz-ust:not(.rz) body #ana>.afis .ust-bilgi{padding-top:14px}
  ${S && S.kenar === "fisto" ? `html.oz.oz.oz:not(.rz) body #ana>.afis img{-webkit-mask:radial-gradient(13px at 50% calc(100% - 13px),#000 98%,transparent) 0 0/26px 100% repeat-x,linear-gradient(#000 0 0) 0 0/100% calc(100% - 13px) no-repeat;mask:radial-gradient(13px at 50% calc(100% - 13px),#000 98%,transparent) 0 0/26px 100% repeat-x,linear-gradient(#000 0 0) 0 0/100% calc(100% - 13px) no-repeat}` : ""}
  ${S && S.kenar === "dalga" ? `html.oz.oz.oz:not(.rz) body #ana>.afis img{border-radius:0 0 50% 50%/0 0 46px 46px}` : ""}
  ${S && S.kenar === "duz" ? `html.oz.oz.oz:not(.rz) body #ana>.afis img{-webkit-mask:linear-gradient(#000 66%,transparent);mask:linear-gradient(#000 66%,transparent)}` : ""}
  ${S && S.kenar === "kilim" ? `html.oz.oz.oz:not(.rz) body #ana>.afis .ust-bilgi{padding-top:32px}html.oz.oz.oz:not(.rz) body #ana>.afis .ust-bilgi::before{content:"";position:absolute;left:0;right:0;top:0;height:20px;background:conic-gradient(from 135deg at 50% 0,#b04e24 90deg,transparent 0) 0 0/20px 10px repeat-x,conic-gradient(from -45deg at 50% 100%,#f0b35a 90deg,transparent 0) 0 100%/20px 10px repeat-x,#fff3d8}` : ""}

  /* alt: yazı üstte, sahne altta */
  html.oz.oz-alt:not(.rz) body #ana>.afis img{order:2;height:220px;object-position:right bottom;-webkit-mask:linear-gradient(transparent,#000 34%);mask:linear-gradient(transparent,#000 34%);margin-top:-22px}
  html.oz.oz-alt:not(.rz) body #ana>.afis::after{content:none}
  html.oz.oz-alt:not(.rz) body #ana>.afis .ust-bilgi{padding-bottom:4px}

  /* çapraz: görsel eğik kesimle yanda */
  html.oz.oz-capraz:not(.rz) body #ana>.afis{min-height:286px;justify-content:center}
  html.oz.oz-capraz:not(.rz) body #ana>.afis img{position:absolute;inset:0 0 0 auto;width:60%;height:100%;object-position:74% center;clip-path:polygon(34% 0,100% 0,100% 100%,0 100%)}
  html.oz.oz-capraz:not(.rz) body #ana>.afis::after{inset:0 0 0 auto;width:60%;height:100%;opacity:1;mix-blend-mode:normal;background:#fff;clip-path:polygon(31% 0,34% 0,0 100%,-3% 100%)}
  html.oz.oz-capraz:not(.rz) body #ana>.afis .ust-bilgi{max-width:53%;padding:20px 0 20px 20px}
  html.oz.oz-capraz:not(.rz) body #ana>.afis .ust-bilgi p{max-width:70%;font-size:13.5px}
  html.oz.oz-capraz:not(.rz) body #ana>.afis .ust-bilgi small{display:block;max-width:92%;font-size:13px}
  html.oz.oz-capraz:not(.rz) body #ana>.afis .ust-bilgi h1{font-size:23px}
  html.oz.oz-capraz:not(.rz)  .oz-sayi{font-size:46px;margin-bottom:12px}
  html[dir="rtl"].oz.oz-capraz:not(.rz) body #ana>.afis img{transform:scaleX(-1);inset:0 auto 0 0}
  html[dir="rtl"].oz.oz-capraz:not(.rz) body #ana>.afis::after{transform:scaleX(-1);inset:0 auto 0 0}
  html[dir="rtl"].oz.oz-capraz:not(.rz) body #ana>.afis .ust-bilgi{padding:20px 20px 20px 0}

  /* tahta: ders tahtası, tebeşir çerçeve */
  html.oz.oz-tahta:not(.rz) body #ana>.afis{padding:12px;border:7px solid #a8713a;border-radius:20px}
  html.oz.oz-tahta:not(.rz) body #ana>.afis img{height:190px;border-radius:9px}
  html.oz.oz-tahta:not(.rz) body #ana>.afis::after{content:none}
  html.oz.oz-tahta:not(.rz) body #ana>.afis .ust-bilgi{padding:16px 8px 8px}
  html.oz.oz-tahta:not(.rz) body #ana>.afis .ust-bilgi small{color:#ffe08a}
  html.oz.oz-tahta:not(.rz) body #ana>.afis .ust-bilgi h1{padding-bottom:10px;border-bottom:2px dashed #ffffff66}

  /* anma: sade, ortalı, hareketsiz */
  html.oz.oz-anma:not(.rz) body #ana>.afis{text-align:center}
  html.oz.oz-anma:not(.rz) body #ana>.afis img{height:176px;object-position:78% center;opacity:.9;-webkit-mask:linear-gradient(#000 55%,transparent);mask:linear-gradient(#000 55%,transparent)}
  html.oz.oz-anma:not(.rz) body #ana>.afis::after{content:none}
  html.oz.oz-anma:not(.rz) body #ana>.afis .ust-bilgi{padding:0 24px 30px}
  html.oz.oz-anma:not(.rz)  .oz-sayi{margin-bottom:16px;font-weight:500;font-size:46px;letter-spacing:.02em}
  html.oz.oz-anma:not(.rz) body #ana>.afis .ust-bilgi h1{font-weight:700;font-size:23px;letter-spacing:-.015em}
  .ozel-iller{display:block;margin-top:14px;padding-top:14px;border-top:1px solid #ffffff2e;font-size:13px;line-height:1.7;color:#ffffffb8}


  html.oz.oz-yilbasi:not(.rz) body #ana>.afis .ust-bilgi{padding:0 20px 62px}
  html.oz.oz-yilbasi:not(.rz) .oz-sayi{margin:0 0 12px;color:#ffe08a;font-size:44px}
  html.oz.oz-mirac:not(.rz) body #ana>.afis{min-height:376px}
  html.oz.oz-mirac:not(.rz) body #ana>.afis img,html.oz.oz-mirac:not(.rz) body #ana>.afis::after{height:262px}
  html.oz.oz-mirac:not(.rz) body #ana>.afis .ust-bilgi{padding-top:64px;background:linear-gradient(180deg,transparent,var(--oz-alt) 42%)}
  html.oz.oz-sinav:not(.rz) body #ana>.afis .ust-bilgi{padding-bottom:62px}

  @media (min-width:821px){
    html.oz.oz.oz.oz:not(.rz) body #ana>.afis{min-height:340px;padding:0;border-radius:var(--r-4);justify-content:center;text-align:start}
    html.oz.oz.oz.oz:not(.rz) body #ana>.afis img,html.oz.oz.oz.oz:not(.rz) body #ana>.afis::after{position:absolute;inset:0 0 0 auto;width:66%;height:100%;margin:0;border-radius:0;clip-path:none;box-shadow:none;outline:0;object-position:right center;-webkit-mask:linear-gradient(90deg,transparent,#000 42%);mask:linear-gradient(90deg,transparent,#000 42%)}
    html.oz.oz.oz.oz-capraz:not(.rz) body #ana>.afis::after{content:none}
    html.oz.oz.oz.oz:not(.rz) body #ana>.afis .ust-bilgi{max-width:520px;padding:44px 52px;background:none}
    html.oz.oz.oz.oz:not(.rz) body #ana>.afis .ust-bilgi::before{content:none}
    html.oz.oz.oz.oz:not(.rz) body #ana>.afis .ust-bilgi h1{font-size:42px;border:0;padding:0}
    html.oz.oz.oz.oz:not(.rz) body #ana>.afis .ust-bilgi small,html.oz.oz.oz.oz:not(.rz) body #ana>.afis .ust-bilgi p{max-width:none}
    html.oz.oz.oz.oz:not(.rz) body #ana>.afis .ust-bilgi p{font-size:17px}
    html.oz.oz.oz.oz:not(.rz) body .oz-sayi{position:static;margin:0 0 14px;font-size:88px}
    html.oz.oz.oz.oz-anma:not(.rz) body .oz-sayi{font-size:64px}
    html[dir="rtl"].oz.oz.oz.oz:not(.rz) body #ana>.afis img,html[dir="rtl"].oz.oz.oz.oz:not(.rz) body #ana>.afis::after{inset:0 auto 0 0;transform:scaleX(-1)}
  }
  @media (prefers-reduced-motion:reduce){.ozel-sus,.ozel-yagmur{display:none}}`;
  document.head.appendChild(css);
  if (S) kok.style.setProperty("--oz-alt", (S.h.match(/#[0-9a-f]{6}/gi) || ["#111"]).slice(-1)[0]);

  /* büyük sayı: yıl dönümü, saat ya da geri sayım (yalnızca anlamı olan günlerde) */
  const SAYI = { "cumhuriyet": y => y - 1923, "30-agustos": y => y - 1922, "19-mayis": () => "1919", "10-kasim": () => "09.05", "deprem": () => "04.17" };

  const afis = document.querySelector(".afis");
  if (afis) {
    const img = afis.querySelector("img");
    if (img) { img.src = IMG + t.id + ".webp"; img.removeAttribute("fetchpriority"); }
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
    if (p) { p.textContent = alt; if (T.iller) { const s = document.createElement("span"); s.className = "ozel-iller"; s.textContent = T.iller; p.appendChild(s); } }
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
    html.rz body #ana>.afis::after{content:"";display:block;order:2;position:absolute;inset:0;width:auto;height:auto;z-index:1;pointer-events:none;background:${S && S.t ? S.t[0] : "transparent"};opacity:${S && S.t ? S.t[1] : 0};mix-blend-mode:color}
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
    .rz-sus{position:absolute;top:0;left:0;right:0;height:110px;pointer-events:none;z-index:1;overflow:hidden}
    .rz-sus .s{position:absolute;top:0;transform-origin:50% 0;animation:rz-salla 4s ease-in-out infinite}
    .rz-sus .s::before{content:"";position:absolute;left:50%;top:0;width:1px;height:var(--ip);background:linear-gradient(#c8941c,#e9c766)}
    .rz-sus svg{position:absolute;left:50%;top:var(--ip);transform:translateX(-50%);filter:drop-shadow(0 4px 6px rgba(120,80,0,.25))}
    @keyframes rz-salla{0%,100%{transform:rotate(-4deg)}50%{transform:rotate(4deg)}}
    @media (max-width:820px){
      .rz .afis{display:flex;flex-direction:column;align-items:stretch;padding:0;min-height:0;background:${S ? S.h : "linear-gradient(180deg,#1b1d63,#2a2280)"}!important}
      .rz .afis .ust-bilgi{display:contents}
      .rz .afis::before{content:"";position:absolute;left:0;right:0;top:0;height:100px;z-index:1;pointer-events:none;background:linear-gradient(180deg,rgba(0,0,0,.45),rgba(0,0,0,0))}
      .rz .afis #tarih{position:absolute;top:16px;left:18px;right:18px;z-index:2}
      .rz .afis #selam{position:absolute;top:36px;left:18px;right:18px;margin:0;z-index:2}
      .rz .afis img{order:1}
      .rz .afis .rz-kutu{order:4;margin:-30px 0 0;padding:0 18px 18px;position:relative;z-index:2}
      html.rz body #ana>.afis::after{opacity:${S && S.t ? .4 : 0}}
      .rz .afis img{position:relative;display:block;width:100%;height:170px;object-fit:cover;object-position:78% 40%;
        height:210px;-webkit-mask-image:linear-gradient(180deg,#000 62%,transparent);mask-image:linear-gradient(180deg,#000 62%,transparent)}
      .rz .afis .ust-bilgi h1{font-size:22px}
      .rz-ust{justify-content:space-between;flex-wrap:nowrap}
      .rz-kutu .rz-sayac{font-size:34px}
      .rz-hap{flex-direction:column;gap:6px;align-items:stretch}
      .rz-hap span{text-align:right}
      .rz-sus{display:none}
    }
    @media (prefers-reduced-motion:reduce){.rz-sus .s{animation:none}}`;
    document.head.appendChild(st);

    /* asılı fener, hilal ve yıldızlar */
    const ALTIN = 'fill="#e6b84a" stroke="#b07d12" stroke-width="1.2"';
    const SEKIL = {
      fener: `<svg width="30" height="50" viewBox="0 0 30 50"><path d="M15 0v3" stroke="#b07d12"/><path d="M9 4h12l-2 4H11z" ${ALTIN}/><rect x="6" y="8" width="18" height="26" rx="5" ${ALTIN}/><path d="M11 12h3v18h-3zM16 12h3v18h-3z" fill="#fff4c9" opacity=".9"/><path d="M8 34h14l-3 5h-8z" ${ALTIN}/><circle cx="15" cy="43" r="2.5" ${ALTIN}/></svg>`,
      hilal: `<svg width="30" height="32" viewBox="0 0 30 32"><path d="M20 2a14 14 0 1 0 8 25A11 11 0 1 1 20 2z" ${ALTIN}/></svg>`,
      yildiz: `<svg width="22" height="22" viewBox="0 0 22 22"><path d="M11 1l2.6 6.4L20 8l-5 4.4L16.4 20 11 16.6 5.6 20 7 12.4 2 8l6.4-.6z" ${ALTIN}/></svg>`
    };
    const sus = document.createElement("div"); sus.className = "rz-sus"; sus.setAttribute("aria-hidden", "true");
    [["yildiz", 58, 10], ["fener", 66, 24], ["yildiz", 74, 44], ["hilal", 82, 14], ["fener", 90, 34], ["yildiz", 97, 12]]
      .forEach(([t, x, ip], i) => { const e = document.createElement("div"); e.className = "s"; e.style.left = x + "%"; e.style.setProperty("--ip", ip + "px"); e.style.animationDelay = -(i * .7) + "s"; e.style.animationDuration = (3.4 + (i % 3) * .6) + "s"; e.innerHTML = SEKIL[t]; sus.appendChild(e); });
    const afisEl = document.querySelector(".afis");
    if (afisEl) afisEl.appendChild(sus);   // süs yalnızca ana sayfa afişinin sağ üstünde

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
    fetch("/yunusemredemir051-create/kampuscep/onizleme-100/vakitler.json", { cache: "no-cache" }).then(r => r.json()).then(j => { V = j.gunler || null; }).catch(() => {})
      .finally(() => { guncelle(); setInterval(guncelle, 1000); });
  }

  /* ---------- süsleme ---------- */
  if (T.anma || !T.sus) return;
  try { if (matchMedia("(prefers-reduced-motion: reduce)").matches) return; } catch (e) {}
  const rnd = (a, b) => a + Math.random() * (b - a);
  if ((T.sus === "kar" || T.sus === "yildiz") && afis) {
    const k = document.createElement("div"); k.className = "ozel-sus ozel-" + T.sus;
    for (let i = 0; i < (T.sus === "kar" ? 26 : 22); i++) {
      const e = document.createElement("i");
      e.style.left = rnd(0, 100) + "%";
      if (T.sus === "kar") { const b = rnd(3, 7); e.style.width = e.style.height = b + "px"; e.style.animationDuration = rnd(6, 12) + "s"; e.style.animationDelay = -rnd(0, 12) + "s"; }
      else { e.style.top = rnd(4, 70) + "%"; e.style.left = rnd(2, 55) + "%"; e.style.animationDuration = rnd(2, 4.5) + "s"; e.style.animationDelay = -rnd(0, 4) + "s"; }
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
