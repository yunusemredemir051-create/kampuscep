/* KampüsCepte — Araçlar: ortalama, finalden kaç almalıyım, devamsızlık, sınav sayacı, Pomodoro.
   Girilenler yalnızca bu cihazda durur (localStorage "kc-araclar").
   Kaynak: Fırat Üniversitesi Önlisans ve Lisans Eğitim-Öğretim Senato Esasları (ara sınav payı %40–60, finalde en az 50, harf aralıkları)
   ve 8 Temmuz 2024 tarihli Önlisans ve Lisans Eğitim-Öğretim Yönetmeliği madde 22 (teorikte %70, uygulamada %80 devam). */
(function () {
  "use strict";
  var kok = document.getElementById("ar"); if (!kok) return;
  var S = function (d) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + "</svg>"; };
  var IK = {
    ortalama: S('<rect x="4.5" y="3" width="15" height="18" rx="3"/><path d="M8.5 7.5h7M8.5 12h.01M12 12h.01M15.5 12h.01M8.5 16h.01M12 16h.01M15.5 16h.01"/>'),
    final: S('<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r=".6"/>'),
    devam: S('<circle cx="9.5" cy="8" r="3.5"/><path d="M3 20c.6-3.6 3-5.5 6.5-5.5 1.500 0 2.800.35 3.800 1M15 18.500l2 2 4-4.500"/>'),
    sayac: S('<rect x="3.500" y="5" width="17" height="15.500" rx="3"/><path d="M8 3v4M16 3v4M3.500 10h17M12 13v3l2 1.200"/>'),
    pomodoro: S('<circle cx="12" cy="13.500" r="7.500"/><path d="M12 9.500v4l2.500 1.500M9.500 2.500h5"/>'),
    sil: S('<path d="M6 6l12 12M18 6L6 18"/>'), git: S('<path d="M9 5l7 7-7 7"/>'), arti: S('<path d="M12 5v14M5 12h14"/>'), eksi: S('<path d="M5 12h14"/>')
  };
  var AD = {
    ortalama: ["Ortalama hesapla", "Dönem ve genel ortalaman"],
    final: ["Finalden kaç almalıyım?", "Vizeni yaz, gereken notu gör"],
    devam: ["Devamsızlık takibi", "Kaç saat hakkın kaldığını bil"],
    sayac: ["Sınav sayacı", "Sınavlarına kaç gün var?"],
    pomodoro: ["Pomodoro", "Odaklan, mola ver, tekrarla"]
  };
  var e = function (s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  var V = { dersler: [], devam: [], sinavlar: [], vize: "", oran: 40, eskiO: "", eskiK: "", pomo: { is: 25, ara: 5 } };
  try { Object.assign(V, JSON.parse(localStorage.getItem("kc-araclar") || "{}")); } catch (x) {}
  function yaz() { try { localStorage.setItem("kc-araclar", JSON.stringify(V)); } catch (x) {} }
  var n = function (x) { var v = parseFloat(String(x).replace(",", ".")); return isFinite(v) ? v : NaN; }, tr = function (x, b) { return x.toFixed(b == null ? 2 : b).replace(".", ","); };
  var HARF = { AA: 4, BA: 3.5, BB: 3, CB: 2.5, CC: 2, DC: 1.5, DD: 1, FF: 0 };
  if (!V.dersler.length) V.dersler = [{ a: "", k: 5, h: "AA" }, { a: "", k: 5, h: "BB" }, { a: "", k: 5, h: "CC" }];
  var acik = "";

  /* ---- hesaplar ---- */
  function ortHesap() {
    var k = 0, p = 0; V.dersler.forEach(function (d) { var x = n(d.k) || 0; k += x; p += x * (HARF[d.h] || 0); });
    var o = k ? p / k : NaN, ek = n(V.eskiK), eo = n(V.eskiO);
    return { o: o, k: k, g: k && ek > 0 && eo >= 0 && eo <= 4 ? (p + ek * eo) / (k + ek) : NaN };
  }
  /* Başarı notu tam sayıya yuvarlanır (0,5 ve üstü yukarı); finalde en az 50 gerekir */
  function gereken(hedef) { var v = n(V.vize), w = V.oran / 100; var f = Math.ceil((hedef - 0.5 - v * w) / (1 - w) - 1e-9); return Math.max(50, f); }
  function hak(d) { var top = (n(d.s) || 0) * (n(d.w) || 14), izin = Math.floor(top * (d.t === "u" ? 0.2 : 0.3) + 1e-9); return { izin: izin, kalan: izin - (d.y || 0) }; }
  var sirali = function () { return V.sinavlar.slice().sort(function (a, b) { return a.t < b.t ? -1 : 1; }); };

  /* ---- Pomodoro: bitiş saati saklanır, sayfa kapansa da süre doğru kalır ---- */
  var P = { tur: "is", bit: 0, kal: 0, sayi: 0, gun: "" };
  try { Object.assign(P, JSON.parse(localStorage.getItem("kc-pomo") || "{}")); } catch (x) {}
  function pYaz() { try { localStorage.setItem("kc-pomo", JSON.stringify(P)); } catch (x) {} }
  function pSure() { return (P.tur === "is" ? V.pomo.is : P.sayi && P.sayi % 4 === 0 ? V.pomo.ara * 3 : V.pomo.ara) * 60; }
  function pKalan() { return P.bit ? Math.max(0, Math.round((P.bit - Date.now()) / 1000)) : P.kal || pSure(); }
  function pGunKontrol() { var g = tarihAnahtar(new Date()); if (P.gun !== g) { P.gun = g; P.sayi = 0; } }
  setInterval(function () {
    if (P.bit && Date.now() >= P.bit) {
      pGunKontrol(); var isti = P.tur === "is"; if (isti) P.sayi++; P.tur = isti ? "ara" : "is"; P.bit = 0; P.kal = 0; pYaz();
      if (window.KC_SES) { KC_SES.cal("basari"); KC_SES.titret && KC_SES.titret(200); }
      if (window.kcBildirim) kcBildirim(isti ? "Süre doldu, mola zamanı" : "Mola bitti, çalışmaya dön", "ok");
      if (acik === "pomodoro") ciz(); else if (!acik) ozetler();
    } else if (acik === "pomodoro" && P.bit) pTik();
  }, 500);
  function pTik() {
    var k = pKalan(), b = kok.querySelector(".po-sure"); if (!b) return;
    b.textContent = String(Math.floor(k / 60)).padStart(2, "0") + ":" + String(k % 60).padStart(2, "0");
    kok.querySelector(".po-halka").style.setProperty("--p", 1 - k / pSure());
  }

  /* ---- ekranlar ---- */
  function ozet(id) {
    if (id === "ortalama") { var o = ortHesap(); return V.dersler.some(function (d) { return d.a; }) && !isNaN(o.o) ? tr(o.o) : ""; }
    if (id === "devam" && V.devam.length) { var m = V.devam.map(hak).sort(function (a, b) { return a.kalan - b.kalan; })[0]; return m.kalan < 0 ? "Sınır aşıldı" : m.kalan + " saat"; }
    if (id === "sayac") { var s = sirali().filter(function (x) { return T(x.t) >= bugun; })[0]; if (s) { var g = fark(bugun, T(s.t)); return g === 0 ? "Bugün" : g + " gün"; } }
    if (id === "pomodoro" && P.bit) return P.tur === "is" ? "Çalışıyor" : "Mola";
    return "";
  }
  function ozetler() { kok.querySelectorAll("[data-ac]").forEach(function (b) { b.querySelector("em").textContent = ozet(b.dataset.ac); }); }
  var ustu = function (id) { return '<div class="ar-ust"><button type="button" class="ar-geri" data-geri aria-label="Araçlara dön">' + IK.git + "</button><h2>" + AD[id][0] + "</h2></div>"; };
  var alan = function (ad, ic) { return '<label class="ka"><span>' + ad + "</span>" + ic + "</label>"; };
  var E = {
    "": function () {
      return '<header class="kh kh-araclar"><div class="kh-yazi"><small>Dönem boyunca lazım olacak</small><h1>Araçlar</h1></div><img src="gorseller/ortalama.webp" alt="" width="720" height="667"></header><div class="kl">' +
        Object.keys(AD).map(function (k) { return '<button type="button" class="kl-s" data-ac="' + k + '"><span class="kl-ik">' + IK[k] + '</span><span class="kl-or"><b>' + AD[k][0] + "</b><small>" + AD[k][1] + "</small></span><em>" + ozet(k) + "</em>" + IK.git + "</button>"; }).join("") + "</div>" +
        '<h2 class="kg">Bağlantılar</h2><div class="kl"><a class="kl-s" href="https://www.firat.edu.tr/" target="_blank" rel="noopener"><span class="kl-or"><b>Fırat Üniversitesi</b><small data-ceviri-yok>firat.edu.tr</small></span>' + IK.git + '</a><a class="kl-s" href="https://ybs.firat.edu.tr/" target="_blank" rel="noopener"><span class="kl-or"><b>YBS Bölümü</b><small data-ceviri-yok>ybs.firat.edu.tr</small></span>' + IK.git + "</a></div>";
    },
    ortalama: function () {
      return ustu("ortalama") + '<div class="kk ar-sonuc" id="ar-s"></div><div class="kk"><div class="ar-ds"><span>Ders</span><span>AKTS</span><span>Not</span><span></span></div>' +
        V.dersler.map(function (d, i) { return '<div class="ar-d" data-i="' + i + '"><input data-f="a" placeholder="Ders adı" aria-label="Ders adı" value="' + e(d.a) + '"><input data-f="k" inputmode="numeric" aria-label="AKTS kredisi" value="' + e(d.k) + '"><select data-f="h" aria-label="Harf notu">' + Object.keys(HARF).map(function (h) { return "<option" + (h === d.h ? " selected" : "") + ">" + h + "</option>"; }).join("") + '</select><button type="button" class="ar-x" data-sil="dersler" aria-label="Dersi sil">' + IK.sil + "</button></div>"; }).join("") +
        '<button type="button" class="kd ikincil" data-ekle="ders">Ders ekle</button></div><div class="kk"><h3>Genel ortalamaya ekle</h3><p>Önceki dönemlerden gelen ortalamanı ve toplam AKTS kredini yaz.</p><div class="ar-iki">' +
        alan("Önceki ortalama", '<input data-v="eskiO" inputmode="decimal" placeholder="2,75" value="' + e(V.eskiO) + '">') + alan("Önceki AKTS", '<input data-v="eskiK" inputmode="numeric" placeholder="60" value="' + e(V.eskiK) + '">') + "</div></div>";
    },
    final: function () {
      return ustu("final") + '<div class="kk"><div class="ar-iki">' + alan("Vize notun", '<input data-v="vize" inputmode="decimal" placeholder="45" value="' + e(V.vize) + '">') +
        '<div class="ka"><span>Vizenin payı</span><div class="ks ks-k">' + [40, 50, 60].map(function (o) { return '<button type="button" data-oran="' + o + '"' + (V.oran === o ? ' class="aktif"' : "") + ">%" + o + "</button>"; }).join("") + '</div></div></div></div><div id="ar-s"></div><p class="kn">Pay ders bilgi formunda yazar; ara sınav %40 ile %60 arasında sayılır ve finalde en az 50 gerekir. Çan sistemi uygulanan derslerde harf notu değişebilir. Tıp ve Diş Hekimliği kendi yönetmeliğini kullanır.</p>';
    },
    devam: function () {
      return ustu("devam") + (V.devam.length ? V.devam.map(function (d, i) {
        var h = hak(d), p = h.izin ? Math.min(100, (d.y || 0) / h.izin * 100) : 100;
        return '<div class="kk dv" data-i="' + i + '"><div class="dv-ust"><b data-ceviri-yok>' + e(d.a) + '</b><button type="button" class="ar-x" data-sil="devam" aria-label="Dersi sil">' + IK.sil + '</button></div><p class="dv-k' + (h.kalan < 0 ? " asti" : h.kalan <= h.izin * 0.25 ? " az" : "") + '">' + (h.kalan < 0 ? "Sınır aşıldı" : "<b>" + h.kalan + "</b> <span>saat hakkın kaldı</span>") + '</p><i class="dv-c"><u style="width:' + p + '%"></u></i><div class="dv-alt"><span>' + (d.y || 0) + " / " + h.izin + ' saat</span><div><button type="button" data-y="-1" aria-label="Bir saat azalt"' + (d.y ? "" : " disabled") + ">" + IK.eksi + '</button><button type="button" data-y="1" aria-label="Bir saat devamsızlık ekle">' + IK.arti + "</button></div></div></div>";
      }).join("") : '<div class="kb"><p>Henüz ders eklemedin. İlk dersini ekle, devamsızlık hakkını hesaplayalım.</p></div>') +
        '<form class="kk" data-form="devam"><h3>Ders ekle</h3>' + alan("Ders adı", '<input name="a" required maxlength="60">') + '<div class="ar-iki">' + alan("Haftalık ders saati", '<input name="s" inputmode="numeric" value="3" required>') + alan("Kaç hafta", '<input name="w" inputmode="numeric" value="14" required>') + '</div><div class="ks" data-tip="t"><button type="button" class="aktif" data-t="t">Teorik ders</button><button type="button" data-t="u">Uygulama</button></div><button class="kd" type="submit">Ders ekle</button></form><p class="kn">Yönetmeliğe göre teorik derslerin en az %70\'ine, uygulamaların en az %80\'ine katılman gerekir. Tıp ve Diş Hekimliği farklı oran kullanabilir.</p>';
    },
    sayac: function () {
      var l = sirali();
      return ustu("sayac") + (l.length ? '<div class="kk sy">' + l.map(function (s) {
        var g = fark(bugun, T(s.t)); return '<div class="sy-s' + (g < 0 ? " g" : "") + '" data-i="' + V.sinavlar.indexOf(s) + '"><div class="sy-g">' + (g > 0 ? "<b>" + g + "</b><span>gün</span>" : "<span>" + (g === 0 ? "Bugün" : "Geçti") + "</span>") + '</div><div class="sy-a"><b data-ceviri-yok>' + e(s.a) + "</b><small>" + T(s.t).toLocaleDateString("tr-TR", { day: "numeric", month: "long", weekday: "long" }) + '</small></div><button type="button" class="ar-x" data-sil="sinavlar" aria-label="Sınavı sil">' + IK.sil + "</button></div>";
      }).join("") + "</div>" : '<div class="kb"><p>Sınavlarını ekle, kalan günleri burada gör.</p></div>') +
        '<form class="kk" data-form="sinav"><h3>Sınav ekle</h3>' + alan("Sınavın adı", '<input name="a" required maxlength="60">') + alan("Tarih", '<input name="t" type="date" required>') + '<button class="kd" type="submit">Sınav ekle</button></form>';
    },
    pomodoro: function () {
      pGunKontrol(); var k = pKalan();
      return ustu("pomodoro") + '<div class="kk po"><div class="ks">' + [[25, 5], [50, 10]].map(function (x) { return '<button type="button" data-po="' + x + '"' + (V.pomo.is === x[0] ? ' class="aktif"' : "") + (P.bit ? " disabled" : "") + ' data-ceviri-yok>' + x[0] + " + " + x[1] + "</button>"; }).join("") + '</div><div class="po-halka" style="--p:' + (1 - k / pSure()) + '"><div><small>' + (P.tur === "is" ? "Çalışma" : "Mola") + '</small><b class="po-sure" data-ceviri-yok></b></div></div><div class="po-d"><button type="button" class="kd" data-pb>' + (P.bit ? "Duraklat" : P.kal ? "Devam et" : "Başlat") + '</button><button type="button" class="kd ikincil" data-ps>' + (P.tur === "is" ? "Sıfırla" : "Molayı atla") + '</button></div><p class="po-n">Bugün tamamlanan tur: <b>' + P.sayi + '</b></p></div><p class="kn">Dört turda bir uzun mola verilir. Süre bitince sesle haber veririz; bunun için sayfa açık kalmalı.</p>';
    }
  };
  function sonuc() {
    var s = document.getElementById("ar-s"); if (!s) return;
    if (acik === "ortalama") {
      var o = ortHesap();
      s.innerHTML = '<div><small>Dönem ortalaması</small><b>' + (isNaN(o.o) ? "–" : tr(o.o)) + "</b><span>" + o.k + " AKTS</span></div>" + (isNaN(o.g) ? "" : "<div><small>Genel ortalama</small><b>" + tr(o.g) + "</b></div>");
    } else if (acik === "final") {
      var v = n(V.vize);
      if (!(v >= 0 && v <= 100)) { s.innerHTML = '<div class="kb"><p>Vize notunu 0 ile 100 arasında yaz, sonucu hemen gör.</p></div>'; return; }
      var gec = gereken(50), sat = [["DD", 50], ["DC", 55], ["CC", 60], ["CB", 70], ["BB", 75], ["BA", 85], ["AA", 90]];
      s.innerHTML = '<div class="kk ar-sonuc"><div><small>Geçmek için finalden</small><b>' + (gec > 100 ? "–" : gec) + "</b><span>" + (gec > 100 ? "Bu vizeyle mümkün değil" : "en az") + '</span></div></div><div class="kk ar-tab"><h3>Harf notuna göre</h3>' + sat.map(function (x) { var f = gereken(x[1]); return '<p class="' + (f > 100 ? "yok" : "") + '"><b data-ceviri-yok>' + x[0] + "</b><span>" + (f > 100 ? "Mümkün değil" : "<b>" + f + "</b>") + "</span></p>"; }).join("") + "</div>";
    }
  }
  function ciz() {
    kok.innerHTML = E[acik](); sonuc(); if (acik === "pomodoro") pTik();
    if (window.KC_SECIM) kok.querySelectorAll("select").forEach(function (s) { KC_SECIM.bagla(s, { baslik: "Harf notu", kisa: true }); });
  }
  /* Ana sayfadaki kısa liste: en çok açılan araçlar önce gelir ("kc-arac-say") */
  function sayim() { try { return JSON.parse(localStorage.getItem("kc-arac-say")) || {}; } catch (x) { return {}; } }
  function kisa(kac) {
    var c = sayim(), l = ["final", "ortalama", "sayac", "devam", "pomodoro"]; l = l.map(function (k, i) { return [k, +c[k] || 0, i]; }).sort(function (a, b) { return b[1] - a[1] || a[2] - b[2]; });
    return l.slice(0, kac).map(function (x) { var k = x[0]; return '<button type="button" class="kl-s" data-arac="' + k + '"><span class="kl-ik">' + IK[k] + '</span><span class="kl-or"><b>' + AD[k][0] + "</b><small>" + AD[k][1] + "</small></span><em>" + ozet(k) + "</em>" + IK.git + "</button>"; }).join("");
  }
  function git(id) { if (id) { var c = sayim(); c[id] = (+c[id] || 0) + 1; try { localStorage.setItem("kc-arac-say", JSON.stringify(c)); } catch (x) {} } acik = id; ciz(); scrollTo({ top: 0 }); document.dispatchEvent(new CustomEvent("kc-geri")); }

  kok.addEventListener("input", function (ev) {
    var t = ev.target;
    if (t.dataset.v) V[t.dataset.v] = t.value; else if (t.dataset.f) V.dersler[+t.closest(".ar-d").dataset.i][t.dataset.f] = t.value; else return;
    yaz(); sonuc();
  });
  kok.addEventListener("change", function (ev) { if (ev.target.dataset.f === "h") { V.dersler[+ev.target.closest(".ar-d").dataset.i].h = ev.target.value; yaz(); sonuc(); } });
  kok.addEventListener("click", function (ev) {
    var b = ev.target.closest("button"); if (!b) return; var d = b.dataset, i = b.closest("[data-i]"); i = i ? +i.dataset.i : -1;
    if (d.ac) return git(d.ac); if ("geri" in d) return git("");
    if (d.ekle) V.dersler.push({ a: "", k: 5, h: "AA" });
    else if (d.sil) V[d.sil].splice(i, 1);
    else if (d.oran) V.oran = +d.oran;
    else if (d.y) V.devam[i].y = Math.max(0, (V.devam[i].y || 0) + +d.y);
    else if (d.t) { b.parentNode.querySelectorAll("button").forEach(function (x) { x.classList.toggle("aktif", x === b); }); return; }
    else if (d.po) { var x = d.po.split(","); V.pomo = { is: +x[0], ara: +x[1] }; P.kal = 0; pYaz(); }
    else if ("pb" in d) { if (P.bit) { P.kal = pKalan(); P.bit = 0; } else { P.bit = Date.now() + pKalan() * 1000; P.kal = 0; } pYaz(); }
    else if ("ps" in d) { P.bit = 0; P.kal = 0; if (P.tur !== "is") P.tur = "is"; pYaz(); }
    else return;
    yaz(); ciz();
  });
  kok.addEventListener("submit", function (ev) {
    ev.preventDefault(); var f = ev.target, a = f.elements.a.value.trim(); if (!a) return;
    if (f.dataset.form === "devam") V.devam.push({ a: a, s: Math.max(1, Math.min(40, n(f.elements.s.value) || 3)), w: Math.max(1, Math.min(30, n(f.elements.w.value) || 14)), t: f.querySelector("[data-tip] .aktif").dataset.t, y: 0 });
    else V.sinavlar.push({ a: a, t: f.elements.t.value });
    yaz(); ciz();
  });
  window.KC_ARACLAR = { acik: function () { return !!acik; }, ac: git, kisa: kisa, kapat: function () { git(""); } };
  ciz();
})();
