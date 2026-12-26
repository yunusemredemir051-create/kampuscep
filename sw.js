/* KampüsCepte service worker — sayfalar hızlı açılsın, internet yokken de çalışsın.
   - Sayfalar (HTML): önce internetten; 3 sn içinde cevap gelmezse önbellekteki kopya gösterilir (arkada yenisi iner).
   - veri.js ve .json dosyaları (menüler, vakitler): her zaman önce internetten — menü hep güncel kalır.
   - Sürüm numaralı (?v=) JS ve CSS: önbellekten anında, arkada yenisi iner. Dosyayı değiştirince ?v= numarasını artır.
   - Sürüm numarasız JS: önce internetten, olmazsa önbellekten.
<<<<<<< HEAD
   - Görseller, PDF'ler ve yazı tipleri: önce önbellekten.
   - Son açılan sayfalar ve ders notları ayrı kutuda (SAYFA) durur; yeni sürüm yayınlanınca silinmez.
   - Oyun dosyaları ilk ziyarette değil, Oyunlar açılınca iner (oyunlar/ortak.js haber verir). */
<<<<<<< HEAD
=======
<<<<<<< HEAD
=======
=======
   - Görseller, PDF'ler ve yazı tipleri: önce önbellekten. */
>>>>>>> claude/final-guvenlik
>>>>>>> claude/final-dayaniklilik
>>>>>>> claude/final-oyun
const SURUM = "kc-v387";
const TEMEL = ["./", "index.html", "veri.js", "cerez.js", "tema.js", "favicon.svg", "manifest.webmanifest",
               "ikonlar/ikon-192.png", "ikonlar/ikon-512.png", "kc.css", "ana.css", "arayuz.css", "ders-adi.js", "bildirim.js", "ses.js", "secim.js", "notlar.js", "not-istek.js", "notlar.css", "araclar.js", "menu-gun.js", "takvim-izgara.js", "masaustu.css", "uygulama.css", "yazitipi/manrope-latin.woff2", "yazitipi/manrope-latin-ext.woff2", "yazitipi/montserrat-latin.woff2", "yazitipi/montserrat-latin-ext.woff2", "kodatolye.js", "vize.js", "dersler.html", "gizlilik.html", "hakkimizda.html", "404.html", "ders.html"];
/* Oyunlar internetsiz de açılsın: hepsi (≈0,5 MB) oyunlar bölümü açılınca arkadan iner; biri inmezse öbürleri yine iner */
const OYUN = ["oyunlar/", "oyunlar/acik.js", "oyunlar/kapali.html", "oyunlar/oyunlar.css", "oyunlar/ortak.js", "oyunlar/kurallar.js", "oyunlar/tablo.js", "oyunlar/veri/kelimeler.json", "oyunlar/veri/sorular.json", "oyunlar/veri/sudoku.json", "oyunlar/sudoku/", "oyunlar/sudoku/oyun.js", "oyunlar/2048/", "oyunlar/2048/oyun.js", "oyunlar/yilan/", "oyunlar/yilan/oyun.js", "oyunlar/hafiza/", "oyunlar/hafiza/oyun.js", "oyunlar/kelime-avi/", "oyunlar/kelime-avi/oyun.js", "oyunlar/refleks/", "oyunlar/refleks/oyun.js", "oyunlar/bilgi/", "oyunlar/bilgi/oyun.js", "sayfa.css", "dil.js", "dil-ek.js", "geri.js", "ikonlar/logo-128.png"]
  .concat(["unievi-baklava", "unievi-elma", "unievi-mercimek-corbasi", "yurt-beyaz-peynir", "yurt-cay", "yurt-cikolatali-kek", "yurt-domates-salatalik", "yurt-ekmek-arasi-kofte", "yurt-etsiz-kuru-fasulye", "yurt-haslanmis-yumurta", "yurt-karisik-kizartma", "yurt-karisik-pizza", "yurt-karisik-salata", "yurt-patates-kizartma", "yurt-sekerpare", "yurt-simit", "yurt-tavuk-cop-sis", "yurt-tulumba", "yurt-yogurt", "yurt-zeytin"].map(x => "gorseller/yemek/k/" + x + ".webp"));
