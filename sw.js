/* KampüsCepte service worker — sayfalar hızlı açılsın, internet yokken de çalışsın.
   - Sayfalar (HTML): önce internetten; 1 sn içinde cevap gelmezse önbellekteki kopya gösterilir (arkada yenisi iner).
   - veri.js (menüler): önce internetten; 0,8 sn içinde gelmezse son inen menü gösterilir, sonra gelen farklıysa sayfaya haber verilir (bildirim.js "Yenile" der).
   - .json dosyaları (vakitler): her zaman önce internetten.
   - Sürüm numaralı (?v=) JS ve CSS: önbellekten anında, arkada yenisi iner. Dosyayı değiştirince ?v= numarasını artır.
   - Sürüm numarasız JS: önce internetten, olmazsa önbellekten.
   - Görseller, PDF'ler ve yazı tipleri: önce önbellekten.
   - Son açılan sayfalar ve ders notları ayrı kutuda (SAYFA) durur; yeni sürüm yayınlanınca silinmez.
   - Oyun dosyaları ilk ziyarette değil, Oyunlar açılınca iner (oyunlar/ortak.js haber verir). */
const SURUM = "kc-v453";
const TEMEL = ["./", "index.html", "veri.js", "cerez.js", "tema.js", "favicon.svg", "manifest.webmanifest",
               "ikonlar/ikon-192.png", "ikonlar/ikon-512.png", "kc.css", "ana.css", "arayuz.css", "ders-adi.js", "bildirim.js", "ses.js", "secim.js", "notlar.js", "kitap.js", "gorseller/kitap/bez.webp", "gorseller/kitap/ahsap.webp", "calisma.js", "ders-calisma.js", "not-istek.js", "not-gonder.js", "notlar.css", "araclar.js", "araclar-ek.js", "araclar.css", "pdf-yap.js", "anasayfa.js", "anasayfa.css", "menu-gun.js", "takvim-izgara.js", "masaustu.css", "uygulama.css", "yazitipi/manrope-latin.woff2", "yazitipi/manrope-latin-ext.woff2", "yazitipi/montserrat-latin.woff2", "yazitipi/montserrat-latin-ext.woff2", "kodatolye.js", "vize.js", "dersler.html", "gizlilik.html", "hakkimizda.html", "404.html", "ders.html"];
