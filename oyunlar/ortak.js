/* KampüsCepte Oyunlar — bütün oyunların ortak iskeleti.
   Her oyun KC_OYUN.kur({...}) ile kurulur; başlangıç ekranı, duraklatma, sonuç ekranı, rekor, geri tuşu ve paylaşma buradadır.
   Kişisel rekorlar bu cihazda durur (localStorage "kc-oyunlar"); herkese açık "En iyi 10" tablosu tablo.js'dedir.
   Rastgelelik oyun.rnd() ile üretilir, bitir({ kayit }) hamleleri taşır: sunucu oyunu baştan oynatıp puanı kendisi hesaplar (kurallar.js).
     kur({ id, ad, anlat:[…], seviyeler:[[id, ad], …], ters: true (düşük olan iyi), birim, yaz(p),
           basla(seviye, devam), dur(), surdur(), devamVar(), giris() })
     vitrin(el) verilirse girişin üstünü oyun kendisi çizer (Elmas Yılan'ın yüzen yılanı), durBilgi() duraklatma penceresinin üstüne yazılır
     karsi(mac) verilirse karşılıklı oyun (karsi-ekran.js), bolum: {…} verilirse bölümler (bolum-ekran.js) de çıkar; giriş sayfası o zaman üç sekmedir
     menu: true verilirse giriş, oyun menüsüdür: arkada tam ekran sahne ya da kapak, önde tek büyük düğme ve birkaç kısa yol; geri kalan her şey kendi sayfasında açılır (iki yılan oyunu)
     → { alan, alt, cubuk([[ad, değer], …]), bitir({ puan, baslik, satirlar, kaydetme }), seviye() } */
