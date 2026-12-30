/* Yayından önce çeviri kontrolü.  Çalıştır:  node testler/ceviri.test.mjs   (dil seç: … en,ar · parça seç: … en,ku,ar 1/4)
   1) Sözlük: her satırda 4 dil dolu mu, aynı satır iki kez yazılmış mı?
   2) Sayfalar: her dilde 390 px açılır; Türkçe kalan metin, yatay taşma ve sayfa hatası aranır.
   Sorun varsa listeler ve 1 koduyla çıkar. Gerekli: npm i playwright (depoya eklenmez). */
import fs from "node:fs"; import http from "node:http"; import path from "node:path"; import { createRequire } from "node:module";
const kok = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
let hata = 0; const yaz = (...a) => { hata++; console.log("✗", ...a); };

/* 1) sözlük */
const w = {}; new Function("window", fs.readFileSync(kok + "/dil-ek.js", "utf8"))(w);
const gor = new Set();
w.KC_DIL_EK.satirlar.split("\n").filter(Boolean).forEach((l) => {
  const r = l.split("|");
  if (r.length !== 4 || r.some((x) => !x.trim())) yaz("Eksik dil:", l.slice(0, 90));
  if (gor.has(r[0])) yaz("İki kez yazılmış:", r[0]); gor.add(r[0]);
});
w.KC_DIL_EK.kaliplar.forEach((r) => { if (r.length !== 4) yaz("Eksik kalıp:", r[0]); });
{ const e = (await import("../tasarim/dil/uret.mjs")).eskiler(); if (e.length) yaz("dil/ dosyaları güncel değil, node tasarim/dil/uret.mjs çalıştır:", e.join(", ")); }

/* 2) sayfalar */
const { chromium } = createRequire(import.meta.url)(process.env.PLAYWRIGHT || "playwright");
const tur = { html: "text/html", js: "text/javascript", css: "text/css", json: "application/json", svg: "image/svg+xml", webp: "image/webp", png: "image/png", jpg: "image/jpeg" };
const sunucu = http.createServer((q, c) => {
  let y = decodeURIComponent(q.url.split("?")[0]); if (y.endsWith("/")) y += "index.html";
  const d = path.join(kok, y); if (!d.startsWith(kok) || !fs.existsSync(d) || fs.statSync(d).isDirectory()) { c.writeHead(404); return c.end(); }
  c.writeHead(200, { "content-type": tur[d.split(".").pop()] || "application/octet-stream" }); fs.createReadStream(d).pipe(c);
}).listen(0);
const U = "http://localhost:" + sunucu.address().port + "/";