/* Oyunlar internetsiz de açılsın: hepsi (≈5 MB, çoğu kapak ve arka plan görseli) oyunlar bölümü açılınca arkadan iner; biri inmezse öbürleri yine iner */
const OYUN = ["oyunlar/", "oyunlar/acik.js", "oyunlar/kapi.js", "oyunlar/kapali.html", "oyunlar/oyunlar.css", "oyunlar/ortak.js", "oyunlar/muzik.js", "oyunlar/karsi.js", "oyunlar/karsi-ekran.js", "oyunlar/bolumler.js", "oyunlar/bolum-ekran.js", "oyunlar/refleks/bolum.js", "oyunlar/veri/bolum-2048.json", "oyunlar/veri/bolum-sudoku.json", "oyunlar/veri/bolum-kelime.json", "oyunlar/veri/bolum-bilgi.json", "oyunlar/kurallar.js", "oyunlar/tablo.js", "oyunlar/vitrin.js", "oyunlar/veri/kelimeler.json", "oyunlar/veri/sorular.json", "oyunlar/veri/sudoku.json", "oyunlar/sudoku/", "oyunlar/sudoku/oyun.js", "oyunlar/2048/", "oyunlar/2048/oyun.js", "oyunlar/yilan/", "oyunlar/yilan/oyun.js", "oyunlar/elmas-yilan/", "oyunlar/elmas-yilan/oyun.js", "oyunlar/elmas-yilan/cekirdek.js", "oyunlar/elmas-yilan/sahne.js", "oyunlar/elmas-yilan/dukkan.js", "oyunlar/veri/bolum-yilan.json", "oyunlar/hafiza/", "oyunlar/hafiza/oyun.js", "oyunlar/kelime-avi/", "oyunlar/kelime-avi/oyun.js", "oyunlar/refleks/", "oyunlar/refleks/oyun.js", "oyunlar/bilgi/", "oyunlar/bilgi/oyun.js", "sayfa.css", "dil.js", "geri.js", "ikonlar/logo-128.png"]
  .concat(["2048", "elmas-yilan", "hafiza", "kelime-avi", "refleks", "bilgi", "sudoku"].flatMap(x => ["", "k/", "zemin/"].map(k => "gorseller/oyun/" + k + x + ".webp")),
    ["zemin/orman", "zemin/col", "zemin/buz", "zemin/tapinak", "parca", "ek", "elmas", "y/0"].concat(Array.from({ length: 24 }, (_, i) => "k/" + i)).map(x => "gorseller/oyun/yilan/" + x + ".webp"),
    ["zemin/sahne", "k/yalancilar-kahvesi", "k/vampir-koylu", "doku/mermer", "doku/mese", "doku/bakir", "doku/kehribar", "doku/kart"].map(x => "gorseller/oyun/" + x + ".webp"),
    ["anahtar", "kabuk", "saat", "kus", "cay", "topac", "cezve", "elma", "pusula", "eldiven", "mum", "araba", "kamera", "at", "keman", "fener", "kozalak", "nar", "can", "mercek"].map(x => "gorseller/oyun/nesne/" + x + ".webp"),
    ["yurt-simit", "unievi-elma", "yurt-cay", "yurt-haslanmis-yumurta", "yurt-karisik-pizza", "yurt-domates-salatalik", "yurt-sekerpare", "yurt-tulumba", "unievi-baklava"].map(x => "gorseller/yemek/k/" + x + ".webp"));
const SAYFA_BEKLE = 1000, VERI_BEKLE = 5000, MENU_BEKLE = 800;   // zayıf internette son menü yaklaşık 1 saniyede görünsün
const SAYFA = "kc-sayfa-1", SAYFA_COK = 90;
/* Öğrencinin "İnternetsiz oku" ile indirdiği dersler (ders-calisma.js yazar); yeni sürümde silinmez */
const INDIR = "kc-indir-1";
/* 3 boyutlu oyunun ?v= numaralı model, kaplama ve ses dosyaları ile oyunların müzikleri kendi kutusunda durur: site yenilenince silinmez, ikinci açılışta internetten inmez. Yalnızca oyuna girilince dolar; dosyanın yeni sürümü gelince eskisi silinir */
const UC = "kc-uc-1", ucMu = u => u.origin === location.origin && u.searchParams.has("v") && /^\/oyunlar\/(yalancilar-kahvesi\/(m|ses)|vampir-koylu\/ses|ses)\/.+\.(glb|webp|mp3|ses)$/.test(u.pathname);
/* Sayfa açılamadığında beyaz ekran yerine */
const ACIKLAMA = '<!DOCTYPE html><html lang="tr"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Bağlantı kurulamadı – KampüsCepte</title><style>body{margin:0;min-height:100vh;display:grid;place-items:center;padding:24px;box-sizing:border-box;background:#0b1020;color:#f4f6ff;font:500 16px/1.6 system-ui,sans-serif;text-align:center}main{max-width:380px}h1{font-size:24px;line-height:1.25;margin:0 0 10px}p{margin:0 0 22px;color:#b9c1dc}a,button{display:inline-block;box-sizing:border-box;min-height:48px;padding:12px 20px;margin:4px;border:0;border-radius:12px;font:700 16px/24px system-ui,sans-serif;text-decoration:none;cursor:pointer;background:#4f63ff;color:#fff}a{background:#1d2540}</style></head><body><main><h1>Bu sayfa şu an açılamıyor</h1><p>İnternet bağlantın kopmuş ya da sunucu cevap vermiyor olabilir. Daha önce açtığın sayfalar, menü ve takvim internetsiz de çalışır.</p><button onclick="location.reload()">Tekrar dene</button><a href="/">Ana sayfa</a></main></body></html>';

