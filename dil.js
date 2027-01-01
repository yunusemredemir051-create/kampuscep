/* KampüsCepte — Çok dilli arayüz (Türkçe, English, Kurdî/Kurmancî, العربية).

   Nasıl çalışır: Sayfadaki Türkçe metinler "kaynak"tır. Dil değişince sayfadaki TÜM metin düğümleri
   (ve placeholder / title / aria-label özellikleri) bu dosyadaki sözlük ve kalıplarla anında çevrilir;
   sayfa yeniden yüklenmez. Sonradan eklenen metinler (sayaçlar, menü, yorum kutusu...) de otomatik çevrilir.
   Sözlükte olmayan metinler (yemek adları, ders adları, kullanıcı yorumları...) olduğu gibi Türkçe kalır.

   Yeni bir metin eklemek için dil-ek.js'e satır ekle ve `node tasarim/dil/uret.mjs` çalıştır.
   Türkçe kullanan hiçbir sözlük indirmez; başka dil seçilince yalnızca o dilin dosyası iner (dil/en.js gibi).
   Sayı/tarih içeren metinler için KALIPLAR'a bak. */
(function () {
  "use strict";

  /* ------------------------------------------------------------------ sözlük */
  /* Not: "Açık" yalnızca bölüm kartında (kullanıma açık) çıplak yazılır; tema düğmeleri emojilidir ("☀️ Açık"). */

  const AY = {
    tr: ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"],
    en: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
    ku: ["Çile", "Sibat", "Adar", "Nîsan", "Gulan", "Hezîran", "Tîrmeh", "Tebax", "Îlon", "Cotmeh", "Mijdar", "Kanûn"],
    ar: ["يناير", "فبراير", "مارس", "أبريل", "مايو", "يونيو", "يوليو", "أغسطس", "سبتمبر", "أكتوبر", "نوفمبر", "ديسمبر"]
  };
  const GUN = {
    tr: ["Pazartesi", "Salı", "Çarşamba", "Perşembe", "Cuma", "Cumartesi", "Pazar"],
    en: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
    ku: ["Duşem", "Sêşem", "Çarşem", "Pêncşem", "În", "Şemî", "Yekşem"],
    ar: ["الاثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت", "الأحد"]
  };
  const VE = { en: "and", ku: "û", ar: "و" };

  /* yurt adları (Arapça için okunuşları) */
  const YURT_AD = {
    "Ahmet Kabaklı": "أحمد كاباكلي", "Elazığ Fırat": "فرات إيلازيغ", "Fırat": "الفرات",
    "Ömer Bilginoğlu": "عمر بيلغينأوغلو", "Fethi Sekin": "فتحي سكين", "Harput": "هاربوت",
    "İzzetpaşa": "عزت باشا", "Sare Ana": "سارة آنا"
  };


  /* ------------------------------------------------------------------ yardımcılar */
  const DILLER = ["tr", "en", "ku", "ar"];
  const IDX = { en: 1, ku: 2, ar: 3 };
  const SOZ = { en: new Map(), ku: new Map(), ar: new Map() };   /* Türkçe → o dildeki karşılığı; dili seçilince dolar */

  const HARF = "A-Za-zÇĞİÖŞÜçğıöşüÂâÎîÛû";
  const AY_RE = new RegExp("(^|[^" + HARF + "])(" + AY.tr.join("|") + ")(?![" + HARF + "])", "g");
  const GUN_RE = new RegExp("(^|[^" + HARF + "])(" + GUN.tr.join("|") + ")(?![" + HARF + "])", "g");
  const TARIH_VAR = new RegExp("(^|[^" + HARF + "])(" + AY.tr.concat(GUN.tr).join("|") + ")(?![" + HARF + "])");

  function gunKelime(n, d) {
    if (d === "en") return n === 1 ? "day" : "days";
    if (d === "ku") return "roj";
    if (n === 1) return "يوم";
    if (n === 2) return "يومان";
    if (n >= 3 && n <= 10) return "أيام";
    return "يومًا";
  }
  function sayi(s, d) { return d === "ku" ? String(s) : String(s).replace(",", "."); }
  function tarihKelime(s, d) {
    return s.replace(AY_RE, function (_, p, a) { return p + AY[d][AY.tr.indexOf(a)]; })
            .replace(GUN_RE, function (_, p, g) { return p + GUN[d][GUN.tr.indexOf(g)]; });
  }
  function yurtAdi(ad, d) {
    if (d === "ar") return YURT_AD[ad] || ad;
    return ad;
  }

  /* ------------------------------------------------------------------ kalıplar (sayı / tarih içeren metinler)
     [düzenli ifade, fonksiyon(m, d, c)]  —  c = çeviri fonksiyonu (iç içe parça çevirmek için) */
  const KALIPLAR = [
    [/^(Sınava|Tatile) (\d+) gün$/, function (m, d) {
      const n = +m[2], sinav = m[1] === "Sınava";
      return d === "en" ? n + " " + gunKelime(n, d) + " to " + (sinav ? "exams" : "holiday")
           : d === "ku" ? (sinav ? "Heta azmûnê " : "Heta betlaneyê ") + n + " roj"
           : (sinav ? "للامتحان " : "للعطلة ") + n + " " + gunKelime(n, d);
    }],
    [/^(\d+) gün kaldı$/, function (m, d) {
      const n = +m[1];
      return d === "en" ? n + " " + gunKelime(n, d) + " left" : d === "ku" ? n + " roj mane" : "باقٍ " + n + " " + gunKelime(n, d);
    }],
    [/^Cumhuriyetimizin (\d+)\. yılı kutlu olsun\.$/, function (m, d) {
      return d === "en" ? "Happy " + m[1] + "th anniversary of our Republic." : d === "ku" ? "Salvegera " + m[1] + "an a Komara me pîroz be." : "كل عام والذكرى " + m[1] + " لجمهوريتنا بخير.";
    }],
    [/^(YBS|Tıp|Adli Bilişim) (\d)\. sınıf · haftalık ders programı$/, function (m, d, c) {
      const b = c(m[1]);
      return d === "en" ? b + " Year " + m[2] + " · weekly class schedule" : d === "ku" ? "Bernameya dersên hefteyî · " + b + " polê " + m[2] + "an" : "الجدول الأسبوعي للدروس · " + b + " الصف " + m[2];
    }],
    [/^(YBS|Tıp|Adli Bilişim) (\d)\. sınıf$/, function (m, d, c) {
      const b = c(m[1]);
      return d === "en" ? b + " · Year " + m[2] : d === "ku" ? b + " · polê " + m[2] + "an" : b + " · الصف " + m[2];
    }],
    [/^(\d)\. öğretim$/, function (m, d) { return d === "en" ? (m[1] === "1" ? "Day program" : "Evening program") : d === "ku" ? "Ferma " + m[1] + "an" : (m[1] === "1" ? "الدوام الأول" : "الدوام الثاني"); }],
    [/^Şube (\d)$/, function (m, d) { return d === "en" ? "Section " + m[1] : d === "ku" ? "Şaxa " + m[1] : "الشعبة " + m[1]; }],
    [/^(Pazartesi|Salı|Çarşamba|Perşembe|Cuma) günü ders yok\.$/, function (m, d, c) {
      const g = tarihKelime(m[1], d);
      return d === "en" ? "No classes on " + g + "." : d === "ku" ? "Roja " + g + "ê ders tune." : "لا دروس يوم " + g + ".";
    }],
    [/^(Dr\. Öğr\. Üyesi|Doç\. Dr\.|Prof\. Dr\.|Öğr\. Gör\.|Arş\. Gör\.) ((?:(?! · ).)+)$/, function (m, d) {
      const T = { "Dr. Öğr. Üyesi": ["Asst. Prof. Dr.", "Dr. Alîkar", "أ.م.د."], "Doç. Dr.": ["Assoc. Prof. Dr.", "Doç. Dr.", "أ.مشارك د."], "Prof. Dr.": ["Prof. Dr.", "Prof. Dr.", "أ.د."], "Öğr. Gör.": ["Lecturer", "Mamoste", "محاضر"], "Arş. Gör.": ["Research Asst.", "Lêkolîner", "باحث مساعد"] };
      return T[m[1]][IDX[d] - 1] + " " + m[2];
    }],
    [/^(Kimya|Çevre|Sosyal Hizmetler|Çalışma Ekonomisi) (Amfi|Derslik) (\d+)$/, function (m, d) {
      const B = { "Kimya": ["Chemistry", "Kîmya", "الكيمياء"], "Çevre": ["Environmental", "Jîngeh", "البيئة"], "Sosyal Hizmetler": ["Social Services", "Karûbarên Civakî", "الخدمات الاجتماعية"], "Çalışma Ekonomisi": ["Labour Economics", "Aboriya Xebatê", "اقتصاد العمل"] };
      const amfi = m[2] === "Amfi", b = B[m[1]][IDX[d] - 1];
      return d === "en" ? b + (amfi ? " Amphitheater " : " Classroom ") + m[3] : d === "ku" ? b + (amfi ? " Amfî " : " Dersxane ") + m[3] : (amfi ? "مدرج " : "قاعة ") + b + " " + m[3];
    }],
    [/^(\d+) gün$/, function (m, d) { const n = +m[1]; return n + " " + gunKelime(n, d); }],
    [/^([\d]+,[\d]+) gün$/, function (m, d) { return sayi(m[1], d) + " " + (d === "ar" ? "أيام" : d === "ku" ? "roj" : "days"); }],
    [/^(\d+)\. hafta$/, function (m, d) { return d === "en" ? "Week " + m[1] : d === "ku" ? "Hefteya " + m[1] + "." : "الأسبوع " + m[1]; }],
    [/^Derslerin bitmesine (\d+) gün var$/, function (m, d) {
      const n = +m[1];
      return d === "en" ? n + " " + gunKelime(n, d) + " until classes end"
           : d === "ku" ? "Heta dawiya dersan " + n + " roj maye"
           : "تبقّى " + n + " " + gunKelime(n, d) + " على انتهاء الدروس";
    }],
    [/^(\d+) gün sonra$/, function (m, d) {
      const n = +m[1];
      return d === "en" ? "in " + n + " " + gunKelime(n, d) : d === "ku" ? "piştî " + n + " rojan" : "بعد " + n + " " + gunKelime(n, d);
    }],
    [/^(Kahvaltı|Akşam yemeği|Öğle yemeği) ([\d.:–\- ]+)$/, function (m, d, c) { return c(m[1]) + " " + m[2]; }],
    [/^([\d.:]+\s?–\s?[\d.:]+) ve ([\d.:]+\s?–\s?[\d.:]+)$/, function (m, d) { return m[1] + " " + VE[d] + " " + m[2]; }],
    [/^(\d+) (\p{L}+) (Pazartesi|Salı|Çarşamba|Perşembe|Cuma|Cumartesi|Pazar)$/u, function (m, d) {
      const ay = tarihKelime(m[2], d), gun = tarihKelime(m[3], d);
      return d === "en" ? gun + ", " + m[1] + " " + ay : d === "ku" ? m[1] + " " + ay + ", " + gun : gun + " " + m[1] + " " + ay;
    }],
    [/^(\d+ \p{L}+ \p{L}+|\d+ \p{L}+) menüsü$/u, function (m, d, c) {
      const t = c(m[1]);
      return d === "en" ? t + " menu" : d === "ku" ? "Menûya " + t : "قائمة " + t;
    }],
    [/^(\d+ \p{L}+) öğle menüsü$/u, function (m, d, c) {
      const t = c(m[1]);
      return d === "en" ? t + " lunch menu" : d === "ku" ? "Menûya nîvroyê ya " + t : "قائمة غداء " + t;
    }],
    [/^(.+) (Erkek|Kız) Yurdu$/, function (m, d) {
      const ad = yurtAdi(m[1], d), erkek = m[2] === "Erkek";
      return d === "en" ? ad + (erkek ? " Boys' Dorm" : " Girls' Dorm")
           : d === "ku" ? "Wargeha " + (erkek ? "Kuran" : "Keçan") + ": " + ad
           : "سكن " + ad + (erkek ? " للأولاد" : " للبنات");
    }],
    [/^(.+) Yurdu$/, function (m, d) {
      const ad = yurtAdi(m[1], d);
      return d === "en" ? ad + " Dorm" : d === "ku" ? "Wargeha " + ad : "سكن " + ad;
    }],
    [/^(.+) – Gelecek Günlerin Menüsü$/, function (m, d, c) {
      return c(m[1]) + " – " + c("Gelecek Günlerin Menüsü");
    }],
    [/^Araya kalan (.+?) (gününü|günlerini) de tatil yaparsan, hafta sonuyla birlikte toplam ([\d.,]+) gün tatil olur\.$/, function (m, d, c) {
      const gunler = tarihKelime(m[1], d).replace(" ve ", " " + VE[d] + " "), coklu = m[2] === "günlerini", n = sayi(m[3], d);
      return d === "en" ? "If you also take the " + gunler + " in between off, you get " + n + " days off in total including the weekend."
           : d === "ku" ? "Ger " + (coklu ? "rojên " : "roja ") + gunler + " ya di navberê de jî betlane bikî, bi dawiya hefteyê re bi giştî " + n + " roj betlane dibe."
           : "إذا أخذت " + (coklu ? "يومَي " : "يوم ") + gunler + " الواقع بينهما عطلة أيضًا، تصبح العطلة " + n + " أيام بما فيها نهاية الأسبوع.";
    }],
    [/^Hafta sonuyla birleşince toplam ([\d.,]+) gün tatil olur\.$/, function (m, d) {
      const n = sayi(m[1], d);
      return d === "en" ? "Together with the weekend, that makes " + n + " days off."
           : d === "ku" ? "Bi dawiya hefteyê re bi giştî " + n + " roj betlane dibe."
           : "مع عطلة نهاية الأسبوع تصبح العطلة " + n + " أيام.";
    }],
    [/^Güz dönemi vizeleri (\d+) (\p{L}+)[’'](?:da|de|ta|te) başlıyor\. [\s\S]*$/u, function (m, d) {
      const ay = tarihKelime(m[2], d);
      return d === "en" ? "Fall midterms start on " + m[1] + " " + ay + ". Dates marked \"estimated\" (make-up exams and spring midterms) are calculated from the academic calendar's \"weeks 8–9\" and \"weeks 13–14\" rule; the department announces the exact days. Source: Fırat University 2026–2027 General Academic Calendar (excluding Medicine and Dentistry)."
           : d === "ku" ? "Vîzeyên dema payîzê di " + m[1] + " " + ay + "an de dest pê dikin. Dîrokên bi nîşana \"texmînî\" (azmûnên mazeretê û vîzeyên biharê) li gorî qaîdeya \"hefteyên 8–9\" û \"hefteyên 13–14\" ya salnameya akademîk hatine hesabkirin; rojên rast beş radigihîne. Çavkanî: Salnameya Giştî ya Akademîk a Zanîngeha Firatê 2026–2027 (ji bilî Bijîşkî û Diranzanî)."
           : "تبدأ الامتحانات النصفية للفصل الخريفي في " + m[1] + " " + ay + ". التواريخ المكتوب عليها \"تقريبي\" (امتحانات الأعذار ونصفي الربيع) حُسبت وفق قاعدة \"الأسبوعين 8–9\" و\"13–14\" في التقويم الأكاديمي؛ ويعلن القسم الأيام الدقيقة. المصدر: التقويم الأكاديمي العام لجامعة الفرات 2026–2027 (باستثناء الطب وطب الأسنان).";
    }],
    [/^(\d) yıldız$/, function (m, d) { return d === "en" ? m[1] + (m[1] === "1" ? " star" : " stars") : d === "ku" ? m[1] + " stêrk" : m[1] + " نجمة"; }],
    [/^5 yıldız üzerinden puanla$/, function (m, d) { return d === "en" ? "Rate out of 5 stars" : d === "ku" ? "Ji 5 stêrkan puan bide" : "قيّم من 5 نجوم"; }],
    [/^\((\d+) oy\)$/, function (m, d) { return d === "en" ? "(" + m[1] + " votes)" : d === "ku" ? "(" + m[1] + " deng)" : "(" + m[1] + " أصوات)"; }],
    [/^(\d+) yıldız verdin! ⭐$/, function (m, d) { return d === "en" ? "You gave " + m[1] + " stars! ⭐" : d === "ku" ? "Te " + m[1] + " stêrk da! ⭐" : "أعطيت " + m[1] + " نجوم! ⭐"; }],
    [/^(\d+) dk önce$/, function (m, d) { return d === "en" ? m[1] + " min ago" : d === "ku" ? m[1] + " deq berê" : "قبل " + m[1] + " د"; }],
    [/^(\d+) sa önce$/, function (m, d) { return d === "en" ? m[1] + " h ago" : d === "ku" ? m[1] + " saet berê" : "قبل " + m[1] + " س"; }],
    [/^(.+) temsili görseli$/, function (m, d) { return d === "en" ? m[1] + " sample image" : d === "ku" ? "Wêneyê nimûneyî yê " + m[1] : "صورة توضيحية: " + m[1]; }],
    [/^(.+) fotoğrafı$/, function (m, d) { return d === "en" ? m[1] + " photo" : d === "ku" ? "Wêneyê " + m[1] : "صورة " + m[1]; }]
  ];

  /* ------------------------------------------------------------------ çeviri çekirdeği */
  const ONBELLEK = { en: new Map(), ku: new Map(), ar: new Map() };

  /* dil-ek.js kalıpları: {n} sayı, {r} Romen/rakam, {a} sözlükte olan metin, {b}{c}{d} aynen kalan metin */
  const EK_KALIP = { en: [], ku: [], ar: [] };
  function kalipKur(r, d) {
    const adlar = [];
    const re = r[0].replace(/[.*+?^$()|[\]\\\/]/g, "\\$&").replace(/\{([a-z])\}/g, function (_, k) {
      adlar.push(k);
      return k === "n" || k === "m" ? "(\\d+(?:[.,]\\d+)*)" : k === "r" ? "([IVX]+|\\d+)" : "(.+?)";
    });
    EK_KALIP[d].push({ re: new RegExp("^" + re + "$"), adlar: adlar, c: r[1] });
  }
  function ekKalip(tr, d) {
    dis: for (let i = 0; i < EK_KALIP[d].length; i++) {
      const k = EK_KALIP[d][i], m = k.re.exec(tr);
      if (!m) continue;
      const deg = {};
      for (let j = 0; j < k.adlar.length; j++) {
        const ad = k.adlar[j]; let v = m[j + 1];
        if (ad === "a") { const c = cevirMetin(v, d); if (c === v && !SOZ[d].has(v)) continue dis; v = c; }
        else if (ad === "b" || ad === "c" || ad === "d") v = cevirMetin(v, d);
        deg[ad] = v;
      }
      let c = k.c.replace(/\{([a-z])\}/g, function (_, x) { return deg[x]; });
      /* İngilizcede tekil: "1 units" → "1 unit" */
      if (d === "en") c = c.replace(/^1 (\w+?)s\b/, "1 $1");
      return c;
    }
    return null;
  }

  function cevirCekirdek(tr, d) {
    const s = SOZ[d].get(tr);
    if (s) return s;
    const ek = ekKalip(tr, d);
    if (ek !== null) return ek;
    for (let i = 0; i < KALIPLAR.length; i++) {
      const m = KALIPLAR[i][0].exec(tr);
      if (m) return KALIPLAR[i][1](m, d, function (x) { return cevirMetin(x, d); });
    }
    /* "Başlık:" biçimi */
    const iki = /^(.+):$/.exec(tr);
    if (iki) { const c = cevirMetin(iki[1], d); if (c !== iki[1]) return c + (d === "ar" ? ":" : ":"); }
    /* " · " ile ayrılmış parçalar */
    if (tr.indexOf(" · ") > 0) {
      const p = tr.split(" · "), q = p.map(function (x) { return cevirMetin(x, d); });
      if (q.some(function (x, i) { return x !== p[i]; })) return q.join(" · ");
    }
    /* yemek seçenekleri: "A / B / C", "A + B", "A, B, C" */
    const ayrac = [" / ", " + ", ", "];
    for (let i = 0; i < ayrac.length; i++) if (tr.indexOf(ayrac[i]) > 0 && tr.length < 140) {
      const p = tr.split(ayrac[i]), q = p.map(function (x) { return cevirMetin(x, d); });
      if (q.every(function (x, j) { return x !== p[j] || SOZ[d].has(p[j]); })) return q.join(d === "ar" && ayrac[i] === ", " ? "، " : ayrac[i]);
    }
    /* yalnızca tarih sözcükleri (ay / gün adları) */
    if (/\d/.test(tr) && TARIH_VAR.test(tr)) return tarihKelime(tr, d);
    /* küçük harfle yazılmış sözcük: "ıspanaklı börek" */
    const ilk = tr.charAt(0), buyuk = ilk.toLocaleUpperCase("tr") + tr.slice(1);
    if (ilk !== buyuk.charAt(0) && SOZ[d].has(buyuk)) { const c = SOZ[d].get(buyuk); return c.charAt(0).toLocaleLowerCase() + c.slice(1); }
    return tr;
  }
  function cevirMetin(tr, d) {
    if (d === "tr" || !tr) return tr;
    const k = ONBELLEK[d], v = k.get(tr);
    if (v !== undefined) return v;
    const c = cevirCekirdek(tr, d);
    if (k.size > 4000) k.clear();
    k.set(tr, c);
    return c;
  }
  /* baştaki/sondaki boşlukları koruyarak çevir */
  function cevirBosluklu(tr, d, el) {
    const m = /^(\s*)([\s\S]*?)(\s*)$/.exec(tr);
    if (!m[2]) return tr;
    const duz = m[2].replace(/\s+/g, " ");
    /* aynı sözcük yere göre farklı çevriliyorsa (ses "Açık" → On, tema "Açık" → Light) */
    const b = el && el.closest && el.closest("[data-baglam]");
    const bs = b && d !== "tr" && SOZ[d].get(duz + "@" + b.getAttribute("data-baglam"));
    const c = bs || cevirMetin(duz, d);
    return c === m[2].replace(/\s+/g, " ") ? tr : m[1] + c + m[3];
  }

  /* ------------------------------------------------------------------ DOM */
  let aktif = "tr";
  /* Varsayılan dil HER ZAMAN Türkçe'dir: yalnızca kullanıcı Ayarlar'dan açıkça başka dil seçtiyse o kullanılır
     (telefon/tarayıcı dili hiç dikkate alınmaz). Adrese ?dil=tr eklenirse Türkçeye sıfırlanır. */
  try {
    const q = new URLSearchParams(location.search).get("dil");
    if (DILLER.indexOf(q) >= 0) localStorage.setItem("kc-dil", q);
    const k = localStorage.getItem("kc-dil"); if (DILLER.indexOf(k) >= 0) aktif = k;
  } catch (e) {}

  const metinKayit = new Map();                 // metin düğümü -> { tr, ceviri }
  const ozellikKayit = new WeakMap();           // eleman -> { özellik: { tr, ceviri } }
  const OZELLIKLER = ["placeholder", "title", "aria-label", "alt"];
  const ATLA = { SCRIPT: 1, STYLE: 1, NOSCRIPT: 1, TEXTAREA: 1, CODE: 1, PRE: 1 };

  function atlanir(el) {
    for (let e = el; e && e.nodeType === 1; e = e.parentNode) {
      if (ATLA[e.tagName] || e.hasAttribute("data-ceviri-yok") || e.getAttribute("translate") === "no") return true;
    }
    return false;
  }

  function metinDugumu(n) {
    if (!n.parentNode || atlanir(n.parentNode)) return;
    const cur = n.nodeValue, kayit = metinKayit.get(n);
    /* uygulama metni yeniden yazdıysa (cur ≠ bizim çevirimiz) yeni Türkçe kaynak odur */
    const tr = kayit && kayit.ceviri === cur ? kayit.tr : cur;
    if (aktif === "tr") {
      if (kayit && kayit.ceviri === cur) n.nodeValue = kayit.tr;
      metinKayit.delete(n);
      return;
    }
    const c = cevirBosluklu(tr, aktif, n.parentNode);
    if (c !== tr) { metinKayit.set(n, { tr: tr, ceviri: c }); if (n.nodeValue !== c) n.nodeValue = c; }
    else metinKayit.delete(n);
  }

  function ozellikler(el) {
    if (atlanir(el.tagName === "TEXTAREA" ? el.parentNode : el)) return;
    let kayit = ozellikKayit.get(el);
    for (let i = 0; i < OZELLIKLER.length; i++) {
      const a = OZELLIKLER[i], cur = el.getAttribute(a);
      if (cur == null) continue;
      const kr = kayit && kayit[a];
      const tr = kr && kr.ceviri === cur ? kr.tr : cur;
      if (aktif === "tr") {
        if (kr && kr.ceviri === cur) el.setAttribute(a, kr.tr);
        if (kr) delete kayit[a];
        continue;
      }
      const c = cevirBosluklu(tr, aktif, el);
      if (c !== tr) {
        if (!kayit) { kayit = {}; ozellikKayit.set(el, kayit); }
        kayit[a] = { tr: tr, ceviri: c };
        if (cur !== c) el.setAttribute(a, c);
      } else if (kr) delete kayit[a];
    }
  }

  function gez(kok) {
    if (kok.nodeType === 3) { metinDugumu(kok); return; }
    if (kok.nodeType !== 1) return;
    if (kok.tagName === "TEXTAREA") { ozellikler(kok); return; }   // yazılan metne dokunma, ipucu yazısını çevir
    if (atlanir(kok)) return;
    ozellikler(kok);
    for (let c = kok.firstChild; c; c = c.nextSibling) gez(c);
  }

  /* sözlük: yalnızca seçilen dilin dosyası iner (tasarim/dil/uret.mjs üretir; değişince EK_V artırılır) */
  const EK_V = 57, EK_KOK = (function () {
    const b = document.currentScript && document.currentScript.src;
    return b ? b.replace(/dil\.js.*$/, "") : "/";
  })();
  const ekDurum = {};                           // dil → 1 iniyor, 2 hazır
  function ekYukle(d) {
    if (d === "tr" || ekDurum[d]) return;
    ekDurum[d] = 1;
    const s = document.createElement("script");
    s.src = EK_KOK + "dil/" + d + ".js?v=" + EK_V;
    s.onload = function () {
      ekDurum[d] = 2;
      const ek = window.KC_DIL_EK[d];
      ek.satirlar.split("\n").forEach(function (l) { const i = l.indexOf("|"); if (i > 0) SOZ[d].set(l.slice(0, i), l.slice(i + 1)); });
      ek.kaliplar.forEach(function (r) { kalipKur(r, d); });
      ONBELLEK[d].clear(); delete window.KC_DIL_EK[d];
      if (aktif === d) hepsiniGuncelle();
    };
    s.onerror = function () { delete ekDurum[d]; if (window.bildir) window.bildir("Dil çevirisi yüklenemedi, internetini kontrol et."); };
    document.head.appendChild(s);
  }

  /* yalnızca Türkçe hazırlanan yazılar (haber, rehber, hukuki metin): başka dilde küçük bir not düşülür */
  function turkceNotu() {
    document.querySelectorAll("[data-yalniz-tr]").forEach(function (e) {
      let n = e.previousElementSibling;
      if (!n || !n.classList.contains("dil-notu")) {
        if (aktif === "tr") return;
        n = document.createElement("p"); n.className = "dil-notu"; n.textContent = "Bu yazı yalnızca Türkçe hazırlanmıştır.";
        n.style.cssText = "margin:0 0 14px;padding:10px 14px;border-radius:12px;background:var(--kat2,rgba(90,110,255,.1));color:inherit;font-size:14px";
        e.parentNode.insertBefore(n, e);
      }
      n.hidden = aktif === "tr";
      e.setAttribute("lang", "tr"); e.setAttribute("dir", "ltr");
    });
  }

  function yonVeDil() {
    const kok = document.documentElement;
    kok.setAttribute("lang", aktif);
    if (aktif === "ar") kok.setAttribute("dir", "rtl"); else kok.removeAttribute("dir");
    if (document.body) document.body.classList.toggle("dil-ar", aktif === "ar");
  }

  function hepsiniGuncelle() {
    yonVeDil();
    if (!document.body) return;
    ekYukle(aktif);
    gozlemciDurdur();
    turkceNotu();
    /* kaynağa dön (eski çeviriler) → yeni dile çevir */
    gez(document.body);
    /* artık bağlı olmayan düğümleri temizle */
    metinKayit.forEach(function (_, n) { if (!n.isConnected) metinKayit.delete(n); });
    gozlemciBaslat();
    document.querySelectorAll("[data-dil]").forEach(function (b) { b.classList.toggle("aktif", b.getAttribute("data-dil") === aktif); });
    window.dispatchEvent(new CustomEvent("kc-dil-degisti", { detail: { dil: aktif } }));
  }

  /* sonradan eklenen / değişen metinler */
  let gozlemci = null, bekleyen = new Set(), planli = false;
  function isle() {
    planli = false;
    const liste = Array.from(bekleyen); bekleyen = new Set();
    gozlemciDurdur();
    liste.forEach(function (n) { if (n.isConnected) gez(n); });
    gozlemciBaslat();
  }
  function planla(n) {
    bekleyen.add(n);
    if (!planli) { planli = true; (window.requestAnimationFrame || setTimeout)(isle); }
  }
  function gozlemciBaslat() {
    if (!gozlemci || !document.body) return;
    gozlemci.observe(document.body, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: OZELLIKLER });
  }
  function gozlemciDurdur() { if (gozlemci) gozlemci.disconnect(); }
  if (window.MutationObserver) {
    gozlemci = new MutationObserver(function (list) {
      if (aktif === "tr") return;
      list.forEach(function (m) {
        if (m.type === "childList") m.addedNodes.forEach(function (n) { planla(n); });
        else if (m.type === "characterData") planla(m.target);
        else if (m.type === "attributes") planla(m.target);
      });
    });
  }

  /* alert / confirm / prompt iletileri de çevrilsin */
  ["alert", "confirm", "prompt"].forEach(function (ad) {
    const o = window[ad];
    if (typeof o !== "function") return;
    window[ad] = function (msg) {
      const a = Array.prototype.slice.call(arguments);
      if (aktif !== "tr" && typeof msg === "string") a[0] = cevirMetin(msg, aktif);
      return o.apply(window, a);
    };
  });

  function degistir(yeni) {
    if (DILLER.indexOf(yeni) < 0 || yeni === aktif) { if (DILLER.indexOf(yeni) >= 0) hepsiniGuncelle(); return; }
    aktif = yeni;
    try { localStorage.setItem("kc-dil", yeni); } catch (e) {}
    hepsiniGuncelle();
  }

  window.DIL = {
    aktif: function () { return aktif; },
    degistir: degistir,
    guncelle: hepsiniGuncelle,
    cevir: function (tr) { return cevirMetin(tr, aktif); },
    /* çeviri kontrolü için: bu metin sözlükte ya da kalıplarda var mı? */
    bilir: function (tr) { const d = aktif === "tr" ? "en" : aktif; return SOZ[d].has(tr) || ekKalip(tr, d) !== null; },
    /* eski kod uyumu */
    get: function (anahtar) { return cevirMetin(anahtar, aktif); }
  };

  /* ilk yükleme: Türkçe dışındaysa DOM hazır olunca çevir (ve dil/yön özniteliğini hemen koy) */
  yonVeDil(); ekYukle(aktif);
  function basla() {
    if (aktif !== "tr") hepsiniGuncelle(); else gozlemciBaslat();
    document.querySelectorAll("[data-dil]").forEach(function (b) { b.classList.toggle("aktif", b.getAttribute("data-dil") === aktif); });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", basla); else basla();
})();
