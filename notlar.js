/* KampüsCepte — Ders notları sayfası (index.html #notlar).
   Üç yol: arama (hep açık), "Derslerim" ve "Bütün dersler". Bölüm ve sınıf bir kez sorulur, atlanabilir; hiçbir bölüm varsayılan değildir.
   YBS dersleri veri.js içindeki ybsDersleri'nden gelir. Ortak, seçmeli ve diğer bölüm dersleri aşağıdaki listelerdedir.
   notlar/dizin.json derste ne olduğunu (dizin_uret.py), notlar/arama.json notların içindeki kelimeleri (arama_uret.py) verir; ikincisi yalnızca aramaya dokununca iner.
   Cihazda tutulanlar: kc-son-ders (kaldığın yer, ders.html yazar) · kc-fav-ders · kc-derslerim [yol] · kc-nt-sekme · kc-nt-soruldu · çalışma kayıtları calisma.js'de */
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

  var bugunAy = new Date().getMonth(), C = window.KC_CALISMA, oku = C.oku, yazK = C.yaz;
  var profil = function () { return typeof akademikProfil === "function" ? akademikProfil() : { bolum: "genel", birim: "", sinif: "1" }; }, prof = profil();
  var sinif = hafizaOku("secilenSinif") || (prof.bolum === "ybs" ? prof.sinif : "1"), donem = hafizaOku("secilenDonem") || (bugunAy >= 1 && bugunAy <= 6 ? "2" : "1");
  var dizin = {}, acikGrup = {}, icerik = null, yukleniyor = false, sozluk = null;
  var AYLAR = ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"], GUNLER = ["Pazar", "Pazartesi", "Salı", "Çarşamba", "Perşembe", "Cuma", "Cumartesi"];
  var tarih = function (t) { var x = String(t).split("-"); return +x[2] + " " + AYLAR[x[1] - 1] + " " + x[0]; };
  var yolu = function (link) { var m = /^ders\.html\?d=([a-z0-9\-\/]+)$/.exec(link || ""); return m ? m[1] : ""; };
  var YOL = /^[a-z0-9\-\/]+$/, TIK = S('<path d="M5 12.500l4.500 4.500L19 7.500"/>'), X = S('<path d="M6 6l12 12M18 6L6 18"/>');
  var fav = (oku("kc-fav-ders") || []).filter(function (x) { return x && YOL.test(x.d || ""); });
  var favMi = function (y) { return fav.some(function (x) { return x.d === y; }); };

  /* Bütün dersler tek sözlükte: yol → { ad, alt, yer, link }. Notu olmayan ("Yakında") dersler hiçbir listede gösterilmez */
  var FAK = { iibf: "İktisadi ve İdari Bilimler Fakültesi", muhendislik: "Mühendislik Fakültesi", saglik: "Sağlık Bilimleri Fakültesi" }, HEPSI = {}, YBS = [];
  var kat = function (l, yer) { l.forEach(function (x) { var y = yolu(x.link); if (y && !HEPSI[y]) HEPSI[y] = { ad: x.ad, alt: x.alt, ara: [x.ara, x.kod, x.hoca].filter(Boolean).join(" "), link: x.link, yer: yer }; }); };
  kat(ORTAK, "Ortak ders"); kat(SECMELI, "Seçmeli ders"); kat(IIBF, FAK.iibf); kat(MUH, FAK.muhendislik); kat(SAGLIK, FAK.saglik);
  var ortakMi = function (d) { return /\?d=(ortak|secmeli)\//.test(d.link || ""); };
  [1, 2, 3, 4].forEach(function (s) { (ybsDersleri[s] || []).forEach(function (x) { if (x.link && !ortakMi(x) && !YBS.some(function (y) { return y.link === x.link; })) YBS.push(x); }); kat(ybsDersleri[s] || [], "YBS · " + s + ". sınıf"); });
  var ybsDonem = function (s, dn) { return (ybsDersleri[s] || []).filter(function (d) { return d.link && String(d.donem || 1) === dn; }); };

  /* "Derslerim": öğrencinin seçtikleri; seçmediyse YBS öğrencisinin o dönemki dersleri, öbür bölümlerde boş */
  function benim() {
    var l = oku("kc-derslerim"); if (Array.isArray(l)) return l.filter(function (y) { return HEPSI[y]; });
    return prof.bolum === "ybs" ? ybsDonem(prof.sinif, donem).map(function (d) { return yolu(d.link); }).filter(function (y, i, t) { return HEPSI[y] && t.indexOf(y) === i; }) : [];
  }
  var bolumVar = function () { return !!(prof.birim || Array.isArray(oku("kc-derslerim"))); };
  var sekme = oku("kc-nt-sekme") || (bolumVar() || !oku("kc-nt-soruldu") ? "benim" : "hepsi");

  var ayir = function (l) { return l.filter(Boolean).map(function (x) { return "<span>" + x + "</span>"; }).join(" · "); };
  /* Her derste aynı düzen: özet, tam not, çıkmış sorular, test, prova (yalnızca derste olanlar) */
  function neVar(y, alt) {
    var k = dizin[y]; if (!k) return alt ? ayir(e(alt).split(" · ")) : "";
    return ayir([k.z ? "Özet" : "", k.s ? k.s + " sayfa not" : "", k.c ? k.c + " çıkmış sınav" : "", k.t ? k.t + " soru" : "", k.p ? k.p + " prova" : ""]);
  }
  function satir(y, o) {
    var d = HEPSI[y]; if (!d) return ""; o = o || {}; var f = favMi(y), k = dizin[y], i = o.ilerle && C.ilerleme(y, k);
    var ic = '<span class="kl-or"><b data-ders>' + e(d.ad) + "</b>" + (o.yer ? "<small>" + ayir(e(d.yer).split(" · ")) + "</small>" : "") + "<small>" + neVar(y, d.alt) + "</small>" +
      (i && i.biten ? '<span class="nt-il"><i><u style="width:' + Math.round(i.biten / i.toplam * 100) + '%"></u></i><small>' + i.biten + " / " + i.toplam + " ünite</small></span>" : k && !o.ilerle ? '<small class="nt-bilgi">Güncelleme: ' + tarih(k.g) + "</small>" : "") + "</span>";
    return '<div class="nt-s"><a class="kl-s" href="' + e(d.link) + '">' + ic + '</a><button type="button" class="nt-fav" data-fav="' + y + '" data-ad="' + e(d.ad) + '" aria-pressed="' + f + '" aria-label="' + (f ? "Favorilerden çıkar" : "Favorilere ekle") + '">' + KALP + "</button></div>";
  }
  function devam() {
    var s = oku("kc-son-ders"); if (!s || !YOL.test(s.d || "")) return "";
    var o = !s.u && /^(tam|\d+|c-[\w-]+)$/.test(s.o || "") ? s.o : "";
    return '<a class="nt-devam" href="ders.html?d=' + s.d + (s.u ? "#test-" + (+s.u) : o ? "#oku-" + o : "") + '"><span><small>Kaldığın yerden devam et</small><b data-ceviri-yok>' + e(s.ad) + "</b>" + (s.u ? "<em>Ünite " + (+s.u) + "</em>" : o ? "<em><span>" + (/^\d/.test(o) ? "Ünite " + o : o === "tam" ? "Ders notları" : "Çıkmış sorular") + "</span> · <span>Sayfa " + (+s.s || 1) + "</span></em>" : "") + "</span>" + OK + "</a>";
  }
  window.KC_DEVAM = devam;   /* ana sayfadaki "kaldığın yer" kartı */

  /* ---- Derslerim ---- */
  var bolumSec = "", sinifSecili = "1";
  var sinifSay = function (b) { var f = (window.KC_BOLUM_LISTESI || []).filter(function (x) { return x[1].indexOf(b) >= 0; })[0]; return b === "Tıp" ? 6 : /^(Diş Hekimliği|Eczacılık|Veteriner)$/.test(b) ? 5 : f && /MYO/.test(f[0]) ? 2 : 4; };
  function kurulum() {
    var n = sinifSay(bolumSec), s = [], i; for (i = 1; i <= n; i++) s.push('<button type="button" data-ks="' + i + '" aria-pressed="' + (sinifSecili === String(i)) + '"' + (sinifSecili === String(i) ? ' class="aktif"' : "") + ">" + i + ".</button>");
    return '<section class="nt-kur" aria-labelledby="nt-kb"><h2 id="nt-kb">Derslerini bir kez seç</h2><p>Bölümünü ve sınıfını söyle, Notlar bundan sonra senin derslerinle açılsın.</p>' +
      '<button type="button" class="sc-dugme' + (bolumSec ? "" : " bos") + '" data-is="bolum"><span>' + (bolumSec ? e(bolumSec) : "Fakülte ve bölüm") + "</span>" + S('<path d="M6 9l6 6 6-6"/>') + "</button>" +
      '<div class="nt-kss"><span id="nt-ksb">Sınıf</span><div class="ks" role="group" aria-labelledby="nt-ksb">' + s.join("") + '</div></div><button type="button" class="kd" data-is="kur"' + (bolumSec ? "" : " disabled") + '>Devam</button><button type="button" class="kd ikincil" data-is="atla">Şimdi değil</button></section>';
  }
  function planHtml(b) {
    var t = C.sinavlar(), l = b.filter(function (y) { return t[y] && C.gunNo(t[y]) >= C.bugun(); }).map(function (y) { return { d: y, t: t[y] }; });
    var ust = function (d) { return '<div class="nt-pu"><h2>Final planı</h2><button type="button" data-is="sinav">' + d + "</button></div>"; };
    if (!l.length) return '<section class="nt-plan">' + ust("Sınav günlerini gir") + "<p>Sınav günlerini yaz, bugün hangi üniteye çalışacağın burada çıksın.</p></section>";
    var p = C.plan(l, dizin), bg = C.bugun(), ilk = p.filter(function (x) { return x.gun === bg; })[0], sonra = p.filter(function (x) { return x.gun > bg; });
    var yakin = l.slice().sort(function (x, y) { return x.t < y.t ? -1 : 1; })[0], kalan = C.gunNo(yakin.t) - bg;
    var is = function (x) {
      var ad = x.tur === "unite" ? "Ünite " + x.no : x.tur === "cikmis" ? "Çıkmış sorular" : x.tur === "prova" ? "Provalar" : "Özet", u = icerik && icerik[x.d] && x.no && icerik[x.d][x.no];
      return '<li><button type="button" class="nt-tik" data-plan="' + x.id + '" aria-label="Bitti olarak işaretle">' + TIK + '</button><a href="ders.html?d=' + x.d + (x.no ? "#oku-" + x.no : "#" + x.tur) + '"><b data-ders>' + e(HEPSI[x.d].ad) + "</b><small><span>" + ad + "</span>" + (u && x.tur === "unite" ? ' · <span data-ceviri-yok>' + e(u[0]) + "</span>" : "") + "</small></a></li>";
    };
    var gun = function (n) { var g = new Date(n * 864e5); return g.getUTCDate() + " " + AYLAR[g.getUTCMonth()] + " " + GUNLER[g.getUTCDay()]; };
    return '<section class="nt-plan">' + ust("Sınav günleri") + '<p><span data-ders>' + e(HEPSI[yakin.d].ad) + "</span>: <b>" + (kalan ? kalan + " gün kaldı" : "Sınav bugün") + "</b></p>" +
      (ilk ? '<h3>Bugün</h3><ul>' + ilk.isler.map(is).join("") + "</ul>" : '<p class="nt-pt">Bugünün işi kalmadı.</p>') +
      (sonra.length ? '<details' + (acikGrup.plan ? " open" : "") + ' data-k="plan"><summary>Sonraki günler' + OK + "</summary>" + sonra.map(function (g) { return "<h3>" + gun(g.gun) + "</h3><ul>" + g.isler.map(is).join("") + "</ul>"; }).join("") + "</details>" : "") + "</section>";
  }
  function yanlisHtml() {
    var l = C.yanlislar().filter(function (x) { return HEPSI[x.d]; }); if (!l.length) return "";
    return '<h2 class="kg">Yanlış yaptığın sorular</h2><div class="kl">' + l.slice(0, 5).map(function (x) { return '<a class="kl-s" href="ders.html?d=' + x.d + '#yanlis"><span class="kl-or"><b data-ders>' + e(HEPSI[x.d].ad) + "</b></span><em>" + x.n + " yanlış</em>" + OK + "</a>"; }).join("") + "</div>";
  }
  function benimHtml() {
    var b = benim(), sorulsun = !bolumVar() && !oku("kc-nt-soruldu"), f = fav.map(function (x) { return x.d; }).filter(function (y) { return HEPSI[y] && b.indexOf(y) < 0; });
    var ders = b.length ? '<div class="nt-bas"><h2>Derslerin</h2><button type="button" data-is="duzenle">Düzenle</button></div><div class="kl">' + b.map(function (y) { return satir(y, { ilerle: 1 }); }).join("") + "</div>"
      : sorulsun ? "" : '<div class="kb"><h3>Henüz ders seçmedin</h3><p>Bu dönem aldığın dersleri seç, hepsi burada dursun.</p><button type="button" class="kd" data-is="duzenle">Derslerimi seç</button></div>';
    return devam() + (sorulsun ? kurulum() : "") + (b.length ? planHtml(b) : "") + ders + (f.length ? '<h2 class="kg">Favorilerin</h2><div class="kl">' + f.map(function (y) { return satir(y, { ilerle: 1 }); }).join("") + "</div>" : "") + yanlisHtml() + '<div id="nt-inen"></div>';
  }

  /* ---- Bütün dersler ---- */
  /* Başlığına dokununca açılan ders grubu: uzun sayfayı kaydırmadan istenen fakülteye gidilir */
  function katli(k, ad, l, ic) { return '<details class="nt-gr" id="nt-' + k + '" data-k="' + k + '"' + (acikGrup[k] ? " open" : "") + "><summary><span><b>" + ad + "</b><small>" + l.length + " ders</small></span>" + OK + "</summary>" + (ic || '<div class="nt-l">' + l.map(function (d) { return satir(yolu(d.link)); }).join("") + "</div>") + "</details>"; }
  function sinifSec() {
    var b = function (k, v, ad, s) { return '<button type="button" data-' + k + '="' + v + '" aria-pressed="' + s + '"' + (s ? ' class="aktif"' : "") + ">" + ad + "</button>"; };
    return '<div class="nt-sec"><div class="ks" role="group" aria-label="Sınıf">' + ["1", "2", "3", "4"].map(function (x) { return b("sinif", x, x + ". sınıf", x === sinif); }).join("") + '</div><div class="ks" role="group" aria-label="Dönem">' + b("donem", "1", "Güz", donem === "1") + b("donem", "2", "Bahar", donem === "2") + "</div></div>";
  }
  function hepsiHtml() {
    var l = ybsDonem(sinif, donem).filter(function (d) { return !ortakMi(d); });
    return '<div class="nt-grl">' + katli("ortak", "Ortak dersler", ORTAK) + katli("secmeli", "Seçmeli dersler", SECMELI) + katli("iibf", FAK.iibf, IIBF) +
      katli("ybs", "Yönetim Bilişim Sistemleri", YBS, '<div class="nt-ybs">' + sinifSec() + '</div><div class="nt-l">' + (l.length ? l.map(function (d) { return satir(yolu(d.link)); }).join("") : '<p class="nt-bosluk">Bu dönemin dersleri yakında eklenecek.</p>') + "</div>") +
      katli("muhendislik", FAK.muhendislik, MUH) + katli("saglik", FAK.saglik, SAGLIK) + '</div><a class="kd ikincil" href="dersler.html">Bütün konu özetleri</a>';
  }

  /* ---- Arama: ders, konu, hoca ve notun içi. Sonuç çıkmazsa en yakın yazılışlar denenir ---- */
  function uzaklik(a, b, en) {
    if (Math.abs(a.length - b.length) > en) return 9; var o = [], i, j, s, y; for (j = 0; j <= b.length; j++) o[j] = j;
    for (i = 1; i <= a.length; i++) { s = i - 1; o[0] = i; var az = i; for (j = 1; j <= b.length; j++) { y = o[j]; o[j] = Math.min(o[j] + 1, o[j - 1] + 1, s + (a[i - 1] === b[j - 1] ? 0 : 1)); s = y; if (o[j] < az) az = o[j]; } if (az > en) return 9; }
    return o[b.length];
  }
  function yakin(k) {
    if (k.length < 4) return k; var en = k.length < 7 ? 1 : 2, iyi = k, u = en + 1;
    /* Yarım yazılan kelime de bulunsun: sözcüğün aynı uzunluktaki başı da karşılaştırılır */
    for (var i = 0; i < sozluk.length && u > 1; i++) { var w = sozluk[i], tam = uzaklik(k, w, en), bas = w.length > k.length ? uzaklik(k, w.slice(0, k.length), en) : 9, z = Math.min(tam, bas); if (z < u) { u = z; iyi = tam === z ? w : w.slice(0, k.length); } }
    return iyi;
  }
  function sozlukKur() {
    var s = {}, ekle = function (t) { sade(t).split(/[^a-z0-9]+/).forEach(function (w) { if (w.length > 3) s[w] = 1; }); };
    /* Önce ders ve hoca adları, sonra konu adları, en son not içeriği: eşit uzaklıkta öndeki kazanır */
    Object.keys(HEPSI).forEach(function (y) { ekle(HEPSI[y].ad + " " + HEPSI[y].ara); }); if (icerik) { Object.keys(icerik).forEach(function (d) { for (var n in icerik[d]) ekle(icerik[d][n][0]); }); Object.keys(icerik).forEach(function (d) { for (var n in icerik[d]) icerik[d][n][1].split(" ").forEach(function (w) { if (w.length > 3) s[w] = 1; }); }); }
    sozluk = Object.keys(s);
  }
  function bul(k) {
    var uyar = function (m) { return k.every(function (x) { return m.indexOf(x) >= 0; }); }, r = { ders: [], konu: [], ic: [] };
    Object.keys(HEPSI).forEach(function (y) { if (uyar(sade(HEPSI[y].ad + " " + HEPSI[y].ara))) r.ders.push(y); });
    if (icerik) Object.keys(icerik).forEach(function (d) { if (!HEPSI[d]) return; for (var n in icerik[d]) { var u = icerik[d][n], ad = sade(u[0]); if (uyar(ad)) r.konu.push([d, n]); else if (r.ders.indexOf(d) < 0 && uyar(ad + " " + u[1])) r.ic.push([d, n]); } });
    r.n = r.ders.length + r.konu.length + r.ic.length; return r;
  }
  function sonuc(q) {
    var k = sade(q).split(/\s+/).filter(Boolean), r = bul(k), not = "";
    if (!r.n && icerik) { if (!sozluk) sozlukKur(); var y = k.map(yakin); if (y.join(" ") !== k.join(" ")) { r = bul(y); if (r.n) not = '<p class="nt-yakin" role="status"><span>Yazdığına en yakın sonuçlar</span>: <b data-ceviri-yok>' + e(y.join(" ")) + "</b></p>"; } }
    var unite = function (l) { return '<div class="kl">' + l.map(function (x) { return '<a class="kl-s" href="ders.html?d=' + x[0] + "#oku-" + x[1] + '"><span class="kl-or"><b data-ceviri-yok>' + e(icerik[x[0]][x[1]][0]) + "</b><small data-ders>" + e(HEPSI[x[0]].ad) + "</small></span>" + OK + "</a>"; }).join("") + "</div>"; };
    var h = (r.ders.length ? '<h2 class="kg">Dersler</h2><div class="kl">' + r.ders.map(function (y) { return satir(y, { yer: 1 }); }).join("") + "</div>" : "") +
      (r.konu.length ? '<h2 class="kg">Konular</h2>' + unite(r.konu.slice(0, 20)) : "") + (r.ic.length ? '<h2 class="kg">Notların içinde geçenler</h2>' + unite(r.ic.slice(0, 20)) : "");
    if (h) return not + h;
    if (!icerik && yukleniyor) return '<p class="nt-yakin" role="status">Notların içinde aranıyor…</p>';
    return '<div class="kb"><img class="kb-g" src="/gorseller/sayfa/bos.webp?v=1" alt="" loading="lazy"><h3>Sonuç bulunamadı</h3><p>Ders adını, hocayı ya da konuyu farklı yazmayı dene.</p><button type="button" class="kd ikincil" data-ni="istek" data-ders="' + e(q) + '">Not isteği gönder</button></div>';
  }
  function icerikYukle() {
    if (icerik || yukleniyor) return; yukleniyor = true;
    fetch("notlar/arama.json").then(function (r) { if (!r.ok) throw 0; return r.json(); }).then(function (j) { icerik = j; sozluk = null; }).catch(function () {}).then(function () { yukleniyor = false; if (ara.value.trim() || sekme === "benim") govde(); });
  }

  /* ---- Pencereler: ders seçimi ve sınav günleri ---- */
  var pen = null, eskiOdak = null;
  function penKapat() { if (!pen) return; pen.remove(); pen = null; document.body.style.overflow = ""; removeEventListener("keydown", tus, true); try { eskiOdak && eskiOdak.focus({ preventScroll: true }); } catch (x) {} }
  function tus(x) {
    if (x.key === "Escape") { x.preventDefault(); x.stopPropagation(); return penKapat(); } if (x.key !== "Tab") return;
    var l = pen.querySelectorAll("button,input"), i = [].indexOf.call(l, document.activeElement); if (i < 0 || (x.shiftKey ? i === 0 : i === l.length - 1)) { x.preventDefault(); l[x.shiftKey ? l.length - 1 : 0].focus(); }
  }
  function pencere(baslik, metin, ic, tamam) {
    penKapat(); eskiOdak = document.activeElement; pen = document.createElement("div"); pen.className = "sc-perde nt-pen";
    pen.innerHTML = '<form class="sc" role="dialog" aria-modal="true" aria-labelledby="nt-pb"><div class="sc-ust"><h3 id="nt-pb">' + baslik + '</h3><button type="button" class="sc-x" aria-label="Kapat">' + X + '</button></div><div class="nt-pi"><p>' + metin + "</p>" + ic + '</div><div class="nt-pa"><button type="submit" class="kd">Kaydet</button></div></form>';
    pen.addEventListener("click", function (x) { if (x.target === pen || x.target.closest(".sc-x")) penKapat(); });
    pen.querySelector("form").addEventListener("submit", function (x) { x.preventDefault(); var f = x.target; tamam(f); eskiOdak = null; penKapat(); govde(); });
    addEventListener("keydown", tus, true); document.body.appendChild(pen); document.body.style.overflow = "hidden"; pen.querySelector(".sc-x").focus({ preventScroll: true });
  }
  function dersSec() {
    var b = benim(), fk = ((window.KC_BOLUM_LISTESI || []).filter(function (x) { return x[1].indexOf(prof.birim) >= 0; })[0] || [""])[0];
    var once = /İktisadi/.test(fk) ? "iibf" : /Mühendislik|Teknoloji|Fen/.test(fk) ? "muhendislik" : /Sağlık|Tıp|Diş|Eczacılık|Veteriner/.test(fk) ? "saglik" : "";
    var g = [["iibf", FAK.iibf, IIBF], ["ybs", "Yönetim Bilişim Sistemleri", YBS], ["muhendislik", FAK.muhendislik, MUH], ["saglik", FAK.saglik, SAGLIK]], ilk = g.filter(function (x) { return x[0] === (prof.bolum === "ybs" ? "ybs" : once); });
    g = ilk.concat([["ortak", "Ortak dersler", ORTAK], ["secmeli", "Seçmeli dersler", SECMELI]], g.filter(function (x) { return ilk.indexOf(x) < 0; }));
    pencere("Derslerini seç", "Bu dönem aldıklarını işaretle, istediğin zaman değiştirirsin.", g.map(function (x) {
      return '<fieldset><legend>' + x[1] + "</legend>" + x[2].map(function (d) { var y = yolu(d.link); return '<label class="nt-o"><input type="checkbox" value="' + y + '"' + (b.indexOf(y) >= 0 ? " checked" : "") + "><span data-ders>" + e(d.ad) + "</span><i>" + TIK + "</i></label>"; }).join("") + "</fieldset>";
    }).join(""), function (f) { yazK("kc-derslerim", [].map.call(f.querySelectorAll("input:checked"), function (i) { return i.value; })); yazK("kc-nt-soruldu", 1); });
  }
  function sinavSec() {
    var t = C.sinavlar(), v = {}, b = benim(); if (window.KC_VIZE && KC_VIZE.sinavlar) KC_VIZE.sinavlar(prof).forEach(function (x) { v[x.d] = x.t; });
    pencere("Sınav günleri", "Bilmediğini boş bırak, sonra eklersin.", b.map(function (y) { return '<label class="nt-g"><span data-ders>' + e(HEPSI[y].ad) + '</span><input type="date" name="' + y + '" value="' + e(t[y] || v[y] || "") + '"></label>'; }).join(""), function (f) {
      var s = C.sinavlar(); [].forEach.call(f.querySelectorAll("input"), function (i) { if (/^\d{4}-\d\d-\d\d$/.test(i.value)) s[i.name] = i.value; else delete s[i.name]; }); C.sinavYaz(s); icerikYukle();
    });
  }
  window.KC_NOTLAR = { acik: function () { return !!pen; }, kapat: penKapat, ad: function (y) { return HEPSI[y] ? HEPSI[y].ad : ""; }, benim: function () { return benim().map(function (y) { return HEPSI[y].ad; }); } };

  var ara;
  function sekmeYaz() { [].forEach.call(kok.querySelectorAll("[data-sekme]"), function (b) { var s = b.dataset.sekme === sekme; b.classList.toggle("aktif", s); b.setAttribute("aria-pressed", s); }); }
  function govde() {
    var q = ara.value.trim(), g = document.getElementById("nt-g"), a = q.length > 1; kok.classList.toggle("araniyor", a);
    g.innerHTML = a ? sonuc(q) : (sekme === "benim" ? benimHtml() : hepsiHtml()) + (window.KC_NOTGONDER ? KC_NOTGONDER.kart() : "") + '<h2 class="kg">Eksik ya da yanlış mı var?</h2>' + (window.KC_NOTISTEK ? KC_NOTISTEK.satirlar() : "");
    if (!a && sekme === "benim") inenler();
  }
  /* İnternetsiz okumak için indirilen dersler (ders sayfasındaki "İnternetsiz oku" düğmesi) */
  function inenler() {
    if (!window.caches) return; caches.has("kc-indir-1").then(function (v) { return v ? caches.open("kc-indir-1").then(function (c) { return c.keys(); }) : []; }).then(function (l) {
      var d = {}; l.forEach(function (r) { var m = /\/notlar\/([a-z0-9\-\/]+)\/ders\.json$/.exec(new URL(r.url).pathname); if (m && HEPSI[m[1]]) d[m[1]] = 1; });
      var k = document.getElementById("nt-inen"), s = Object.keys(d); if (k) k.innerHTML = s.length ? '<h2 class="kg">Telefonuna indirdiklerin</h2><div class="kl">' + s.map(function (y) { return '<div class="nt-s"><a class="kl-s" href="' + e(HEPSI[y].link) + '"><span class="kl-or"><b data-ders>' + e(HEPSI[y].ad) + '</b><small>İnternetsiz açılır</small></span></a><button type="button" class="nt-fav nt-sil" data-sil="' + y + '" aria-label="İndirilen notu sil">' + X + "</button></div>"; }).join("") + "</div>" : "";
    }).catch(function () {});
  }
  function inenSil(y) { caches.open("kc-indir-1").then(function (c) { return c.keys().then(function (l) { return Promise.all(l.filter(function (r) { return new URL(r.url).pathname.indexOf("/notlar/" + y + "/") >= 0; }).map(function (r) { return c.delete(r); })); }); }).then(inenler); }

  kok.innerHTML = '<header class="kh kh-esya"><div class="kh-yazi"><small>Not, çıkmış soru, prova</small><h1>Ders notları</h1></div><picture><source media="(min-width:821px)" srcset="/gorseller/sayfa/notlar.webp?v=1" width="1000" height="597"><img src="/gorseller/sayfa/notlar-d.webp?v=1" alt="" loading="lazy" width="560" height="865"></picture></header>' +
    '<label class="nt-ara">' + ARA + '<input type="search" placeholder="Ders, konu ya da hoca ara" autocomplete="off" enterkeyhint="search"></label>' +
    '<div class="ks nt-yol" role="group" aria-label="Notlar"><button type="button" data-sekme="benim">Derslerim</button><button type="button" data-sekme="hepsi">Bütün dersler</button></div><div id="nt-g"></div>';
  ara = kok.querySelector("input"); var araZ = 0;
  ara.addEventListener("focus", icerikYukle); ara.addEventListener("input", function () { icerikYukle(); clearTimeout(araZ); araZ = setTimeout(govde, 90); });
  function sekmeAc(k) { sekme = k; yazK("kc-nt-sekme", k); ara.value = ""; sekmeYaz(); govde(); }
  var ISLER = {
    bolum: function () { KC_SECIM.ac({ baslik: "Bölümünü seç", ara: "Bölüm ara", ekle: true, secili: bolumSec, gruplar: (window.KC_BOLUM_LISTESI || []).map(function (f) { return { ad: f[0], ogeler: f[1].map(function (b) { return { d: b, ad: b }; }) }; }), sec: function (d) { bolumSec = d; if (+sinifSecili > sinifSay(d)) sinifSecili = "1"; govde(); } }); },
    kur: function () { if (!bolumSec) return; if (window.kcBolumYaz) kcBolumYaz(bolumSec, sinifSecili); prof = profil(); yazK("kc-nt-soruldu", 1); if (prof.bolum === "ybs") { sinif = prof.sinif; hafizaYaz("secilenSinif", sinif); } govde(); dersSec(); },
    atla: function () { yazK("kc-nt-soruldu", 1); sekmeAc("hepsi"); }, duzenle: dersSec, sinav: sinavSec
  };
  kok.addEventListener("click", function (x) {
    var b = x.target.closest("[data-sinif],[data-donem],[data-fav],[data-sekme],[data-is],[data-ks],[data-plan],[data-sil]"); if (!b) return; var v = b.dataset;
    if (v.sekme) return sekmeAc(v.sekme); if (v.is) return ISLER[v.is](); if (v.sil) return inenSil(v.sil);
    if (v.plan) { C.isaretle(v.plan); govde(); var ilk = kok.querySelector("[data-plan]"); if (ilk) ilk.focus({ preventScroll: true }); return; }
    if (v.ks) { sinifSecili = v.ks; govde(); kok.querySelector('[data-ks="' + sinifSecili + '"]').focus({ preventScroll: true }); return; }
    if (v.fav) {
      var y = v.fav, sec = '[data-fav="' + y + '"]', once = b.getBoundingClientRect().top;
      fav = favMi(y) ? fav.filter(function (f) { return f.d !== y; }) : [{ d: y, ad: v.ad }].concat(fav); yazK("kc-fav-ders", fav);
      var sira = [].indexOf.call(kok.querySelectorAll(sec), b), eski = kok.querySelectorAll(sec).length; govde();
      /* Favoriler listesi yukarıda büyüyüp küçülürken dokunulan satır yerinde kalsın */
      var l = kok.querySelectorAll(sec), yeni = l[Math.max(0, sira + l.length - eski)]; if (yeni) { scrollBy(0, yeni.getBoundingClientRect().top - once); yeni.focus({ preventScroll: true }); }
      return;
    }
    if (v.sinif) { sinif = v.sinif; hafizaYaz("secilenSinif", sinif); } else { donem = v.donem; hafizaYaz("secilenDonem", donem); }
    var s = v.sinif ? '[data-sinif="' + sinif + '"]' : '[data-donem="' + donem + '"]'; govde(); kok.querySelector(s).focus({ preventScroll: true });
  });
  kok.addEventListener("toggle", function (x) { var k = x.target.dataset && x.target.dataset.k; if (k) acikGrup[k] = x.target.open; }, true);
  /* Adres çubuğundaki #ortak, #secmeli ve #ybs-2 bağlantıları (ana.js adresiAc) */
  window.kcNotlar = function (k, s) {
    if (s) { sinif = String(s); hafizaYaz("secilenSinif", sinif); } ara.value = ""; sekme = "hepsi"; acikGrup[k] = 1; sekmeYaz(); govde();
    /* Başlık üst çubuğun altında kalmasın; sayfa hâlâ yükleniyorsa yükleme bitince bir kez daha gidilir */
    var git = function () { var h = document.getElementById("nt-" + k); if (h) { h.style.scrollMarginTop = "84px"; h.scrollIntoView({ block: "start" }); } };
    setTimeout(git, 60); if (document.readyState !== "complete") window.addEventListener("load", function () { setTimeout(git, 60); }, { once: true });
  };
  sekmeYaz(); govde();
  /* Bölüm Ayarlar'dan değişince ve ders sayfasından geri dönünce liste tazelenir */
  var sayfa = document.getElementById("notlar"), gor = sayfa.classList.contains("aktif");
  new MutationObserver(function () { var a = sayfa.classList.contains("aktif"); if (a && !gor) { prof = profil(); govde(); if (sekme === "benim" && Object.keys(C.sinavlar()).length) icerikYukle(); } gor = a; }).observe(sayfa, { attributes: true, attributeFilter: ["class"] });
  addEventListener("pageshow", function (x) { if (x.persisted) { fav = oku("kc-fav-ders") || []; govde(); } });
  if (gor && Object.keys(C.sinavlar()).length) icerikYukle();
  fetch("notlar/dizin.json").then(function (r) { return r.ok ? r.json() : {}; }).then(function (j) { dizin = j; govde(); }).catch(function () {});
  if (typeof notIstek !== "undefined" && notIstek) kcNotlar(notIstek[0], notIstek[1]);
})();
