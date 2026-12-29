/* KampüsCepte — Araçlar'ın ikinci parçası: ders programı, final planı, PDF, kaynakça, kelime sayacı, karekod, bütçe, masraf, hatırlatıcı, birim.
   araclar.js bu dosyayı ilk araç açılınca yükler. Hesapların hepsi cihazda yapılır, hiçbir dosya ya da yazı dışarı gönderilmez.
   Kayıt: kc-araclar içinde program, kaynak, butce, masraf, hatirlat, birim, karekod · kelime sayacının metni kc-metin · final planı kc-final ve kc-plan-ok (Notlar ile ortak). */
(function () {
  "use strict";
  var A = window.KC_ARACLAR; if (!A) return;
  var I = A.ic, V = I.V, IK = I.IK, S = I.S, e = I.e, n = I.n, yaz = I.yaz, ciz = I.ciz, kok = I.kok, alan = I.alan, bolme = I.bolme, bos = I.bos, haber = I.haber;
  var al = function (s) { return kok.querySelector(s); }, bugunK = function () { return tarihAnahtar(new Date()); };
  var KOPYA = S('<rect x="8.500" y="8.500" width="11" height="11.500" rx="2.500"/><path d="M15.500 8.500v-2A2.500 2.500 0 0 0 13 4H7a2.500 2.500 0 0 0-2.500 2.500V13A2.500 2.500 0 0 0 7 15.500h1.500"/>'), INDIR = S('<path d="M12 4v11M7.500 11l4.500 4.500 4.500-4.500M5 20h14"/>'), FOTO = S('<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.500"/>'), SOL = S('<path d="M15 5l-7 7 7 7"/>');
  var kimlik = function () { return Date.now().toString(36) + Math.floor(Math.random() * 1296).toString(36); };
  var sec = function (ad, l, secili, ek) { return '<select aria-label="' + ad + '" ' + (ek || "") + ">" + l.map(function (x) { return '<option value="' + e(x[0]) + '"' + (String(x[0]) === String(secili) ? " selected" : "") + ">" + e(x[1]) + "</option>"; }).join("") + "</select>"; };
  var secAlan = function (ad, l, s, ek) { return '<div class="ka"><span>' + ad + "</span>" + sec(ad, l, s, ek) + "</div>"; };

  /* Dosyayı telefona verir: paylaşma penceresi varsa o, yoksa indirme. Android uygulamasının içinde ikisi de yok */
  async function ver(b, ad) {
    var f = new File([b], ad, { type: b.type });
    if (navigator.canShare && navigator.canShare({ files: [f] }) && matchMedia("(pointer: coarse)").matches) { try { await navigator.share({ files: [f] }); return; } catch (x) { if (x.name === "AbortError") return; } }
    if (document.documentElement.classList.contains("uyg")) return haber("Uygulama şimdilik dosya kaydedemiyor. Siteyi Chrome’da açıp yeniden dene.");
    var u = URL.createObjectURL(f), l = document.createElement("a"); l.href = u; l.download = ad; document.body.appendChild(l); l.click(); l.remove(); setTimeout(function () { URL.revokeObjectURL(u); }, 20000);
  }
  async function kopyala(metin, html) {
    try { if (html && window.ClipboardItem) await navigator.clipboard.write([new ClipboardItem({ "text/plain": new Blob([metin], { type: "text/plain" }), "text/html": new Blob([html], { type: "text/html" }) })]); else await navigator.clipboard.writeText(metin); }
    catch (x) { var t = document.createElement("textarea"); t.value = metin; t.style.cssText = "position:fixed;opacity:0"; document.body.appendChild(t); t.select(); var o = false; try { o = document.execCommand("copy"); } catch (y) {} t.remove(); if (!o) return haber("Kopyalanamadı, yazıyı seçip kendin kopyala."); }
    haber("Kopyalandı");
  }
  function betik(u) { return new Promise(function (t, r) { var s = document.createElement("script"); s.src = u; s.onload = t; s.onerror = r; document.head.appendChild(s); }); }

  /* ================= Ders programı ================= */
  var GUN = ["Pazartesi", "Salı", "Çarşamba", "Perşembe", "Cuma", "Cumartesi", "Pazar"], RENK = ["#3355f0", "#0f9d76", "#d9480f", "#8b3fd6", "#c2255c", "#0b7fab", "#8a6100", "#4b5a78"];
  if (!Array.isArray(V.program)) V.program = [];
  var prGun = (new Date().getDay() + 6) % 7; if (prGun > 4 && !V.program.some(function (x) { return x.g === prGun; })) prGun = 0; var prResim = "";
  var dk = function (s) { var m = /^(\d\d):(\d\d)$/.exec(s || ""); return m ? +m[1] * 60 + +m[2] : NaN; };
  var prSira = function (g) { return V.program.filter(function (x) { return x.g === g; }).sort(function (a, b) { return a.s < b.s ? -1 : 1; }); };
  var prRenk = function (a) { var l = []; V.program.forEach(function (x) { if (l.indexOf(x.a) < 0) l.push(x.a); }); return RENK[Math.max(0, l.indexOf(a)) % RENK.length]; };
  function satirla(c, m, en, kac) {
    var s = [], t = ""; String(m).split(/\s+/).forEach(function (k) { while (c.measureText(k).width > en && k.length > 1) { var i = k.length; while (i > 1 && c.measureText(k.slice(0, i)).width > en) i--; if (t) { s.push(t); t = ""; } s.push(k.slice(0, i)); k = k.slice(i); } var y = t ? t + " " + k : k; if (c.measureText(y).width > en) { s.push(t); t = k; } else t = y; }); if (t) s.push(t);
    if (s.length > kac) { s = s.slice(0, kac); while (s[kac - 1] && c.measureText(s[kac - 1] + "…").width > en) s[kac - 1] = s[kac - 1].slice(0, -1); s[kac - 1] += "…"; } return s;
  }
  /* Haftanın tamamı tek resim: 1080 piksel en, saatler solda, derslerin yüksekliği süresi kadar */
  async function prCiz() {
    var l = V.program, g = Math.max(5, Math.max.apply(null, l.map(function (x) { return x.g + 1; }))), bas = Math.floor(Math.min.apply(null, l.map(function (x) { return dk(x.s); })) / 60), son = Math.ceil(Math.max.apply(null, l.map(function (x) { return dk(x.b); })) / 60);
    try { await Promise.all([document.fonts.load("800 40px Montserrat"), document.fonts.load("700 20px Manrope")]); } catch (x) {}
    var W = 1080, sol = 84, ust = 214, sa = Math.max(124, Math.min(170, 1300 / (son - bas))), H = Math.round(ust + (son - bas) * sa + 92), k = (W - sol - 30) / g, t = document.createElement("canvas"); t.width = W * 2; t.height = H * 2;
    var c = t.getContext("2d"); c.scale(2, 2); c.textBaseline = "alphabetic"; c.fillStyle = "#f4f6fb"; c.fillRect(0, 0, W, H);
    c.fillStyle = "#0a1022"; c.fillRect(0, 0, W, 128); c.fillStyle = "#fff"; c.font = "800 44px Montserrat, sans-serif"; c.fillText("Ders programım", 40, 80);
    c.textAlign = "right"; c.font = "700 24px Manrope, sans-serif"; c.fillStyle = "rgba(255,255,255,.75)"; c.fillText("kampuscepte.com.tr", W - 40, 78); c.textAlign = "center";
    for (var i = 0; i < g; i++) { c.fillStyle = "#0a1022"; c.font = "800 " + (g > 5 ? 20 : 27) + "px Montserrat, sans-serif"; c.fillText(GUN[i], sol + k * (i + .5), 180); }
    for (i = bas; i <= son; i++) { var y = ust + (i - bas) * sa; c.fillStyle = "#d9deea"; c.fillRect(sol - 8, y, W - sol - 22, 1.5); c.fillStyle = "#5b6478"; c.font = "700 22px Manrope, sans-serif"; c.textAlign = "right"; c.fillText(String(i).padStart(2, "0") + ".00", sol - 14, y + 7); }
    c.textAlign = "left";
    for (i = 0; i < g; i++) {
      /* Aynı saate denk gelen dersler yan yana bölünür */
      var d = prSira(i), sut = [], kume = [], bitis = -1, yer = []; d.forEach(function (x) { if (dk(x.s) >= bitis) { kume.forEach(function (z) { z.n = sut.length; }); kume = []; sut = []; bitis = -1; } var j = sut.findIndex(function (z) { return z <= dk(x.s); }); if (j < 0) j = sut.length; sut[j] = dk(x.b); bitis = Math.max(bitis, dk(x.b)); var o = { x: x, j: j }; kume.push(o); yer.push(o); }); kume.forEach(function (z) { z.n = sut.length; });
      yer.forEach(function (o) {
        var x = o.x, en = (k - 8) / o.n, sx = sol + k * i + 4 + en * o.j, sy = ust + (dk(x.s) / 60 - bas) * sa + 3, h = Math.max(30, (dk(x.b) - dk(x.s)) / 60 * sa - 5);
        c.save(); c.beginPath(); c.roundRect(sx, sy, en - 3, h, 12); c.fillStyle = prRenk(x.a); c.fill(); c.clip(); c.fillStyle = "#fff"; var b = o.n > 1 ? 17 : g > 5 ? 20 : 25, yaziTipi = function () { c.font = "800 " + b + "px Manrope, sans-serif"; }; yaziTipi(); while (b > 14 && x.a.split(/\s+/).some(function (w) { return c.measureText(w).width > en - 23; })) { b--; yaziTipi(); } var yy = sy + 9 + b;
        satirla(c, x.a, en - 23, Math.max(1, Math.floor((h - 34) / (b + 4)))).forEach(function (s) { c.fillText(s, sx + 10, yy); yy += b + 4; });
        c.font = "600 " + (b - 3) + "px Manrope, sans-serif"; c.fillStyle = "rgba(255,255,255,.92)"; if (yy < sy + h) { c.fillText(x.s.replace(":", "."), sx + 10, yy); yy += b + 2; } if (x.y) satirla(c, x.y, en - 23, 2).forEach(function (s) { if (yy < sy + h) { c.fillText(s, sx + 10, yy); yy += b + 1; } }); c.restore();
      });
    }
    return new Promise(function (r) { t.toBlob(r, "image/png"); });
  }
  var prSon = null;
  A.ekle("program", {
    ciz: function () {
      var l = prSira(prGun);
      return bolme("gun", GUN.map(function (x, i) { return [i, x.slice(0, i === 5 ? 6 : 3)]; }).map(function (x, i) { return [i, ["Pzt", "Sal", "Çar", "Per", "Cum", "Cmt", "Paz"][i]]; }), prGun, "Gün") + '<h2 class="kg">' + GUN[prGun] + "</h2>" +
        (l.length ? '<div class="kl">' + l.map(function (x) { return '<div class="kl-s ar-sat"><i class="pr-r" style="background:' + prRenk(x.a) + '"></i><span class="pr-s" data-ceviri-yok>' + x.s + "<small>" + x.b + '</small></span><span class="kl-or"><b data-ceviri-yok>' + e(x.a) + "</b>" + (x.y ? "<small data-ceviri-yok>" + e(x.y) + "</small>" : "") + '</span><button type="button" class="ar-x" data-prsil="' + x.id + '" aria-label="Dersi sil">' + IK.sil + "</button></div>"; }).join("") + "</div>" : bos("Bu güne ders eklemedin.")) +
        '<form class="kk ar-ara" data-form><h3>Ders ekle</h3>' + alan("Ders adı", '<input name="a" required maxlength="60" autocomplete="off" list="pr-l">') + '<datalist id="pr-l">' + V.program.map(function (x) { return x.a; }).filter(function (x, i, t) { return t.indexOf(x) === i; }).map(function (x) { return '<option value="' + e(x) + '">'; }).join("") + '</datalist><div class="ar-iki">' + alan("Başlangıç", '<input name="s" type="time" required value="' + (l.length ? l[l.length - 1].b : "08:30") + '">') + alan("Bitiş", '<input name="b" type="time" required>') + "</div>" + alan("Derslik (isteğe bağlı)", '<input name="y" maxlength="40" autocomplete="off">') + '<button class="kd" type="submit">Ekle</button></form>' +
        (V.program.length ? '<div class="kk pr-on"><h3>Haftan</h3><img alt="Haftalık ders programı" hidden><button type="button" class="kd" data-prver>' + INDIR + "Resim olarak kaydet</button></div>" : "");
    },
    sonra: function () { var im = al(".pr-on img"); if (!im) return; prCiz().then(function (b) { if (!b || !im.isConnected) return; prSon = b; if (prResim) URL.revokeObjectURL(prResim); prResim = im.src = URL.createObjectURL(b); im.hidden = false; }); },
    tik: function (d) { if (d.gun) { prGun = +d.gun; return true; } if (d.prsil) { V.program = V.program.filter(function (x) { return x.id !== d.prsil; }); return true; } if ("prver" in d && prSon) ver(prSon, "ders-programim.png"); },
    form: function (f) {
      var a = f.a.value.trim(), s = f.s.value, b = f.b.value; if (!a) return; if (!(dk(b) > dk(s))) { haber("Bitiş saati başlangıçtan sonra olmalı."); f.b.focus(); return; }
      V.program.push({ id: kimlik(), g: prGun, a: a, s: s, b: b, y: f.y.value.trim() }); return true;
    }
  });

  /* ================= Final çalışma planı (Notlar'daki planla aynı kayıt) ================= */
  if (!Array.isArray(V.planlar)) V.planlar = [];
  var dizin = null, C = window.KC_CALISMA, N = window.KC_NOTLAR;
  function planVeri() {
    var t = C.sinavlar(), dz = Object.assign({}, dizin || {}), ad = {}, l = [], bg = C.bugun();
    Object.keys(t).forEach(function (d) { var a = N && N.ad && N.ad(d); if (a && C.gunNo(t[d]) >= bg) { ad[d] = a; l.push({ d: d, t: t[d] }); } });
    V.planlar.forEach(function (p) { var d = "kendi:" + p.id, u = []; for (var i = 1; i <= p.n; i++) u.push(i); dz[d] = { u: u, z: p.n + 1 }; ad[d] = p.a; l.push({ d: d, t: p.t, p: p }); });
    return { l: l.sort(function (a, b) { return a.t < b.t ? -1 : 1; }), dz: dz, ad: ad };
  }
  A.ekle("plan", {
    ciz: function () {
      var v = planVeri(), ok = C.oku("kc-plan-ok") || {}, bg = C.bugun(), pl = C.plan(v.l, v.dz), ay = function (g) { return new Date(g * 864e5).toLocaleDateString("tr-TR", { day: "numeric", month: "long", weekday: "long", timeZone: "UTC" }); };
      var is = function (x) { var k = x.d.indexOf("kendi:") === 0, m = x.tur === "unite" ? (k ? "Konu " : "Ünite ") + x.no : x.tur === "cikmis" ? "Çıkmış sorular" : x.tur === "prova" ? "Provalar" : k ? "Genel tekrar" : "Özet", ic = "<b data-ceviri-yok>" + e(v.ad[x.d]) + "</b><small>" + m + "</small>"; return '<li><button type="button" class="nt-tik" data-plok="' + x.id + '" aria-label="Bitti olarak işaretle">' + IK.tik + "</button>" + (k ? "<div>" + ic + "</div>" : '<a href="ders.html?d=' + x.d + (x.no ? "#oku-" + x.no : "#" + x.tur) + '">' + ic + "</a>") + "</li>"; };
      var ilk = pl.filter(function (x) { return x.gun === bg; })[0], sonra = pl.filter(function (x) { return x.gun > bg; });
      return (v.l.length ? '<section class="nt-plan"><h2>Bugün</h2>' + (ilk ? "<ul>" + ilk.isler.map(is).join("") + "</ul>" : '<p class="nt-pt">Bugünün işi kalmadı.</p>') + (sonra.length ? "<details" + (planAcik ? " open" : "") + "><summary>Sonraki günler" + IK.git + "</summary>" + sonra.map(function (g) { return "<h3>" + ay(g.gun) + "</h3><ul>" + g.isler.map(is).join("") + "</ul>"; }).join("") + "</details>" : "") + "</section>" : bos("Sınavlarını ekle, konularını kalan günlere bölelim. Yetiştiremediğin gün olursa plan kendini yeniler.")) +
        (v.l.length ? '<h2 class="kg">Sınavların</h2><div class="kl">' + v.l.map(function (x) {
          var g = C.gunNo(x.t) - bg, u = (v.dz[x.d] || {}).u || [], b = x.p ? u.filter(function (i) { return ok[x.d + "|unite" + i]; }).length : (C.ilerleme(x.d, v.dz[x.d]) || {}).biten || 0;
          return '<div class="kl-s ar-sat"><span class="kl-or"><b data-ceviri-yok>' + e(v.ad[x.d]) + "</b>" + (u.length ? '<span class="nt-il"><i><u style="width:' + Math.round(b / u.length * 100) + '%"></u></i><small>' + b + " / " + u.length + "</small></span>" : "") + "</span><em>" + (g < 0 ? "Geçti" : g ? g + " gün" : "Bugün") + '</em><button type="button" class="ar-x" data-plsil="' + e(x.d) + '" aria-label="Sınavı sil">' + IK.sil + "</button></div>";
        }).join("") + "</div>" : "") +
        '<form class="kk ar-ara" data-form><h3>Sınav ekle</h3>' + alan("Ders adı", '<input name="a" required maxlength="60" autocomplete="off">') + '<div class="ar-iki">' + alan("Sınav günü", '<input name="t" type="date" required min="' + bugunK() + '">') + alan("Kaç konu var?", '<input name="n" type="number" inputmode="numeric" min="1" max="60" value="10" required>') + '</div><button class="kd" type="submit">Plana ekle</button></form>' +
        '<button type="button" class="kd ikincil" data-plnot>Notlardaki derslerimden seç</button>';
    },
    sonra: function () { if (dizin) return; dizin = {}; fetch("notlar/dizin.json").then(function (r) { return r.ok ? r.json() : {}; }).then(function (j) { dizin = j; if (al(".ar-plan") && Object.keys(C.sinavlar()).length) ciz(); }, function () { dizin = null; }); var d = al("details"); if (d) d.addEventListener("toggle", function () { planAcik = d.open; }); },
    tik: function (d) {
      var x = al("details"); if (x) planAcik = x.open;
      if (d.plok) { C.isaretle(d.plok); return true; } if ("plnot" in d) { sayfaAc("notlar"); scrollTo(0, 0); return; }
      if (d.plsil) { if (d.plsil.indexOf("kendi:") === 0) V.planlar = V.planlar.filter(function (p) { return "kendi:" + p.id !== d.plsil; }); else { var t = C.sinavlar(); delete t[d.plsil]; C.sinavYaz(t); } return true; }
    },
    form: function (f) { var a = f.a.value.trim(), k = Math.round(n(f.n.value)); if (!a || !/^\d{4}-\d\d-\d\d$/.test(f.t.value)) return; V.planlar.push({ id: kimlik(), a: a, t: f.t.value, n: Math.max(1, Math.min(60, k || 1)) }); return true; }
  });
  var planAcik = false;

  /* ================= PDF: fotoğraftan yap, birleştir, küçült ================= */
  var D = { mod: "foto", l: [], sonuc: null, is: "", kal: "orta" }, KITAP = "/kitaplik/pdf-6.5.438/", kitap = null;
  var boyut = function (b) { return b < 1e6 ? Math.max(1, Math.round(b / 1000)) + " KB" : I.tr(b / 1e6, 1) + " MB"; };
  function pdfjs() { return kitap || (kitap = import(KITAP + "pdf.min.mjs").then(function (m) { m.GlobalWorkerOptions.workerSrc = KITAP + "pdf.worker.min.mjs"; return m; }, function (x) { kitap = null; throw x; })); }
  /* Birleştirme ve küçültme internetsiz de çalışsın: PDF parçası bir kez telefona alınır */
  function pdfSakla() { if (!window.caches || !navigator.onLine) return; caches.open("kc-indir-1").then(function (c) { ["pdf.min.mjs", "pdf.worker.min.mjs"].forEach(function (x) { c.match(KITAP + x).then(function (v) { if (!v) return c.add(KITAP + x); }).catch(function () {}); }); }).catch(function () {}); }
  function pdfAc(m, veri) { return m.getDocument({ data: veri, isEvalSupported: false, useWasm: false, standardFontDataUrl: KITAP + "yazitipi/" }); }
  function dBos() { D.l.forEach(function (x) { if (x.u) URL.revokeObjectURL(x.u); }); D.l = []; D.sonuc = null; }
  function dMesaj(m) { D.is = m; var k = al("[data-pdur]"); if (k) k.textContent = m; }
  var dMetin = function (x) { return x && x.name === "PasswordException" ? "PDF şifreli. Şifresini kaldırıp yeniden dene." : x && x.kc || "Dosya açılamadı, bozuk olabilir."; };
  async function dEkle(l) {
    D.sonuc = null; if (D.mod === "kucult") dBos();
    for (var f of l) {
      var pdf = /\.pdf$/i.test(f.name) || f.type === "application/pdf"; if (D.mod === "foto" ? pdf : D.mod === "kucult" && !pdf) { haber(pdf ? "Burada fotoğraf seç. PDF için Birleştir’i kullan." : "Bir PDF dosyası seç."); continue; }
      if (D.l.length >= 60) { haber("En fazla 60 dosya eklenebilir."); break; } if (f.size > 1e8) { haber("Dosya çok büyük, en fazla 100 MB olabilir."); continue; }
      if (pdf) D.l.push({ f: f, ad: f.name, b: f.size }); else { try { dMesaj("Fotoğraf hazırlanıyor…"); var r = await KC_PDF.foto(f, 2200, .82); D.l.push({ foto: r, ad: f.name, b: r.j.size, u: URL.createObjectURL(r.j) }); } catch (x) { haber("Bu fotoğraf açılamadı. JPG ya da PNG olarak kaydedip yeniden seç."); } }
    }
    D.is = ""; if (al(".ar-pdf")) ciz();
  }
  async function dCalis() {
    if (D.is || !D.l.length) return; dMesaj("Hazırlanıyor…"); var b = al("[data-pyap]"); if (b) b.disabled = true; var gorev = null, ilk = D.l.reduce(function (t, x) { return t + x.b; }, 0), liste = D.l.slice(), mod = D.mod, kal = D.kal, sonuc = null;
    try {
      if (mod === "foto") sonuc = await KC_PDF.yap(liste.map(function (x) { return x.foto; }));
      else {
        var m; try { m = await pdfjs(); } catch (x) { throw { kc: "Bu işlem için bir kez internete bağlanman gerekiyor." }; }
        var oku = async function (x) { return new Uint8Array(await (x.foto ? await KC_PDF.yap([x.foto]) : x.f).arrayBuffer()); };
        if (mod === "birlestir") {
          if (liste.length < 2) throw { kc: "Birleştirmek için en az iki dosya ekle." };
          var p = [{ document: null }]; for (var i = 1; i < liste.length; i++) p.push({ document: await oku(liste[i]) });
          for (i = 0; i < p.length; i++) { gorev = pdfAc(m, i ? p[i].document.slice() : await oku(liste[0])); var d = await gorev.promise; if (i) { await gorev.destroy(); gorev = null; } else { var ana = gorev; } }
          gorev = ana; var y = await (await ana.promise).extractPages(p); if (!y) throw 0; sonuc = new Blob([y], { type: "application/pdf" });
        } else {
          gorev = pdfAc(m, await oku(liste[0])); var pd = await gorev.promise, s = [], ay = { az: [2.1, .74], orta: [1.6, .6], cok: [1.15, .48] }[kal];
          for (i = 1; i <= pd.numPages; i++) {
            dMesaj("Sayfa " + i + " / " + pd.numPages); var sy = await pd.getPage(i), bir = sy.getViewport({ scale: 1 }), o = Math.min(ay[0], 2600 / Math.max(bir.width, bir.height)), g = sy.getViewport({ scale: o }), t = document.createElement("canvas"); t.width = Math.round(g.width); t.height = Math.round(g.height);
            await sy.render({ canvasContext: t.getContext("2d", { alpha: false }), canvas: t, viewport: g, background: "#fff" }).promise; var j = await KC_PDF.jpeg(t, ay[1]); j.en = bir.width; s.push(j); sy.cleanup(); t.width = t.height = 0;
          }
          sonuc = await KC_PDF.yap(s); if (sonuc.size > ilk * .95) throw { kc: "Bu PDF zaten küçük, daha fazla küçülmüyor." };
        }
      }
      D.sonuc = { b: sonuc, ilk: mod === "kucult" ? ilk : 0, ad: mod === "foto" ? "fotograflar.pdf" : mod === "birlestir" ? "birlestirilmis.pdf" : liste[0].ad.replace(/\.pdf$/i, "") + "-kucuk.pdf" };
    } catch (x) { haber(dMetin(x)); }
    if (gorev) gorev.destroy(); D.is = ""; if (al(".ar-pdf")) ciz();
  }
  A.ekle("pdf", {
    ciz: function () {
      var f = D.mod === "foto", k = D.mod === "kucult", s = D.sonuc;
      return bolme("pmod", [["foto", "Fotoğraftan"], ["birlestir", "Birleştir"], ["kucult", "Küçült"]], D.mod, "İşlem") +
        '<label class="kk pd-sec">' + (f ? FOTO : IK.pdf) + "<b>" + (f ? "Fotoğraf seç" : k ? "PDF seç" : "PDF ya da fotoğraf ekle") + "</b><small>" + (f ? "Her fotoğraf bir sayfa olur" : k ? "Sayfalar resme çevrilir, yazılar seçilemez olur" : "Sıraya göre tek dosya olur") + '</small><input type="file" data-pd accept="' + (f ? "image/*" : k ? "application/pdf,.pdf" : "application/pdf,.pdf,image/*") + '"' + (k ? "" : " multiple") + "></label>" +
        (D.l.length ? f ? '<ol class="ng-f pd-f">' + D.l.map(function (x, i) { return '<li><img src="' + x.u + '" alt=""><b>' + (i + 1) + "</b>" + (i ? '<button type="button" class="s" data-pone="' + i + '" aria-label="Bir sayfa öne al">' + SOL + "</button>" : "") + '<button type="button" data-pat="' + i + '" aria-label="Fotoğrafı kaldır">' + IK.sil + "</button></li>"; }).join("") + "</ol>"
          : '<div class="kl">' + D.l.map(function (x, i) { return '<div class="kl-s ar-sat"><span class="kl-or"><b data-ceviri-yok>' + e(x.ad) + "</b><small data-ceviri-yok>" + boyut(x.b) + "</small></span>" + (i ? '<button type="button" class="ar-x pd-yu" data-pone="' + i + '" aria-label="Yukarı taşı">' + SOL + "</button>" : "") + '<button type="button" class="ar-x" data-pat="' + i + '" aria-label="Dosyayı kaldır">' + IK.sil + "</button></div>"; }).join("") + "</div>" : "") +
        (k && D.l.length && !s ? '<div class="ar-ara">' + bolme("pkal", [["az", "Az"], ["orta", "Orta"], ["cok", "Çok"]], D.kal, "Ne kadar küçülsün?") + "</div>" : "") +
        (s ? '<div class="kk ar-sonuc ar-ara pd-son"><div><small>PDF hazır</small><b data-ceviri-yok>' + boyut(s.b.size) + "</b>" + (s.ilk ? "<span>Önceki boyutu " + boyut(s.ilk) + "</span>" : "") + '</div></div><button type="button" class="kd" data-pver>' + INDIR + 'PDF’i kaydet</button><button type="button" class="kd ikincil" data-pyeni>Yeni dosya</button>' : D.l.length ? '<button type="button" class="kd" data-pyap>' + (f ? "PDF yap" : k ? "Küçült" : "Birleştir") + "</button>" : "") +
        '<p class="pd-d" data-pdur role="status">' + D.is + '</p><p class="kn">Dosyaların telefonundan çıkmaz, her şey burada yapılır. Sayfadan ayrılınca listeden silinir.</p>';
    },
    sonra: function () { if (!window.KC_PDF) betik("/pdf-yap.js?v=1").catch(function () {}); pdfSakla(); },
    degis: function (t) { if ("pd" in t.dataset) { var l = [].slice.call(t.files); t.value = ""; if (l.length && !D.is) dEkle(l); } },
    tik: function (d) {
      if (D.is) return; if (d.pmod) { if (d.pmod !== D.mod) { dBos(); D.mod = d.pmod; } return true; } if (d.pkal) { D.kal = d.pkal; return true; }
      if (d.pat) { var x = D.l.splice(+d.pat, 1)[0]; if (x.u) URL.revokeObjectURL(x.u); D.sonuc = null; return true; } if (d.pone) { D.l.splice(+d.pone - 1, 0, D.l.splice(+d.pone, 1)[0]); D.sonuc = null; return true; }
      if ("pyap" in d) dCalis(); if ("pver" in d) ver(D.sonuc.b, D.sonuc.ad); if ("pyeni" in d) { dBos(); return true; }
    },
    kapan: function () { if (!D.is) dBos(); }
  });

  /* ================= Kaynakça ================= */
  if (!V.kaynak || !Array.isArray(V.kaynak.l)) V.kaynak = { b: "apa", l: [] };
  var kyTur = "kitap", kyDuz = null, KY = { kitap: "Kitap", makale: "Makale", web: "İnternet", tez: "Tez" };
  /* [alan, ad, zorunlu, ipucu] */
  var KYA = {
    kitap: [["b", "Kitabın adı", 1], ["y", "Yıl", 0, "2024"], ["yv", "Yayınevi", 1], ["bs", "Baskı (isteğe bağlı)", 0, "3"]],
    makale: [["b", "Makalenin adı", 1], ["d", "Dergi", 1], ["y", "Yıl", 0, "2024"], ["c", "Cilt", 0, "12"], ["s", "Sayı", 0, "3"], ["sf", "Sayfalar", 0, "45-60"], ["u", "DOI (isteğe bağlı)", 0, "10.1000/abc"]],
    web: [["b", "Sayfanın başlığı", 1], ["d", "Sitenin adı", 0], ["u", "Adresi", 1, "https://"], ["y", "Yayın yılı", 0, "2026"], ["er", "Baktığın tarih", 0]],
    tez: [["b", "Tezin adı", 1], ["tt", "Türü", 0, "Yüksek lisans tezi"], ["yv", "Üniversite", 1], ["y", "Yıl", 0, "2023"], ["u", "Adresi (isteğe bağlı)", 0, "https://"]]
  };
  function yazarlar(k) {
    return String(k.a || "").split(/\n|;/).map(function (x) { return x.trim().replace(/\s+/g, " "); }).filter(Boolean).map(function (x) {
      if (k.kurum) return { s: x, h: "" }; var v = x.split(/\s*,\s*/), ad, s; if (v.length > 1) { s = v[0]; ad = v.slice(1).join(" "); } else { v = x.split(" "); s = v.pop(); ad = v.join(" "); }
      return { s: s, h: ad.split(/[\s.]+/).filter(Boolean).map(function (p) { return p.split("-").map(function (q) { return q.charAt(0).toLocaleUpperCase("tr") + "."; }).join("-"); }).join(" ") };
    });
  }
  var nokta = function (s) { return /[.?!]$/.test(s) ? s : s + "."; }, doi = function (u) { u = String(u || "").trim(); return !u ? "" : /^10\./.test(u) ? "https://doi.org/" + u : /^doi:\s*/i.test(u) ? "https://doi.org/" + u.replace(/^doi:\s*/i, "") : u; }, tire = function (s) { return String(s || "").trim().replace(/\s*[-–]\s*/g, "–"); };
  /* Dönen metin zararsızdır: girilen her parça e() ile kaçışlanır, yalnızca <i> eklenir */
  function apa(k) {
    var y = yazarlar(k).map(function (x) { return x.h ? x.s + ", " + x.h : x.s; }), a = y.length > 20 ? y.slice(0, 19).join(", ") + ", … " + y[y.length - 1] : y.length > 1 ? y.slice(0, -1).join(", ") + ", & " + y[y.length - 1] : y[0] || "";
    var i = function (s) { return "<i>" + e(s) + "</i>"; }, yil = "(" + e(k.y || "t.y.") + "). ", b = String(k.b || "").replace(/\.$/, ""), g;
    if (k.t === "kitap") g = i(b) + (k.bs ? " (" + e(String(k.bs).replace(/\D+$/, "")) + ". bs.)" : "") + ". " + e(nokta(k.yv));
    else if (k.t === "makale") g = e(nokta(b)) + " " + i(k.d) + (k.c ? ", " + i(k.c) : "") + (k.s ? (k.c ? "" : ", ") + "(" + e(k.s) + ")" : "") + (k.sf ? ", " + e(tire(k.sf)) : "") + "." + (k.u ? " " + e(doi(k.u)) : "");
    else if (k.t === "tez") g = i(b) + " [" + e((k.tt || "Yüksek lisans tezi") + ", " + k.yv) + "]." + (k.u ? " " + e(k.u.trim()) : "");
    else g = i(b) + ". " + (k.d && k.d !== a ? e(nokta(k.d)) + " " : "") + e(k.u.trim());
    return a ? e(nokta(a)) + " " + yil + g : k.t === "makale" ? g.replace(/\. /, ". " + yil) : g.replace("</i>" + (k.bs && k.t === "kitap" ? " (" + e(String(k.bs).replace(/\D+$/, "")) + ". bs.)" : "") + (k.t === "tez" ? " [" + e((k.tt || "Yüksek lisans tezi") + ", " + k.yv) + "]" : "") + ". ", function (m) { return m + yil; }).replace(/\]\.$/, "]. " + yil.trim());
  }
  function ieee(k) {
    var y = yazarlar(k).map(function (x) { return x.h ? x.h + " " + x.s : x.s; }), a = y.length > 6 ? y[0] + " ve diğ." : y.length > 1 ? y.slice(0, -1).join(", ") + (y.length > 2 ? "," : "") + " ve " + y[y.length - 1] : y[0] || "", i = function (s) { return "<i>" + e(s) + "</i>"; }, b = String(k.b || "").replace(/\.$/, ""), ta = "“" + e(b) + ",” ", p = [];
    if (k.t === "kitap") { p = [i(b) + (k.bs ? ", " + e(String(k.bs).replace(/\D+$/, "")) + ". bs." : ""), e(k.yv), e(k.y || "t.y.")]; }
    else if (k.t === "makale") { p = [ta + i(k.d)]; if (k.c) p.push("c. " + e(k.c)); if (k.s) p.push("sy. " + e(k.s)); if (k.sf) p.push("ss. " + e(tire(k.sf))); p.push(e(k.y || "t.y.")); if (k.u) p.push(/10\./.test(k.u) ? "doi: " + e(k.u.trim().replace(/^.*?(10\.)/, "$1")) : e(k.u.trim())); }
    else if (k.t === "tez") { p = [ta + e(k.tt || "Yüksek lisans tezi"), e(k.yv), e(k.y || "t.y.")]; if (k.u) p.push("Erişim: " + e(k.u.trim())); }
    else return (a ? e(a) + ", " : "") + ta + (k.d ? i(k.d) : "") + (k.y ? (k.d ? ", " : "") + e(k.y) : "") + (k.d || k.y ? ". " : "") + "[Çevrimiçi]. Erişim: " + e(k.u.trim()) + (k.er ? ". [Erişildi: " + e(T(k.er).toLocaleDateString("tr-TR")) + "]" : "") + ".";
    return (a ? e(a) + ", " : "") + p.join(", ") + ".";
  }
  /* Metnin içinde kullanılacak gönderme */
  function gonderme(k, no) { if (V.kaynak.b === "ieee") return "[" + no + "]"; var y = yazarlar(k), a = y.length > 2 ? y[0].s + " vd." : y.length === 2 ? y[0].s + " & " + y[1].s : y.length ? y[0].s : "“" + k.b + "”"; return "(" + a + ", " + (k.y || "t.y.") + ")"; }
  function kyListe() { var l = V.kaynak.l.slice(), d = document.createElement("div"); if (V.kaynak.b === "ieee") return l.map(function (k, i) { return { k: k, h: ieee(k), no: i + 1 }; }); return l.map(function (k) { var h = apa(k); d.innerHTML = h; return { k: k, h: h, m: d.textContent }; }).sort(function (a, b) { return a.m.replace(/^“/, "").localeCompare(b.m.replace(/^“/, ""), "tr"); }); }
  A.ekle("kaynakca", {
    ciz: function () {
      var l = kyListe(), z = kyDuz && V.kaynak.l.filter(function (x) { return x.id === kyDuz; })[0] || {};
      return bolme("kyb", [["apa", "APA 7"], ["ieee", "IEEE"]], V.kaynak.b, "Biçim") +
        (l.length ? '<div class="kk ky-l" data-ceviri-yok>' + l.map(function (x) { return '<div class="ky-k"><p dir="ltr">' + (x.no ? "<span>[" + x.no + "]</span> " : "") + x.h + '</p><div><button type="button" data-kyg="' + x.k.id + '" title="Metin içi gönderme">' + KOPYA + e(gonderme(x.k, x.no)) + '</button><button type="button" class="ar-x" data-kyduz="' + x.k.id + '" aria-label="Kaynağı düzelt">' + S('<path d="M4 20l1-4L16 5l3 3L8 19z"/>') + '</button><button type="button" class="ar-x" data-kysil="' + x.k.id + '" aria-label="Kaynağı sil">' + IK.sil + "</button></div></div>"; }).join("") + '</div><button type="button" class="kd ar-alt" data-kyk>' + KOPYA + "Kaynakçayı kopyala</button>" : bos("Kaynaklarını ekle, listen sıralı ve kopyalamaya hazır olsun.")) +
        '<form class="kk ar-ara" data-form><h3>' + (z.id ? "Kaynağı düzelt" : "Kaynak ekle") + "</h3>" + bolme("kyt", Object.keys(KY).map(function (k) { return [k, KY[k]]; }), kyTur, "Kaynak türü") +
        '<label class="ka"><span>Yazarlar (her satıra bir kişi)</span><textarea name="a" rows="2" maxlength="1500" placeholder="Ayşe Demir">' + e(z.a) + '</textarea></label><label class="nt-o ky-ku"><input type="checkbox" name="kurum"' + (z.kurum ? " checked" : "") + "><span>Yazar bir kurum</span><i>" + IK.tik + "</i></label>" +
        KYA[kyTur].map(function (x) { return alan(x[1], '<input name="' + x[0] + '" maxlength="300" autocomplete="off"' + (x[2] ? " required" : "") + (x[0] === "er" ? ' type="date"' : "") + (x[3] ? ' placeholder="' + x[3] + '"' : "") + ' value="' + e(z[x[0]] != null ? z[x[0]] : x[0] === "er" ? bugunK() : "") + '">'); }).join("") +
        '<button class="kd" type="submit">' + (z.id ? "Kaydet" : "Ekle") + "</button>" + (z.id ? '<button type="button" class="kd ikincil" data-kyvaz>Vazgeç</button>' : "") + '</form><p class="kn">Hocanın ya da bölümünün kendi yazım kılavuzu varsa onu esas al.</p>';
    },
    tik: function (d) {
      if (d.kyb) { V.kaynak.b = d.kyb; return true; }
      if (d.kyt) { if (d.kyt === kyTur) return; var f = al("form").elements, es = {}; ["a", "b", "y", "u", "yv", "d"].forEach(function (x) { if (f[x]) es[x] = f[x].value; }); var ku = f.kurum.checked; kyTur = d.kyt; ciz(); f = al("form").elements; for (var x in es) if (f[x]) f[x].value = es[x]; f.kurum.checked = ku; return; }
      if (d.kysil) { V.kaynak.l = V.kaynak.l.filter(function (x) { return x.id !== d.kysil; }); if (kyDuz === d.kysil) kyDuz = null; return true; }
      if (d.kyduz) { kyDuz = d.kyduz; kyTur = V.kaynak.l.filter(function (x) { return x.id === kyDuz; })[0].t; ciz(); al("form").scrollIntoView({ block: "start", behavior: "smooth" }); return; }
      if ("kyvaz" in d) { kyDuz = null; return true; }
      if (d.kyg) { var y = kyListe().filter(function (x) { return x.k.id === d.kyg; })[0]; kopyala(gonderme(y.k, y.no)); }
      if ("kyk" in d) { var t = document.createElement("div"), h = kyListe().map(function (x) { return "<p>" + (x.no ? "[" + x.no + "] " : "") + x.h + "</p>"; }); kopyala(h.map(function (x) { t.innerHTML = x; return t.textContent; }).join("\n\n"), h.join("")); }
    },
    form: function (f) {
      var k = { id: kyDuz || kimlik(), t: kyTur, a: f.a.value.trim(), kurum: f.kurum.checked }; KYA[kyTur].forEach(function (x) { k[x[0]] = f[x[0]].value.trim(); }); if (!k.b) return;
      var i = V.kaynak.l.findIndex(function (x) { return x.id === k.id; }); if (i < 0) V.kaynak.l.push(k); else V.kaynak.l[i] = k; kyDuz = null; return true;
    }
  });

  /* ================= Kelime sayacı ================= */
  var metin = ""; try { metin = localStorage.getItem("kc-metin") || ""; } catch (x) {} var mz = 0;
  function say(m) { var k = (m.match(/[\p{L}\p{N}]+(?:['’.,\-][\p{L}\p{N}]+)*/gu) || []).length, h = Array.from(m.replace(/\r?\n/g, "")).length; return { k: k, h: h, b: Array.from(m.replace(/\s/g, "")).length, c: (m.match(/[^.!?…]*[\p{L}\p{N}][^.!?…]*(?:[.!?…]+(?=\s|$|["”’)])|$|[.!?…]+)/gu) || []).length, p: m.split(/\n+/).filter(function (x) { return x.trim(); }).length }; }
  A.ekle("kelime", {
    ciz: function () { return '<div id="ar-s"></div><label class="ka ar-metin"><span>Metnin</span><textarea data-metin rows="11" placeholder="Yazını buraya yapıştır ya da yaz">' + e(metin) + '</textarea></label><div class="ar-cift"><button type="button" class="kd ikincil" data-mk>Kopyala</button><button type="button" class="kd ikincil" data-ms>Temizle</button></div><div class="kk ar-tab kc-say ar-ara" id="ar-m"></div>'; },
    sonuc: function () { var s = say(metin), sat = function (a, b) { return "<p><span>" + a + "</span><b>" + b.toLocaleString("tr-TR") + "</b></p>"; }; document.getElementById("ar-s").innerHTML = '<div class="kk ar-sonuc"><div><small>Kelime</small><b>' + s.k.toLocaleString("tr-TR") + "</b></div><div><small>Karakter</small><b>" + s.h.toLocaleString("tr-TR") + '</b></div></div>'; document.getElementById("ar-m").innerHTML = sat("Boşluksuz karakter", s.b) + sat("Cümle", s.c) + sat("Paragraf", s.p) + sat("Sayfa (yaklaşık)", Math.ceil(s.k / 300)) + sat("Okuma süresi (dakika)", Math.ceil(s.k / 200)); },
    giris: function (t) { if ("metin" in t.dataset) { metin = t.value; clearTimeout(mz); mz = setTimeout(function () { try { localStorage.setItem("kc-metin", metin.slice(0, 300000)); } catch (x) {} }, 400); return true; } },
    tik: function (d) { if ("mk" in d && metin) kopyala(metin); if ("ms" in d) { var es = metin; if (!es) return; metin = ""; try { localStorage.removeItem("kc-metin"); } catch (x) {} if (window.kcBildirim) kcBildirim("Metin silindi", "ok", { dugme: "Geri al", tikla: function () { metin = es; try { localStorage.setItem("kc-metin", es.slice(0, 300000)); } catch (x) {} if (al("[data-metin]")) ciz(); } }); return true; } }
  });

  /* ================= Karekod (ISO/IEC 18004, bayt kipi, M düzeyi hata düzeltme) ================= */
  var QE = [0, 10, 16, 26, 18, 24, 16, 18, 22, 22, 26, 30, 22, 22, 24, 24, 28, 28, 26, 26, 26, 26, 28, 28, 28, 28], QB = [0, 1, 1, 1, 2, 2, 4, 4, 4, 5, 5, 5, 8, 9, 9, 10, 10, 11, 13, 14, 16, 17, 17, 18, 20, 21];
  function qrHam(v) { var r = (16 * v + 128) * v + 64; if (v > 1) { var a = Math.floor(v / 7) + 2; r -= (25 * a - 10) * a - 55; if (v > 6) r -= 36; } return r; }
  function karekod(m) {
    var b = new TextEncoder().encode(m), v = 1, kap = function (v) { return Math.floor(qrHam(v) / 8) - QE[v] * QB[v]; }; while (v <= 25 && 4 + (v < 10 ? 8 : 16) + b.length * 8 > kap(v) * 8) v++; if (v > 25) return null;
    var bit = [], koy = function (x, u) { for (var i = u - 1; i >= 0; i--) bit.push(x >>> i & 1); }, top = kap(v) * 8; koy(4, 4); koy(b.length, v < 10 ? 8 : 16); b.forEach(function (x) { koy(x, 8); }); koy(0, Math.min(4, top - bit.length)); while (bit.length % 8) bit.push(0); for (var d = 0xec; bit.length < top; d ^= 0xfd) koy(d, 8);
    var veri = []; for (var i = 0; i < bit.length; i += 8) veri.push(parseInt(bit.slice(i, i + 8).join(""), 2));
    /* Reed–Solomon, GF(256) */
    var carp = function (x, y) { var z = 0; for (var i = 7; i >= 0; i--) { z = z << 1 ^ (z >>> 7) * 0x11d; z ^= (y >>> i & 1) * x; } return z; }, bol = new Array(QE[v]).fill(0), kk = 1; bol[QE[v] - 1] = 1; for (i = 0; i < QE[v]; i++) { for (var j = 0; j < bol.length; j++) { bol[j] = carp(bol[j], kk); if (j + 1 < bol.length) bol[j] ^= bol[j + 1]; } kk = carp(kk, 2); }
    var ham = Math.floor(qrHam(v) / 8), nb = QB[v], kisa = nb - ham % nb, ku = Math.floor(ham / nb), blok = [], yer = 0;
    for (i = 0; i < nb; i++) { var dd = veri.slice(yer, yer += ku - QE[v] + (i < kisa ? 0 : 1)), ec = new Array(QE[v]).fill(0); dd.forEach(function (x) { var f = x ^ ec.shift(); ec.push(0); bol.forEach(function (c, q) { ec[q] ^= carp(c, f); }); }); if (i < kisa) dd.push(-1); blok.push(dd.concat(ec)); }
    var son = []; for (i = 0; i < blok[0].length; i++) blok.forEach(function (x) { if (x[i] >= 0) son.push(x[i]); });
    var N = v * 4 + 17, K = [], F = []; for (i = 0; i < N; i++) { K.push(new Array(N).fill(0)); F.push(new Array(N).fill(false)); }
    var isle = function (x, y, z) { if (x >= 0 && y >= 0 && x < N && y < N) { K[y][x] = z ? 1 : 0; F[y][x] = true; } };
    for (i = 0; i < N; i++) { isle(6, i, i % 2 === 0); isle(i, 6, i % 2 === 0); }
    [[3, 3], [N - 4, 3], [3, N - 4]].forEach(function (p) { for (var y = -4; y <= 4; y++) for (var x = -4; x <= 4; x++) { var u = Math.max(Math.abs(x), Math.abs(y)); isle(p[0] + x, p[1] + y, u !== 2 && u !== 4); } });
    if (v > 1) { var na = Math.floor(v / 7) + 2, ad = Math.floor((v * 8 + na * 3 + 5) / (na * 4 - 4)) * 2, h = [6]; for (var q = N - 7; h.length < na; q -= ad) h.splice(1, 0, q); h.forEach(function (x, a) { h.forEach(function (y, c) { if (a === 0 && c === 0 || a === 0 && c === na - 1 || a === na - 1 && c === 0) return; for (var dy = -2; dy <= 2; dy++) for (var dx = -2; dx <= 2; dx++) isle(x + dx, y + dy, Math.max(Math.abs(dx), Math.abs(dy)) !== 1); }); }); }
    var bicim = function (m) { var r = m, i; for (i = 0; i < 10; i++) r = r << 1 ^ (r >>> 9) * 0x537; var w = (m << 10 | r) ^ 0x5412, g = function (i) { return w >>> i & 1; }; for (i = 0; i <= 5; i++) isle(8, i, g(i)); isle(8, 7, g(6)); isle(8, 8, g(7)); isle(7, 8, g(8)); for (i = 9; i < 15; i++) isle(14 - i, 8, g(i)); for (i = 0; i < 8; i++) isle(N - 1 - i, 8, g(i)); for (i = 8; i < 15; i++) isle(8, N - 15 + i, g(i)); isle(8, N - 8, 1); };
    bicim(0); if (v > 6) { var r = v; for (i = 0; i < 12; i++) r = r << 1 ^ (r >>> 11) * 0x1f25; var w = v << 12 | r; for (i = 0; i < 18; i++) { var a = N - 11 + i % 3, c = Math.floor(i / 3); isle(a, c, w >>> i & 1); isle(c, a, w >>> i & 1); } }
    var p = 0; for (var sg = N - 1; sg >= 1; sg -= 2) { if (sg === 6) sg = 5; for (var dik = 0; dik < N; dik++) for (j = 0; j < 2; j++) { var x = sg - j, y = (sg + 1 & 2) === 0 ? N - 1 - dik : dik; if (!F[y][x]) { K[y][x] = p < son.length * 8 ? son[p >> 3] >>> 7 - (p & 7) & 1 : 0; p++; } } }
    var MS = [function (x, y) { return (x + y) % 2; }, function (x, y) { return y % 2; }, function (x) { return x % 3; }, function (x, y) { return (x + y) % 3; }, function (x, y) { return (Math.floor(x / 3) + Math.floor(y / 2)) % 2; }, function (x, y) { return x * y % 2 + x * y % 3; }, function (x, y) { return (x * y % 2 + x * y % 3) % 2; }, function (x, y) { return ((x + y) % 2 + x * y % 3) % 2; }];
    var ort = function (m) { for (var y = 0; y < N; y++) for (var x = 0; x < N; x++) if (!F[y][x] && !MS[m](x, y)) K[y][x] ^= 1; };
    var ceza = function () { var t = 0, ko = 0, x, y, yon; for (yon = 0; yon < 2; yon++) for (y = 0; y < N; y++) { var s = "", dz = 1; for (x = 0; x < N; x++) { var z = yon ? K[x][y] : K[y][x]; s += z; if (x && z === +s[x - 1]) { dz++; if (dz === 5) t += 3; else if (dz > 5) t++; } else dz = 1; } for (x = 0; x < N - 10; x++) { var pr = s.substr(x, 11); if (pr === "10111010000" || pr === "00001011101") t += 40; } } for (y = 0; y < N; y++) for (x = 0; x < N; x++) { ko += K[y][x]; if (x < N - 1 && y < N - 1 && K[y][x] + K[y][x + 1] + K[y + 1][x] + K[y + 1][x + 1] === (K[y][x] ? 4 : 0)) t += 3; } return t + Math.floor(Math.abs(ko * 20 / (N * N) - 10)) * 10; };
    var iyi = 0, en = 1e9; for (i = 0; i < 8; i++) { ort(i); bicim(i); var cz = ceza(); if (cz < en) { en = cz; iyi = i; } ort(i); } ort(iyi); bicim(iyi); return K;
  }
  window.KC_KAREKOD = karekod;
  if (!V.karekod) V.karekod = { t: "yazi", m: "", ad: "" };
  var kSifre = "", kBlob = null;   /* Wi-Fi şifresi saklanmaz */
  function kMetin() { var k = V.karekod, q = function (s) { return String(s).replace(/([\\;,:"])/g, "\\$1"); }; return k.t === "wifi" ? k.ad ? "WIFI:T:" + (kSifre ? "WPA" : "nopass") + ";S:" + q(k.ad) + ";" + (kSifre ? "P:" + q(kSifre) + ";" : "") + ";" : "" : k.m.trim(); }
  A.ekle("karekod", {
    ciz: function () { var k = V.karekod; return bolme("kt", [["yazi", "Bağlantı ya da yazı"], ["wifi", "Wi-Fi"]], k.t, "Karekod türü") + '<div class="kk">' + (k.t === "wifi" ? alan("Ağ adı", '<input data-k="ad" maxlength="64" autocomplete="off" value="' + e(k.ad) + '">') + alan("Şifre", '<input data-ks type="text" maxlength="64" autocomplete="off" autocapitalize="none" spellcheck="false" value="' + e(kSifre) + '">') : '<label class="ka"><span>Bağlantı ya da yazı</span><textarea data-k="m" rows="3" maxlength="1000" placeholder="https://">' + e(k.m) + "</textarea></label>") + '</div><div id="ar-s"></div>' + (k.t === "wifi" ? '<p class="kn">Okutan kişi ağa şifre yazmadan bağlanır. Şifren kaydedilmez.</p>' : ""); },
    sonuc: function () {
      var s = document.getElementById("ar-s"), m = kMetin(), k = m && karekod(m); kBlob = null; if (!m) { s.innerHTML = bos("Yazınca karekodun burada çıkar."); return; } if (!k) { s.innerHTML = bos("Bu yazı karekoda sığmıyor, biraz kısalt."); return; }
      s.innerHTML = '<div class="kk kr"><canvas role="img" aria-label="Karekod"></canvas></div><button type="button" class="kd" data-kv>' + INDIR + "Resim olarak kaydet</button>"; var t = s.querySelector("canvas"), N = k.length + 8, b = Math.ceil(1000 / N), c = t.getContext("2d"); t.width = t.height = N * b; c.fillStyle = "#fff"; c.fillRect(0, 0, t.width, t.height); c.fillStyle = "#000"; k.forEach(function (r, y) { r.forEach(function (z, x) { if (z) c.fillRect((x + 4) * b, (y + 4) * b, b, b); }); });
    },
    giris: function (t) { if (t.dataset.k) { V.karekod[t.dataset.k] = t.value; return true; } if ("ks" in t.dataset) { kSifre = t.value; return true; } },
    tik: function (d) { if (d.kt) { V.karekod.t = d.kt; return true; } if ("kv" in d) al(".kr canvas").toBlob(function (b) { ver(b, "karekod.png"); }); }
  });

  /* ================= Para: tutarlar kuruş olarak tam sayı tutulur ================= */
  function para(s) { s = String(s).replace(/[\s₺]|TL/gi, ""); if (s.indexOf(",") >= 0) s = s.replace(/\./g, "").replace(",", "."); else if (/^\d{1,3}(\.\d{3})+$/.test(s)) s = s.replace(/\./g, ""); if (!/^\d+(\.\d*)?$/.test(s)) return NaN; var v = Math.round(parseFloat(s) * 100); return v <= 1e10 ? v : NaN; }
  var tl = function (k) { var t = Math.abs(k); return (k < 0 ? "-" : "") + (t / 100).toLocaleString("tr-TR", { minimumFractionDigits: t % 100 ? 2 : 0, maximumFractionDigits: 2 }) + " TL"; };

  /* ================= Bütçe ================= */
  if (!V.butce) V.butce = { g: {}, l: [] };
  var KAT = { yemek: ["Yemek", "#d9480f"], ulasim: ["Ulaşım", "#0b7fab"], kira: ["Kira ve yurt", "#8b3fd6"], fatura: ["Fatura", "#8a6100"], ders: ["Ders", "#3355f0"], eglence: ["Eğlence", "#c2255c"], diger: ["Diğer", "#68758f"] }, btAy = null, btKat = "yemek", btHep = false;
  var ayAd = function (a) { return new Date(+a.slice(0, 4), +a.slice(5) - 1, 1).toLocaleDateString("tr-TR", { month: "long", year: "numeric" }); };
  A.ekle("butce", {
    ciz: function () {
      var B = V.butce, su = bugunK().slice(0, 7), ay = btAy || su, l = B.l.filter(function (x) { return x.t.slice(0, 7) === ay; }).sort(function (a, b) { return a.t < b.t ? 1 : a.t > b.t ? -1 : a.id < b.id ? 1 : -1; }), top = l.reduce(function (t, x) { return t + x.m; }, 0), gel = B.g[ay], onc = Object.keys(B.g).sort().filter(function (x) { return x < ay; }).pop(), kal = (gel || 0) - top;
      var gs = new Date(+ay.slice(0, 4), +ay.slice(5), 0).getDate() - new Date().getDate() + 1, kt = {}; l.forEach(function (x) { kt[x.k] = (kt[x.k] || 0) + x.m; });
      return '<div class="bt-ay"><button type="button" class="ar-geri" data-bay="-1" aria-label="Önceki ay">' + IK.git + "</button><b>" + ayAd(ay) + '</b><button type="button" class="ar-geri ileri" data-bay="1" aria-label="Sonraki ay"' + (ay >= su ? " disabled" : "") + ">" + IK.git + "</button></div>" +
        '<div class="kk ar-sonuc ar-para"><div><small>' + (gel ? kal < 0 ? "Bütçeni aştın" : "Kalan" : "Harcadığın") + "</small><b data-ceviri-yok>" + tl(gel ? Math.abs(kal) : top) + "</b><span>" + (gel && ay === su && kal > 0 ? "Günde en fazla " + tl(Math.floor(kal / gs / 100) * 100) : gel ? "Toplam harcama " + tl(top) : "Aylık paranı yazınca kalanı görürsün") + "</span></div></div>" +
        '<form class="kk" data-form="b"><h3>Harcama ekle</h3>' + alan("Tutar (TL)", '<input name="m" inputmode="decimal" required placeholder="120" autocomplete="off">') + '<div class="bt-kat" role="group" aria-label="Harcama türü">' + Object.keys(KAT).map(function (k) { return '<button type="button" data-bk="' + k + '" aria-pressed="' + (k === btKat) + '"' + (k === btKat ? ' class="aktif"' : "") + '><i style="background:' + KAT[k][1] + '"></i>' + KAT[k][0] + "</button>"; }).join("") + '</div><div class="ar-iki">' + alan("Not (isteğe bağlı)", '<input name="a" maxlength="60" autocomplete="off">') + alan("Tarih", '<input name="t" type="date" required value="' + (ay === su ? bugunK() : ay + "-01") + '">') + '</div><button class="kd" type="submit">Ekle</button></form>' +
        '<form class="kk" data-form="g"><h3>Bu ayki paran</h3><div class="ar-yan">' + alan("Burs, harçlık, maaş (TL)", '<input name="m" inputmode="decimal" autocomplete="off" placeholder="' + (onc ? tl(B.g[onc]).replace(" TL", "") : "8.000") + '" value="' + (gel ? tl(gel).replace(" TL", "") : "") + '">') + '<button class="kd ikincil" type="submit">Kaydet</button></div></form>' +
        (l.length ? '<div class="kk"><h3>Nereye gitti?</h3>' + Object.keys(kt).sort(function (a, b) { return kt[b] - kt[a]; }).map(function (k) { return '<div class="bt-c"><span>' + (KAT[k] || KAT.diger)[0] + "</span><b data-ceviri-yok>" + tl(kt[k]) + '</b><i><u style="width:' + Math.max(2, Math.round(kt[k] / top * 100)) + "%;background:" + (KAT[k] || KAT.diger)[1] + '"></u></i></div>'; }).join("") + '</div><h2 class="kg">Harcamaların</h2><div class="kl">' + l.slice(0, btHep ? 1e4 : 8).map(function (x) { return '<div class="kl-s ar-sat"><span class="kl-or">' + (x.a ? "<b data-ceviri-yok>" + e(x.a) + "</b>" : "<b>" + (KAT[x.k] || KAT.diger)[0] + "</b>") + "<small>" + T(x.t).toLocaleDateString("tr-TR", { day: "numeric", month: "long" }) + "</small></span><em data-ceviri-yok>" + tl(x.m) + '</em><button type="button" class="ar-x" data-bsil="' + x.id + '" aria-label="Harcamayı sil">' + IK.sil + "</button></div>"; }).join("") + "</div>" + (l.length > 8 && !btHep ? '<button type="button" class="kd ikincil" data-bhep>Hepsini göster</button>' : "") : "");
    },
    tik: function (d) {
      if (d.bk) { btKat = d.bk; [].forEach.call(kok.querySelectorAll("[data-bk]"), function (b) { var s = b.dataset.bk === btKat; b.classList.toggle("aktif", s); b.setAttribute("aria-pressed", s); }); return; }
      if (d.bay) { var a = (btAy || bugunK().slice(0, 7)).split("-"), t = new Date(+a[0], +a[1] - 1 + +d.bay, 1), y = tarihAnahtar(t).slice(0, 7), su = bugunK().slice(0, 7); btAy = y >= su ? null : y; btHep = false; return true; }
      if (d.bsil) { V.butce.l = V.butce.l.filter(function (x) { return x.id !== d.bsil; }); return true; } if ("bhep" in d) { btHep = true; return true; }
    },
    form: function (f, fr) {
      var m = para(f.m.value), ay = btAy || bugunK().slice(0, 7);
      if (fr.dataset.form === "g") { if (!f.m.value.trim()) delete V.butce.g[ay]; else if (!(m >= 0)) { haber("Tutarı rakamla yaz."); return; } else V.butce.g[ay] = m; return true; }
      if (!(m > 0)) { haber("Tutarı rakamla yaz."); return; } if (!/^\d{4}-\d\d-\d\d$/.test(f.t.value)) return; V.butce.l.push({ id: kimlik(), t: f.t.value, k: btKat, m: m, a: f.a.value.trim() }); var y = f.t.value.slice(0, 7); btAy = y >= bugunK().slice(0, 7) ? null : y; return true;
    }
  });

  /* ================= Ev masrafı ================= */
  if (!V.masraf) V.masraf = { k: [], l: [] };
  /* Kuruşlar kaybolmaz: bölünmeyen kuruş sırayla ilk kişilere yazılır. Dönen: kişi → alacağı (+) ya da borcu (−) */
  function hesap(M) { var b = {}; M.k.forEach(function (k) { b[k.id] = 0; }); M.l.forEach(function (x) { b[x.o] += x.m; var t = Math.floor(x.m / x.p.length), r = x.m - t * x.p.length; x.p.forEach(function (p, i) { b[p] -= t + (i < r ? 1 : 0); }); }); return b; }
  function odesme(b) { var a = [], v = [], s = []; Object.keys(b).forEach(function (k) { if (b[k] > 0) a.push([k, b[k]]); if (b[k] < 0) v.push([k, -b[k]]); }); while (a.length && v.length) { a.sort(function (x, y) { return y[1] - x[1]; }); v.sort(function (x, y) { return y[1] - x[1]; }); var m = Math.min(a[0][1], v[0][1]); s.push([v[0][0], a[0][0], m]); if (!(a[0][1] -= m)) a.shift(); if (!(v[0][1] -= m)) v.shift(); } return s; }
  window.KC_MASRAF = { hesap: hesap, odesme: odesme };
  var msAd = function (id) { var k = V.masraf.k.filter(function (x) { return x.id === id; })[0]; return k ? k.a : "?"; };
  A.ekle("masraf", {
    ciz: function () {
      var M = V.masraf, od = odesme(hesap(M)), top = M.l.reduce(function (t, x) { return t + x.m; }, 0);
      return (M.l.length ? '<div class="kk ar-sonuc ms-od"><div><small>' + (od.length ? "Ödeşmek için" : "Hesap kapandı") + "</small>" + (od.length ? "<ul>" + od.map(function (x) { return "<li><span data-ceviri-yok>" + e(msAd(x[0])) + IK.git + e(msAd(x[1])) + "</span><b data-ceviri-yok>" + tl(x[2]) + "</b></li>"; }).join("") + "</ul>" : "<b>0 TL</b>") + "<span>Toplam masraf " + tl(top) + "</span></div></div>" + '<div class="ar-cift ms-d"><button type="button" class="kd ikincil" data-mpay>Hesabı kopyala</button><button type="button" class="kd ikincil" data-msif>Hesabı kapat</button></div>' : "") +
        '<div class="kk ar-ara"><h3>Evdekiler</h3>' + (M.k.length ? '<div class="ms-k">' + M.k.map(function (k) { return "<span><b data-ceviri-yok>" + e(k.a) + '</b><button type="button" data-mksil="' + k.id + '" aria-label="Kişiyi çıkar">' + IK.sil + "</button></span>"; }).join("") + "</div>" : "<p>Önce kendini, sonra ev arkadaşlarını ekle.</p>") + '<form class="ar-yan" data-form="k">' + alan("Ad", '<input name="a" required maxlength="30" autocomplete="off">') + '<button class="kd ikincil" type="submit">Ekle</button></form></div>' +
        (M.k.length > 1 ? '<form class="kk" data-form="m"><h3>Masraf ekle</h3><div class="ar-iki">' + alan("Ne için?", '<input name="a" required maxlength="60" autocomplete="off" placeholder="Doğal gaz">') + alan("Tutar (TL)", '<input name="m" required inputmode="decimal" autocomplete="off">') + "</div>" + secAlan("Kim ödedi?", M.k.map(function (k) { return [k.id, k.a]; }), M.k[0].id, 'name="o"') + '<fieldset class="ms-p"><legend>Kimler paylaşıyor?</legend>' + M.k.map(function (k) { return '<label class="nt-o"><input type="checkbox" name="p" value="' + k.id + '" checked><span data-ceviri-yok>' + e(k.a) + "</span><i>" + IK.tik + "</i></label>"; }).join("") + '</fieldset><button class="kd" type="submit">Ekle</button></form>' : "") +
        (M.l.length ? '<h2 class="kg">Masraflar</h2><div class="kl">' + M.l.slice().reverse().map(function (x) { return '<div class="kl-s ar-sat"><span class="kl-or"><b data-ceviri-yok>' + e(x.a) + "</b><small><span>Ödeyen</span>: <span data-ceviri-yok>" + e(msAd(x.o)) + "</span> · <span>" + x.p.length + " kişi</span></small></span><em data-ceviri-yok>" + tl(x.m) + '</em><button type="button" class="ar-x" data-mlsil="' + x.id + '" aria-label="Masrafı sil">' + IK.sil + "</button></div>"; }).join("") + "</div>" : "");
    },
    tik: function (d) {
      var M = V.masraf; if (d.mlsil) { M.l = M.l.filter(function (x) { return x.id !== d.mlsil; }); return true; }
      if (d.mksil) { if (M.l.some(function (x) { return x.o === d.mksil || x.p.indexOf(d.mksil) >= 0; })) { haber("Bu kişinin masrafı var. Önce hesabı kapat ya da masrafı sil."); return; } M.k = M.k.filter(function (x) { return x.id !== d.mksil; }); return true; }
      if ("mpay" in d) { var od = odesme(hesap(M)); kopyala("Ev masrafı\n" + M.l.map(function (x) { return x.a + ": " + tl(x.m) + " (" + msAd(x.o) + ")"; }).join("\n") + "\n\nÖdeşme\n" + (od.length ? od.map(function (x) { return msAd(x[0]) + " → " + msAd(x[1]) + ": " + tl(x[2]); }).join("\n") : "Hesap kapandı")); }
      if ("msif" in d) KC_SECIM.sor({ baslik: "Hesap kapansın mı?", metin: "Herkes ödediyse masraf listesi silinir, kişiler kalır.", evet: "Hesabı kapat" }).then(function (v) { if (v) { M.l = []; yaz(); if (al(".ar-masraf")) ciz(); } });
    },
    form: function (f, fr) {
      var M = V.masraf, a = f.a.value.trim(); if (!a) return;
      if (fr.dataset.form === "k") { if (M.k.some(function (x) { return x.a.toLocaleLowerCase("tr") === a.toLocaleLowerCase("tr"); })) { haber("Bu ad zaten var."); return; } if (M.k.length >= 12) { haber("En fazla 12 kişi eklenebilir."); return; } M.k.push({ id: kimlik(), a: a }); setTimeout(function () { var i = al('[data-form="k"] input'); if (i) i.focus({ preventScroll: true }); }, 0); return true; }
      var m = para(f.m.value), p = [].map.call(fr.querySelectorAll('[name="p"]:checked'), function (x) { return x.value; }); if (!(m > 0)) { haber("Tutarı rakamla yaz."); return; } if (!p.length) { haber("En az bir kişi seç."); return; } M.l.push({ id: kimlik(), a: a, m: m, o: f.o.value, p: p }); return true;
    }
  });

  /* ================= Yurt hatırlatıcısı (uyarıyı araclar.js verir) ================= */
  if (!V.hatirlat) V.hatirlat = { bit: 0, dk: 45, kahvalti: false, aksam: false };
  /* Takvim kaydı: site kapalıyken de telefonun kendi takvimi haber verir */
  function takvime(ad, bas, sure, gunluk) {
    var y = function (d) { return d.getFullYear() + String(d.getMonth() + 1).padStart(2, "0") + String(d.getDate()).padStart(2, "0") + "T" + String(d.getHours()).padStart(2, "0") + String(d.getMinutes()).padStart(2, "0") + "00"; };
    ver(new Blob(["BEGIN:VCALENDAR\r\nVERSION:2.0\r\nPRODID:-//KampusCepte//Hatirlatici//TR\r\nBEGIN:VEVENT\r\nUID:" + kimlik() + "@kampuscepte\r\nDTSTAMP:" + new Date().toISOString().replace(/[-:]|\.\d+/g, "") + "\r\nDTSTART:" + y(bas) + "\r\nDTEND:" + y(new Date(+bas + sure * 6e4)) + "\r\n" + (gunluk ? "RRULE:FREQ=DAILY\r\n" : "") + "SUMMARY:" + ad + "\r\nBEGIN:VALARM\r\nACTION:DISPLAY\r\nDESCRIPTION:" + ad + "\r\nTRIGGER:PT0M\r\nEND:VALARM\r\nEND:VEVENT\r\nEND:VCALENDAR\r\n"], { type: "text/calendar" }), "hatirlatma.ics");
  }
  A.ekle("hatirlat", {
    ciz: function () {
      var h = V.hatirlat, k = h.bit ? Math.max(0, Math.ceil((h.bit - Date.now()) / 1000)) : 0, izin = "Notification" in window ? Notification.permission : "yok", ogun = function (id, ad, sa) { return '<div class="kl-s ar-sat"><span class="kl-or"><b>' + ad + "</b><small>" + sa + '</small></span><button type="button" class="ar-x ht-t" data-htak="' + id + '" aria-label="Telefon takvimine ekle">' + IK.sayac + '</button><button type="button" class="ht-a" role="switch" aria-checked="' + !!h[id] + '" aria-label="' + ad + '" data-hog="' + id + '"></button></div>'; };
      return '<div class="kk ar-sonuc"><div><small>Çamaşır</small>' + (h.bit ? '<b data-kalan data-ceviri-yok>' + I.sure(k) + "</b><span>Saat " + new Date(h.bit).toLocaleTimeString("tr-TR", { hour: "2-digit", minute: "2-digit" }) + " gibi biter</span>" : "<b data-ceviri-yok>" + I.sure(h.dk * 60) + "</b><span>Makineyi çalıştırınca başlat</span>") + "</div></div>" +
        '<div class="kk">' + (h.bit ? '<div class="ar-cift"><button type="button" class="kd" data-htak="camasir">Takvime ekle</button><button type="button" class="kd ikincil" data-hdur>Durdur</button></div>' : bolme("hdk", [[30, "30 dk"], [45, "45 dk"], [60, "60 dk"], [90, "90 dk"]], h.dk, "Süre") + '<button type="button" class="kd" data-hbas>Başlat</button>') + "</div>" +
        '<h2 class="kg">Yemek saati</h2><div class="kl">' + ogun("kahvalti", "Kahvaltı", "Her gün 06.30") + ogun("aksam", "Akşam yemeği", "Her gün 16.00") + "</div>" +
        (izin === "default" ? '<button type="button" class="kd ikincil" data-hizin>Bildirimlere izin ver</button>' : "") + '<p class="kn">Uyarı, KampüsCepte açıkken gelir. Site kapalıyken de haber almak için telefon takvimine ekle.</p>';
    },
    tik: function (d) {
      var h = V.hatirlat; if (d.hdk) { h.dk = +d.hdk; return true; } if ("hbas" in d) { h.bit = Date.now() + h.dk * 6e4; return true; } if ("hdur" in d) { h.bit = 0; return true; }
      if (d.hog) { h[d.hog] = !h[d.hog]; if (h[d.hog]) delete h["s" + d.hog]; return true; }
      if ("hizin" in d) { try { Notification.requestPermission().then(function () { if (al(".ar-hatirlat")) ciz(); }); } catch (x) {} return; }
      if (d.htak === "camasir") takvime("Çamaşırın bitti", new Date(h.bit), 10); else if (d.htak) { var t = new Date(); t.setHours(d.htak === "aksam" ? 16 : 6, d.htak === "aksam" ? 0 : 30, 0, 0); if (t < new Date()) t.setDate(t.getDate() + 1); takvime(d.htak === "aksam" ? "Akşam yemeği başladı" : "Kahvaltı başladı", t, 30, true); }
    }
  });

  /* ================= Birim çevirici: her birim, türünün temel birimine çarpanla bağlı ================= */
  var BR = {
    uzunluk: ["Uzunluk", { mm: ["Milimetre", .001], cm: ["Santimetre", .01], m: ["Metre", 1], km: ["Kilometre", 1000], in: ["İnç", .0254], ft: ["Fit", .3048], yd: ["Yarda", .9144], mi: ["Mil", 1609.344] }],
    agirlik: ["Ağırlık", { mg: ["Miligram", 1e-6], g: ["Gram", .001], kg: ["Kilogram", 1], t: ["Ton", 1000], oz: ["Ons", .028349523125], lb: ["Libre", .45359237] }],
    sicaklik: ["Sıcaklık", { "°C": ["Santigrat"], "°F": ["Fahrenhayt"], K: ["Kelvin"] }],
    alan: ["Alan", { "cm²": ["Santimetrekare", 1e-4], "m²": ["Metrekare", 1], "dönüm": ["Dönüm", 1000], ha: ["Hektar", 1e4], "km²": ["Kilometrekare", 1e6], "ft²": ["Fitkare", .09290304] }],
    hacim: ["Hacim", { mL: ["Mililitre", 1e-6], L: ["Litre", .001], "cm³": ["Santimetreküp", 1e-6], "m³": ["Metreküp", 1], gal: ["Galon (ABD)", .003785411784] }],
    hiz: ["Hız", { "m/s": ["Metre/saniye", 1], "km/sa": ["Kilometre/saat", 1 / 3.6], mph: ["Mil/saat", .44704], kn: ["Deniz mili/saat", 1852 / 3600] }],
    basinc: ["Basınç", { Pa: ["Paskal", 1], kPa: ["Kilopaskal", 1000], bar: ["Bar", 1e5], atm: ["Atmosfer", 101325], mmHg: ["Milimetre cıva", 133.322387415], psi: ["Psi", 6894.757293168] }],
    enerji: ["Enerji", { J: ["Jul", 1], kJ: ["Kilojul", 1000], cal: ["Kalori", 4.184], kcal: ["Kilokalori", 4184], Wh: ["Vatsaat", 3600], kWh: ["Kilovatsaat", 3.6e6], eV: ["Elektronvolt", 1.602176634e-19] }],
    veri: ["Veri", { bit: ["Bit", .125], B: ["Bayt", 1], KB: ["Kilobayt", 1e3], MB: ["Megabayt", 1e6], GB: ["Gigabayt", 1e9], TB: ["Terabayt", 1e12], KiB: ["Kibibayt", 1024], MiB: ["Mebibayt", 1048576], GiB: ["Gibibayt", 1073741824] }],
    aci: ["Açı", { "°": ["Derece", Math.PI / 180], rad: ["Radyan", 1], grad: ["Grad", Math.PI / 200] }]
  };
  if (!V.birim || !BR[V.birim.t]) V.birim = { t: "uzunluk", d: "1", a: "m" };
  function cevir(t, x, a, b) { if (t === "sicaklik") { var c = a === "°C" ? x : a === "K" ? x - 273.15 : (x - 32) / 1.8; return b === "°C" ? c : b === "K" ? c + 273.15 : c * 1.8 + 32; } return x * BR[t][1][a][1] / BR[t][1][b][1]; }
  window.KC_BIRIM = cevir;
  var sayi = function (x) { if (!isFinite(x)) return "–"; if (Math.abs(x) < 1e-12 && x !== 0 || Math.abs(x) >= 1e15 || (x !== 0 && Math.abs(x) < 1e-6)) { var p = x.toExponential(6).split("e"); return parseFloat(p[0]).toLocaleString("tr-TR", { maximumFractionDigits: 6 }) + " × 10" + String(+p[1]).replace(/./g, function (c) { return { "-": "⁻", 0: "⁰", 1: "¹", 2: "²", 3: "³", 4: "⁴", 5: "⁵", 6: "⁶", 7: "⁷", 8: "⁸", 9: "⁹" }[c]; }); } return parseFloat(x.toPrecision(9)).toLocaleString("tr-TR", { maximumFractionDigits: 12 }); };
  A.ekle("birim", {
    ciz: function () { var b = V.birim, u = BR[b.t][1]; if (!u[b.a]) b.a = Object.keys(u)[0]; return secAlan("Tür", Object.keys(BR).map(function (k) { return [k, BR[k][0]]; }), b.t, "data-brt") + '<div class="kk"><div class="ar-iki">' + alan("Değer", '<input data-brd inputmode="decimal" autocomplete="off" value="' + e(b.d) + '">') + secAlan("Birim", Object.keys(u).map(function (k) { return [k, u[k][0]]; }), b.a, "data-bra") + '</div></div><div class="kk ar-tab br-l" id="ar-s"></div>'; },
    sonuc: function () { var b = V.birim, x = n(b.d), u = BR[b.t][1]; document.getElementById("ar-s").innerHTML = Object.keys(u).filter(function (k) { return k !== b.a; }).map(function (k) { return "<p><span>" + u[k][0] + "</span><span data-ceviri-yok><b>" + (isNaN(x) ? "–" : sayi(cevir(b.t, x, b.a, k))) + "</b> " + k + "</span></p>"; }).join(""); },
    giris: function (t) { if ("brd" in t.dataset) { V.birim.d = t.value; return true; } },
    degis: function (t) { if ("brt" in t.dataset) { V.birim.t = t.value; V.birim.a = Object.keys(BR[t.value][1])[t.value === "uzunluk" || t.value === "agirlik" ? 2 : 0]; return true; } if ("bra" in t.dataset) { V.birim.a = t.value; return true; } }
  });
})();