(function () {
  "use strict";
  /* Oyun dosyaları internetsiz de açılsın diye arkadan iner: ilk ziyarette değil, oyunlar bölümü açılınca (sw.js · OYUN) */
  if ("serviceWorker" in navigator) addEventListener("load", function () { setTimeout(function () { navigator.serviceWorker.ready.then(function (k) { if (k.active) k.active.postMessage({ t: "oyun" }); }).catch(function () {}); }, 1500); });
  var S = function (d) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + "</svg>"; };
  var IK = { bolum: S('<path d="M4.500 4.500h6v6h-6zM13.500 4.500h6v6h-6zM4.500 13.500h6v6h-6zM13.500 13.500h6v6h-6z"/>'), sonsuz: S('<path d="M12 12c-1.800-2.600-3.200-4-5-4a4 4 0 0 0 0 8c1.800 0 3.200-1.400 5-4s3.200-4 5-4a4 4 0 0 1 0 8c-1.800 0-3.200-1.400-5-4z"/>'), kisi: S('<circle cx="8.500" cy="8.500" r="3.200"/><path d="M2.500 19c.5-3.400 2.900-5.200 6-5.200s5.500 1.800 6 5.200M15.500 5.600a3.200 3.200 0 0 1 0 5.800M17.800 14.300c2 .7 3.300 2.300 3.700 4.700"/>'), kupa: S('<path d="M7.500 4h9v5.500a4.500 4.500 0 0 1-9 0zM7.500 5.500H4.200c0 3 1.200 4.800 3.600 5.200M16.500 5.500h3.300c0 3-1.200 4.800-3.600 5.200M12 14v3.500M8.500 20h7"/>'), soru: S('<circle cx="12" cy="12" r="8.500"/><path d="M9.600 9.600a2.500 2.500 0 1 1 3.500 2.300c-.8.400-1.100.9-1.100 1.700M12 16.700v.1"/>'), geri: S('<path d="M15 5l-7 7 7 7"/>'), dur: S('<path d="M9 5.500v13M15 5.500v13"/>'), oyna: S('<path d="M8 5.500v13l11-6.500z" fill="currentColor"/>'), bastan: S('<path d="M4.500 12a7.500 7.500 0 1 0 2.400-5.500M4.500 4v4.500H9"/>'),
    ses: S('<path d="M4 10v4h3.500L12 18V6L7.500 10zM15.500 9a4 4 0 0 1 0 6M18 6.500a7.500 7.500 0 0 1 0 11"/>'), muz: S('<path d="M9 17.500V6l10-2v11.500"/><circle cx="6.500" cy="17.500" r="2.500"/><circle cx="16.500" cy="15.500" r="2.500"/>'), muzsuz: S('<path d="M9 17.500V11M9 6l10-2v7M4 4l16 16"/><circle cx="6.500" cy="17.500" r="2.500"/>'), sessiz: S('<path d="M4 10v4h3.500L12 18V6L7.500 10zM16 9.500l5 5M21 9.500l-5 5"/>'), paylas: S('<path d="M12 15V4M8 7.500L12 3.500l4 4M5 12.500V19a1.500 1.500 0 0 0 1.500 1.500h11A1.500 1.500 0 0 0 19 19v-6.500"/>'), menu: S('<path d="M5 6.500h14M5 12h14M5 17.500h14"/>'), cik: S('<path d="M10 4H6a1.500 1.500 0 0 0-1.500 1.500v13A1.500 1.500 0 0 0 6 20h4M15 8l4 4-4 4M19 12H9.500"/>') };

  /* ---- kayıt ---- */
  var A = "kc-oyunlar";
  function oku() { try { return JSON.parse(localStorage.getItem(A)) || {}; } catch (e) { return {}; } }
  function kayit(id) { var k = oku()[id] || {}; return { n: k.n || 0, r: k.r || {}, s: k.s || [] }; }
  function isle(id, sev, puan, ters) {                       // yeni rekorsa true
    var h = oku(), k = kayit(id), o = k.r[sev], yeni = o == null || (ters ? puan < o : puan > o);
    k.n++; if (yeni) k.r[sev] = puan; k.s.push({ p: puan, v: sev, t: Date.now() }); k.s = k.s.slice(-10);
    h[id] = k; try { localStorage.setItem(A, JSON.stringify(h)); } catch (e) {}
    return yeni && (ters || puan > 0);
  }
  function enIyi(id, ters) { var r = kayit(id).r, v = Object.keys(r).map(function (x) { return r[x]; }); return v.length ? Math[ters ? "min" : "max"].apply(null, v) : null; }
  var sayi = function (n) { return Math.round(n).toLocaleString("tr-TR"); };

  /* ---- kapak: başlangıç ekranında sahnenin göründüğü boşluk; telefonda çizim sayfanın arkasındadır (oyunlar.css), bilgisayarda soldaki karttır ---- */
  var KV = { "yilan": 3, "kelime-avi": 2 };   // kapağı değişen oyunun görsel sürümü; oyunlar.css ve oyunlar/index.html ile aynı
  function kapak(id) { return '<div class="kp" aria-hidden="true"><img src="/gorseller/oyun/' + id + '.webp?v=' + (KV[id] || 1) + '" alt="" width="960" height="1440"></div>'; }

  var M = window.KC_MUZIK || null;                              // müzik ve kayıtlı efektler (muzik.js); yüklenmeyen sayfada yok
  function ses(ad, efekt, hiz) { if (efekt && M && M.efekt(efekt, hiz)) return; if (window.KC_SES) KC_SES.cal(ad); }
  function titret(ms) { if (window.KC_SES) KC_SES.titret(ms); }

  /* ---- iskelet ---- */
  function kur(o) {
    var kok = document.getElementById("oy"), durum = "giris", sev = o.varsayilan || (o.seviyeler ? o.seviyeler[0][0] : "tek"), geldi = false, tuzak = false, karsi = null, macta = false, bol = null, sekme = o.menu ? "menu" : "bolum";
    try { var ks = localStorage.getItem("kc-oyun-sev-" + o.id); if (o.seviyeler && o.seviyeler.some(function (x) { return x[0] === ks; })) sev = ks; } catch (e) {}
    try { geldi = !!document.referrer && /\/oyunlar\/(index\.html)?([?#].*)?$/.test(document.referrer) && new URL(document.referrer).origin === location.origin; } catch (e) {}
    var yaz = o.yaz || sayi;
    kok.innerHTML =
      '<header class="oy-ust"><button type="button" class="oy-ik" id="oy-geri" aria-label="Geri">' + IK.geri + "</button><h1>" + o.ad + '</h1><button type="button" class="oy-ik" id="oy-dur" aria-label="Duraklat" hidden>' + IK.dur + "</button>" + (M ? '<button type="button" class="oy-ik" id="oy-muz" data-is="muzik"></button>' : "") + "</header>" +
      '<div class="oy-cubuk" id="oy-cubuk" hidden></div><div class="oy-alan" id="oy-alan" hidden></div><div class="oy-alt" id="oy-alt" hidden></div><section class="oy-ekran" id="oy-ekran"></section>' +
      '<div class="oy-perde" id="oy-perde" hidden><div class="oy-kutu" role="dialog" aria-modal="true" aria-labelledby="oy-kutu-b"></div></div>';
    var q = function (x) { return document.getElementById(x); }, alan = q("oy-alan"), alt = q("oy-alt"), cub = q("oy-cubuk"), ekran = q("oy-ekran"), perde = q("oy-perde"), kutu = perde.firstChild;

    if (M) { M.kur(o.id); muzikYaz(); }
    function muzikYaz() { var b = q("oy-muz"), a = M.acik(); b.innerHTML = a ? IK.muz : IK.muzsuz; b.setAttribute("aria-label", a ? "Müzik açık" : "Müzik kapalı"); b.setAttribute("aria-pressed", a); }
    function gor(oyunda) { [alan, alt, cub].forEach(function (x) { x.hidden = !oyunda; }); ekran.hidden = oyunda; q("oy-dur").hidden = !oyunda || durum !== "oyun"; document.documentElement.classList.toggle("oy-oyunda", oyunda); }
    function sevSec() {
      return !o.seviyeler ? "" : '<div class="ks oy-sev' + (o.seviyeler.length > 4 ? " cok" : "") + '" role="group" data-baglam="oyun" aria-label="Seviye">' + o.seviyeler.map(function (x) { return '<button type="button" data-sev="' + x[0] + '" aria-pressed="' + (x[0] === sev) + '" class="' + (x[0] === sev ? "aktif" : "") + '">' + x[1] + "</button>"; }).join("") + "</div>";
    }
    /* bölümü olan oyunda giriş üç sekmedir; her sekmede yalnızca kendi işi durur */
    function ust() { return o.vitrin ? '<div class="kp vl" id="oy-vl"></div>' : kapak(o.id); }
    function sekmeler() { return '<div class="ks bo-sk" role="group" aria-label="Oyun türü">' + [["bolum", "Bölümler"], ["serbest", o.serbest || "Serbest"], ["karsi", "Karşılıklı"]].map(function (x) { return '<button type="button" data-sekme="' + x[0] + '" aria-pressed="' + (x[0] === sekme) + '" class="' + (x[0] === sekme ? "aktif" : "") + '">' + x[1] + "</button>"; }).join("") + "</div>"; }
    function anlat() { return '<ul class="oy-anlat">' + o.anlat.map(function (x) { return "<li>" + x + "</li>"; }).join("") + "</ul>"; }
    function harita() { durum = "harita"; gor(false); tuzakKur(); ekran.className = "oy-ekran oy-giris har" + (o.menu ? " mn-h" : ""); ekran.innerHTML = kapak(o.id) + '<div class="oy-sag"></div>'; if (o.menu) { sekme = "menu"; baslik("Bölümler"); } bol.harita(ekran.lastChild); }
    function baslik(t) { document.querySelector(".oy-ust h1").textContent = t; }
    function tablo(el) { if (!window.KC_TABLO) return; var tb = document.createElement("section"); tb.className = "tb"; el.appendChild(tb); KC_TABLO.tablo(tb, { id: o.id, ters: !!o.ters, yaz: yaz, seviyeler: o.seviyeler }); }
    function rekor() { var r = kayit(o.id).r[sev]; return r == null ? "" : '<p class="oy-rek"><span>Rekorun</span><b data-ceviri-yok>' + yaz(r) + "</b></p>"; }
    /* oyun menüsü */
    function kisa(s, ik, ad, ek) { return '<button type="button" data-sekme="' + s + '"' + (ek || "") + ">" + ik + "<span>" + ad + "</span></button>"; }
    function menu() {
      ekran.className = "oy-ekran oy-mn";
      ekran.innerHTML = (o.vitrin ? '<div class="mn-g vl" id="oy-vl"></div>' : '<div class="mn-g kapakli" aria-hidden="true"></div>') + '<div class="mn-p"><p class="mn-ad" aria-hidden="true">' + o.ad + "</p>" + (bol ? "" : rekor() + sevSec()) +
        (bol ? '<button type="button" class="kd" data-bo="oyna">' + IK.oyna + "<span>Oyna</span><small>" + (bol.secili() + 1) + ". bölüm</small></button>" : '<button type="button" class="kd" data-is="basla">' + IK.oyna + "<span>Oyna</span></button>") +
        '<div class="mn-k">' + (bol ? kisa("harita", IK.bolum, "Bölümler") + kisa("serbest", IK.sonsuz, o.serbest || "Serbest") + kisa("karsi", IK.kisi, "Karşılıklı") + (o.kisayol ? o.kisayol() : "") : kisa("tablo", IK.kupa, "En iyi 10") + kisa("nasil", IK.soru, "Nasıl oynanır")) + "</div></div>";
      ekYaz(); if (window.KC_TABLO) KC_TABLO.hazirla(o.id); if (bol) bol.yukle().catch(function () {});   // Oyna'ya basınca beklenmesin
    }
    function altSayfa() {
      durum = "harita"; tuzakKur(); ekran.className = "oy-ekran oy-giris har ozg mn-s"; ekran.scrollTop = 0; ekran.innerHTML = '<div class="oy-sag"><div class="bo-ic"></div></div>'; var ic = ekran.querySelector(".bo-ic");
      if (sekme === "bolum") { baslik("Bölümler"); bol.giris(ic); }
      else if (sekme === "karsi") { baslik("Karşılıklı"); ic.innerHTML = '<p class="bo-kp">' + (o.karsiAnlat || "") + "</p>" + (o.karsiSeviye === false ? "" : sevSec()) + karsi.dugmeler(); }
      else if (sekme === "nasil") { baslik("Nasıl oynanır"); ic.innerHTML = anlat(); }
      else if (sekme === "tablo") { baslik("En iyi 10"); tablo(ic); }
      else { baslik(o.serbest || "Serbest"); ic.innerHTML = anlat() + sevSec() + '<button type="button" class="kd" data-is="basla">' + IK.oyna + "<span>Başla</span></button>" + rekor(); tablo(ic); }
      if (window.KC_TABLO && sekme !== "nasil") KC_TABLO.hazirla(o.id);
    }
    function anaya() { if (o.menu && sekme === "bolum" && durum === "harita") return bol.ac(); if (o.menu) sekme = "menu"; giris(); }   // bölümün sayfasından haritaya, diğerlerinden menüye
    /* oyunun kendi sayfası (Elmas Yılan'ın mağazası): giriş ekranının içinde açılır, geri tuşu girişe döner */
    function sayfa(f, ad) { durum = "harita"; gor(false); tuzakKur(); ekran.className = "oy-ekran oy-giris har ozg"; ekran.innerHTML = '<div class="oy-sag"></div>'; ekran.scrollTop = 0; document.querySelector(".oy-ust h1").textContent = ad || o.ad; f(ekran.lastChild); }
    function ekYaz() { if (o.vitrin) o.vitrin(q("oy-vl"), don, { sekme: sekme, n: bol ? bol.secili() : 0 }); if (o.bolumBilet && window.KC_TABLO) KC_TABLO.hazirla(o.id); if (!o.ek) return; var e = document.createElement("div"), s = ekran.querySelector(".oy-sag"); e.className = "oy-ek"; s.insertBefore(e, s.children[bol ? 1 : 0]); o.ek(e, don); }
    function giris() {
      document.querySelector(".oy-ust h1").textContent = o.ad;
      durum = "giris"; don.bolum = null; if (M) M.dur(); gor(false); if (o.giris) o.giris();
      if (o.menu) { if (sekme === "menu") menu(); else altSayfa(); return; }
      if (bol && sekme !== "serbest") {
        ekran.className = "oy-ekran oy-giris"; ekran.innerHTML = ust() + '<div class="oy-sag">' + sekmeler() + '<div class="bo-ic"></div></div>'; var ic = ekran.querySelector(".bo-ic");
        if (sekme === "bolum") bol.giris(ic); else ic.innerHTML = '<p class="bo-kp">' + (o.karsiAnlat || "") + "</p>" + (o.karsiSeviye === false ? "" : sevSec()) + karsi.dugmeler(); ekYaz(); return;
      }
      var k = kayit(o.id), r = k.r[sev], d = o.devamVar && o.devamVar();
      ekran.className = "oy-ekran oy-giris";
      ekran.innerHTML = ust() + '<div class="oy-sag">' + (bol ? sekmeler() : "") + anlat() + sevSec() +
        (d ? '<button type="button" class="kd" data-is="devam">' + IK.oyna + '<span>Kaldığın yerden sürdür</span></button><button type="button" class="kd ikincil" data-is="basla"><span>Yeni oyun</span></button>' : '<button type="button" class="kd" data-is="basla">' + IK.oyna + "<span>Başla</span></button>") + (karsi && !bol ? karsi.dugmeler() : "") +
        (r == null ? "" : '<p class="oy-rek"><span>Rekorun</span><b data-ceviri-yok>' + yaz(r) + "</b></p>") + "</div>";
      ekYaz(); if (window.KC_TABLO) { KC_TABLO.hazirla(o.id); var tb = document.createElement("section"); tb.className = "tb"; ekran.lastChild.appendChild(tb); KC_TABLO.tablo(tb, { id: o.id, ters: !!o.ters, yaz: yaz, seviyeler: o.seviyeler }); }
    }
    function basla(devam, n) {
      durum = "oyun"; if (M) M.cal(); don.mac = null; don.bolum = n == null ? null : n; cub.className = "oy-cubuk"; cub.dataset.ad = ""; if (!devam) don.otur(window.KC_TABLO && (n == null || o.bolumBilet) ? KC_TABLO.al(o.id) : null); perde.hidden = true; alan.innerHTML = ""; alt.innerHTML = ""; alan.className = "oy-alan"; gor(true); scrollTo(0, 0);
      tuzakKur();
      if (n == null) o.basla(sev, !!devam); else bol.basla(n);
    }
    function tuzakKur() { if (!tuzak) { tuzak = true; try { history.pushState({ oy: 1 }, ""); } catch (e) {} } }
    function duraklat(cikis) {
      if (durum !== "oyun") return; durum = "dur"; if (M) M.dur(); if (o.dur) o.dur(); q("oy-dur").hidden = true;
      kutu.innerHTML = '<h2 id="oy-kutu-b">' + (cikis ? "Çıkmak istiyor musun?" : "Duraklatıldı") + "</h2>" + (o.durBilgi ? o.durBilgi() : "") +
        '<button type="button" class="kd" data-is="surdur">' + IK.oyna + '<span>Devam et</span></button><div class="oy-iki">' + (M ? '<button type="button" class="kd ikincil" data-is="muzik">' + muzYazi() + "</button>" : "") + '<button type="button" class="kd ikincil" data-is="ses">' + sesYazi() + '</button></div><div class="oy-iki"><button type="button" class="kd ikincil" data-is="basla">' + IK.bastan + '<span>Baştan başla</span></button><button type="button" class="kd ikincil" data-is="giris">' + IK.menu + "<span>" + (don.bolum == null ? "Oyun menüsü" : "Bölümler") + '</span></button></div><button type="button" class="oy-ay" data-is="ayril">Oyunlara dön</button>';
      perde.hidden = false; kutu.querySelector(".kd").focus({ preventScroll: true });
    }
    function sesYazi() { var a = window.KC_SES && KC_SES.acik(); return (a ? IK.ses : IK.sessiz) + "<span>" + (a ? "Efekt açık" : "Efekt kapalı") + "</span>"; }
    function muzYazi() { var a = M.acik(); return (a ? IK.muz : IK.muzsuz) + "<span>" + (a ? "Müzik açık" : "Müzik kapalı") + "</span>"; }
    function surdur() { perde.hidden = true; durum = "oyun"; if (M) M.cal(); q("oy-dur").hidden = false; if (o.surdur) o.surdur(); }
    /* sonuç penceresinin köşesindeki geri düğmesi: oyunun menüsüne döner */
    var KAPAT = '<button type="button" class="oy-ik oy-x" data-is="giris" aria-label="Oyun menüsüne dön">' + IK.geri + "</button>";
    function bitir(s) {
      if (durum === "son" || durum === "mac") return; durum = "son"; if (M) M.kis(); q("oy-dur").hidden = true;
      var eski = kayit(o.id).r[sev], yeni = isle(o.id, sev, s.puan, o.ters);
      ses(yeni ? "yildiz" : "basari"); if (yeni) titret(30);
      setTimeout(function () {
        kutu.innerHTML = KAPAT + '<div class="oy-sl"><p class="oy-son-u">' + (yeni ? "Yeni rekor!" : s.baslik || "Oyun bitti") + '</p><h2 id="oy-kutu-b" class="oy-son-p" data-ceviri-yok>' + yaz(s.puan) + "</h2>" +
          (yeni ? (eski ? '<p class="oy-son-a"><span>Önceki rekorun</span> <b data-ceviri-yok>' + yaz(eski) + "</b></p>" : "") : eski == null ? "" : '<p class="oy-son-a"><span>Rekorun</span> <b data-ceviri-yok>' + yaz(eski) + "</b></p>") +
          (s.satirlar ? '<dl class="oy-ozet">' + s.satirlar.map(function (x) { return "<div><dt>" + x[0] + "</dt><dd data-ceviri-yok>" + x[1] + "</dd></div>"; }).join("") + "</dl>" : "") + (s.ek || "") + '<div class="ts" id="oy-ts" hidden></div></div>' +
          '<div class="oy-sr"><button type="button" class="kd" data-is="basla">' + IK.bastan + '<span>Tekrar oyna</span></button><div class="oy-iki"><button type="button" class="kd ikincil" data-is="giris">' + IK.menu + '<span>Oyun menüsü</span></button><button type="button" class="kd ikincil" data-is="paylas" data-p="' + yaz(s.puan) + '">' + IK.paylas + '<span>Paylaş</span></button></div><button type="button" class="oy-ay" data-is="ayril">Oyunlara dön</button></div>';
        perde.hidden = false; kutu.scrollTop = 0; if (window.KC_TABLO) KC_TABLO.sonuc(document.getElementById("oy-ts"), { id: o.id, sev: sev, puan: s.puan, kayit: s.kayit, oturum: don.oturum, ters: !!o.ters, yaz: yaz, seviyeler: o.seviyeler });
      }, s.bekle == null ? 650 : s.bekle);
    }
    function bolumBitir(s) {
      if (durum !== "oyun") return; durum = "son"; if (M) M.kis(); q("oy-dur").hidden = true; ses(s.gecti ? "yildiz" : "kapat"); if (s.gecti) titret(30); var n = don.bolum;
      setTimeout(function () { if (durum !== "son" || don.bolum !== n) return; kutu.innerHTML = KAPAT + bol.sonuc(n, s).h; var oz = kutu.querySelector(".oy-ozet"); if (s.ek && oz) oz.insertAdjacentHTML("afterend", s.ek); perde.hidden = false; kutu.scrollTop = 0; }, s.bekle == null ? 650 : s.bekle);
    }
    function cik() { if (geldi) history.go(tuzak ? -2 : -1); else location.replace("../"); }
    function geri() {                                         // üstteki ok, telefonun geri tuşu ve Android geri olayı
      if (durum === "oyun") duraklat(true); else if (durum === "harita" || durum === "son" || durum === "dur") { perde.hidden = true; anaya(); } else if (durum === "mac" || durum === "oda") karsi.geri(); else cik();
    }
    addEventListener("popstate", function () { if (!tuzak) return; if (durum === "mac" || durum === "oda") { try { history.pushState({ oy: 1 }, ""); } catch (e) {} karsi.geri(); } else if (durum === "harita" || durum === "son" || durum === "dur") { try { history.pushState({ oy: 1 }, ""); } catch (e) {} perde.hidden = true; anaya(); } else if (durum === "oyun") { try { history.pushState({ oy: 1 }, ""); } catch (e) {} duraklat(true); } else { tuzak = false; if (geldi) history.back(); else location.replace("../"); } });
    try { var C = window.Capacitor, P = C && C.Plugins && C.Plugins.App; if (P && P.addListener) P.addListener("backButton", geri); } catch (e) {}
    document.addEventListener("visibilitychange", function () { if (document.hidden) duraklat(); });
    addEventListener("keydown", function (e) { if (e.key === "Escape" || e.key === "p" && durum === "oyun") { if (durum === "oyun") duraklat(); else if (durum === "dur") surdur(); } });
    q("oy-geri").onclick = geri; q("oy-dur").onclick = function () { duraklat(); };
    kok.addEventListener("click", function (e) {
      var b = e.target.closest("[data-is],[data-sev],[data-sekme]"); if (!b) return;
      if (b.dataset.sekme === "harita") { ses("tik"); bol.ac(); return; }
      if (o.menu && b.dataset.sekme) { sekme = b.dataset.sekme; ses("tik"); giris(); q("oy-geri").focus({ preventScroll: true }); return; }
      if (b.dataset.sekme) { sekme = b.dataset.sekme; try { localStorage.setItem("kc-oyun-sekme-" + o.id, sekme); } catch (x) {} ses("tik"); giris(); var s = ekran.querySelector(".bo-sk .aktif"); if (s) s.focus({ preventScroll: true }); return; }
      if (b.dataset.sev) { sev = b.dataset.sev; try { localStorage.setItem("kc-oyun-sev-" + o.id, sev); } catch (x) {} ses("tik"); giris(); return; }
      var is = b.dataset.is; if (is !== "ses") ses("tik");
      if (is === "basla") { if (don.bolum != null && o.bolum.sil) o.bolum.sil(); basla(false, don.bolum); } else if (is === "devam") basla(true); else if (is === "surdur") surdur(); else if (is === "cik") { if (don.bolum == null) cik(); else { perde.hidden = true; giris(); } } else if (is === "ayril") cik(); else if (is === "giris") { perde.hidden = true; if (o.menu && don.bolum != null && !b.classList.contains("oy-x")) { giris(); bol.ac(); } else anaya(); }
      else if (is === "ses") { KC_SES.acik(!KC_SES.acik()); if (M) M.efektler(); b.innerHTML = sesYazi(); ses("tik"); }
      else if (is === "muzik") { M.acik(!M.acik()); muzikYaz(); if (b.id !== "oy-muz") b.innerHTML = muzYazi(); }
      else if (is === "paylas") paylas(b.dataset.p);
    });
    function paylas(p) {
      var m = "KampüsCepte’de " + o.ad + " oynadım: " + p + ". Sen kaç yaparsın?", u = "https://kampuscepte.com.tr/oyunlar/" + o.id + "/";
      if (navigator.share) navigator.share({ text: m, url: u }).catch(function () {});
      else navigator.clipboard.writeText(m + " " + u).then(function () { kcBildirim("Kopyalandı", "ok"); }, function () { kcBildirim("Kopyalanamadı", "uyari"); });
    }
    var don = { alan: alan, alt: alt, bitir: bitir, bolumBitir: bolumBitir, bolum: null, oynuyor: function () { return durum === "oyun" || durum === "mac" && macta; }, rekor: function () { return kayit(o.id).r[sev]; },
      cubuk: function (l) {                                   // aynı başlıklar gelirse yalnızca değerler değişir (çeviri ve ekran okuyucu boşuna çalışmaz)
        if (durum === "mac") return; var ad = l.map(function (x) { return x[0]; }).join("|");
        if (cub.dataset.ad !== ad) { cub.dataset.ad = ad; cub.innerHTML = l.map(function (x) { return "<div><small>" + x[0] + "</small><b data-ceviri-yok></b></div>"; }).join(""); }
        var b = cub.querySelectorAll("b"); l.forEach(function (x, i) { x = String(x[1]); if (b[i].textContent !== x) b[i].textContent = x; });
      },
      sayfa: sayfa, seviyem: function () { return sev; }, seviye: function (x) { sev = x; },                       // kaydedilmiş oyun başka seviyedeyse
      otur: function (x) { don.oturum = x || { b: null, t: (Math.random() * 4294967296) | 0 }; don.rnd = KC_KURAL.rastgele(don.oturum.t); } };
    if (o.karsi && window.KC_KARSI_EKRAN && window.KC_TABLO) karsi = KC_KARSI_EKRAN.kur({ o: o, don: don, kok: kok, kutu: kutu, perde: perde, cub: cub, alan: alan, alt: alt, gor: gor, giris: giris, tuzak: tuzakKur, sev: function () { return sev; }, oyna: function (v) { macta = v; if (M) M[v ? "cal" : "kis"](); }, durum: function (x) { if (x) { durum = x; document.documentElement.classList.toggle("oy-macta", x === "mac"); } return durum; } });
    if (o.bolum && karsi && window.KC_BOLUM_EKRAN) {
      bol = KC_BOLUM_EKRAN.kur({ o: o, kok: kok, giris: function () { if (o.menu) sekme = "bolum"; giris(); }, harita: harita, basla: function (n) { basla(false, n); } });
      try { var sk = localStorage.getItem("kc-oyun-sekme-" + o.id); if (!o.menu && (sk === "serbest" || sk === "karsi")) sekme = sk; } catch (e) {}
    }
    giris(); return don;
  }
  function karistir(a) { return KC_KURAL.karistir(a, Math.random); }
  function sure(sn) { sn = Math.max(0, Math.floor(sn)); return Math.floor(sn / 60) + ":" + String(sn % 60).padStart(2, "0"); }
  /* oyun süresi: duraklatınca durur */
  function saat() { var top = 0, bas = 0; return { git: function () { if (!bas) bas = performance.now(); }, dur: function () { if (bas) { top += performance.now() - bas; bas = 0; } }, sn: function () { return (top + (bas ? performance.now() - bas : 0)) / 1000; } }; }
  window.KC_OYUN = { kur: kur, kapak: kapak, kayit: kayit, enIyi: enIyi, sayi: sayi, karistir: karistir, sure: sure, saat: saat, ses: ses, titret: titret, IK: IK, S: S };
})();
