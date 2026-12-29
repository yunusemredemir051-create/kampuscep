/* KampüsCepte — ders kitapları. Her dersin bez ciltli bir kapağı vardır: renk + elle çizilmiş simge.
   Notlar sayfasındaki raflar (notlar.js) ve ders sayfasının başlığı (ders.html) aynı kapağı buradan alır; görünümü notlar.css'tedir.
   Yeni ders: KAPAK'a "yol": [renk, simge] yazılır. Yazılmayan ders de kitapsız kalmaz, rengi adresinden seçilir. */
(function () {
  "use strict";
  /* [bez rengi, yazı rengi]; yazı her bezde en az 4,5 karşıtlıktadır */
  var RENK = {
    yesil: ["#3f4f36", "#f3e8cb"], mavi: ["#38506f", "#f1ead9"], bordo: ["#7d2b36", "#f7e6cf"], kum: ["#c9ac83", "#2e2116"], murdum: ["#4e3753", "#f1e4d6"],
    kahve: ["#6a3b29", "#f4e2c4"], petrol: ["#245356", "#efe6cf"], lacivert: ["#28304f", "#efe3c6"], kiremit: ["#96452c", "#fbead2"], gri: ["#4b5058", "#f2ebdc"]
  };
  var SIMGE = {
    tuy: '<path d="M36 8C22 12 14 22 11 39M36 8c2 12-6 21-20 22M20 24l8-1"/>',
    konusma: '<path d="M8 11h23v16H19l-6 6v-6H8zM36 18h4v15h-4v5l-6-5h-7"/>',
    bayrak: '<path d="M12 41V8M12 10h25l-6 8.500 6 8.500H12M23 14.500a4.500 4.500 0 1 0 0 8 5.300 5.300 0 0 1 0-8z"/>',
    yaprak: '<path d="M38 9C19 9 10 18 11 34c16 1 27-7 27-25zM8 41c5-11 11-17 20-22"/>',
    sutun: '<path d="M10 11h28M13 16h22M10 40h28M16 16v19M22 16v19M27 16v19M33 16v19M13 35h22"/>',
    hesap: '<path d="M8 12h32M24 12v27M12 19h7M12 25h7M29 19h7M29 25h7M29 31h7"/>',
    terazi: '<path d="M24 8v31M16 40h16M10 15h28M10 15 5 27h10L10 15ZM38 15l-5 12h10L38 15Z"/>',
    piyasa: '<path d="M9 8v31h31M14 13c4 12 11 19 23 21M14 34c11-1 19-8 23-21"/>',
    talep: '<path d="M9 8v31h31M14 12c2 13 9 20 22 22M9 25h10v14"/>',
    integral: '<path d="M31 10c-1-4-7-4-8 3l-3 22c-1 7-7 7-8 3M32 29l7 9M39 29l-7 9"/>',
    toplam: '<path d="M35 14V9H12l13 15-13 15h23v-5"/>',
    matris: '<path d="M14 9H8v30h6M34 9h6v30h-6M18 17h.010M24 17h.010M30 17h.010M18 24h.010M24 24h.010M30 24h.010M18 31h.010M24 31h.010M30 31h.010" /><path d="M18 17h0M24 24h0M30 31h0" stroke-width="4.500"/>',
    egim: '<path d="M8 39h32M8 39V8M12 33c7 0 8-20 15-20s7 11 13 11M20 27l11-18"/>',
    sarkac: '<path d="M10 9h28M24 9l9 21M24 9v24" /><circle cx="35" cy="34" r="4.500"/><path d="M12 33c3 4 7 6 12 6"/>',
    simsek: '<path d="M27 7 13 27h10l-3 14 15-21H25z"/>',
    sise: '<path d="M19 8h10M21 8v11L10 37c-1 2 0 4 2 4h24c2 0 3-2 2-4L27 19V8M15 30h18"/>',
    derece: '<path d="M20 27V12a4 4 0 0 1 8 0v15a8 8 0 1 1-8 0zM24 18v14M33 12h5M33 18h5M33 24h5"/>',
    akis: '<path d="M17 7h14v8H17zM24 15v5M24 20l8 6-8 6-8-6zM24 32v3M17 35h14v7H17zM32 26h8v12h-9"/>',
    cizge: '<path d="M14 13l20 5M14 13l-1 21M13 34l14 4M34 18l-7 20M14 13l13 25"/><circle cx="14" cy="13" r="3.500"/><circle cx="34" cy="18" r="3.500"/><circle cx="13" cy="34" r="3.500"/><circle cx="27" cy="38" r="3.500"/>',
    can: '<path d="M7 38h34M8 34c9 0 10-24 16-24s7 24 16 24M24 10v28"/>',
    nabiz: '<path d="M6 26h9l4-10 6 22 5-17 3 5h9"/>',
    sarmal: '<path d="M16 7c0 11 16 12 16 22 0 5-4 8-8 12M32 7c0 11-16 12-16 22 0 5 4 8 8 12M17.500 12h13M17.500 31h13M20.500 17h7"/>',
    ekran: '<path d="M7 10h34v22H7zM18 40h12M24 32v8M14 17h11M14 23h17"/>',
    kup: '<path d="M24 7l15 8v17l-15 9-15-9V15zM9 15l15 8 15-8M24 23v18"/>',
    silindir: '<path d="M10 13c0-3 6-5 14-5s14 2 14 5-6 5-14 5-14-2-14-5zM10 13v22c0 3 6 5 14 5s14-2 14-5V13M10 24c0 3 6 5 14 5s14-2 14-5"/>',
    buyume: '<path d="M8 40h32M12 40v-9h6v9M22 40V24h6v16M32 40V17h6v23M10 22l11-9 5 4 11-10M30 7h7v7"/>',
    kalem: '<path d="M24 8l9 17-5 11h-8l-5-11zM24 8v15M19 41h10"/><circle cx="24" cy="26" r="3"/>',
    cubuk: '<path d="M8 40h32M13 40V26M21 40V12M29 40V19M37 40V31"/>',
    hedef: '<circle cx="22" cy="26" r="14"/><circle cx="22" cy="26" r="6.500"/><path d="M22 26 38 10M34 8v6h6"/>',
    paylas: '<circle cx="13" cy="24" r="5"/><circle cx="34" cy="12" r="5"/><circle cx="34" cy="36" r="5"/><path d="M17.500 21.500 29.500 14.500M17.500 26.500l12 7"/>',
    sayfa: '<path d="M7 10h34v28H7zM7 18h34M12 14h.010M17 14h.010M20 24l-5 4 5 4M28 24l5 4-5 4"/>',
    kitap: '<path d="M24 14c-4-4-10-4-16-3v25c6-1 12-1 16 3 4-4 10-4 16-3V11c-6-1-12-1-16 3zM24 14v25"/>'
  };
  var KAPAK = {
    "ortak/turk-dili-1": ["kahve", "tuy"], "ortak/turk-dili-2": ["petrol", "tuy"], "ortak/ingilizce-1": ["murdum", "konusma"], "ortak/ingilizce-2": ["mavi", "konusma"], "ortak/ingilizce-3": ["yesil", "konusma"],
    "ortak/inkilap-tarihi-1": ["bordo", "bayrak"], "ortak/inkilap-tarihi-2": ["lacivert", "bayrak"], "secmeli/cevre-sorunlari": ["yesil", "yaprak"], "secmeli/tarih-felsefesi": ["kum", "sutun"],
    "iibf/genel-muhasebe": ["yesil", "hesap"], "iibf/hukuka-giris": ["bordo", "terazi"], "iibf/iktisada-giris": ["kum", "piyasa"],
    "muhendislik/matematik-1": ["mavi", "integral"], "muhendislik/matematik-2": ["bordo", "toplam"], "muhendislik/lineer-cebir": ["petrol", "matris"], "muhendislik/diferansiyel-denklemler": ["murdum", "egim"],
    "muhendislik/fizik-1": ["kum", "sarkac"], "muhendislik/fizik-2": ["lacivert", "simsek"], "muhendislik/genel-kimya": ["yesil", "sise"], "muhendislik/termodinamik": ["kiremit", "derece"],
    "muhendislik/algoritma-ve-programlama": ["gri", "akis"], "muhendislik/ayrik-matematik": ["kahve", "cizge"], "muhendislik/olasilik-ve-istatistik": ["mavi", "can"],
    "saglik/fizyoloji": ["bordo", "nabiz"], "saglik/tibbi-biyoloji-ve-genetik": ["petrol", "sarmal"],
    "ybs/1/algoritma": ["gri", "akis"], "ybs/1/bilisim-sistemleri": ["lacivert", "ekran"], "ybs/1/mikro-iktisat": ["kum", "talep"], "ybs/1/nesne-tabanli-programlama-1": ["murdum", "kup"], "ybs/1/veri-tabanina-giris": ["petrol", "silindir"],
    "ybs/2/finansal-yonetim": ["yesil", "buyume"], "ybs/2/grafik-tasarimi-ve-animasyon": ["kiremit", "kalem"], "ybs/2/istatistik": ["mavi", "cubuk"], "ybs/2/nesne-tabanli-programlama-2": ["kahve", "kup"],
    "ybs/2/pazarlama-ilkeleri": ["bordo", "hedef"], "ybs/2/sosyal-medya-analizi": ["murdum", "paylas"], "ybs/2/web-tabanli-uygulamalar": ["petrol", "sayfa"]
  };
  var kac = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  /* pay: 0–100, dersin bitmiş kısmı; ayraç ilerledikçe uzar. kucuk: yazısız küçük kitap */
  function ciz(yol, ad, pay, kucuk) {
    var adlar = Object.keys(RENK), t = 0, i; for (i = 0; i < yol.length; i++) t = (t * 31 + yol.charCodeAt(i)) % 9973;
    var k = KAPAK[yol] || [adlar[t % adlar.length], "kitap"], r = RENK[k[0]];
    /* Uzun kelimeli adlarda yazı küçülür, kelime ortasından bölünmez */
    var uzun = Math.max.apply(null, String(ad).split(/\s+/).map(function (x) { return x.length; }));
    return '<span class="kp' + (kucuk ? " kp-k" : "") + '"' + (kucuk ? ' aria-hidden="true"' : "") + ' style="--bez:' + r[0] + ";--yz:" + r[1] + ";--yb:" + Math.min(.13, 1.27 / uzun).toFixed(3) + '"><i class="kp-c"></i><svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + SIMGE[k[1]] + "</svg>" +
      (kucuk ? "" : "<b data-ders>" + kac(ad) + "</b>") + (pay ? '<em style="--p:' + Math.round(pay) + '"></em>' : "") + "</span>";
  }
  window.KC_KITAP = { ciz: ciz, dersler: Object.keys(KAPAK) };
})();
