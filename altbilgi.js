/* KampüsCepte — ortak alt bilgi (yalnızca geniş ekran). Sayfadaki <footer class="alt-bilgi"> kutusunu zengin sürümle değiştirir.
   "Uygulamayı indir": tarayıcı kuruluma izin veriyorsa kurulum penceresini, vermiyorsa nasıl ekleneceğini anlatan pencereyi açar. */
(function () {
  "use strict";
  var f = document.querySelector("footer.alt-bilgi");
  if (!f) return;
  var Y = function (h, t) { return '<a href="' + (/^mailto:/.test(h) ? "" : "/") + h + '">' + t + "</a>"; };
  var L = function (l) { return "<ul>" + l.map(function (x) { return '<li' + (x[2] ? ' class="' + x[2] + '"' : "") + ">" + (x[0] ? Y(x[0], x[1]) : '<button type="button" data-kur>' + x[1] + "</button>") + "</li>"; }).join("") + "</ul>"; };
  var yil = new Date().getFullYear();
  var css = document.createElement("style");
  css.textContent =
    "footer.kc-alt{all:unset;display:block;position:relative;isolation:isolate;margin:72px 0 0;padding:148px 0 calc(28px + env(safe-area-inset-bottom,0px));font-family:var(--font,inherit);color:var(--gece-yazi,rgba(255,255,255,.72))}" +
    "footer.kc-alt::before{content:'';position:absolute;z-index:-2;top:0;bottom:0;left:50%;width:100vw;transform:translateX(-50%);background:var(--gece,#04070f);box-shadow:0 200px 0 0 var(--gece,#04070f)}" +
    /* göl kıyısının gecesi: yukarıda görünür, bağlantıların arkasında zemine karışır */
    ".kc-alt .ka-manzara{position:absolute;z-index:-1;top:0;left:50%;width:100vw;height:400px;transform:translateX(-50%);overflow:hidden;opacity:.8;-webkit-mask:linear-gradient(#000 34%,transparent);mask:linear-gradient(#000 34%,transparent);pointer-events:none}.kc-alt .ka-manzara img{display:block;width:100%;height:100%;object-fit:cover;object-position:center 30%}" +
    ".kc-alt .ka-izgara{display:grid;grid-template-columns:minmax(0,1.35fr) minmax(0,1fr) minmax(0,1fr);gap:28px 56px;align-items:end}" +
    ".kc-alt .ka-logo{display:inline-flex;align-items:center;gap:11px;text-decoration:none;color:#fff;font-weight:800;font-size:19px;letter-spacing:-.02em}" +
    ".kc-alt .ka-logo img{width:42px;height:42px;border-radius:12px}" +
    ".kc-alt .ka-slogan{margin:20px 0 0;max-width:9em;font:800 44px/1.04 var(--font-b,inherit);letter-spacing:-.045em;color:#fff;text-wrap:balance}" +
    ".kc-alt .ka-marka p{margin:16px 0 0;font-size:15.5px;line-height:1.6;max-width:25em;color:rgba(255,255,255,.8)}" +
    ".kc-alt ul{list-style:none;margin:0;padding:0}" +
    ".kc-alt .ka-izgara li a,.kc-alt .ka-izgara li button{display:flex;align-items:center;min-height:48px;width:100%;padding:0;border:0;background:none;color:#fff;font:700 18px/1.25 var(--font,inherit);letter-spacing:-.015em;text-align:start;text-decoration:none;cursor:pointer;transition:color .16s}" +
    ".kc-alt a:hover,.kc-alt button:hover{color:var(--menu-cizgi,#ffb38a)!important}.kc-alt a:focus-visible,.kc-alt button:focus-visible{outline:3px solid #fff;outline-offset:3px;border-radius:6px}" +
    ".kc-alt .ka-yurtlar{display:flex;flex-wrap:wrap;gap:4px 24px;margin-top:40px;padding-top:22px;border-top:1px solid rgba(255,255,255,.14);font-size:15px}.kc-alt .ka-yurtlar b{color:rgba(255,255,255,.62);font-weight:600}.kc-alt .ka-yurtlar a{color:#fff;font-weight:600;text-decoration:none}" +
    ".kc-alt .ka-alt{display:flex;flex-wrap:wrap;justify-content:space-between;gap:10px 28px;margin-top:22px;font-size:14px;color:rgba(255,255,255,.62)}" +
    ".kc-alt .ka-alt a{color:rgba(255,255,255,.86);font-weight:600;text-decoration:none;margin-inline-start:22px}" +
    "html.yurtsuz .kc-alt .ka-yurt{display:none}" +
    "@media (max-width:1040px){.kc-alt .ka-izgara{gap:28px 32px}.kc-alt .ka-slogan{font-size:36px}}" +
    "@media (max-width:820px){footer.kc-alt{display:none!important}}" +
    ".ka-dlg{width:min(440px,calc(100vw - 40px));box-sizing:border-box;padding:26px;border:0;border-radius:26px;background:var(--kart,#fff);color:var(--yazi,#0a1024);font-family:var(--font,inherit)}.ka-dlg::backdrop{background:rgba(3,6,16,.62)}" +
    ".ka-dlg h3{margin:0 0 8px;font:800 23px/1.2 var(--font-b,inherit);letter-spacing:-.035em}.ka-dlg p{margin:0 0 6px;font-size:15px;line-height:1.55;color:var(--soluk,#5a6480)}.ka-dlg dl{margin:14px 0 20px}.ka-dlg dt{margin-top:12px;font-weight:700;font-size:15.5px}.ka-dlg dd{margin:2px 0 0;font-size:15px;line-height:1.5;color:var(--soluk,#5a6480)}" +
    ".ka-dlg button{width:100%;min-height:50px;border:0;border-radius:16px;background:var(--dolgu,#2f4fe0);color:var(--vurgu-yazi,#fff);font:700 16px var(--font,inherit);cursor:pointer}";
  document.head.appendChild(css);
  f.className = "kc-alt";
  f.innerHTML =
    '<div class="ka-manzara" aria-hidden="true"><img src="/gorseller/manzara/gece-genis.webp" alt="" loading="lazy"></div>' +
    '<div class="ka-izgara">' +
      '<div class="ka-marka"><a class="ka-logo" href="/index.html"><img src="/ikonlar/logo-128.png" alt="">KampüsCepte</a>' +
        '<div class="ka-slogan">Kampüs hayatın cebinde.</div>' +
        "<p>Elazığ'daki üniversite öğrencileri için yemek menüleri, ders notları, takvim ve araçlar tek yerde.</p></div>" +
      L([["index.html#yurtlar", "Yurtlar", "ka-yurt"], ["index.html#notlar", "Notlar ve çıkmış sorular"], ["index.html#araclar", "Araçlar"], ["index.html#takvim", "Takvim"], ["oyunlar/", "Oyunlar"]]) +
      L([["rehber/", "Öğrenci Rehberi"], ["mailto:iletisim@kampuscepte.com.tr?subject=Not%20g%C3%B6nderiyorum&body=Ders%3A%20%0D%0AKonu%3A%20%0D%0A%0D%0ANotunu%20bu%20e-postaya%20ekle.", "Not gönder"], ["", "Uygulamayı indir"], ["reklam/", "Reklam ver"], ["iletisim.html", "İletişim"]]) +
    "</div>" +
    '<div class="ka-yurtlar ka-yurt"><b>Yurt menüleri</b>' + [["ahmet-kabakli", "Ahmet Kabaklı"], ["fethi-sekin", "Fethi Sekin"], ["sare-ana", "Sare Ana"], ["izzetpasa", "İzzetpaşa"], ["harput", "Harput"], ["omer-bilginoglu", "Ömer Bilginoğlu"], ["firat", "Elazığ Fırat"]].map(function (x) { return Y(x[0] + "/", x[1]); }).join("") + "</div>" +
    '<div class="ka-alt"><span>© ' + yil + " KampüsCepte · Elazığ · Notlar ücretsizdir, para ile satılamaz.</span>" +
      "<span>" + Y("hakkimizda.html", "Hakkımızda") + Y("gizlilik.html", "Gizlilik ve çerezler") + Y("kullanim-kosullari.html", "Kullanım koşulları") + "</span></div>";

  var istem = null, dlg = null;
  addEventListener("beforeinstallprompt", function (e) { e.preventDefault(); istem = e; });
  f.querySelector("[data-kur]").addEventListener("click", function () {
    if (istem) { istem.prompt(); istem = null; return; }
    if (!dlg) {
      dlg = document.createElement("dialog"); dlg.className = "ka-dlg"; dlg.setAttribute("aria-labelledby", "ka-kur");
      dlg.innerHTML = '<h3 id="ka-kur">Uygulamayı indir</h3><p>KampüsCepte telefonunda da bilgisayarında da uygulama gibi açılır.</p><dl><dt>Android</dt><dd>Siteyi Chrome\'da aç, sağ üstteki menüden "Ana ekrana ekle" seçeneğine dokun.</dd><dt>iPhone</dt><dd>Siteyi Safari\'de aç, paylaş düğmesine, sonra "Ana Ekrana Ekle" seçeneğine dokun.</dd><dt>Bilgisayar</dt><dd>Chrome ya da Edge\'de adres çubuğunun sağındaki yükle simgesine tıkla.</dd></dl><button type="button">Tamam</button>';
      dlg.addEventListener("click", function (e) { if (e.target === dlg || e.target.tagName === "BUTTON") dlg.close(); });
      document.body.appendChild(dlg);
    }
    dlg.showModal();
  });
})();
