/* KampüsCepte — ortak alt bilgi (footer). Sayfadaki <footer class="alt-bilgi"> kutusunu zengin sürümle değiştirir. */
(function () {
  "use strict";
  var f = document.querySelector("footer.alt-bilgi");
  if (!f) return;
  var Y = function (h, t) { return '<a href="/yunusemredemir051-create/kampuscep/onizleme-not-final-1/index.html' + h + '">' + t + "</a>"; };
  var yil = new Date().getFullYear();
  var css = document.createElement("style");
  css.textContent =
    "footer.kc-alt{all:unset;display:block;position:relative;isolation:isolate;margin:72px 0 0;padding:44px 0 calc(28px + env(safe-area-inset-bottom,0px));font-family:var(--font,inherit);color:var(--gece-yazi,rgba(255,255,255,.7))}" +
    "footer.kc-alt::before{content:'';position:absolute;z-index:-1;top:0;bottom:0;left:50%;width:100vw;transform:translateX(-50%);background:var(--gece,#04070f);box-shadow:0 200px 0 0 var(--gece,#04070f)}" +
    ".kc-alt .ka-izgara{display:grid;grid-template-columns:1.5fr 1fr 1fr 1fr 1.2fr;gap:28px}" +
    ".kc-alt .ka-marka a.ka-logo{display:inline-flex;align-items:center;gap:10px;text-decoration:none;color:#fff;font-weight:800;font-size:22px;letter-spacing:-.02em}" +
    ".kc-alt .ka-marka img{width:38px;height:38px;border-radius:10px}" +
    ".kc-alt .ka-slogan{margin:10px 0 6px;font-weight:800;color:#fff;font-size:16px}" +
    ".kc-alt .ka-marka p{margin:0;font-size:15px;line-height:1.6;max-width:300px}" +
    ".kc-alt h4{margin:0 0 14px;font-size:16px;font-weight:800;color:#fff;letter-spacing:-.01em}" +
    ".kc-alt ul{list-style:none;margin:0;padding:0;display:grid;gap:12px}" +
    ".kc-alt li a,.kc-alt .ka-ilet a{color:#fff;opacity:.82;text-decoration:none;font-size:15px;font-weight:600}" +
    ".kc-alt li a:hover,.kc-alt .ka-ilet a:hover{opacity:1;color:var(--menu-cizgi,#ffb38a)}" +
    ".kc-alt .ka-ilet{display:grid;gap:10px;font-size:15px}" +
    ".kc-alt .ka-ilet span{display:block;font-size:13.5px;color:rgba(255,255,255,.55)}" +
    ".kc-alt .ka-alt{display:flex;flex-wrap:wrap;justify-content:space-between;gap:10px;margin-top:34px;padding-top:20px;border-top:1px solid rgba(255,255,255,.12);font-size:14px}" +
    ".kc-alt .ka-alt a{color:#fff;font-weight:700;text-decoration:none;margin-left:16px}" +
    ".kc-alt .ka-alt a:hover{color:var(--menu-cizgi,#ffb38a)}" +
    "html.yurtsuz .kc-alt .ka-yurt{display:none}" +
    "@media (max-width:980px){.kc-alt .ka-izgara{grid-template-columns:1fr 1fr}.kc-alt .ka-marka{grid-column:1/-1}}" +
    "@media (max-width:820px){footer.kc-alt{display:none!important}}";
  document.head.appendChild(css);
  f.className = "kc-alt";
  f.innerHTML =
    '<div class="ka-izgara">' +
      '<div class="ka-marka"><a class="ka-logo" href="/yunusemredemir051-create/kampuscep/onizleme-not-final-1/index.html"><img src="/yunusemredemir051-create/kampuscep/onizleme-not-final-1/ikonlar/logo-128.png" alt="">KampüsCepte</a>' +
        '<div class="ka-slogan">Kampüs hayatın cebinde.</div>' +
        '<p>Elazığ\'daki üniversite öğrencileri için yurt yemek menüleri, ders notları, testler, vize provaları, akademik takvim ve yol arkadaşı tek yerde.</p>' +
        "</div>" +
      '<div class="ka-yurt"><h4>Yurtlar</h4><ul>' +
        "<li>" + Y("ahmet-kabakli/", "Ahmet Kabaklı") + "</li><li>" + Y("fethi-sekin/", "Fethi Sekin") + "</li><li>" + Y("sare-ana/", "Sare Ana") + "</li><li>" + Y("izzetpasa/", "İzzetpaşa") + "</li><li>" + Y("harput/", "Harput") + "</li><li>" + Y("omer-bilginoglu/", "Ömer Bilginoğlu") + "</li><li>" + Y("firat/", "Elazığ Fırat") + "</li>" +
      "</ul></div>" +
      '<div><h4>Ders notları</h4><ul>' +
        "<li>" + Y("index.html#ybs-1", "YBS 1. sınıf") + "</li><li>" + Y("index.html#ybs-2", "YBS 2. sınıf") + "</li><li>" + Y("index.html#ybs-3", "YBS 3. sınıf") + "</li><li>" + Y("index.html#ortak", "Ortak dersler") + "</li><li>" + Y("dersler.html", "Tüm dersler") + "</li>" +
      "</ul></div>" +
      '<div><h4>Keşfet</h4><ul>' +
        "<li>" + Y("index.html#takvim", "Akademik takvim") + "</li><li>" + Y("index.html#araclar", "Ortalama hesapla") + "</li><li>" + Y("yol-arkadasi/", "Yol arkadaşı") + "</li><li>" + Y("magaza.html", "Sponsorlarımız") + "</li><li>" + Y("reklam/", "Reklam ver") + "</li>" +
      "</ul></div>" +
      '<div><h4>İletişim</h4><div class="ka-ilet">' +
        '<a href="mailto:iletisim@kampuscepte.com.tr"><span>E-posta</span>iletisim@kampuscepte.com.tr</a>' +
        '<a href="mailto:iletisim@kampuscepte.com.tr?subject=%C3%96neri"><span>Öneri ve istek</span>Fikrini yaz</a>' +
        '<a href="mailto:iletisim@kampuscepte.com.tr?subject=Hata%20bildirimi"><span>Hata mı gördün?</span>Hata bildir</a>' +
      "</div></div>" +
    "</div>" +
    '<div class="ka-alt"><span>© ' + yil + " KampüsCepte · Elazığ · Notlar ücretsizdir, para ile satılamaz.</span>" +
      "<span>" + Y("hakkimizda.html", "Hakkımızda") + Y("iletisim.html", "İletişim") + Y("gizlilik.html", "Gizlilik ve çerezler") + Y("kullanim-kosullari.html", "Kullanım koşulları") + "</span></div>";
})();
