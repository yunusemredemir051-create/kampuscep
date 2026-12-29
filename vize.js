/* =====================================================================
   KampüsCepte · SINAV PROGRAMI (şu an: YBS 2026–2027 güz finalleri)
   Kaynak: İİBF YBS Bölümü 2026-2027 Güz Yarıyılı Final Programı

   Güncellemek için TUR, YIL, DONEM, BITIS ve VIZE listesini değiştir (vize ile final aynı kartı kullanır):
   { t: "GG.AA", s: "SS:DD–SS:DD", kod: "", ad: "", hoca: "", link: "ders.html?d=..." }
   link: o dersin not sayfası varsa yaz, yoksa "" bırak.

   Ana sayfada, Ayarlar'daki bölüm ve sınıfa göre gösterilir (program.js).
   Yeni bölüm: VIZE'ye { anahtar: { 1: [...], 2: [...] } } ekle (anahtar = profil bölüm kodu, ör. "adli").
   Bölüm/sınıf için program yoksa ana sayfada hiçbir şey görünmez.
   ===================================================================== */
(function () {
  var TUR = "final";                           /* "vize" ya da "final": karttaki yazılar buna göre değişir */
  var YIL = 2027;
  var DONEM = "Güz 2026–2027";
  var SALON = "Çevre Derslik 3 / Sosyal Hizmetler Amfi 2";
  var BITIS = "2027-01-14";                    /* bu tarihten sonra kart gizlenir */
  var VIZE = {
   ybs: {
    1: [
      { t: "04.01", s: "10:00–11:00", kod: "YBS1107", ad: "Algoritma ve Programlamaya Giriş", hoca: "Doç. Dr. Mesut Toğaçar", link: "ders.html?d=ybs/1/algoritma" },
      { t: "05.01", s: "13:00–13:30", kod: "YDİ107", ad: "İngilizce I", hoca: "", link: "ders.html?d=ortak/ingilizce-1" },
      { t: "05.01", s: "13:40–14:10", kod: "TRD109", ad: "Türk Dili I", hoca: "", link: "ders.html?d=ortak/turk-dili-1", not: "TRD109 / TRD209" },
      { t: "06.01", s: "13:00–14:00", kod: "YBS1109", ad: "İşletme Matematiği", hoca: "Öğr. Gör. Tuba Şekerci", link: "" },
      { t: "07.01", s: "13:00–14:00", kod: "YBS1111", ad: "Muhasebe I", hoca: "Doç. Dr. Meltem Gül", link: "" },
      { t: "08.01", s: "10:00–10:45", kod: "YBS1105", ad: "Bilişim Sistemleri ve Teknolojilerine Giriş", hoca: "Dr. Öğr. Üyesi Yeşim Ülgen Sönmez", link: "ders.html?d=ybs/1/bilisim-sistemleri" },
      { t: "11.01", s: "10:00–11:00", kod: "İKT1101", ad: "Mikro İktisat", hoca: "Doç. Dr. Yunus Gülcü", link: "ders.html?d=ybs/1/mikro-iktisat" },
      { t: "13.01", s: "14:00–15:00", kod: "YBS1103", ad: "İşletme Yönetimi", hoca: "Doç. Dr. Cem Ayden", link: "" }
    ],
    2: [
      { t: "04.01", s: "11:15–11:45", kod: "YBS2111", ad: "Bilgisayar Donanımı ve Sistem Yazılımı", hoca: "Doç. Dr. Mesut Toğaçar", link: "", not: "YBS207 / YBS2111" },
      { t: "05.01", s: "14:20–14:50", kod: "AİT101", ad: "Atatürk İlkeleri ve İnkılap Tarihi I", hoca: "", link: "ders.html?d=ortak/inkilap-tarihi-1", not: "AİT101 / AİT209" },
      { t: "06.01", s: "10:00–11:00", kod: "YBS2103", ad: "İstatistik", hoca: "Dr. Öğr. Üyesi Yunus Emre Gür", link: "ders.html?d=ybs/2/istatistik" },
      { t: "07.01", s: "10:00–10:30", kod: "YBS2107", ad: "Pazarlama İlkeleri", hoca: "Dr. Öğr. Üyesi Yunus Emre Gür", link: "ders.html?d=ybs/2/pazarlama-ilkeleri" },
      { t: "08.01", s: "11:00–12:00", kod: "YBS2105", ad: "Web Tabanlı Uygulama Geliştirme", hoca: "Dr. Öğr. Üyesi Yeşim Ülgen Sönmez", link: "ders.html?d=ybs/2/web-tabanli-uygulamalar" },
      { t: "08.01", s: "15:00–16:00", kod: "SSD2101", ad: "Fotoğrafçılık", hoca: "Doç. Dr. Cem Ayden", link: "", not: "Seçmeli" },
      { t: "11.01", s: "11:00–12:00", kod: "YBS2101", ad: "Finansal Yönetim I", hoca: "Dr. Öğr. Üyesi Emre Bulut", link: "ders.html?d=ybs/2/finansal-yonetim" },
      { t: "11.01", s: "14:00–14:30", kod: "YBS2113", ad: "Sosyal Medya Analizi", hoca: "Doç. Dr. Seda Özer Şanal", link: "ders.html?d=ybs/2/sosyal-medya-analizi" },
      { t: "12.01", s: "10:00–10:45", kod: "YBS2115", ad: "Grafik Tasarımı ve Animasyon", hoca: "Dr. Öğr. Üyesi Abdullah Şener", link: "ders.html?d=ybs/2/grafik-tasarimi-ve-animasyon" },
      { t: "13.01", s: "11:00–12:00", kod: "YBS2109", ad: "Nesne Tabanlı Programlama II", hoca: "Doç. Dr. Mesut Toğaçar", link: "ders.html?d=ybs/2/nesne-tabanli-programlama-2" }
    ],
    3: [
      { t: "04.01", s: "14:15–15:15", kod: "YBS309", ad: "Yöneylem Araştırması", hoca: "Dr. Öğr. Üyesi Engin Yalçın", link: "" },
      { t: "05.01", s: "11:00–11:45", kod: "YBS307", ad: "Bilişim Hukuku", hoca: "Öğr. Gör. Murat Bal", link: "" },
      { t: "06.01", s: "11:00–12:00", kod: "YBS303", ad: "Veri Madenciliği", hoca: "Dr. Öğr. Üyesi Yunus Emre Gür", link: "" },
      { t: "07.01", s: "14:15–15:00", kod: "YBS311", ad: "Proje Yönetimi", hoca: "Doç. Dr. Seda Özer Şanal", link: "" },
      { t: "08.01", s: "13:00–14:00", kod: "YBS305", ad: "Veri Tabanı Sistemleri", hoca: "Dr. Öğr. Üyesi Yeşim Ülgen Sönmez", link: "" },
      { t: "12.01", s: "11:00–11:45", kod: "YBS301", ad: "Sistem Analizi ve Tasarımı", hoca: "Dr. Öğr. Üyesi Abdullah Şener", link: "" }
    ],
    4: [
      { t: "04.01", s: "13:00–14:00", kod: "YBS419", ad: "Teknolojik Liderlik ve Motivasyon", hoca: "Dr. Öğr. Üyesi Hatice Gökçe Demirel", link: "" },
      { t: "05.01", s: "10:00–10:45", kod: "YBS411", ad: "Girişimcilik", hoca: "Öğr. Gör. Naim Aslanmirza", link: "" },
      { t: "06.01", s: "14:15–15:15", kod: "YBS415", ad: "Bilgi Sistemleri Güvenliği ve Risk Yönetimi", hoca: "Dr. Öğr. Üyesi Yunus Emre Gür", link: "" },
      { t: "07.01", s: "10:45–11:45", kod: "YBS403", ad: "Müşteri İlişkileri Yönetimi", hoca: "Prof. Dr. Atilla Yücel", link: "" },
      { t: "11.01", s: "13:00–13:30", kod: "YBS417", ad: "Bilişim Toplumu ve E-Devlet", hoca: "Doç. Dr. Seda Özer Şanal", link: "" },
      { t: "12.01", s: "13:00–14:00", kod: "YBS421", ad: "Yapay Zekâ", hoca: "Dr. Öğr. Üyesi Abdullah Şener", link: "" },
      { t: "13.01", s: "10:00–11:00", kod: "YBS405", ad: "İşletmeler için Karar Destek Sistemleri", hoca: "Dr. Öğr. Üyesi Engin Yalçın", link: "" },
      { t: "13.01", s: "13:00–13:30", kod: "YBS409", ad: "Stratejik Yönetim", hoca: "Doç. Dr. Cem Ayden", link: "" }
    ]
   }
  };

  var YAZI = {
    vize: { sira: "Sıradaki vize", program: "Vize programı", cogul: "vizeleri", bitti: "Bu sınıfın tüm vizeleri tamamlandı, kolay gelsin" },
    final: { sira: "Sıradaki final", program: "Final programı", cogul: "finalleri", bitti: "Bu sınıfın tüm finalleri tamamlandı, iyi tatiller" }
  }[TUR];

  var AY = ["Oca", "Şub", "Mar", "Nis", "May", "Haz", "Tem", "Ağu", "Eyl", "Eki", "Kas", "Ara"];
  var AY_UZUN = ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"];
  var GUN = ["Pazar", "Pazartesi", "Salı", "Çarşamba", "Perşembe", "Cuma", "Cumartesi"];
  var GUN_K = ["Paz", "Pzt", "Sal", "Çar", "Per", "Cum", "Cmt"];

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function zaman(v, hangi) {
    var g = v.t.split("."), m = v.s.split("–")[hangi === "bit" ? 1 : 0].split(":");
    return new Date(YIL, +g[1] - 1, +g[0], +m[0], +m[1]);
  }
  /* Her kaydı zenginleştir: başlangıç/bitiş tarihleri, sınıf */
  Object.keys(VIZE).forEach(function (b) {
    Object.keys(VIZE[b]).forEach(function (s) {
      VIZE[b][s].forEach(function (v) { v.sinif = +s; v.bas = zaman(v, "bas"); v.bit = zaman(v, "bit"); });
    });
  });

  function gunFarki(a, b) {
    var x = new Date(a); x.setHours(0, 0, 0, 0); var y = new Date(b); y.setHours(0, 0, 0, 0);
    return Math.round((y - x) / 864e5);
  }
  function durum(v, simdi) {
    simdi = simdi || new Date();
    if (simdi >= v.bit) return { k: "bitti", y: "Tamamlandı" };
    if (simdi >= v.bas) return { k: "simdi", y: "Şu an sürüyor" };
    var f = gunFarki(simdi, v.bas);
    if (f === 0) {
      var dk = Math.round((v.bas - simdi) / 6e4);
      return { k: "bugun", y: dk < 60 ? dk + " dk sonra" : "Bugün " + v.s.split("–")[0] };
    }
    if (f === 1) return { k: "yarin", y: "Yarın " + v.s.split("–")[0] };
    return { k: "ileri", y: f + " gün kaldı" };
  }
  function tarihYazi(v, uzun) {
    return v.bas.getDate() + " " + (uzun ? AY_UZUN : AY)[v.bas.getMonth()] + " " + (uzun ? GUN : GUN_K)[v.bas.getDay()];
  }
  function gorunsunMu() {
    var b = BITIS.split("-"); return new Date() < new Date(+b[0], +b[1] - 1, +b[2]);
  }

  /* ---------------------------- Görünüm ---------------------------- */
  var st = document.createElement("style");
  st.textContent =
    ".vz{position:relative;overflow:hidden;border-radius:var(--r-3);padding:20px 18px 14px;margin:14px 0 0;isolation:isolate}" +
    ".vz::before{content:'';position:absolute;right:-80px;top:-100px;width:260px;height:260px;border-radius:50%;background:none;z-index:-1;pointer-events:none}" +
    ".vz::after{content:'';position:absolute;left:-60px;bottom:-110px;width:240px;height:240px;border-radius:50%;background:none;z-index:-1;pointer-events:none}" +
    ".vz-et{display:inline-flex;align-items:center;gap:6px;padding:5px 11px 5px 8px;border-radius:var(--r-hap);background:var(--pembe-acik);color:var(--pembe);font-size:11.5px;font-weight:700;}.vz-et svg{width:14px;height:14px}" +
    ".vz h2{margin:10px 0 2px;font-size:24px;line-height:1.12;letter-spacing:-.8px;font-weight:700}.vz .vz-alt{color:var(--soluk);font-size:13px;font-weight:600;line-height:1.45}" +
    ".vz-sira{display:flex;align-items:center;gap:14px;margin:16px 0 6px;padding:14px 16px;border-radius:var(--r-3);color:#fff;background:var(--pembe);box-shadow:var(--golge);text-decoration:none}" +
    ".vz-sira .vz-say{flex:none;text-align:center;min-width:56px;padding:6px 4px;border-radius:var(--r-2);background:rgba(255,255,255,.18);border:1px solid rgba(255,255,255,.26)}" +
    ".vz-sira .vz-say b{display:block;font-size:24px;line-height:1.05;letter-spacing:-.8px}.vz-sira .vz-say small{font-size:10.5px;font-weight:700;opacity:.9}" +
    ".vz-sira>div:last-child{min-width:0}.vz-sira small.u{display:block;font-size:11px;font-weight:700;opacity:.85}.vz-sira strong{display:block;font-size:16px;line-height:1.25;letter-spacing:-.3px;margin:2px 0}.vz-sira span.z{font-size:12.5px;font-weight:600;opacity:.9}" +
    ".vz-satir{display:flex;gap:13px;align-items:center;padding:12px 2px;border-top:1px solid color-mix(in srgb,var(--yazi) 7%,transparent);color:inherit;text-decoration:none;position:relative}" +
    ".vz-sira+.vz-satir,.vz-liste>.vz-satir:first-child{border-top:0}" +
    ".vz-tarih{flex:none;width:54px;padding:7px 0 6px;border-radius:var(--r-2);text-align:center;background:var(--mavi-acik);color:var(--mavi);line-height:1.1}" +
    ".vz-tarih b{display:block;font-size:20px;letter-spacing:-.6px}.vz-tarih small{display:block;font-size:10.5px;font-weight:700;margin-top:2px}" +
    ".vz-orta{flex:1;min-width:0}.vz-orta b{display:block;font-size:15px;line-height:1.3;letter-spacing:-.2px}.vz-orta small{display:block;color:var(--soluk);font-size:12.5px;margin-top:3px;line-height:1.4}" +
    ".vz-orta .vz-saat{font-weight:700;color:var(--yazi)}" +
    ".vz-cip{flex:none;font-size:11px;font-weight:700;padding:5px 9px;border-radius:var(--r-hap);background:color-mix(in srgb,var(--yazi) 6%,transparent);color:var(--soluk);white-space:nowrap}" +
    ".vz-cip.bugun,.vz-cip.simdi{background:var(--pembe);color:#fff;box-shadow:var(--golge)}.vz-cip.yarin{background:var(--pembe-acik);color:var(--pembe)}" +
    ".vz-cip.not{background:var(--yesil-acik);color:#0c6e4b}" +
    ".vz-satir.bitti{opacity:.5}.vz-satir.bitti .vz-tarih{background:color-mix(in srgb,var(--yazi) 6%,transparent);color:var(--soluk)}.vz-satir.bitti .vz-orta b{text-decoration:line-through;text-decoration-thickness:1.5px}" +
    ".vz-satir.bugun .vz-tarih,.vz-satir.simdi .vz-tarih{background:var(--pembe);color:#fff}" +
    "a.vz-satir:active{transform:scale(.99)}" +
    ".vz-hepsi summary{display:flex;align-items:center;justify-content:center;min-height:46px;border-top:1px solid var(--cizgi);color:var(--mavi);font:700 15px/1.2 var(--font);cursor:pointer;list-style:none}.vz-hepsi summary::-webkit-details-marker{display:none}" +
    ".vz-salon{display:flex;gap:9px;align-items:flex-start;margin-top:8px;padding:11px 13px;border-radius:var(--r-2);background:color-mix(in srgb,var(--yazi) 4%,transparent);font-size:12.5px;font-weight:600;color:var(--soluk);line-height:1.45}.vz-salon svg{flex:none;width:16px;height:16px;margin-top:1px;color:var(--mavi)}.vz-salon b{color:var(--yazi)}" +
    "html[data-tema=koyu] .vz-satir{border-color:rgba(255,255,255,.08)}html[data-tema=koyu] .vz-cip{background:rgba(255,255,255,.08)}html[data-tema=koyu] .vz-cip.not{background:rgba(74,222,160,.14);color:#7ee2b8}html[data-tema=koyu] .vz-sira,html[data-tema=koyu] .vz-cip.bugun,html[data-tema=koyu] .vz-cip.simdi,html[data-tema=koyu] .vz-satir.bugun .vz-tarih,html[data-tema=koyu] .vz-satir.simdi .vz-tarih{background:#b5315a}html[data-tema=koyu] .vz-salon{background:rgba(255,255,255,.06)}html[data-tema=koyu] .vz-satir.bitti .vz-tarih{background:rgba(255,255,255,.07)}";
  document.head.appendChild(st);

  var IK_TAKVIM = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4.5" width="18" height="16.5" rx="3"/><path d="M3 9.5h18M8 2.5v4M16 2.5v4M8.5 14l2 2 4-4"/></svg>';
  var IK_KONUM = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>';

  function satir(v, simdi) {
    var d = durum(v, simdi);
    var cip = d.k === "ileri" ? (v.link ? ["not", "Notlar ›"] : ["", d.y]) : d.k === "bitti" ? ["", "Bitti"] : [d.k, d.y];
    var alt = '<span class="vz-saat">' + v.s + "</span>" + (v.hoca ? " · <span data-ceviri-yok>" + esc(v.hoca) + "</span>" : "") + (v.not ? " · <span" + (/\d/.test(v.not) ? " data-ceviri-yok" : "") + ">" + esc(v.not) + "</span>" : "") +
      (d.k === "ileri" && v.link ? " · <span>" + d.y + "</span>" : "");
    var ic = '<div class="vz-tarih"><b>' + v.bas.getDate() + "</b><small>" + GUN_K[v.bas.getDay()] + "</small></div>" +
      '<div class="vz-orta"><b>' + esc(v.ad) + "</b><small>" + alt + "</small></div>" +
      '<span class="vz-cip ' + cip[0] + '">' + cip[1] + "</span>";
    return v.link ? '<a class="vz-satir ' + d.k + '" href="' + v.link + '">' + ic + "</a>" : '<div class="vz-satir ' + d.k + '">' + ic + "</div>";
  }

  function govde(liste) {
    var simdi = new Date();
    var sira = liste.filter(function (v) { return simdi < v.bit; })[0];
    var h = "";
    if (sira) {
      var d = durum(sira, simdi), f = gunFarki(simdi, sira.bas);
      var say = d.k === "simdi" ? "<b>●</b><small>Şimdi</small>" : f <= 0 ? ((sira.bas - simdi) < 36e5 ? "<b>" + Math.max(1, Math.round((sira.bas - simdi) / 6e4)) + "</b><small>dk</small>" : "<b>" + Math.round((sira.bas - simdi) / 36e5) + "</b><small>saat</small>") : "<b>" + f + "</b><small>gün</small>";
      var ic = '<div class="vz-say">' + say + "</div><div><small class=\"u\">" + (d.k === "simdi" ? "Sınav sürüyor" : YAZI.sira) + "</small><strong>" + esc(sira.ad) + '</strong><span class="z">' + tarihYazi(sira, true) + " · " + sira.s + "</span></div>";
      h += sira.link ? '<a class="vz-sira" href="' + sira.link + '">' + ic + "</a>" : '<div class="vz-sira">' + ic + "</div>";
    }
    /* Uzun listede önce sıradaki üç sınav; bütün liste dokununca açılır */
    var yaz = function (l) { return '<div class="vz-liste">' + l.map(function (v) { return satir(v, simdi); }).join("") + "</div>"; }, kalan = liste.filter(function (v) { return v !== sira && simdi < v.bit; });
    h += liste.length > 5 ? yaz(kalan.slice(0, 3)) + '<details class="vz-hepsi"><summary>Bütün sınavlar</summary>' + yaz(liste) + "</details>" : yaz(liste);
    h += '<div class="vz-salon">' + IK_KONUM + "<div>Tüm sınavlar <b>" + SALON + "</b> salonlarında. Gözetmen ve salon değişikliklerini bölüm panosundan da kontrol et.</div></div>";
    return h;
  }
  function aralik(l) {
    var a = l[0].bas, b = l[l.length - 1].bas, ay = AY_UZUN[a.getMonth()];
    return a.getDate() + (a.getMonth() === b.getMonth() ? "–" : " " + ay + " – ") + b.getDate() + " " + AY_UZUN[b.getMonth()];
  }
  function baslik(liste, ad) {
    var kalan = liste.filter(function (v) { return new Date() < v.bit; }).length;
    return '<span class="vz-et">' + IK_TAKVIM + DONEM + " · " + YAZI.program + "</span>" +
      "<h2>" + ad + " " + YAZI.cogul + "</h2>" +
      '<div class="vz-alt">' + (kalan ? "<span>" + liste.length + " sınav</span> · <span>" + (kalan === liste.length ? aralik(liste) : kalan + " sınav kaldı") + "</span>" : YAZI.bitti) + "</div>";
  }

  /* Bölüm ve sınıfa göre liste; eklenmemişse null */
  function listeBul(p) {
    if (!p || !VIZE[p.bolum]) return null;
    var l = VIZE[p.bolum][String(p.sinif)];
    return l && l.length ? l : null;
  }
  var BOLUM_AD = { ybs: "YBS" };

  window.KC_VIZE = {
    veri: VIZE,
    /* Notlar sayfasındaki final planı: ders notu olan sınavların günleri */
    sinavlar: function (p) { return (gorunsunMu() && listeBul(p) || []).map(function (v) { var m = /\?d=([a-z0-9\-\/]+)/.exec(v.link || ""), t = v.t.split("."); return m && { d: m[1], t: YIL + "-" + t[1] + "-" + t[0] }; }).filter(Boolean); },
    /* p: akademikProfil() → { bolum: "ybs", sinif: "2" }. Program yoksa "" döner, hiçbir şey görünmez. */
    kart: function (p) {
      var liste = listeBul(p);
      if (!liste || !gorunsunMu()) return "";
      return '<section class="vz cam">' + baslik(liste, (BOLUM_AD[p.bolum] || "") + " " + p.sinif + ". sınıf") + govde(liste) + "</section>";
    }
  };
})();