const SAYFA_BEKLE = 3000, VERI_BEKLE = 5000;
const SAYFA = "kc-sayfa-1", SAYFA_COK = 90;
/* Sayfa açılamadığında beyaz ekran yerine */
const ACIKLAMA = '<!DOCTYPE html><html lang="tr"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Bağlantı kurulamadı – KampüsCepte</title><style>body{margin:0;min-height:100vh;display:grid;place-items:center;padding:24px;box-sizing:border-box;background:#0b1020;color:#f4f6ff;font:500 16px/1.6 system-ui,sans-serif;text-align:center}main{max-width:380px}h1{font-size:24px;line-height:1.25;margin:0 0 10px}p{margin:0 0 22px;color:#b9c1dc}a,button{display:inline-block;box-sizing:border-box;min-height:48px;padding:12px 20px;margin:4px;border:0;border-radius:12px;font:700 16px/24px system-ui,sans-serif;text-decoration:none;cursor:pointer;background:#4f63ff;color:#fff}a{background:#1d2540}</style></head><body><main><h1>Bu sayfa şu an açılamıyor</h1><p>İnternet bağlantın kopmuş ya da sunucu cevap vermiyor olabilir. Daha önce açtığın sayfalar, menü ve takvim internetsiz de çalışır.</p><button onclick="location.reload()">Tekrar dene</button><a href="/">Ana sayfa</a></main></body></html>';