/* ders içeriği, kişi ve yer adları çevrilmez */
const ICERIK = "[data-ceviri-yok],[translate=no],[data-yalniz-tr],.kc-ders b,.kc-ders small,.u2 h3,.ck-ad,.ck-alt,.ck-kart h3,.kod,pre,code,.nt-konu,.soru-metin,.sik,.tu-aciklama,.hb-gundem a";
const AYNI = /^(KampüsCepte|KYK|kcal|Protein|Pomodoro|Avatar|Zeybek|Pilot|Final|English.*|Kurdî|YBS|Mini Terminal|Brownie|Baklava|Tulumba|Ayran|Lahmacun|Labne|Mücver|Menemen|Şekerpare|Kadayıf|PDF|Google|WhatsApp|Torku.*|Lavi.*|[ABCDF]{2}( – [ABCDF]{2})?|.*spor|.*FK|Galatasaray|Fenerbahçe|Beşiktaş|Ahmet Kabaklı|Fethi Sekin|Sare Ana|İzzetpaşa|Harput|Ömer Bilginoğlu|Elazığ Fırat|Elazığ|~?[\d.,]+ ?(km|kg|g|ml)|\S+@\S+|(Prof|Doç|Dr|Öğr|Arş)\..*|\d+\. haber: .*|Rahmi Doğanay|.*(Sokak|Sk\.|Cad).*)$/;
const adim = [
  ["Ana sayfa", "index.html"],
  ["Yurtlar", "index.html#yurtlar", () => { yurtAc("ahmet-kabakli"); }, () => aylikMenuAc("ahmet-kabakli", "kahvalti")],
  ["Gelecek menü (akşam)", "index.html#yurtlar", () => { yurtAc("harput"); }, () => aylikMenuAc("harput", "aksam")],
  ["Üniversite Evi haftası", "index.html", () => uniEviHaftaAc()],
  ["Notlar", "index.html#notlar"], ["Takvim", "index.html#takvim", () => document.querySelector("[data-gecmis]")?.click()],
  ...["ortalama", "final", "devam", "sayac", "pomodoro"].map((a) => ["Araç: " + a, "index.html#araclar", new Function(`KC_ARACLAR.ac("${a}")`)]),
  ["Ayarlar", "index.html#ayarlar"], ...["bolum", "sinif", "yurt"].map((a) => ["Seçim: " + a, "index.html#ayarlar", new Function(`document.getElementById("ay-${a}").click()`)]),
  ["Yol Arkadaşı", "yol-arkadasi/"], ["Ders: ortak", "ders.html?d=ortak/inkilap-tarihi-1"], ["Ders: YBS", "ders.html?d=ybs/2/istatistik"], ["Ders: çıkmış", "ders.html?d=ortak/turk-dili-1"],
  ["Test", "ders.html?d=ybs/2/istatistik#test-1"], ["Okuyucu", "ders.html?d=ybs/2/istatistik#oku-1"],
  ["Sınav Koçum", "koc.html"], ["Bütün dersler", "dersler.html"], ["Mağaza", "magaza.html"], ["Yurt sayfası", "ahmet-kabakli/"], ["Haberler", "haberler/"], ["Rehber", "rehber/"],
  ["Oyunlar", "oyunlar/", () => { localStorage.setItem("kc-oyunlar", '{"2048":{"n":3,"r":{"tek":900},"s":[{"p":300},{"p":900}]}}'); location.reload(); }],
  ...["2048", "yilan", "elmas-yilan", "hafiza", "kelime-avi", "refleks", "bilgi", "sudoku"].flatMap((o) => [["Oyun: " + o, "oyunlar/" + o + "/"], ["Oynarken: " + o, "oyunlar/" + o + "/", () => { (document.querySelector('[data-sekme="serbest"]') || { click() {} }).click(); document.querySelector("[data-is=basla]").click(); }], ["Bölüm: " + o, "oyunlar/" + o + "/", () => new Promise((r) => { const z = setInterval(() => { const b = document.querySelector("[data-bo=oyna]:not(:disabled)"); if (b) { clearInterval(z); b.click(); setTimeout(r, 300); } }, 100); setTimeout(() => { clearInterval(z); r(); }, 6000); })], ["Karşılıklı: " + o, "oyunlar/" + o + "/", () => document.querySelector('[data-sekme="karsi"]').click()], ["Duraklatınca: " + o, "oyunlar/" + o + "/", () => { (document.querySelector('[data-sekme="serbest"]') || { click() {} }).click(); document.querySelector("[data-is=basla]").click(); document.getElementById("oy-dur").click(); }]].filter((x) => o !== "yilan" || !/^(Bölüm|Karşılıklı)/.test(x[0]))),   /* sade Yılan'da bölüm ve karşılıklı oyun yoktur */
  ["Yılan: tablo", "oyunlar/yilan/", () => document.querySelector("[data-sekme=tablo]").click()], ["Yılan: nasıl", "oyunlar/yilan/", () => document.querySelector("[data-sekme=nasil]").click()], ["Elmas Yılan: bölümler", "oyunlar/elmas-yilan/", () => document.querySelector("[data-sekme=harita]").click()], ["Elmas Yılan: bölüm", "oyunlar/elmas-yilan/", () => { document.querySelector("[data-sekme=harita]").click(); document.querySelector("[data-bo=sec]").click(); }],
  ["Elmas Yılan: mağaza", "oyunlar/elmas-yilan/", () => document.querySelector(".yl-ser").click()],
  ["Yalancılar: menü", "oyunlar/yalancilar-kahvesi/"], ["Yalancılar: nasıl", "oyunlar/yalancilar-kahvesi/", () => document.querySelector("[data-y=nasil]").click()], ["Yalancılar: arkadaş", "oyunlar/yalancilar-kahvesi/", () => document.querySelector("[data-y=arkadas]").click()],
  ...["ayar", "tablo", "arkadas"].map((x) => ["Yalancılar: " + x, "oyunlar/yalancilar-kahvesi/", new Function(`document.querySelector("[data-y=${x}]").click(); var n = document.getElementById("yk-gr-not"); if (n) n.hidden = false;`)]),
  ["Yalancılar: profil", "oyunlar/yalancilar-kahvesi/", () => document.querySelector("[data-y=profil]").click()], ...[false, true].map((x) => ["Yalancılar: günlük ödül" + (x ? " alındı" : ""), "oyunlar/yalancilar-kahvesi/", new Function(`var F = window.fetch; window.fetch = function (u) { if (/\\.(glb|bin)(\\?|$)/.test(String(u && u.url || u))) return new Promise(function () {}); if (/\\.(json|webp|png|mp3|ktx2?)(\\?|$)|^blob:|^data:/.test(String(u && u.url || u))) return F.apply(window, arguments); return Promise.resolve(new Response(JSON.stringify({ bakiye: 120, misafir: true, gun: 2, alindi: ${x}, oduller: [20, 25, 30, 40, 45, 50, 60] }))); }; dispatchEvent(new Event("kc-oyun-giris")); var n = 0; return new Promise(function (ok, red) { var z = setInterval(function () { var d = document.getElementById("yk-gun-d"); if (document.querySelector(".yk-gun")) { clearInterval(z); return ok(); } if (d && !d.hidden) { clearInterval(z); d.click(); ok(); } else if (++n % 10 === 0) dispatchEvent(new Event("kc-oyun-giris")); if (n > 250) { clearInterval(z); red(new Error("ödül düğmesi gelmedi")); } }, 100); });`)]),
  ...[["ilk 10 dışı", { sira: 15, onceki: null, yeni: true, girdi: false, kalan: 91, puan: 40, enIyi: 40 }], ["kutlama", { sira: 2, onceki: 8, yeni: true, girdi: true, kalan: 0, puan: 200, enIyi: 200 }], ["yerinde", { sira: 2, onceki: 2, yeni: false, girdi: false, kalan: 0, puan: 100, enIyi: 200 }], ["ad", null], ["misafir", "misafir"]].map(([ad, v]) => ["Rekor tablosu: " + ad, "oyunlar/elmas-yilan/", new Function(`
    document.querySelector('[data-sekme="serbest"]').click(); var V = ${JSON.stringify(v)}, ilk = [["Zeytin", 210], ["Lodos", 200], ["Pusula", 190], ["Bozkır", 80]].map(function (x, i) { return { sira: i + 1, ad: x[0], av: "", puan: x[1], sev: "orman" }; });
    window.KC_TABLO_DENEME = { hesap: { jeton: function () { return Promise.resolve(V === "misafir" ? "" : "x"); } }, iste: function (y) { return y === "/bitir" ? V ? Promise.resolve(Object.assign({ ilk: ilk }, V)) : Promise.reject({ kod: "adYok" }) : Promise.resolve({ ilk: ilk, ben: V === "misafir" ? undefined : V || { ad: "x" } }); } };
    var o = { id: "elmas-yilan", sev: "orman", puan: 40, kayit: {}, oturum: { b: "1" }, yaz: String, yonet: true, seviyeler: [["orman", "Orman"]] }, e = document.createElement("div"); document.querySelector(".tb").before(e); KC_TABLO.sonuc(e, o); KC_TABLO.tablo(document.querySelector(".tb"), o);`)]),
  ["İletişim", "iletisim.html"], ["Hakkımızda", "hakkimizda.html"], ["Gizlilik", "gizlilik.html"], ["Koşullar", "kullanim-kosullari.html"], ["404", "404.html"]
];
const diller = (process.argv[2] || "en,ku,ar").split(",");
const oku = (ICERIK) => {
  const o = new Set(), ek = (x, e) => { x = (x || "").trim().replace(/\s+/g, " "); if (/[a-zçğıöşü]{2}/i.test(x) && !e.closest(ICERIK) && !/^(SCRIPT|STYLE|NOSCRIPT|TEMPLATE)$/.test(e.tagName)) o.add(x); };
  const g = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); let n;
  while ((n = g.nextNode())) ek(n.nodeValue, n.parentElement);
  document.querySelectorAll("[placeholder],[aria-label],[title]").forEach((e) => ["placeholder", "aria-label", "title"].forEach((a) => ek(e.getAttribute(a), e)));
  return { m: [...o].filter((x) => document.documentElement.lang === "tr" || !window.DIL?.bilir(x)), t: document.documentElement.scrollWidth - innerWidth };
};
const b = await chromium.launch({ args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader"] });
const ac = async (dil, [ad, yol, ...is]) => {
  const c = await b.newContext({ viewport: { width: 390, height: 844 }, serviceWorkers: "block" }), p = await c.newPage(); const h = [];
  p.on("pageerror", (e) => h.push(e.message));
  await p.route((u) => !u.href.startsWith(U), (r) => r.abort());
  await p.addInitScript((d) => { try { localStorage.setItem("kc-dil", d); localStorage.setItem("kc-birim", "Yönetim Bilişim Sistemleri"); localStorage.setItem("kc-sinif", "2"); localStorage.setItem("kc-cerez", "1"); localStorage.setItem("kc-oyun-giris", "1"); } catch (e) {} }, dil);
  await p.goto(U + yol, { waitUntil: "domcontentloaded" }); await p.waitForTimeout(900);
  await p.waitForTimeout(150); for (const f of is) { await p.evaluate(f); await p.waitForTimeout(350); }
  const r = await p.evaluate(oku, ICERIK); r.h = h;
  if (process.env.RESIM) await p.screenshot({ path: `${process.env.RESIM}/${dil}-${ad.replace(/[^\wçğıöşü]+/gi, "_")}.png` });
  await c.close(); return r;
};
/* "2/4": ekranların dörtte biri; parçalar yan yana çalıştırılabilir */
const [pi, pn] = (process.argv[3] || "1/1").split("/").map(Number); adim.splice(0, adim.length, ...adim.filter((x, i) => i % pn === pi - 1 && (!process.env.EKRAN || x[0].includes(process.env.EKRAN))));
const TR = {}; for (const a of adim) TR[a[0]] = new Set((await ac("tr", a)).m);
for (const dil of diller) {
  const kalan = new Map(); let once = hata;
  for (const a of adim) {
    const r = await ac(dil, a);
    r.m.filter((x) => TR[a[0]].has(x) && !AYNI.test(x)).forEach((x) => { if (!kalan.has(x)) kalan.set(x, a[0]); });
    if (r.t > 1) yaz(dil, a[0], "yatay taşma", r.t + "px");
    r.h.filter((x) => !/firebase|Failed to fetch/i.test(x)).forEach((x) => yaz(dil, a[0], "hata:", x));
  }
  kalan.forEach((s, x) => yaz(dil, "çevrilmemiş (" + s + "):", x.slice(0, 160)));
  console.log(dil + ":", hata === once ? "temiz, " + adim.length + " ekran" : hata - once + " sorun");
}
await b.close(); sunucu.close(); process.exit(hata ? 1 : 0);