self.addEventListener("install", e => {
  e.waitUntil(caches.open(SURUM).then(c => c.addAll(TEMEL).then(() => kabuk(c))).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(tasi().catch(() => {}).then(() => caches.keys()).then(k => Promise.all(k.filter(x => x !== SURUM && x !== SAYFA && x !== UC && x !== INDIR).map(x => caches.delete(x))))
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
  for (const ad of (await caches.keys()).filter(x => x !== SURUM && x !== SAYFA && x !== UC && x !== INDIR && x.startsWith("kc-"))) {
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
  /* ilk girişte işçi daha sayfayı yönetmiyordu: inmiş dosyalar tarayıcının kopyasından kutuya alınır */
  if (e.data && e.data.t === "uc" && Array.isArray(e.data.l)) return e.waitUntil(caches.open(UC).then(async c => { for (const x of e.data.l.slice(0, 400)) { let u; try { u = new URL(x, location.origin); } catch (h) { continue; } if (ucMu(u) && !await c.match(u.href)) await fetch(u.href, { cache: "force-cache" }).then(y => y.status === 200 && ucYaz(c, u, y)).catch(() => {}); } }));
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

/* 3 boyutlu oyun dosyası: aynı yolun eski ?v= kopyaları yeni dosya yazılınca silinir */
async function ucYaz(c, u, y) { await c.put(u.href, y); for (const x of await c.keys(u.pathname, { ignoreSearch: true })) if (x.url !== u.href) await c.delete(x); }
async function ucGetir(e, r, u) {
  const c = await caches.open(UC).catch(() => null), o = c && await c.match(u.href); if (o) return o;
  const y = await fetch(r); if (c && y.status === 200) { const k = y.clone(); e.waitUntil(ucYaz(c, u, k).catch(() => {})); } return y;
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
/* eski menü gösterildikten sonra internetten başka bir menü gelirse açık sayfaya söyle */
let yavas = 0;   // sayfa süresinde gelmediyse internet zayıftır: ardından istenen menü için yeniden beklenmez
function farkBak(e, eski, p) {
  const yeni = p.then(y => y.ok ? y.clone().text() : null);
  e.waitUntil(Promise.all([eski.text(), yeni]).then(async ([a, b]) => { if (b === null || a === b) return; const s = await self.clients.get(e.clientId); if (s) s.postMessage({ t: "menu-yeni" }); }).catch(() => {}));
}
function agYaDaYedek(e, r, sure, surumlu, haber) {
  const p = ag(e, r, !!surumlu, !surumlu), sayfa = r.mode === "navigate";
  return new Promise(coz => {
    let bitti = false;
    const bitir = y => { if (!bitti && y) { bitti = true; coz(y); } }, sayac = setTimeout(() => { if (sayfa) yavas = Date.now(); return yedek(r).then(o => { if (o && haber && !bitti) farkBak(e, o.clone(), p); bitir(o); }); }, haber && Date.now() - yavas < 10000 ? 0 : sure);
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

  // Sayfalar: önce internet, 1 sn'de gelmezse önbellek (internet cevabı yine de önbelleğe yazılır); ikisi de yoksa açıklama ve "Tekrar dene"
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
    const menu = yol.endsWith("/veri.js"); e.respondWith(agYaDaYedek(e, r, menu ? MENU_BEKLE : VERI_BEKLE, false, menu));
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

  if (ucMu(u) && !r.headers.has("range")) { e.respondWith(ucGetir(e, r, u).catch(() => Response.error())); return; }

  // Görseller, PDF'ler vb.: önce önbellek
  e.respondWith(caches.match(r).then(o => o || ag(e, r)).catch(() => Response.error()));
});
