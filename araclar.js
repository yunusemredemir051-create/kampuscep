/* KampüsCepte — Araçlar: ana ekran (arama, en çok kullanılanlar, gruplar) ve beş temel araç.
   Öbür araçlar araclar-ek.js içindedir; biri açılınca yüklenir, internetsiz de çalışsın diye sw.js listesindedir.
   Girilenler yalnızca bu cihazda durur (localStorage "kc-araclar"; Pomodoro "kc-pomo"; açılma sayıları "kc-arac-say").
   Yeni araç: AD ve GRUP listesine adı yazılır, KC_ARACLAR.ekle(id, { ciz, sonuc?, tik?, giris?, form?, sonra? }) ile ekranı verilir.
   Kaynak: Fırat Üniversitesi Önlisans ve Lisans Eğitim-Öğretim Senato Esasları (ara sınav payı %40–60, finalde en az 50, harf aralıkları)
   ve 8 Temmuz 2024 tarihli Önlisans ve Lisans Eğitim-Öğretim Yönetmeliği madde 22 (teorikte %70, uygulamada %80 devam). */
(function () {
  "use strict";
  var kok = document.getElementById("ar"); if (!kok) return;
  var EK = "/araclar-ek.js?v=1";
  var S = function (d) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + "</svg>"; };
  var IK = {
    ortalama: S('<rect x="4.5" y="3" width="15" height="18" rx="3"/><path d="M8.5 7.5h7M8.5 12h.01M12 12h.01M15.5 12h.01M8.5 16h.01M12 16h.01M15.5 16h.01"/>'),
    final: S('<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r=".6"/>'),
    devam: S('<circle cx="9.5" cy="8" r="3.5"/><path d="M3 20c.6-3.6 3-5.5 6.5-5.5 1.500 0 2.800.35 3.800 1M15 18.500l2 2 4-4.500"/>'),
    sayac: S('<rect x="3.500" y="5" width="17" height="15.500" rx="3"/><path d="M8 3v4M16 3v4M3.500 10h17M12 13v3l2 1.200"/>'),
    pomodoro: S('<circle cx="12" cy="13.500" r="7.500"/><path d="M12 9.500v4l2.500 1.500M9.500 2.500h5"/>'),
    program: S('<rect x="3.500" y="4" width="17" height="16.500" rx="3"/><path d="M3.500 9h17M9 9v11.500M14.800 9v11.500M9 14.500h5.800"/>'),
    plan: S('<path d="M4 6.500l1.500 1.500L8 5M4 13l1.500 1.500L8 11.500M4 19.500L5.500 21 8 18M12 6.500h8M12 13h8M12 19.500h8"/>'),
    pdf: S('<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5M9 13h6M9 17h4"/>'),
    kaynakca: S('<path d="M9.500 7C7 7.500 5.500 9.300 5.500 12v5h5v-5h-3M18.500 7c-2.500.500-4 2.300-4 5v5h5v-5h-3"/>'),
    kelime: S('<path d="M4 7V5h16v2M12 5v14M9 19h6"/>'),
    karekod: S('<rect x="4" y="4" width="6" height="6" rx="1"/><rect x="14" y="4" width="6" height="6" rx="1"/><rect x="4" y="14" width="6" height="6" rx="1"/><path d="M14 14h2.500v2.500M20 14v.01M14 20h.01M17.500 20H20v-2.500"/>'),
    butce: S('<path d="M4 7.500A2.500 2.500 0 0 1 6.500 5H17v3M4 7.500V17a2.500 2.500 0 0 0 2.500 2.500H20V8H6.500A2.500 2.500 0 0 1 4 7.500M16 13.700h.01"/>'),
    masraf: S('<circle cx="8.500" cy="8.500" r="3"/><circle cx="16.500" cy="9.500" r="2.500"/><path d="M3 19c.500-3.200 2.500-5 5.500-5s5 1.800 5.500 5M16 14.500c2.800 0 4.500 1.500 5 4"/>'),
    hatirlat: S('<path d="M6 16.500V11a6 6 0 0 1 12 0v5.500l1.500 1.500h-15zM10 20.500h4"/>'),
    birim: S('<path d="M4 8.500h14M15 5l3.500 3.500L15 12M20 15.500H6M9 12l-3.500 3.500L9 19"/>'),
    sil: S('<path d="M6 6l12 12M18 6L6 18"/>'), git: S('<path d="M9 5l7 7-7 7"/>'), arti: S('<path d="M12 5v14M5 12h14"/>'), eksi: S('<path d="M5 12h14"/>'), ara: S('<circle cx="11" cy="11" r="6.500"/><path d="M16 16l4 4"/>'), tik: S('<path d="M5 12.500l4.500 4.500L19 7.500"/>')
  };
  /* ad, açıklama, aramada bulunması için ek kelimeler */
  var AD = {
    final: ["Finalden kaç almalıyım?", "Vizeni yaz, gereken notu gör", "vize geçme notu harf büt bütünleme"],
    ortalama: ["Ortalama hesapla", "Dönem, genel ve hedef ortalama", "gano agno akts kredi harf notu hedef"],
    program: ["Ders programı", "Haftanı kur, resim olarak kaydet", "haftalık tablo saat"],
    pomodoro: ["Pomodoro", "Odaklan, mola ver, tekrarla", "kronometre çalışma süre odak"],
    plan: ["Final çalışma planı", "Konularını günlere böl", "planlayıcı takvim sınav hazırlık"],
    sayac: ["Sınav sayacı", "Sınavlarına kaç gün var?", "geri sayım takvim"],
    devam: ["Devamsızlık takibi", "Kaç saat hakkın kaldığını bil", "yoklama devam hak"],
    pdf: ["PDF araçları", "Fotoğraftan PDF, birleştir, küçült", "tarama sıkıştır resim dosya"],
    kaynakca: ["Kaynakça hazırla", "APA ve IEEE biçiminde", "atıf referans alıntı ödev tez"],
    kelime: ["Kelime ve karakter sayacı", "Ödevin kaç kelime, gör", "metin yazı sayfa"],
    karekod: ["Karekod oluştur", "Bağlantı, yazı ya da Wi-Fi", "qr kod barkod"],
    butce: ["Bütçe", "Ay sonuna ne kadar kaldı?", "harcama para gider kyk burs"],
    masraf: ["Ev masrafı bölüştür", "Kim kime ne kadar verecek?", "ev arkadaşı borç hesap fatura kira"],
    hatirlat: ["Yurt hatırlatıcısı", "Çamaşır ve yemek saati", "alarm makine kahvaltı akşam yemeği"],
    birim: ["Birim çevirici", "Uzunluk, ağırlık, sıcaklık ve dahası", "metre kilo derece bayt basınç enerji"]
  };
  var GRUP = [["Ders ve sınav", ["final", "ortalama", "program", "plan", "sayac", "devam", "pomodoro"]], ["Ödev ve belge", ["pdf", "kaynakca", "kelime", "karekod"]], ["Günlük hayat", ["butce", "masraf", "hatirlat", "birim"]]];
  var e = function (s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  var V = { dersler: [], devam: [], sinavlar: [], finaller: [], vize: "", oran: 40, eskiO: "", eskiK: "", hedef: "", olcek: "dort", pomo: { is: 25, ara: 5 } };
  try { Object.assign(V, JSON.parse(localStorage.getItem("kc-araclar") || "{}")); } catch (x) {}
  function yaz() { try { localStorage.setItem("kc-araclar", JSON.stringify(V)); } catch (x) {} }
  var n = function (x) { var v = parseFloat(String(x).replace(",", ".")); return isFinite(v) ? v : NaN; }, tr = function (x, b) { return x.toFixed(b == null ? 2 : b).replace(".", ","); };
  var sade = function (s) { return String(s).toLocaleLowerCase("tr").replace(/[çğıöşüâîû]/g, function (c) { return { "ç": "c", "ğ": "g", "ı": "i", "ö": "o", "ş": "s", "ü": "u", "â": "a", "î": "i", "û": "u" }[c]; }); };

  /* Harf ölçekleri: çoğu bölüm AA–FF kullanır; artı eksili ya da 100'lük kullanan bölümler kendi ölçeğini seçer */
  var OLCEK = {
    dort: { ad: "AA – FF", en: 4, h: { AA: 4, BA: 3.5, BB: 3, CB: 2.5, CC: 2, DC: 1.5, DD: 1, FF: 0 } },
    arti: { ad: "A, A-, B+", en: 4, h: { A: 4, "A-": 3.7, "B+": 3.3, B: 3, "B-": 2.7, "C+": 2.3, C: 2, "C-": 1.7, "D+": 1.3, D: 1, F: 0 } },
    yuz: { ad: "100’lük", en: 100, h: null }
  };
  if (!OLCEK[V.olcek]) V.olcek = "dort";
  if (!V.dersler.length) V.dersler = [{ a: "", k: 5, h: "AA" }, { a: "", k: 5, h: "BB" }, { a: "", k: 5, h: "CC" }];
  var acik = "", aranan = "";

  /* ---- hesaplar ---- */
  function puan(d) { var h = OLCEK[V.olcek].h; if (h) return h[d.h] == null ? NaN : h[d.h]; var x = n(d.h); return x >= 0 && x <= 100 ? x : NaN; }
  function ortHesap() {
    var k = 0, p = 0, en = OLCEK[V.olcek].en; V.dersler.forEach(function (d) { var x = n(d.k) || 0, y = puan(d); if (isNaN(y) || x <= 0) return; k += x; p += x * y; });
    var ek = n(V.eskiK), eo = n(V.eskiO), var_ = ek > 0 && eo >= 0 && eo <= en; if (!var_) ek = eo = 0;
    return { o: k ? p / k : NaN, k: k, ek: ek, eo: eo, en: en, g: k && var_ ? (p + ek * eo) / (k + ek) : NaN };
  }
  /* Ölçek değişince notlar en yakın karşılığına çevrilir */
  function olcekDegis(y) {
    var es = OLCEK[V.olcek], ye = OLCEK[y]; V.dersler.forEach(function (d) {
      var p = puan(d); if (isNaN(p)) p = es.en * 0.75; p = p / es.en * ye.en;
      d.h = ye.h ? Object.keys(ye.h).reduce(function (a, b) { return Math.abs(ye.h[b] - p) < Math.abs(ye.h[a] - p) ? b : a; }) : String(Math.round(p));
    }); V.olcek = y; V.eskiO = V.hedef = "";
  }
  /* Başarı notu tam sayıya yuvarlanır (0,5 ve üstü yukarı); finalde en az 50 gerekir */
  function gereken(hedef, vize, oran) { var w = oran / 100; return Math.max(50, Math.ceil((hedef - 0.5 - vize * w) / (1 - w) - 1e-9)); }
  function hak(d) { var top = (n(d.s) || 0) * (n(d.w) || 14), izin = Math.floor(top * (d.t === "u" ? 0.2 : 0.3) + 1e-9); return { izin: izin, kalan: izin - (d.y || 0) }; }
  var sirali = function () { return V.sinavlar.slice().sort(function (a, b) { return a.t + (a.s || "") < b.t + (b.s || "") ? -1 : 1; }); };
  /* Notlar'da girilen ve vize.js'deki sınav günlerinden sayaçta olmayanlar */
  function hazirSinav() {
    var c = window.KC_CALISMA, m = {}, bg = tarihAnahtar(bugun), ad = window.KC_NOTLAR && KC_NOTLAR.ad; if (!c || !ad) return [];
    try { if (window.KC_VIZE && KC_VIZE.sinavlar) KC_VIZE.sinavlar(akademikProfil()).forEach(function (x) { m[x.d] = x.t; }); } catch (x) {} Object.assign(m, c.sinavlar());
    return Object.keys(m).map(function (d) { return { a: ad(d), t: m[d] }; }).filter(function (x) { return x.a && x.t >= bg && !V.sinavlar.some(function (y) { return y.a === x.a && y.t === x.t; }); });
  }

  /* ---- Pomodoro: bitiş saati saklanır, sayfa kapansa da süre doğru kalır ---- */
  var P = { tur: "is", bit: 0, kal: 0, sayi: 0, gun: "", ne: "", gecmis: {} }, uyanik = null;
  try { Object.assign(P, JSON.parse(localStorage.getItem("kc-pomo") || "{}")); } catch (x) {}
  function pYaz() { try { localStorage.setItem("kc-pomo", JSON.stringify(P)); } catch (x) {} }
  function pSure() { return (P.tur === "is" ? V.pomo.is : P.sayi && P.sayi % 4 === 0 ? V.pomo.ara * 3 : V.pomo.ara) * 60; }
  function pKalan() { return P.bit ? Math.max(0, Math.round((P.bit - Date.now()) / 1000)) : P.kal || pSure(); }
  function pGunKontrol() { var g = tarihAnahtar(new Date()); if (P.gun !== g) { P.gun = g; P.sayi = 0; } }
  /* Süre işlerken ekran kapanmasın (destekleyen telefonlarda) */
  function ekranAcik(a) { try { if (a && !uyanik && navigator.wakeLock) navigator.wakeLock.request("screen").then(function (k) { uyanik = k; k.addEventListener("release", function () { uyanik = null; }); }, function () {}); else if (!a && uyanik) uyanik.release(); } catch (x) {} }
  function haber(m) { if (window.KC_SES) { KC_SES.cal("basari"); KC_SES.titret && KC_SES.titret(200); } if (window.kcBildirim) kcBildirim(m, "ok"); try { if (document.hidden && "Notification" in window && Notification.permission === "granted") new Notification("KampüsCepte", { body: m, icon: "/ikonlar/ikon-192.png" }); } catch (x) {} }
  setInterval(function () {
    if (P.bit && Date.now() >= P.bit) {
      pGunKontrol(); var isti = P.tur === "is"; if (isti) { P.sayi++; P.gecmis[P.gun] = (P.gecmis[P.gun] || 0) + V.pomo.is; var g = Object.keys(P.gecmis).sort(); while (g.length > 30) delete P.gecmis[g.shift()]; }
      P.tur = isti ? "ara" : "is"; P.bit = 0; P.kal = 0; pYaz(); ekranAcik(false);
      haber(isti ? "Süre doldu, mola zamanı" : "Mola bitti, çalışmaya dön");
      if (acik === "pomodoro") ciz(); else if (!acik) ozetler();
    } else if (acik === "pomodoro" && P.bit) pTik();
    hatirlat();
  }, 500);
  /* Yurt hatırlatıcısı: site açıkken uyarır (ayarı araclar-ek.js'de) */
  var OGUN = { kahvalti: [390, "Kahvaltı başladı"], aksam: [960, "Akşam yemeği başladı"] };
  function hatirlat() {
    var h = V.hatirlat; if (!h) return; var d = new Date(), g = tarihAnahtar(d), m = d.getHours() * 60 + d.getMinutes();
    if (h.bit && Date.now() >= h.bit) { h.bit = 0; yaz(); haber("Çamaşırın bitti, makineyi boşalt"); if (acik === "hatirlat") ciz(); }
    else if (h.bit && acik === "hatirlat") { var b = kok.querySelector("[data-kalan]"); if (b) b.textContent = sure(Math.ceil((h.bit - Date.now()) / 1000)); }
    Object.keys(OGUN).forEach(function (k) { if (h[k] && h["s" + k] !== g && m >= OGUN[k][0] && m < OGUN[k][0] + 20) { h["s" + k] = g; yaz(); haber(OGUN[k][1]); } });
  }
  var sure = function (k) { return String(Math.floor(k / 60)).padStart(2, "0") + ":" + String(k % 60).padStart(2, "0"); };
  function pTik() { var k = pKalan(), b = kok.querySelector(".po-sure"); if (!b) return; b.textContent = sure(k); kok.querySelector(".po-halka").style.setProperty("--p", 1 - k / pSure()); }

  /* ---- ekranlar ---- */
  function ozet(id) {
    if (id === "ortalama") { var o = ortHesap(); return V.dersler.some(function (d) { return d.a; }) && !isNaN(o.o) ? tr(isNaN(o.g) ? o.o : o.g) : ""; }
    if (id === "devam" && V.devam.length) { var m = V.devam.map(hak).sort(function (a, b) { return a.kalan - b.kalan; })[0]; return m.kalan < 0 ? "Sınır aşıldı" : m.kalan + " saat"; }
    if (id === "sayac") { var s = sirali().filter(function (x) { return T(x.t) >= bugun; })[0]; if (s) { var g = fark(bugun, T(s.t)); return g === 0 ? "Bugün" : g + " gün"; } }
    if (id === "pomodoro" && P.bit) return P.tur === "is" ? "Çalışıyor" : "Mola";
    if (id === "hatirlat" && V.hatirlat && V.hatirlat.bit) return "Çamaşır";
    return "";
  }
  function ozetler() { kok.querySelectorAll("[data-ac]").forEach(function (b) { b.querySelector("em").textContent = ozet(b.dataset.ac); }); }
  var ustu = function (id) { return '<div class="ar-ust"><button type="button" class="ar-geri" data-geri aria-label="Araçlara dön">' + IK.git + "</button><h2>" + AD[id][0] + "</h2></div>"; };
  var alan = function (ad, ic) { return '<label class="ka"><span>' + ad + "</span>" + ic + "</label>"; };
  var bolme = function (ad, l, secili, etiket) { return '<div class="ks" role="group" aria-label="' + etiket + '">' + l.map(function (x) { var a = String(x[0]) === String(secili); return '<button type="button" data-' + ad + '="' + x[0] + '" aria-pressed="' + a + '"' + (a ? ' class="aktif"' : "") + ">" + x[1] + "</button>"; }).join("") + "</div>"; };
  var bos = function (m) { return '<div class="kb"><p>' + m + "</p></div>"; };
  var satir = function (k, ek) { return '<button type="button" class="kl-s" data-' + (ek || "ac") + '="' + k + '"><span class="kl-ik">' + IK[k] + '</span><span class="kl-or"><b>' + AD[k][0] + "</b><small>" + AD[k][1] + "</small></span><em>" + ozet(k) + "</em>" + IK.git + "</button>"; };

  /* En çok kullanılanlar: açılma sayısına göre ("kc-arac-say"); eşitlikte AD sırası */
  function sayim() { try { return JSON.parse(localStorage.getItem("kc-arac-say")) || {}; } catch (x) { return {}; } }
  function enCok(kac) { var c = sayim(); return Object.keys(AD).map(function (k, i) { return [k, +c[k] || 0, i]; }).sort(function (a, b) { return b[1] - a[1] || a[2] - b[2]; }).slice(0, kac).map(function (x) { return x[0]; }); }
  function listeHtml() {
    var q = sade(aranan).trim().split(/\s+/).filter(Boolean);
    if (q.length) { var l = Object.keys(AD).filter(function (k) { var m = sade(AD[k].join(" ")); return q.every(function (x) { return m.indexOf(x) >= 0; }); }); return l.length ? '<div class="kl">' + l.map(function (k) { return satir(k); }).join("") + "</div>" : bos("Bu adla bir araç yok. Başka bir kelime dene."); }
    var u = enCok(4), kullanildi = Object.keys(sayim()).length;
    return '<h2 class="kg">' + (kullanildi ? "En çok kullandıkların" : "Finaller için") + '</h2><div class="ar-kare">' + u.map(function (k) { return '<button type="button" data-ac="' + k + '">' + IK[k] + "<b>" + AD[k][0] + "</b><em>" + ozet(k) + "</em></button>"; }).join("") + "</div>" +
      GRUP.map(function (g) { var l = g[1].filter(function (k) { return u.indexOf(k) < 0; }); return l.length ? '<h2 class="kg">' + g[0] + '</h2><div class="kl">' + l.map(function (k) { return satir(k); }).join("") + "</div>" : ""; }).join("");
  }

  var A = {};
  A.ortalama = {
    ciz: function () {
      var o = OLCEK[V.olcek], h = o.h && Object.keys(o.h);
      return '<div class="kk ar-sonuc" id="ar-s" aria-live="polite"></div>' + bolme("olcek", Object.keys(OLCEK).map(function (k) { return [k, OLCEK[k].ad]; }), V.olcek, "Not sistemi") +
        '<div class="kk"><div class="ar-ds"><span>Ders</span><span>AKTS</span><span>Not</span><span></span></div>' +
        V.dersler.map(function (d, i) { return '<div class="ar-d" data-i="' + i + '"><input data-f="a" maxlength="60" placeholder="Ders adı" aria-label="Ders adı" value="' + e(d.a) + '"><input data-f="k" inputmode="decimal" aria-label="AKTS kredisi" value="' + e(d.k) + '">' + (h ? '<select data-f="h" aria-label="Harf notu">' + h.map(function (x) { return "<option" + (x === d.h ? " selected" : "") + ">" + x + "</option>"; }).join("") + "</select>" : '<input data-f="h" inputmode="decimal" aria-label="Not" value="' + e(d.h) + '">') + '<button type="button" class="ar-x" data-sil="dersler" aria-label="Dersi sil">' + IK.sil + "</button></div>"; }).join("") +
        '<div class="ar-cift"><button type="button" class="kd ikincil" data-ekle="ders">Ders ekle</button>' + (window.KC_NOTLAR && KC_NOTLAR.benim && KC_NOTLAR.benim().length ? '<button type="button" class="kd ikincil" data-ekle="benim">Derslerimi getir</button>' : "") + "</div></div>" +
        '<div class="kk"><h3>Önceki dönemler</h3><div class="ar-iki">' + alan("Genel ortalaman", '<input data-v="eskiO" inputmode="decimal" placeholder="' + (o.h ? "2,75" : "72") + '" value="' + e(V.eskiO) + '">') + alan("Toplam AKTS", '<input data-v="eskiK" inputmode="numeric" placeholder="60" value="' + e(V.eskiK) + '">') + "</div></div>" +
        '<div class="kk"><h3>Ortalamam şu olsun</h3>' + alan("Hedefin", '<input data-v="hedef" inputmode="decimal" placeholder="' + (o.h ? "3,00" : "80") + '" value="' + e(V.hedef) + '">') + '<p class="ar-hd" id="ar-h" aria-live="polite"></p></div>' +
        '<p class="kn">Bölümün hangi not sistemini kullanıyorsa onu seç. AKTS kredileri ders bilgi formunda yazar.</p>';
    },
    sonuc: function () {
      var o = ortHesap(), s = document.getElementById("ar-s"), g = document.getElementById("ar-h"), hd = n(V.hedef);
      s.innerHTML = "<div><small>Dönem ortalaması</small><b>" + (isNaN(o.o) ? "–" : tr(o.o)) + "</b><span>" + o.k + " AKTS</span></div>" + (isNaN(o.g) ? "" : "<div><small>Genel ortalama</small><b>" + tr(o.g) + "</b><span>" + (o.k + o.ek) + " AKTS</span></div>");
      if (!(hd > 0)) { g.textContent = "Hedefini yaz, bu dönem kaç ortalama gerektiğini gör."; return; }
      if (hd > o.en) { g.textContent = "Hedef en fazla " + o.en + " olabilir."; return; } if (!o.k) { g.textContent = "Önce bu dönemki derslerini yaz."; return; }
      var ger = (hd * (o.ek + o.k) - o.ek * o.eo) / o.k;
      if (ger <= 0) g.textContent = "Bu hedefin zaten üstünde kalıyorsun.";
      else if (ger <= o.en + 1e-9) { var h = OLCEK[V.olcek].h, l = h && Object.keys(h).filter(function (x) { return h[x] >= ger - 1e-9; }).pop(); g.innerHTML = "<span>Bu dönem gereken ortalama</span><b>" + tr(Math.ceil(ger * 100 - 1e-6) / 100) + "</b>" + (l ? "<small><span>Her dersten en az</span> <b data-ceviri-yok>" + l + "</b></small>" : ""); }
      else g.innerHTML = "<span>Bu dönem yetişmiyor.</span>" + (hd < o.en && (ger = Math.ceil(o.ek * (hd - o.eo) / (o.en - hd) - 1e-9)) <= 180 ? " <span>En yüksek notlarla " + ger + " AKTS gerekir.</span>" : "");
    },
    tik: function (d) {
      if (d.olcek) { if (d.olcek !== V.olcek) olcekDegis(d.olcek); return true; }
      if (d.ekle === "ders") { V.dersler.push({ a: "", k: 5, h: OLCEK[V.olcek].h ? Object.keys(OLCEK[V.olcek].h)[0] : "" }); return true; }
      if (d.ekle === "benim") { V.dersler = V.dersler.filter(function (x) { return x.a; }); KC_NOTLAR.benim().forEach(function (a) { if (!V.dersler.some(function (x) { return x.a === a; })) V.dersler.push({ a: a, k: 5, h: OLCEK[V.olcek].h ? Object.keys(OLCEK[V.olcek].h)[2] : "75" }); }); return true; }
    }
  };
  A.final = {
    ciz: function () {
      return '<div id="ar-s" aria-live="polite"></div><div class="kk"><label class="ka ar-kay"><span>Vize notun</span><input data-v="vize" type="number" inputmode="decimal" min="0" max="100" placeholder="45" value="' + e(V.vize) + '"></label><input class="ar-surgu" type="range" min="0" max="100" data-surgu aria-label="Vize notun" style="--d:' + Math.max(0, Math.min(100, n(V.vize) || 0)) + '%" value="' + (n(V.vize) >= 0 ? n(V.vize) : 0) + '">' +
        '<div class="ka"><span>Vizenin payı</span>' + bolme("oran", [[40, "%40"], [50, "%50"], [60, "%60"]], V.oran, "Vizenin payı") + "</div></div><div id=\"ar-t\"></div>" +
        '<form class="kk" data-form><h3>Bu dersi sakla</h3><div class="ar-yan">' + alan("Ders adı", '<input name="a" required maxlength="60" autocomplete="off">') + '<button class="kd" type="submit">Sakla</button></div></form>' +
        (V.finaller.length ? '<h2 class="kg">Sakladığın dersler</h2><div class="kl">' + V.finaller.map(function (f, i) { var g = gereken(50, n(f.v), f.o); return '<div class="kl-s ar-sat" data-i="' + i + '"><button type="button" class="ar-satic" data-fac="' + i + '"><span class="kl-or"><b data-ceviri-yok>' + e(f.a) + "</b><small><span>Vize " + e(f.v) + "</span> · <span>%" + f.o + "</span></small></span><em>" + (g > 100 ? "Mümkün değil" : "En az " + g) + '</em></button><button type="button" class="ar-x" data-sil="finaller" aria-label="Dersi sil">' + IK.sil + "</button></div>"; }).join("") + "</div>" : "") +
        '<p class="kn">Pay ders bilgi formunda yazar; ara sınav %40 ile %60 arasında sayılır ve finalde en az 50 gerekir. Çan sistemi uygulanan derslerde harf notu değişebilir.</p>';
    },
    sonuc: function () {
      var v = n(V.vize), s = document.getElementById("ar-s"), t = document.getElementById("ar-t");
      if (!(v >= 0 && v <= 100)) { s.innerHTML = '<div class="kk ar-sonuc"><div><small>Geçmek için finalden</small><b>–</b><span>Vize notunu 0 ile 100 arasında yaz</span></div></div>'; t.innerHTML = ""; return; }
      var g = gereken(50, v, V.oran);
      s.innerHTML = '<div class="kk ar-sonuc"><div><small>Geçmek için finalden</small><b>' + (g > 100 ? "–" : g) + "</b><span>" + (g > 100 ? "Bu vizeyle mümkün değil" : "en az") + "</span></div></div>";
      t.innerHTML = '<div class="kk ar-tab"><h3>Harf notuna göre</h3>' + [["AA", 90], ["BA", 85], ["BB", 75], ["CB", 70], ["CC", 60], ["DC", 55], ["DD", 50]].map(function (x) { var f = gereken(x[1], v, V.oran); return '<p class="' + (f > 100 ? "yok" : "") + '"><b data-ceviri-yok>' + x[0] + '</b><i aria-hidden="true"><u style="width:' + Math.min(100, f) + '%"></u></i><span>' + (f > 100 ? "Mümkün değil" : "<b>" + f + "</b>") + "</span></p>"; }).join("") + "</div>";
    },
    giris: function (t) { var u = kok.querySelector("[data-surgu]"), s = "surgu" in t.dataset; if (s) { V.vize = t.value; kok.querySelector('[data-v="vize"]').value = t.value; } else if (t.dataset.v === "vize") u.value = n(t.value) || 0; u.style.setProperty("--d", u.value + "%"); return s || undefined; },
    tik: function (d) { if (d.oran) { V.oran = +d.oran; return true; } if (d.fac) { var f = V.finaller[+d.fac]; V.vize = f.v; V.oran = f.o; setTimeout(function () { scrollTo({ top: 0, behavior: "smooth" }); }, 0); return true; } },
    form: function (f) { var a = f.a.value.trim(), v = n(V.vize); if (!a) return; if (!(v >= 0 && v <= 100)) { haberSade("Önce vize notunu yaz."); return; } V.finaller = V.finaller.filter(function (x) { return x.a !== a; }).concat({ a: a, v: String(V.vize), o: V.oran }); return true; }
  };
  A.devam = {
    ciz: function () {
      return (V.devam.length ? V.devam.map(function (d, i) {
        var h = hak(d), p = h.izin ? Math.min(100, (d.y || 0) / h.izin * 100) : 100;
        return '<div class="kk dv" data-i="' + i + '"><div class="dv-ust"><b data-ceviri-yok>' + e(d.a) + '</b><button type="button" class="ar-x" data-sil="devam" aria-label="Dersi sil">' + IK.sil + '</button></div><p class="dv-k' + (h.kalan < 0 ? " asti" : h.kalan <= h.izin * 0.25 ? " az" : "") + '">' + (h.kalan < 0 ? "Sınır aşıldı" : "<b>" + h.kalan + "</b> <span>saat hakkın kaldı</span>") + '</p><i class="dv-c"><u style="width:' + p + '%"></u></i><div class="dv-alt"><span>' + (d.y || 0) + " / " + h.izin + ' saat</span><div><button type="button" data-y="-1" aria-label="Bir saat azalt"' + (d.y ? "" : " disabled") + ">" + IK.eksi + '</button><button type="button" data-y="1" aria-label="Bir saat ekle">' + IK.arti + "</button></div></div>" + (d.s > 1 ? '<button type="button" class="kd ikincil" data-y="' + d.s + '">Bu hafta gitmedim (' + d.s + " saat)</button>" : "") + "</div>";
      }).join("") : bos("Henüz ders eklemedin. İlk dersini ekle, devamsızlık hakkını hesaplayalım.")) +
        '<form class="kk" data-form><h3>Ders ekle</h3>' + alan("Ders adı", '<input name="a" required maxlength="60" autocomplete="off">') + '<div class="ar-iki">' + alan("Haftalık ders saati", '<input name="s" inputmode="numeric" value="3" required>') + alan("Kaç hafta", '<input name="w" inputmode="numeric" value="14" required>') + '</div><div class="ks" data-tip="t"><button type="button" class="aktif" data-t="t">Teorik ders</button><button type="button" data-t="u">Uygulama</button></div><button class="kd" type="submit">Ders ekle</button></form>' +
        '<p class="kn">Yönetmeliğe göre teorik derslerin en az %70’ine, uygulamaların en az %80’ine katılman gerekir. Yoklamayı dersin hocası tutar, son söz onundur.</p>';
    },
    tik: function (d, b, i) { if (d.y) { V.devam[i].y = Math.max(0, (V.devam[i].y || 0) + +d.y); return true; } if (d.t) { b.parentNode.querySelectorAll("button").forEach(function (x) { x.classList.toggle("aktif", x === b); }); } },
    form: function (f) { var a = f.a.value.trim(); if (!a) return; V.devam.push({ a: a, s: Math.max(1, Math.min(40, n(f.s.value) || 3)), w: Math.max(1, Math.min(30, n(f.w.value) || 14)), t: kok.querySelector("[data-tip] .aktif").dataset.t, y: 0 }); return true; }
  };
  A.sayac = {
    ciz: function () {
      var l = sirali(), ilk = l.filter(function (s) { return T(s.t) >= bugun; })[0], g = ilk && fark(bugun, T(ilk.t)), hz = hazirSinav().length;
      return (ilk ? '<div class="kk ar-sonuc sy-ilk"><div><small data-ceviri-yok>' + e(ilk.a) + "</small><b>" + (g ? g : "Bugün") + "</b><span>" + (g ? "gün kaldı" : ilk.s ? "Saat " + ilk.s : "Başarılar") + "</span></div></div>" : "") +
        (l.length ? '<div class="kk sy">' + l.map(function (s) {
          var g = fark(bugun, T(s.t)); return '<div class="sy-s' + (g < 0 ? " g" : "") + '" data-i="' + V.sinavlar.indexOf(s) + '"><div class="sy-g">' + (g > 0 ? "<b>" + g + "</b><span>gün</span>" : "<span>" + (g === 0 ? "Bugün" : "Geçti") + "</span>") + '</div><div class="sy-a"><b data-ceviri-yok>' + e(s.a) + "</b><small>" + T(s.t).toLocaleDateString("tr-TR", { day: "numeric", month: "long", weekday: "long" }) + (s.s ? " · " + e(s.s) : "") + '</small></div><button type="button" class="ar-x" data-sil="sinavlar" aria-label="Sınavı sil">' + IK.sil + "</button></div>";
        }).join("") + "</div>" : bos("Sınavlarını ekle, kalan günleri burada gör.")) +
        (hz ? '<button type="button" class="kd ikincil ar-ara" data-ekle="hazir">Derslerimin sınavlarını ekle (' + hz + ")</button>" : "") +
        '<form class="kk" data-form><h3>Sınav ekle</h3>' + alan("Sınavın adı", '<input name="a" required maxlength="60" autocomplete="off">') + '<div class="ar-iki">' + alan("Tarih", '<input name="t" type="date" required>') + alan("Saat (isteğe bağlı)", '<input name="s" type="time">') + '</div><button class="kd" type="submit">Sınav ekle</button></form>';
    },
    tik: function (d) { if (d.ekle === "hazir") { V.sinavlar = V.sinavlar.concat(hazirSinav()); return true; } },
    form: function (f) { var a = f.a.value.trim(); if (!a || !/^\d{4}-\d\d-\d\d$/.test(f.t.value)) return; V.sinavlar.push({ a: a, t: f.t.value, s: f.s.value }); return true; }
  };
  A.pomodoro = {
    ciz: function () {
      pGunKontrol(); var k = pKalan(), g = [], i, d, en = 1, hazir = V.pomo.is + "," + V.pomo.ara; for (i = 6; i >= 0; i--) { d = new Date(bugun); d.setDate(d.getDate() - i); var m = P.gecmis[tarihAnahtar(d)] || 0; en = Math.max(en, m); g.push([d.toLocaleDateString("tr-TR", { weekday: "short" }), m]); }
      var top = g.reduce(function (t, x) { return t + x[1]; }, 0), nok = ""; for (i = 0; i < 4; i++) nok += '<i class="' + (i < P.sayi % 4 || P.sayi && P.sayi % 4 === 0 && P.tur === "ara" ? "d" : "") + '"></i>';
      return '<div class="kk po"><input class="po-ne" data-pne maxlength="60" placeholder="Ne çalışıyorsun?" aria-label="Ne çalışıyorsun?" value="' + e(P.ne) + '"><div class="po-halka" style="--p:' + (1 - k / pSure()) + '"><div><small>' + (P.tur === "is" ? "Çalışma" : P.sayi && P.sayi % 4 === 0 ? "Uzun mola" : "Mola") + '</small><span class="po-sure" role="timer" data-ceviri-yok>' + sure(k) + '</span></div></div><div class="po-nok" aria-hidden="true">' + nok + '</div><div class="po-d"><button type="button" class="kd" data-pb>' + (P.bit ? "Duraklat" : P.kal ? "Devam et" : "Başlat") + '</button><button type="button" class="kd ikincil" data-ps>' + (P.tur === "ara" ? "Molayı geç" : "Sıfırla") + "</button></div></div>" +
        '<div class="kk"><h3>Süreler</h3>' + bolme("po", [["25,5", "25 + 5"], ["50,10", "50 + 10"], ["90,20", "90 + 20"]], hazir, "Hazır süreler").replace(/<button/g, P.bit ? "<button disabled" : "<button") + '<div class="ar-iki">' + alan("Çalışma (dakika)", '<input data-psure="is" inputmode="numeric" value="' + V.pomo.is + '"' + (P.bit ? " disabled" : "") + ">") + alan("Mola (dakika)", '<input data-psure="ara" inputmode="numeric" value="' + V.pomo.ara + '"' + (P.bit ? " disabled" : "") + ">") + "</div></div>" +
        '<div class="kk"><h3>Son 7 gün</h3><p><span>Toplam ' + top + " dakika</span> · <span>Bugün " + P.sayi + ' tur</span></p><div class="po-haf" aria-hidden="true">' + g.map(function (x) { return "<div><i><u style=\"height:" + Math.round(x[1] / en * 100) + '%"></u></i><span data-ceviri-yok>' + x[0] + "</span></div>"; }).join("") + '</div></div><p class="kn">Dört turda bir uzun mola verilir. Süre bitince sesle haber veririz; bunun için sayfa açık kalmalı.</p>';
    },
    giris: function (t) { if ("pne" in t.dataset) { P.ne = t.value; pYaz(); } },
    degis: function (t) { if (t.dataset.psure) { var x = Math.round(n(t.value)); V.pomo[t.dataset.psure] = Math.max(1, Math.min(t.dataset.psure === "is" ? 180 : 60, x || 5)); P.kal = 0; pYaz(); return true; } },
    tik: function (d) {
      if (d.po) { var x = d.po.split(","); V.pomo = { is: +x[0], ara: +x[1] }; P.kal = 0; }
      else if ("pb" in d) { if (P.bit) { P.kal = pKalan(); P.bit = 0; } else { P.bit = Date.now() + pKalan() * 1000; P.kal = 0; } ekranAcik(!!P.bit); }
      else if ("ps" in d) { P.bit = 0; P.kal = 0; P.tur = "is"; ekranAcik(false); } else return;
      pYaz(); return true;
    }
  };
  function haberSade(m) { if (window.kcBildirim) kcBildirim(m); }

  /* ---- çizim ve olaylar ---- */
  function sonuc() { if (A[acik] && A[acik].sonuc) A[acik].sonuc(); }
  function ciz() {
    if (!acik) {
      kok.innerHTML = '<header class="kh kh-araclar kh-esya"><div class="kh-yazi"><small>Dönem boyunca lazım olacak</small><h1>Araçlar</h1></div><picture><source media="(min-width:821px)" srcset="/gorseller/sayfa/araclar.webp?v=1" width="1000" height="627"><img src="/gorseller/sayfa/araclar-d.webp?v=1" alt="" loading="lazy" width="560" height="812"></picture></header><label class="nt-ara ar-bul">' + IK.ara + '<input type="search" data-ara placeholder="Araç ara" aria-label="Araç ara" autocomplete="off" value="' + e(aranan) + '"></label><div id="ar-l">' + listeHtml() + "</div>"; return;
    }
    if (!A[acik]) { kok.innerHTML = ustu(acik) + bos("Açılıyor…"); return; }
    kok.innerHTML = ustu(acik) + '<div class="ar-ic ar-' + acik + '">' + A[acik].ciz() + "</div>"; sonuc(); if (acik === "pomodoro") pTik();
    if (window.KC_SECIM) kok.querySelectorAll("select").forEach(function (s) { KC_SECIM.bagla(s, { baslik: s.getAttribute("aria-label") || "Seç", kisa: !!s.closest(".ar-d") }); });
    if (A[acik].sonra) A[acik].sonra();
  }
  /* Ekran yeniden çizilince klavye odağı aynı düğmede kalsın */
  function yenile(b) { var im = b && b.isConnected && b.outerHTML.replace(/ (class|aria-pressed)="[^"]*"/g, "").slice(0, 80), y = scrollY; ciz(); if (scrollY !== y) scrollTo(0, y); if (im) [].some.call(kok.querySelectorAll("button"), function (x) { if (x.outerHTML.replace(/ (class|aria-pressed)="[^"]*"/g, "").slice(0, 80) !== im) return false; x.focus({ preventScroll: true }); return true; }); }
  var ekYuk = null;
  function ekYukle() { return ekYuk || (ekYuk = new Promise(function (t, r) { var s = document.createElement("script"); s.src = EK; s.onload = t; s.onerror = function () { ekYuk = null; s.remove(); r(); }; document.head.appendChild(s); })); }
  function git(id) {
    if (id && !AD[id]) return; if (acik && A[acik] && A[acik].kapan) A[acik].kapan();
    if (id) { var c = sayim(); c[id] = (+c[id] || 0) + 1; try { localStorage.setItem("kc-arac-say", JSON.stringify(c)); } catch (x) {} }
    acik = id; ciz(); scrollTo({ top: 0 }); document.dispatchEvent(new CustomEvent("kc-geri"));
    if (id && !A[id]) ekYukle().then(function () { if (acik === id) ciz(); }, function () { if (acik === id) kok.innerHTML = ustu(id) + bos("Araç açılamadı. İnternetini kontrol edip yeniden dene."); });
  }

  kok.addEventListener("input", function (ev) {
    var t = ev.target, d = t.dataset; if ("ara" in d) { aranan = t.value; document.getElementById("ar-l").innerHTML = listeHtml(); return; }
    var o = A[acik]; if (!o) return; var f = o.giris && o.giris(t);
    if (d.v) V[d.v] = t.value; else if (d.f) V.dersler[+t.closest(".ar-d").dataset.i][d.f] = t.value; else if (!f) return;
    yaz(); sonuc();
  });
  kok.addEventListener("change", function (ev) {
    var t = ev.target, o = A[acik]; if (t.dataset.f === "h" && t.closest(".ar-d")) { V.dersler[+t.closest(".ar-d").dataset.i].h = t.value; yaz(); sonuc(); }
    else if (o && o.degis && o.degis(t)) { yaz(); ciz(); }
  });
  kok.addEventListener("click", function (ev) {
    var b = ev.target.closest("button"); if (!b || b.disabled) return; var d = b.dataset, i = b.closest("[data-i]"); i = i ? +i.dataset.i : -1;
    if (d.ac) return git(d.ac); if ("geri" in d) return git("");
    if (d.sil && Array.isArray(V[d.sil])) V[d.sil].splice(i, 1); else if (!A[acik] || !A[acik].tik || !A[acik].tik(d, b, i)) return;
    yaz(); yenile(b);
  });
  kok.addEventListener("submit", function (ev) { ev.preventDefault(); var o = A[acik]; if (o && o.form && o.form(ev.target.elements, ev.target)) { yaz(); ciz(); } });
  window.KC_ARACLAR = {
    acik: function () { return !!acik; }, ac: git, kapat: function () { git(""); },
    kisa: function (kac) { return enCok(kac).map(function (k) { return satir(k, "arac"); }).join(""); },
    ekle: function (id, o) { A[id] = o; }, ic: { V: V, IK: IK, S: S, e: e, n: n, tr: tr, yaz: yaz, ciz: ciz, kok: kok, alan: alan, bolme: bolme, bos: bos, sure: sure, haber: haberSade, sirali: sirali }
  };
  ciz();
})();