self.addEventListener("install", e => {
  e.waitUntil(caches.open(SURUM).then(c => c.addAll(TEMEL).then(() => kabuk(c))).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(tasi().catch(() => {}).then(() => caches.keys()).then(k => Promise.all(k.filter(x => x !== SURUM && x !== SAYFA).map(x => caches.delete(x))))
    .then(() => self.clients.claim()));
});
/* Ana sayfa ve ders sayfasının kullandığı ?v= numaralı dosyalar: sayfa bunları az önce indirdiği için tarayıcının kendi kopyasından alınır */
async function kabuk(c) {
  const l = new Set();
  for (const x of ["index.html", "ders.html"]) { const y = await c.match(x), t = y ? await y.text() : ""; for (const m of t.matchAll(/(?:src|href)="(\/?[a-z0-9-]+\.(?:js|css)\?v=\d+)"/g)) l.add(new URL(m[1], self.registration.scope).href); }
  await Promise.all([...l].map(x => c.add(x).catch(() => {})));
}
/* Eski sürümün kutusu silinmeden: oyun dosyaları yeni kutuya, açılmış sayfa ve notlar SAYFA kutusuna alınır (yeniden indirilmez) */
async function tasi() {
  const yeni = await caches.open(SURUM), sayfa = await caches.open(SAYFA), oyun = new Set(OYUN.map(x => new URL(x, self.registration.scope).pathname));
  for (const ad of (await caches.keys()).filter(x => x !== SURUM && x !== SAYFA && x.startsWith("kc-"))) {
    const c = await caches.open(ad);
    for (const r of await c.keys()) {
      const yol = new URL(r.url).pathname, hedef = oyun.has(yol) ? yeni : sayfaMi(r.url) ? sayfa : null;
      if (hedef && !await hedef.match(r, { ignoreSearch: hedef === yeni })) { const y = await c.match(r); if (y) await hedef.put(r, y); }
    }
  }
}
const sayfaMi = u => { const y = new URL(u); return y.origin === location.origin && (/^\/notlar\//.test(y.pathname) && !/\.(js|css)$/.test(y.pathname) || /(\/|\.html)$/.test(y.pathname)); };
let oyunIniyor = null;
self.addEventListener("message", e => {
  if (!e.data || e.data.t !== "oyun") return;
  oyunIniyor = oyunIniyor || caches.open(SURUM).then(c => Promise.all(OYUN.map(async x => { if (!await c.match(x, { ignoreSearch: true })) await c.add(x).catch(() => {}); }))).finally(() => { oyunIniyor = null; });
  e.waitUntil(oyunIniyor);
});

/* Önbelleğe yaz; sürüm numaralı dosyanın eski sürümlerini (aynı yol, farklı ?v=) sil */
function sakla(r, y, eskileriSil) {
  if (!(y.ok || y.type === "opaque")) return Promise.resolve();
  const k = y.clone();
  if (r.mode === "navigate" || sayfaMi(r.url)) return caches.open(SAYFA).then(async c => { await c.delete(r); await c.put(r, k); const l = await c.keys(); for (const x of l.slice(0, Math.max(0, l.length - SAYFA_COK))) await c.delete(x); }).catch(() => {});
  return caches.open(SURUM).then(c => {
    const yaz = c.put(r, k);
    if (!eskileriSil) return yaz;
    const yol = new URL(r.url).pathname;
    return Promise.all([yaz, c.keys().then(ks => Promise.all(ks.filter(x => {
      const u = new URL(x.url);
      return u.pathname === yol && x.url !== r.url;
    }).map(x => c.delete(x))))]);
  }).catch(() => {});
}

/* İnternetten çek; cevap gelince önbelleğe yazılması işçi kapanmadan tamamlansın diye hemen kayda alınır */
function ag(e, r, eskileriSil, taze) {
  /* taze: tarayıcının kendi HTTP önbelleğini atla (GitHub Pages sayfaları 10 dk saklatıyor; yeni sürüm hemen gelsin) */
  const p = taze ? fetch(r.mode === "navigate" ? new Request(r.url, { cache: "no-cache", credentials: "same-origin", redirect: "follow" }) : new Request(r, { cache: "no-cache" })) : fetch(r);
  e.waitUntil(p.then(y => sakla(r, y, eskileriSil)).catch(() => {}));
  return p;
}
/* Önce adresin aynısı, sonra ?'siz hâli (ders.html?d=… gibi sayfaların kabuğu aynıdır) */
const yedek = r => caches.match(r).then(o => o || caches.match(r, { ignoreSearch: true }));
const aciklama = () => new Response(ACIKLAMA, { status: 503, headers: { "content-type": "text/html; charset=utf-8" } });
/* İnternet cevap vermeden asılı kalırsa ya da sunucu hata dönerse eldeki kopya verilir */
function agYaDaYedek(e, r, sure, surumlu) {
  const p = ag(e, r, !!surumlu, !surumlu), sayfa = r.mode === "navigate";
  return new Promise(coz => {
    let bitti = false;
    const bitir = y => { if (!bitti && y) { bitti = true; coz(y); } }, sayac = setTimeout(() => yedek(r).then(bitir), sure);
    p.then(async y => { clearTimeout(sayac); bitir(y.status >= 500 ? (await yedek(r)) || (sayfa ? aciklama() : y) : y); })
     .catch(() => { clearTimeout(sayac); yedek(r).then(o => bitir(o || (sayfa ? aciklama() : Response.error()))); });
  });
}

self.addEventListener("fetch", e => {
  const r = e.request;
  if (r.method !== "GET") return;
  const u = new URL(r.url);
  const yazitipi = u.hostname === "fonts.googleapis.com" || u.hostname === "fonts.gstatic.com";
  if (u.origin !== location.origin && !yazitipi) return;      // Firebase, WhatsApp vb. hiç karışma

  // Sayfalar: önce internet, 3 sn'de gelmezse önbellek (internet cevabı yine de önbelleğe yazılır); ikisi de yoksa açıklama ve "Tekrar dene"
  if (r.mode === "navigate") {
    e.respondWith(agYaDaYedek(e, r, SAYFA_BEKLE));
    return;
  }
  if (yazitipi) {
    e.respondWith(caches.match(r).then(o => o || ag(e, r)));
    return;
  }

  const yol = u.pathname;
  const kod = /\.(js|css)$/.test(yol);
  const veri = yol.endsWith("/veri.js") || /\.(json|webmanifest|html)$/.test(yol) || yol.endsWith("/");

  // Menü verisi, JSON ve sürüm numarasız JS: her zaman önce internet, olmazsa önbellek
  if (veri || (kod && !u.searchParams.has("v"))) {
    e.respondWith(agYaDaYedek(e, r, VERI_BEKLE));
    return;
  }

  // Sürüm numaralı (?v=) JS/CSS: önbellekten anında, arkada güncelle
  if (kod) {
    e.respondWith(caches.match(r).then(o => {
      if (o) { ag(e, r, true).catch(() => {}); return o; }
      return agYaDaYedek(e, r, SAYFA_BEKLE, true);
    }));
    return;
  }

  // Görseller, PDF'ler vb.: önce önbellek
  e.respondWith(caches.match(r).then(o => o || ag(e, r)).catch(() => Response.error()));
});
