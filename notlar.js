/* KampüsCepte — Ders notları sayfası (index.html #notlar).
   Üstte arama ve "kaldığın yerden devam et"; altında bölüm → sınıf → dönem süzgeci ve ders listesi, hepsi tek ekranda.
   YBS dersleri veri.js içindeki ybsDersleri'nden gelir. Ortak ve seçmeli dersler aşağıdaki iki listededir.
   Ünite adları aramada dersler.html'den okunur; ayrı bir dizin tutulmaz. */
(function () {
  "use strict";
  var kok = document.getElementById("nt"); if (!kok) return;
  var S = function (d) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + "</svg>"; };
  var OK = S('<path d="M9 5l7 7-7 7"/>'), ARA = S('<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4 4"/>');
  var ORTAK = [
    ["turk-dili-1", "Türk Dili I", "11 çıkmış sınav"], ["turk-dili-2", "Türk Dili II", "6 çıkmış sınav"],
    ["ingilizce-1", "İngilizce I", "13 bölüm · vize ve final provaları"], ["ingilizce-2", "İngilizce II", "9 çıkmış sınav"], ["ingilizce-3", "İngilizce III", "2 çıkmış sınav"],
    ["inkilap-tarihi-1", "Atatürk İlkeleri ve İnkılap Tarihi I", "14 bölüm · vize ve final provaları"], ["inkilap-tarihi-2", "Atatürk İlkeleri ve İnkılap Tarihi II", "4 çıkmış sınav"]
  ].map(function (x) { return { ad: x[1], alt: x[2], link: "ders.html?d=ortak/" + x[0] }; });
  var SECMELI = [["cevre-sorunlari", "Çevre Sorunları", "5 ünite · vize provası"], ["tarih-felsefesi", "Tarih Felsefesi", "1 çıkmış sınav"]].map(function (x) { return { ad: x[1], alt: x[2], link: "ders.html?d=secmeli/" + x[0] }; });
  var e = function (s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  /* Aramada büyük/küçük harf ve Türkçe karakter farkı gözetilmez: "istatıstık", "Istatistik" ve "istatistik" aynı sonucu verir */
  var sade = function (s) { return String(s).toLocaleLowerCase("tr").replace(/ı/g, "i").normalize("NFD").replace(/[\u0300-\u036f]/g, ""); };

  var bugunAy = new Date().getMonth(), prof = typeof akademikProfil === "function" ? akademikProfil() : { bolum: "genel" };
  var kume = hafizaOku("kc-not-kume") || (prof.bolum === "ybs" || !localStorage.getItem("kc-birim") ? "ybs" : "ortak");
  var sinif = hafizaOku("secilenSinif") || (prof.bolum === "ybs" ? prof.sinif : "1"), donem = hafizaOku("secilenDonem") || (bugunAy >= 1 && bugunAy <= 6 ? "2" : "1");
  var unite = null, yukleniyor = false;

  function satir(d, ust) {
    var alt = d.alt || [d.gun && d.saat ? d.gun + " " + d.saat : "", d.hoca].filter(Boolean).join(" · ") || d.kod || "";
    var ic = '<span class="kl-or"><b' + (ust ? "" : " data-ders") + ">" + e(d.ad) + "</b>" + (ust ? "<small>" + e(ust) + "</small>" : alt ? "<small>" + e(alt).split(" · ").map(function (x) { return "<span>" + x + "</span>"; }).join(" · ") + "</small>" : "") + "</span>";
    return d.link ? '<a class="kl-s" href="' + e(d.link) + '">' + ic + OK + "</a>" : '<div class="kl-s nt-yok">' + ic + "<em>Yakında</em></div>";
  }
  function devam() {
    var s = null; try { s = JSON.parse(localStorage.getItem("kc-son-ders")); } catch (x) {}
    if (!s || !/^[a-z0-9\-\/]+$/.test(s.d || "")) return "";
    return '<a class="nt-devam" href="ders.html?d=' + s.d + (s.u ? "#test-" + (+s.u) : "") + '"><span><small>Kaldığın yerden devam et</small><b>' + e(s.ad) + "</b>" + (s.u ? "<em>Ünite " + (+s.u) + "</em>" : "") + "</span>" + OK + "</a>";
  }
  function sec(ad, liste, aktif, oz) { return '<div class="ks" role="group" aria-label="' + ad + '">' + liste.map(function (x) { return '<button type="button" data-' + oz + '="' + x[0] + '" aria-pressed="' + (x[0] === aktif) + '"' + (x[0] === aktif ? ' class="aktif"' : "") + ">" + x[1] + "</button>"; }).join("") + "</div>"; }
  function liste() {
    var h = sec("Ders grubu", [["ybs", "YBS"], ["ortak", "Ortak"], ["secmeli", "Seçmeli"]], kume, "kume"), l;
    if (kume === "ybs") {
      h += sec("Sınıf", [1, 2, 3, 4].map(function (x) { return [String(x), x + ". sınıf"]; }), sinif, "sinif") + sec("Dönem", [["1", "Güz"], ["2", "Bahar"]], donem, "donem");
      l = (ybsDersleri[sinif] || []).filter(function (d) { return String(d.donem || 1) === donem; });
      l = l.filter(function (d) { return d.link; }).concat(l.filter(function (d) { return !d.link; }));
    } else l = kume === "ortak" ? ORTAK : SECMELI;
    return h + (l.length ? '<div class="kl">' + l.map(function (d) { return satir(d); }).join("") + "</div>" : '<div class="kb"><p>Bu dönemin dersleri yakında eklenecek.</p></div>') +
      (kume === "ybs" ? '<p class="kn">Diğer bölümlerin notları hazırlanıyor. Bölümün ne olursa olsun ortak dersleri kullanabilirsin.</p>' : "") +
      '<a class="kd ikincil" href="dersler.html">Bütün konu özetleri</a>';
  }
  function sonuc(q) {
    var k = sade(q).split(/\s+/).filter(Boolean), uyar = function (m) { m = sade(m); return k.every(function (x) { return m.indexOf(x) >= 0; }); }, d = [], gor = {};
    ORTAK.forEach(function (x) { d.push([x, "Ortak ders"]); }); SECMELI.forEach(function (x) { d.push([x, "Seçmeli ders"]); });
    [1, 2, 3, 4].forEach(function (s) { (ybsDersleri[s] || []).forEach(function (x) { d.push([x, "YBS · " + s + ". sınıf"]); }); });
    d = d.filter(function (x) { if (!uyar(x[0].ad + " " + (x[0].kod || "") + " " + (x[0].hoca || "")) || (x[0].link && gor[x[0].link])) return false; if (x[0].link) gor[x[0].link] = 1; return true; });
    var u = (unite || []).filter(function (x) { return uyar(x.ad); }).slice(0, 25);
    var h = (d.length ? '<h2 class="kg">Dersler</h2><div class="kl">' + d.map(function (x) { return satir(x[0], x[1]); }).join("") + "</div>" : "") +
      (u.length ? '<h2 class="kg">Konular</h2><div class="kl">' + u.map(function (x) { return satir(x, x.ders); }).join("") + "</div>" : "");
    return h || '<div class="kb"><img class="kb-g" src="/yunusemredemir051-create/kampuscep/onizleme-98/gorseller/bos-ekran.webp" alt="" loading="lazy"><h3>Sonuç bulunamadı</h3><p>Ders adını, hocayı ya da konuyu farklı yazmayı dene.</p></div>';
  }
  function uniteYukle() {
    if (unite || yukleniyor) return; yukleniyor = true;
    fetch("dersler.html").then(function (r) { return r.text(); }).then(function (t) {
      var d = new DOMParser().parseFromString(t, "text/html"); unite = [];
      d.querySelectorAll("section.ders").forEach(function (s) {
        var a = s.querySelector("h2 a"); if (!a) return;
        s.querySelectorAll("ol > li").forEach(function (li) { var b = li.querySelector("a"); unite.push({ ad: li.textContent.trim(), ders: a.textContent.trim(), link: (b || a).getAttribute("href") }); });
      });
      govde();
    }).catch(function () { yukleniyor = false; });
  }
  var ara;
  function govde() { var q = ara.value.trim(); document.getElementById("nt-g").innerHTML = q.length > 1 ? sonuc(q) : devam() + liste(); }
  kok.innerHTML = '<header class="kh"><div class="kh-yazi"><small>Not, çıkmış soru, prova</small><h1>Ders notları</h1></div><img src="gorseller/ders-notlari.webp" alt="" width="720" height="606" loading="lazy"></header>' +
    '<label class="nt-ara">' + ARA + '<input type="search" placeholder="Ders, konu ya da hoca ara" autocomplete="off" enterkeyhint="search"></label><div id="nt-g"></div>';
  ara = kok.querySelector("input");
  ara.addEventListener("focus", uniteYukle); ara.addEventListener("input", function () { uniteYukle(); govde(); });
  kok.addEventListener("click", function (ev) {
    var b = ev.target.closest("button"); if (!b) return;
    if (b.dataset.kume) { kume = b.dataset.kume; hafizaYaz("kc-not-kume", kume); } else if (b.dataset.sinif) { sinif = b.dataset.sinif; hafizaYaz("secilenSinif", sinif); } else if (b.dataset.donem) { donem = b.dataset.donem; hafizaYaz("secilenDonem", donem); } else return;
    govde();
  });
  /* Adres çubuğundaki #ortak, #secmeli ve #ybs-2 bağlantıları (ana.js adresiAc) */
  window.kcNotlar = function (k, s) { if (k) kume = k; if (s) { sinif = s; hafizaYaz("secilenSinif", s); } ara.value = ""; govde(); };
  govde();
  if (typeof notIstek !== "undefined" && notIstek) kcNotlar(notIstek[0], notIstek[1]);
})();
