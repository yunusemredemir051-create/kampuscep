/* KampüsCepte — Ders notları sayfası (index.html #notlar).
   Tek süzgeç: arama, sınıf ve dönem. Bölüm süzgeci yoktur; seçilen sınıfın derslerinin altında ortak ve seçmeli dersler her zaman görünür.
   YBS dersleri veri.js içindeki ybsDersleri'nden gelir. Ortak, seçmeli ve diğer bölüm dersleri aşağıdaki listelerdedir.
   Ünite adları aramada dersler.html'den okunur. Sayfa sayısı ve güncelleme tarihi notlar/dizin.json'dan gelir (notlar/dizin_uret.py üretir).
   Cihazda tutulanlar: kc-son-ders (kaldığın yer, ders.html yazar) · kc-fav-ders (favoriler: [{ d: "iibf/genel-muhasebe", ad }]) */
(function () {
  "use strict";
  var kok = document.getElementById("nt"); if (!kok) return;
  var S = function (d) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + "</svg>"; };
  var OK = S('<path d="M9 5l7 7-7 7"/>'), ARA = S('<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4 4"/>'), KALP = S('<path d="M12 20s-7.500-4.600-7.500-10.200A4.300 4.300 0 0 1 12 7.200a4.300 4.300 0 0 1 7.500 2.600C19.500 15.400 12 20 12 20z"/>');
  var ORTAK = [
    ["turk-dili-1", "Türk Dili I", "11 çıkmış sınav"], ["turk-dili-2", "Türk Dili II", "6 çıkmış sınav"],
    ["ingilizce-1", "İngilizce I", "13 bölüm · vize ve final provaları"], ["ingilizce-2", "İngilizce II", "9 çıkmış sınav"], ["ingilizce-3", "İngilizce III", "2 çıkmış sınav"],
    ["inkilap-tarihi-1", "Atatürk İlkeleri ve İnkılap Tarihi I", "14 bölüm · vize ve final provaları"], ["inkilap-tarihi-2", "Atatürk İlkeleri ve İnkılap Tarihi II", "4 çıkmış sınav"]
  ].map(function (x) { return { ad: x[1], alt: x[2], link: "ders.html?d=ortak/" + x[0] }; });
  var SECMELI = [["cevre-sorunlari", "Çevre Sorunları", "5 ünite · vize provası"], ["tarih-felsefesi", "Tarih Felsefesi", "1 çıkmış sınav"]].map(function (x) { return { ad: x[1], alt: x[2], link: "ders.html?d=secmeli/" + x[0] }; });
  /* YBS dışındaki bölümlerin dersleri. "ara" alanı yalnızca aramada kullanılır, ekranda gösterilmez (hoca adı, eski ders adları) */
  var IIBF = [
    ["genel-muhasebe", "Genel Muhasebe", "11 ünite · 4 çıkmış sınav", "Doç. Dr. Gamze Ayça Kaya Muhasebe I II"],
    ["hukuka-giris", "Hukuka Giriş", "12 ünite · 3 çıkmış sınav", "Temel Hukuk Hukukun Temel Kavramları medeni borçlar ceza miras anayasa Öğr. Gör. Muhammed Bakan"],
    ["iktisada-giris", "İktisada Giriş", "14 ünite · 5 çıkmış sınav", "İktisat İktisada Giriş 1 2 I II Maliye mikro makro talep arz enflasyon milli gelir Dr. Öğr. Üyesi Şebnem Taş"]
  ].map(function (x) { return { ad: x[1], alt: x[2], ara: x[3], link: "ders.html?d=iibf/" + x[0] }; });
  var MUH = [
    ["matematik-1", "Matematik I", "9 ünite · 9 çıkmış sınav", "Matematik 1 Genel Matematik Analiz limit türev integral"],
    ["matematik-2", "Matematik II", "10 ünite · 9 çıkmış sınav", "Matematik 2 Genel Matematik Analiz seri kısmi türev katlı integral"],
    ["lineer-cebir", "Lineer Cebir", "7 ünite · 4 çıkmış sınav", "MAT 202 Doğrusal Cebir matris determinant"],
    ["diferansiyel-denklemler", "Diferansiyel Denklemler", "10 ünite · 13 çıkmış sınav", "MAT 201 MAT 223 MAT 224 MAT 271 MAT 272 MAT 213 Mühendislik Matematiği Doç. Dr. Mustafa İnç"],
    ["fizik-1", "Fizik I", "9 ünite · 6 çıkmış sınav", "FİZ 101 FİZ 111 FIZ101 Fizik 1 Genel Fizik mekanik"],
    ["fizik-2", "Fizik II", "10 ünite · 2 çıkmış sınav", "FİZ 102 FIZ102 Fizik 2 Genel Fizik elektrik manyetizma"],
    ["genel-kimya", "Genel Kimya", "10 ünite · 3 çıkmış sınav", "KİM 101 Kimya Genel Kimya 1"],
    ["termodinamik", "Termodinamik", "10 ünite · 8 çıkmış sınav", "MAK 201 MMT 207 MMT 210 EST 206 MKT 211 Termodinamik 1 Termodinamik 2 Isı Transferi Prof. Dr. Hakan F. Öztop"],
    ["algoritma-ve-programlama", "Algoritma ve Programlama", "10 ünite · 7 çıkmış sınav", "BMÜ 111 BMÜ-111 BMÜ111 Java programlama akış şeması dizi döngü metot Yrd. Doç. Dr. Taner Tuncer Yrd. Doç. Dr. İlhan Aydın"],
    ["ayrik-matematik", "Ayrık Matematik", "11 ünite · 7 çıkmış sınav", "BMÜ 241 BMÜ-241 BMÜ241 Ayrık İşlemsel Yapılar mantık küme bağıntı graf ağaç Boole Yrd. Doç. Dr. Mehmet Karaköse Yrd. Doç. Dr. Taner Tuncer"],
    ["olasilik-ve-istatistik", "Olasılık ve İstatistik", "10 ünite · 5 çıkmış sınav", "İST 234 İST234 İST 216 İST216 Mühendislik İstatistiği binom Poisson normal dağılım hipotez Yrd. Doç. Dr. Nurhan Halisdemir"]
  ].map(function (x) { return { ad: x[1], alt: x[2], ara: x[3], link: "ders.html?d=muhendislik/" + x[0] }; });
  var SAGLIK = [
    ["fizyoloji", "Fizyoloji", "12 ünite · 7 çıkmış sınav", "Fizyoloji 1 Fizyoloji 2 Fizyoloji I II hücre sinir kas kan kalp EKG dolaşım solunum böbrek sindirim hormon endokrin"],
    ["tibbi-biyoloji-ve-genetik", "Tıbbi Biyoloji ve Genetik", "10 ünite · 3 çıkmış sınav", "Tıbbi Genetik Biyoloji DNA RNA kromozom karyotip kalıtım mutasyon prenatal tanı"]
  ].map(function (x) { return { ad: x[1], alt: x[2], ara: x[3], link: "ders.html?d=saglik/" + x[0] }; });
  var e = function (s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  /* Aramada büyük/küçük harf ve Türkçe karakter farkı gözetilmez: "istatıstık", "Istatistik" ve "istatistik" aynı sonucu verir */
  var sade = function (s) { return String(s).toLocaleLowerCase("tr").replace(/ı/g, "i").normalize("NFD").replace(/[\u0300-\u036f]/g, ""); };

  var bugunAy = new Date().getMonth(), prof = typeof akademikProfil === "function" ? akademikProfil() : { bolum: "genel" };
  var sinif = hafizaOku("secilenSinif") || (prof.bolum === "ybs" ? prof.sinif : "1"), donem = hafizaOku("secilenDonem") || (bugunAy >= 1 && bugunAy <= 6 ? "2" : "1");
  var unite = null, yukleniyor = false, dizin = {}, acikGrup = { ortak: 1 };
  var AYLAR = ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"];
  var tarih = function (t) { var x = String(t).split("-"); return +x[2] + " " + AYLAR[x[1] - 1] + " " + x[0]; };
  var yolu = function (link) { var m = /^ders\.html\?d=([a-z0-9\-\/]+)$/.exec(link || ""); return m ? m[1] : ""; };
  var fav = []; try { fav = (JSON.parse(localStorage.getItem("kc-fav-ders")) || []).filter(function (x) { return x && /^[a-z0-9\-\/]+$/.test(x.d || ""); }); } catch (x) {}
  var favMi = function (y) { return fav.some(function (x) { return x.d === y; }); };

  function satir(d, ust) {
    var y = yolu(d.link), k = dizin[y], alt = ust || d.alt || [d.gun && d.saat ? d.gun + " " + d.saat : "", d.hoca].filter(Boolean).join(" · ") || d.kod || "";
    var parca = function (t) { return e(t).split(" · ").map(function (x) { return "<span>" + x + "</span>"; }).join(" · "); };
    var ic = '<span class="kl-or"><b' + (ust ? "" : " data-ders") + ">" + e(d.ad) + "</b>" + (alt ? "<small>" + parca(alt) + "</small>" : "") +
      (k ? '<small class="nt-bilgi">' + (k.s ? "<span>" + k.s + " sayfa not</span> · " : "") + "<span>Güncelleme: " + tarih(k.g) + "</span></small>" : "") + "</span>";
    if (!d.link) return '<div class="kl-s nt-yok">' + ic + "<em>Yakında</em></div>";
    if (!y) return '<a class="kl-s" href="' + e(d.link) + '">' + ic + OK + "</a>";
    var f = favMi(y);
    return '<div class="nt-s"><a class="kl-s" href="' + e(d.link) + '">' + ic + '</a><button type="button" class="nt-fav" data-fav="' + y + '" data-ad="' + e(d.ad) + '" aria-pressed="' + f + '" aria-label="' + (f ? "Favorilerden çıkar" : "Favorilere ekle") + '">' + KALP + "</button></div>";
  }
  function devam() {
    var s = null; try { s = JSON.parse(localStorage.getItem("kc-son-ders")); } catch (x) {}
    if (!s || !/^[a-z0-9\-\/]+$/.test(s.d || "")) return "";
    var o = !s.u && /^(tam|\d+|c-[\w-]+)$/.test(s.o || "") ? s.o : "";
    return '<a class="nt-devam" href="ders.html?d=' + s.d + (s.u ? "#test-" + (+s.u) : o ? "#oku-" + o : "") + '"><span><small>Kaldığın yerden devam et</small><b data-ceviri-yok>' + e(s.ad) + "</b>" + (s.u ? "<em>Ünite " + (+s.u) + "</em>" : o ? "<em><span>" + (/^\d/.test(o) ? "Ünite " + o : o === "tam" ? "Ders notları" : "Çıkmış sorular") + "</span> · <span>Sayfa " + (+s.s || 1) + "</span></em>" : "") + "</span>" + OK + "</a>";
  }
  window.KC_DEVAM = devam;   /* ana sayfadaki "kaldığın yer" kartı */
  function favoriler() { return fav.length ? grup("Favorilerin", "", fav.map(function (x) { return { ad: x.ad, link: "ders.html?d=" + x.d }; })) : ""; }
  /* Başlığına dokununca açılan ders grubu: uzun sayfayı kaydırmadan istenen fakülteye gidilir */
  function katli(k, ad, l, ic) { return '<details class="nt-gr" id="nt-' + k + '" data-k="' + k + '"' + (acikGrup[k] ? " open" : "") + "><summary><span><b>" + ad + "</b><small>" + l.length + " ders</small></span>" + OK + "</summary>" + (ic || '<div class="nt-l">' + l.map(function (d) { return satir(d); }).join("") + "</div>") + "</details>"; }
  var ortakMi = function (d) { return /\?d=(ortak|secmeli)\//.test(d.link || ""); };
  function grup(ad, alt, l) { return '<h2 class="kg">' + ad + "</h2>" + (alt ? '<p class="nt-alt">' + alt + "</p>" : "") + '<div class="kl">' + l.map(function (d) { return satir(d); }).join("") + "</div>"; }
  function liste() {
    var l = (ybsDersleri[sinif] || []).filter(function (d) { return String(d.donem || 1) === donem && !ortakMi(d); });
    l = l.filter(function (d) { return d.link; }).concat(l.filter(function (d) { return !d.link; }));
    var sinifH = l.length ? grup(sinif + ". sınıf dersleri", "Yönetim Bilişim Sistemleri", l) : '<div class="kb"><h3>' + sinif + '. sınıf dersleri</h3><p>Bu dönemin dersleri yakında eklenecek.</p></div>';
    var ybsMi = prof.bolum === "ybs", hepsi = [], gor = {};
    [1, 2, 3, 4].forEach(function (x) { (ybsDersleri[x] || []).forEach(function (d) { if (d.link && !ortakMi(d) && !gor[d.link]) { gor[d.link] = 1; hepsi.push(d); } }); });
    /* Bölümü Yönetim Bilişim Sistemleri olan öğrenciye önce kendi sınıfı açılır; öbür herkese bu bölüm de fakülteler gibi kapalı bir gruptur */
    var ybsH = ybsMi ? "" : katli("ybs", "Yönetim Bilişim Sistemleri", hepsi, '<div class="nt-ybs">' + sinifSec() + '</div><div class="nt-l">' + (l.length ? l.map(function (d) { return satir(d); }).join("") : '<p class="nt-bosluk">Bu dönemin dersleri yakında eklenecek.</p>') + "</div>");
    var ortakH = '<h2 class="kg">Ortak ve fakülte dersleri</h2>' + katli("ortak", "Ortak dersler", ORTAK) + katli("secmeli", "Seçmeli dersler", SECMELI) + katli("iibf", "İktisadi ve İdari Bilimler Fakültesi", IIBF) + ybsH + katli("muhendislik", "Mühendislik Fakültesi", MUH) + katli("saglik", "Sağlık Bilimleri Fakültesi", SAGLIK);
    return (ybsMi ? sinifSec() + sinifH + ortakH : ortakH) + '<a class="kd ikincil" href="dersler.html">Bütün konu özetleri</a><h2 class="kg">Eksik ya da yanlış mı var?</h2>' + (window.KC_NOTISTEK ? KC_NOTISTEK.satirlar() : "");
  }
  function sinifSec() {
    var b = function (k, v, ad, s) { return '<button type="button" data-' + k + '="' + v + '" aria-pressed="' + s + '"' + (s ? ' class="aktif"' : "") + ">" + ad + "</button>"; };
    return '<div class="nt-sec"><div class="ks" role="group" aria-label="Sınıf">' + ["1", "2", "3", "4"].map(function (x) { return b("sinif", x, x + ". sınıf", x === sinif); }).join("") + '</div><div class="ks" role="group" aria-label="Dönem">' + b("donem", "1", "Güz", donem === "1") + b("donem", "2", "Bahar", donem === "2") + "</div></div>";
  }
  function sonuc(q) {
    var k = sade(q).split(/\s+/).filter(Boolean), uyar = function (m) { m = sade(m); return k.every(function (x) { return m.indexOf(x) >= 0; }); }, d = [], gor = {};
    ORTAK.forEach(function (x) { d.push([x, "Ortak ders"]); }); SECMELI.forEach(function (x) { d.push([x, "Seçmeli ders"]); }); IIBF.forEach(function (x) { d.push([x, "İktisadi ve İdari Bilimler Fakültesi"]); }); MUH.forEach(function (x) { d.push([x, "Mühendislik Fakültesi"]); }); SAGLIK.forEach(function (x) { d.push([x, "Sağlık Bilimleri Fakültesi"]); });
    [1, 2, 3, 4].forEach(function (s) { (ybsDersleri[s] || []).forEach(function (x) { d.push([x, "YBS · " + s + ". sınıf"]); }); });
    d = d.filter(function (x) { if (!uyar(x[0].ad + " " + (x[0].kod || "") + " " + (x[0].hoca || "") + " " + (x[0].ara || "")) || (x[0].link && gor[x[0].link])) return false; if (x[0].link) gor[x[0].link] = 1; return true; });
    var u = (unite || []).filter(function (x) { return uyar(x.ad); }).slice(0, 25);
    var h = (d.length ? '<h2 class="kg">Dersler</h2><div class="kl">' + d.map(function (x) { return satir(x[0], x[1]); }).join("") + "</div>" : "") +
      (u.length ? '<h2 class="kg">Konular</h2><div class="kl">' + u.map(function (x) { return satir(x, x.ders); }).join("") + "</div>" : "");
    return h || '<div class="kb"><img class="kb-g" src="/gorseller/bos-ekran.webp" alt="" loading="lazy"><h3>Sonuç bulunamadı</h3><p>Ders adını, hocayı ya da konuyu farklı yazmayı dene.</p><button type="button" class="kd ikincil" data-ni="istek" data-ders="' + e(q) + '">Not isteği gönder</button></div>';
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
  function govde() { var q = ara.value.trim(); document.getElementById("nt-g").innerHTML = q.length > 1 ? sonuc(q) : devam() + favoriler() + liste(); }
  kok.innerHTML = '<header class="kh"><div class="kh-yazi"><small>Not, çıkmış soru, prova</small><h1>Ders notları</h1></div><img src="gorseller/ders-notlari.webp" alt="" width="720" height="606" loading="lazy"></header>' +
    '<label class="nt-ara">' + ARA + '<input type="search" placeholder="Ders, konu ya da hoca ara" autocomplete="off" enterkeyhint="search"></label>' +
    '<div id="nt-g"></div>';
  ara = kok.querySelector("input");
  ara.addEventListener("focus", uniteYukle); ara.addEventListener("input", function () { uniteYukle(); govde(); });
  kok.addEventListener("click", function (x) {
    var b = x.target.closest("[data-sinif],[data-donem],[data-fav]"); if (!b) return;
    if (b.dataset.fav) {
      var y = b.dataset.fav, sec = '[data-fav="' + y + '"]', once = b.getBoundingClientRect().top;
      fav = favMi(y) ? fav.filter(function (f) { return f.d !== y; }) : [{ d: y, ad: b.dataset.ad }].concat(fav);
      try { localStorage.setItem("kc-fav-ders", JSON.stringify(fav)); } catch (h) {}
      var sira = [].indexOf.call(kok.querySelectorAll(sec), b), eski = kok.querySelectorAll(sec).length; govde();
      /* Favoriler listesi yukarıda büyüyüp küçülürken dokunulan satır yerinde kalsın */
      var l = kok.querySelectorAll(sec), yeni = l[Math.max(0, sira + l.length - eski)]; if (yeni) { scrollBy(0, yeni.getBoundingClientRect().top - once); yeni.focus({ preventScroll: true }); }
      return;
    }
    if (b.dataset.sinif) { sinif = b.dataset.sinif; hafizaYaz("secilenSinif", sinif); } else { donem = b.dataset.donem; hafizaYaz("secilenDonem", donem); }
    var s = b.dataset.sinif ? '[data-sinif="' + sinif + '"]' : '[data-donem="' + donem + '"]'; govde(); kok.querySelector(s).focus({ preventScroll: true });
  });
  kok.addEventListener("toggle", function (x) { var k = x.target.dataset && x.target.dataset.k; if (k) acikGrup[k] = x.target.open; }, true);
  /* Adres çubuğundaki #ortak, #secmeli ve #ybs-2 bağlantıları (ana.js adresiAc) */
  window.kcNotlar = function (k, s) {
    if (s) { sinif = String(s); hafizaYaz("secilenSinif", sinif); } ara.value = ""; acikGrup[k] = 1; govde();
    /* Başlık üst çubuğun altında kalmasın; sayfa hâlâ yükleniyorsa yükleme bitince bir kez daha gidilir */
    var git = function () { var h = document.getElementById("nt-" + k); if (h) { h.style.scrollMarginTop = "84px"; h.scrollIntoView({ block: "start" }); } };
    setTimeout(git, 60); if (document.readyState !== "complete") window.addEventListener("load", function () { setTimeout(git, 60); }, { once: true });
  };
  govde();
  fetch("notlar/dizin.json").then(function (r) { return r.ok ? r.json() : {}; }).then(function (j) { dizin = j; govde(); }).catch(function () {});
  if (typeof notIstek !== "undefined" && notIstek) kcNotlar(notIstek[0], notIstek[1]);
})();
