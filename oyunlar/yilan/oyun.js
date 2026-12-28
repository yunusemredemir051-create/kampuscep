/* Yılan: ekran, dokunma ve oyun akışı. Kurallar cekirdek.js'de, görüntü sahne.js'de, elmas ve mağaza dukkan.js'dedir; giriş, sonuç, rekor ve karşılıklı oyun ortaktır.
   Yatay oynanır: dik tutulan telefonda oyun ekranı yan çevrilir (html.yl-dik, oyunlar.css), uygulamada ekranı telefon kilitler. */
(function () {
  "use strict";
  var Y = KC_YILAN, K = KC_OYUN, D = KC_YL_DUKKAN, R = document.documentElement, kap = null, sahne = null, s = null, tur = "", yaz = null, sonYon = -1, yon = null, acik = false, bekler = false, son = 0, bir = 0, kam = { x: 0, y: 0 }, ben = null, olZ = 0, bitince = null, kes = true, sis = [], A = null, elde = 0;
  var UYG = window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform() ? window.Capacitor.Plugins || {} : null;
  function uyg(P, m, a) { try { var z = UYG && UYG[P] && UYG[P][m] && UYG[P][m](a); if (z && z.catch) z.catch(function () {}); } catch (e) {} }
  function dikMi() { return innerHeight > innerWidth && innerWidth < 900 && matchMedia("(pointer: coarse)").matches || /[?&]dik\b/.test(location.search) && innerHeight > innerWidth; }
  function yonBak() { R.classList.toggle("yl-dik", dikMi()); if (sahne) sahne.boyut(); }
  addEventListener("resize", function () { yonBak(); setTimeout(yonBak, 300); }); yonBak();
  function yatay(v) { if (!UYG) return; uyg("ScreenOrientation", v ? "lock" : "unlock", v ? { orientation: "landscape" } : undefined); uyg(UYG.SystemBars ? "SystemBars" : "StatusBar", v ? "hide" : "show", {}); }
  addEventListener("pagehide", function () { yatay(false); });

  /* ---- ekran ---- */
  var OK = K.S('<path d="M12 3v18M3 12h18M12 3l-3 3M12 3l3 3M12 21l-3-3M12 21l3-3M3 12l3-3M3 12l3 3M21 12l-3-3M21 12l-3 3"/>'), SIMSEK = K.S('<path d="M13 2.500L5 14h6l-1 7.500L18 10h-6z" fill="currentColor"/>');
  function tabak(c) { return '<i class="yl-t" style="--c:' + (7 + c) % 4 + ";--r:" + ((7 + c) >> 2) + '" aria-hidden="true"></i>'; }
  function kur(h, no) {
    var al = oyun.alan; al.className = "oy-alan yl-a"; al.innerHTML = '<canvas class="yl" aria-label="Yılan oyun alanı"></canvas><div class="yl-g" id="yl-g" hidden></div><div class="yl-b" id="yl-b"></div><div class="yl-puan" data-ceviri-yok aria-hidden="true"></div><div class="yl-c" hidden aria-hidden="true"><i></i></div>'; yatay(true); yonBak();
    if (sahne) sahne.bitir(); kap = al.querySelector("canvas"); sahne = KC_YL_SAHNE.kur(kap); if (!sahne) { al.innerHTML = '<p class="yl-yok">Bu tarayıcı oyunun görüntüsünü açamıyor. Tarayıcını güncelle ya da başka bir telefonda dene.</p>'; return false; }
    sahne.harita(h); (no || [D.takili()]).forEach(function (n) { sahne.yilan(n); }); dinle(al); sonYon = -1; yon = null; kes = true; sis = []; bir = 0; return true;
  }
  function yazi(t, alt) { var e = document.getElementById("yl-b"); if (!e) return; e.hidden = !t; e.innerHTML = t ? "<b>" + t + "</b>" + (alt ? "<span>" + alt + "</span>" : "") : ""; }
  function balon(x, y, t, c) { var k = oyun.alan.querySelector(".yl-puan"); if (!k || k.childNodes.length > 7) return; var p = sahne.ekran(x, y), e = document.createElement("b"); e.textContent = t; e.className = c || ""; e.style.left = p.x + "px"; e.style.top = p.y + "px"; k.appendChild(e); setTimeout(function () { e.remove(); }, 850); }

  /* ---- yön ---- dokunulan yerde çubuk belirir; bilgisayarda yılan fareye bakar, ok tuşları ve WASD da çalışır */
  var cub = null, tus = {}, hizli = false;
  function nokta(e) { var r = oyun.alan.getBoundingClientRect(); return R.classList.contains("yl-dik") ? { x: e.clientY - r.top, y: r.right - e.clientX } : { x: e.clientX - r.left, y: e.clientY - r.top }; }
  function aci(dx, dy) { return Math.round(Math.atan2(dy, dx) * 1024 / 6.283185307179586) + 1024 & 1023; }
  function basla_() { if (bekler) { bekler = false; yazi(""); } }
  function dinle(al) {
    var c = al.querySelector(".yl-c"), i = c.firstChild; cub = null;
    al.onpointerdown = function (e) { if (e.target.closest("button") || !acik) return; var p = nokta(e); if (e.pointerType === "mouse") { if (A) hizla(true); else fare(p); basla_(); return; } if (cub) { if (A) { hizla(true); cub.iki = e.pointerId; } return; } e.preventDefault(); try { al.setPointerCapture(e.pointerId); } catch (x) {} cub = { id: e.pointerId, x: p.x, y: p.y }; c.hidden = false; c.style.transform = "translate(" + p.x + "px," + p.y + "px)"; i.style.transform = ""; };
    al.onpointermove = function (e) {
      if (!acik) return; var p; if (e.pointerType === "mouse") { if (!bekler) fare(nokta(e)); return; } if (!cub || cub.id !== e.pointerId) return; p = nokta(e); var dx = p.x - cub.x, dy = p.y - cub.y, u = Math.sqrt(dx * dx + dy * dy); if (u < 9) return; yon = aci(dx, dy); basla_();
      if (u > 52) { cub.x += dx * (1 - 52 / u); cub.y += dy * (1 - 52 / u); c.style.transform = "translate(" + cub.x + "px," + cub.y + "px)"; dx *= 52 / u; dy *= 52 / u; } i.style.transform = "translate(" + dx + "px," + dy + "px)"; };
    al.onpointerup = al.onpointercancel = function (e) { if (e.pointerType === "mouse") return hizla(false); if (cub && cub.iki === e.pointerId) { cub.iki = null; return hizla(false); } if (cub && cub.id === e.pointerId) { cub = null; c.hidden = true; } };
  }
  var fr = null; function fare(p) { fr = p; }
  function fareYon() { if (!fr || !ben || ben.hx == null) return; var b = sahne.ekran(ben.hx, ben.hy), dx = fr.x - b.x, dy = fr.y - b.y; if (dx * dx + dy * dy > 200) yon = aci(dx, dy); }
  var TUS = { ArrowUp: "y", KeyW: "y", ArrowDown: "a", KeyS: "a", ArrowLeft: "l", KeyA: "l", ArrowRight: "r", KeyD: "r" };
  addEventListener("keydown", function (e) { if (!acik) return; if (e.code === "Space") { e.preventDefault(); if (bekler) basla_(); else hizla(true); return; } var t = TUS[e.code]; if (!t) return; e.preventDefault(); tus[t] = 1; fr = null; tusYon(); basla_(); }); addEventListener("keyup", function (e) { if (e.code === "Space") return hizla(false); var t = TUS[e.code]; if (t) { delete tus[t]; tusYon(); } }); addEventListener("blur", function () { tus = {}; hizla(false); });
  function tusYon() { var x = (tus.r ? 1 : 0) - (tus.l ? 1 : 0), y = (tus.a ? 1 : 0) - (tus.y ? 1 : 0); if (x || y) yon = aci(x, y); }
  function hizla(v) { if (!A || hizli === v) return; hizli = v; A.degis = true; var b = document.getElementById("yl-hiz"); if (b) b.classList.toggle("basili", v); }

  /* ---- döngü ---- 60 sabit adım; ekran arada kalan süreyi yumuşatarak çizer */
  var don = 0; function dongu(v) { if (v && !don) { son = performance.now(); don = requestAnimationFrame(kare); } else if (!v && don) { cancelAnimationFrame(don); don = 0; } }
  function kare(z) {
    don = requestAnimationFrame(kare); var dt = Math.min(.1, Math.max(0, (z - son) / 1000)); son = z; if (!sahne || !kap.isConnected) { dongu(false); return; } if (A) return alanKare(dt);
    if (!s) return; if (acik && !bekler && !s.bitti) { fareYon(); bir += dt * 60; while (bir >= 1 && !s.bitti) { bir--; var d = null; if (yon != null && yon !== sonYon) { d = sonYon = yon; if (yaz) yaz.ekle(s.n, d); } Y.adim(s, d); olaylar(); } if (s.bitti && !olZ) bitti(); }
    if (olZ) { olZ += dt; ben.olu = s.gecti ? 0 : Math.min(1, olZ / 1.15); if (s.gecti && olZ < 1.1 && Math.random() < .5) sahne.patla(1, ben.hx + (Math.random() - .5) * 260, ben.hy + (Math.random() - .5) * 160, 5, 90, 16, [1, .8, .3], [.6, 1, .6], { ek: 1, ust: 1 }); if (olZ > 1.35 && bitince) { var f = bitince; bitince = null; f(); } if (olZ > 3) dongu(false); }
    for (var i = sis.length - 1; i >= 0; i--) { sis[i] += dt * 420; if (sis[i] > s.y.boy) sis.splice(i, 1); } ben.oran = s.bitti ? 1 : bir; ben.hiz = s.hiz; ben.sis = sis;
    var a = s.y.a, hd = 80; kam.x = s.y.x + Y.cos(a) * hd; kam.y = s.y.y + Y.sin(a) * hd * .6; sahne.ciz(dunya(), dt); kes = false;
  }
  function dunya() {
    var b = s.bol, ok = []; if (b && b.s && s.sira < b.s.length) ok.push({ x: b.s[s.sira][0], y: b.s[s.sira][1] }); else if (b && b.g === "sec") { var y = s.yem.filter(function (f) { return f.c === b.k; })[0]; if (y) ok.push({ x: y.x, y: y.y }); } else if (s.altin) ok.push({ x: s.altin.x, y: s.altin.y }); if (!b && s.elmas[0]) ok.push({ x: s.elmas[0].x, y: s.elmas[0].y, r: [.62, .88, 1] });
    if (!ok.length && s.yem.length) { var en = null, eu = 1e12; s.yem.forEach(function (f) { var u = (f.x - s.y.x) * (f.x - s.y.x) + (f.y - s.y.y) * (f.y - s.y.y); if (u < eu) { eu = u; en = f; } }); ok.push({ x: en.x, y: en.y, r: [1, 1, 1] }); }
    return { en: s.en, boyu: s.boyu, engel: s.engel, zem: s.zem, yem: s.yem, altin: s.altin, elmas: s.elmas, n: s.n + (s.bitti ? 0 : bir), yilanlar: [ben], kam: kam, kes: kes, karanlik: b && b.kr, ok: ok, sec: b && b.g === "sec" ? b.k : s.gor && s.gor.t === "sec" ? s.gor.c : null, hedef: b && b.s ? { l: b.s, i: s.sira, t: b.g } : null };
  }
  function olaylar() {
    if (!s.ol.length) { if (s.n % 6 === 0) gosterge(); return; } s.ol.forEach(function (o) {
      var v = o.v; if (o.t === "ye") { sis.push(0); sahne.patla(0, o.x, o.y, 9, 130, 14, [1, .95, .75], [1, .75, .4], { ek: 1 }); K.ses("nota" + Math.min(7, v.k || s.ye % 5)); K.titret(6); if (v.p) balon(o.x, o.y, "+" + v.p, v.k > 1 ? "k" : ""); }
      else if (o.t === "halka") { sahne.patla(1, o.x, o.y, 16, 210, 18, [1, .8, .3], [1, 1, .8], { ek: 1 }); K.ses("nota" + s.sira % 8); K.titret(8); } else if (o.t === "elmas") { sahne.patla(1, o.x, o.y, 18, 190, 18, [.7, .9, 1], [1, 1, 1], { ek: 1, ust: 1 }); K.ses("yildiz"); K.titret(12); balon(o.x, o.y, "+1", "e"); }
      else if (o.t === "altin") { sahne.patla(1, o.x, o.y, 22, 220, 18, [1, .8, .3], [1, .6, .2], { ek: 1, ust: 1 }); K.ses("basari"); balon(o.x, o.y, "+" + v, "k"); } else if (o.t === "yanlis") { sahne.patla(10, o.x, o.y, 12, 120, 14, [.6, .3, .2], [.3, .2, .2]); K.ses("hata"); K.titret(30); balon(o.x, o.y, "−3", "y"); }
      else if (o.t === "gorev") { K.ses("menu"); } else if (o.t === "gorevtamam") { K.ses("basari"); balon(o.x, o.y - 30, "+" + v, "k"); gorevYaz(true); } else if (o.t === "ol") { sahne.olum(ben); K.ses("kalin"); K.titret(60); }
    }); s.ol.length = 0; gosterge();
  }
  function sn(x) { return K.sure(Math.ceil(x)); }
  function gosterge() {
    var b = s.bol, l; if (b) { l = [[b.g === "yaris" ? "Halka" : "Tabak", b.g === "dayan" ? s.ye + (s.ye < b.n ? " / " + b.n : "") : (b.s ? s.sira : s.ye) + " / " + b.n], ["Süre", sn((s.sure - s.n) / 60)], ["Elmas", s.topla + " / 3"]]; oyun.cubuk(l); var z = oyun.alan.parentNode.querySelector("#oy-cubuk"); z.classList.toggle("az", s.sure - s.n < 600); }
    else { oyun.cubuk([["Puan", K.sayi(s.puan)], ["Seri", "×" + Math.max(1, Math.min(5, s.n - s.kz < 210 ? s.kombo : 1))], ["Elmas", s.topla]]); gorevYaz(); }
  }
  var gz = 0; function gorevYaz(tamam) {
    var e = document.getElementById("yl-g"), g = s.gor; if (!e) return; if (tamam) { e.className = "yl-g ok"; e.innerHTML = "<b>Görev tamam</b>"; e.dataset.k = ""; gz = s.n + 110; return; } if (!g) { if (s.n > gz) e.hidden = true; return; } var k = g.t + g.son; e.hidden = false;
    if (e.dataset.k !== k) { e.className = "yl-g"; e.dataset.k = k; e.innerHTML = "<b>" + (g.t === "hiz" ? "15 saniyede 4 tabak topla" : g.t === "sec" ? "Bu tabaktan 2 tane topla" + tabak(g.c) : "Seriyi 4’e çıkar") + '</b><em data-ceviri-yok></em><i class="yl-gs"><u></u></i>'; g.bas = s.n; }
    e.querySelector("em").textContent = Math.min(g.k, g.n) + "/" + g.n; e.querySelector("u").style.transform = "scaleX(" + Math.max(0, (g.son - s.n) / (g.son - g.bas)).toFixed(3) + ")";
  }

  /* ---- tek kişilik ---- */
  function hazir(alt) { acik = true; bekler = true; elde = 0; yazi(matchMedia("(pointer: coarse)").matches ? "Parmağını koy, gideceğin yöne sürükle" : "Fareyle ya da ok tuşlarıyla yön ver", alt || (R.classList.contains("yl-dik") ? "Telefonu yan çevir" : "")); }
  function basla(yeni, h) { A = null; s = yeni; s.ol = []; yaz = Y.yazici(); olZ = 0; bitince = null; ben = { y: s.y, no: D.takili(), oran: 1, olu: 0 }; if (!kur(h)) return; gosterge(); hazir(); dongu(true); }
  function bitti() {
    acik = false; olZ = .001; if (cub) { cub = null; } var c = oyun.alan.querySelector(".yl-c"); if (c) c.hidden = true; var S = s, k = { h: yaz.metin() }, ot = oyun.oturum;
    bitince = function () {
      if (s !== S) return; var od = '<p class="yl-od" id="yl-od" hidden></p>';
      if (S.bol) { var b = S.bol, y = Y.yildiz(S), n = oyun.bolum; oyun.bolumBitir({ gecti: !!S.gecti, yildiz: y, bekle: 60, ek: od, baslik: S.gecti ? "" : S.olu === 4 ? "Süre doldu" : S.olu === 3 ? "Kendi gövdene çarptın" : S.olu === 2 ? "Engele çarptın" : "Kenara çarptın", satirlar: [b.g === "dayan" ? ["Tabak", S.ye] : ["Süre", sn(S.n / 60)], ["Elmas", S.topla + " / 3"]] }); if (S.gecti) D.bolum(n, ot, k); }
      else { oyun.bitir({ puan: S.puan, bekle: 60, baslik: S.olu === 3 ? "Kendi gövdene çarptın" : S.olu === 2 ? "Engele çarptın" : S.olu === 1 ? "Kenara çarptın" : "Oyun bitti", ek: od, satirlar: [["Tabak", S.ye], ["Süre", sn(S.n / 60)], ["Elmas", S.topla]], kayit: k }); D.sonsuz(oyun.seviyem(), ot, k, S.topla); }
    };
  }
  function gorev(n, V) {
    var b = V[n], l = [b.g === "ye" ? b.n + " tabak topla" : b.g === "sira" ? b.n + " tabağı numara sırasıyla topla" : b.g === "sec" ? "Bu tabaktan " + b.n + " tane topla" + tabak(b.k) : b.g === "yaris" ? b.n + " halkadan sırayla geç" : b.t[0] + " saniye ayakta kal, en az " + b.n + " tabak topla"];
    if (b.g !== "dayan") l.push("Süren " + b.t[0] + " saniye"); l.push(b.g === "dayan" ? "Üç yıldız için " + b.t[2] + " tabak" : "Üç yıldız için " + b.t[2] + " saniye"); if (b.g === "sec") l.push("Başka tabak 3 saniye kaybettirir"); else if (b.kr) l.push("Karanlıkta yalnızca çevren görünür"); else if (b.z) l.push(b.h === 1 ? "Koyu kumda yavaşlarsın" : "Kaygan buzda zor dönersin"); return l;
  }

  /* ---- ortak alan ---- konumu, yenen tabağı ve çarpışmayı hakem (karsi.js) söyler. Kendi yılanın dokunduğun anda döner; hakemin söylediği yere yumuşakça çekilir */
  function karsi(mac) {
    var q = mac.s, i, B = mac.ben, ilk = !A || A.mac !== mac.kisi; s = null; olZ = 0; A = { mac: mac.kisi, d: q, yolla: mac.yolla, B: B, y: [], n: q.n, sn: q.n, gz: 0, gy: -1, c: 0, bek: 6, yb: {}, bit: performance.now() + mac.kal, sir: "" }; q.yem = q.yem.map(yemYap); hizli = false;
    if (!kur(q.h, mac.kisi.map(function (k) { return k.y || 0; }))) return function () {}; var hb = document.createElement("button"); hb.type = "button"; hb.id = "yl-hiz"; hb.className = "yl-hiz"; hb.setAttribute("aria-label", "Hızlan"); hb.innerHTML = SIMSEK; hb.onpointerdown = function (e) { e.preventDefault(); try { hb.setPointerCapture(e.pointerId); } catch (x) {} hizla(true); }; hb.onpointerup = hb.onpointercancel = function () { hizla(false); }; oyun.alan.appendChild(hb);
    var st = document.createElement("div"); st.className = "yl-saat"; st.setAttribute("data-ceviri-yok", ""); oyun.alan.appendChild(st); for (i = 0; i < q.y.length; i++) A.y.push(yilanYap(q.y[i], i, mac.kisi[i])); ben = A.y[B]; yon = null; acik = true; bekler = false; yazi(matchMedia("(pointer: coarse)").matches ? "Sürükle: yön. Şimşek: hızlan" : "Fare: yön. Boşluk ya da fare düğmesi: hızlan", ilk ? "Başkasının gövdesine çarpma" : ""); setTimeout(function () { if (A && !ben.oz) yazi(""); }, 3600); adlar(mac.kisi); dongu(true); return ileti;
  }
  function yemYap(f) { return { id: f[0], x: f[1], y: f[2], c: f[3] }; }
  function yilanYap(v, i, k) { var y = Y.yilan(v.x, v.y, v.a, v.l), z = v.iz; if (z && z.length > 3) { y.ix = []; y.iy = []; y.id = []; var u = 0; for (var j = 0; j < z.length; j += 2) { if (j) u += Math.sqrt((z[j] - z[j - 2]) * (z[j] - z[j - 2]) + (z[j + 1] - z[j - 1]) * (z[j + 1] - z[j - 1])); y.ix.push(z[j]); y.iy.push(z[j + 1]); y.id.push(u); } y.yol = u; y.b = 0; } return { y: y, no: k.y || 0, kim: i, oran: 1, olu: v.o ? 1 : 0, oz: v.o ? 1 : 0, dg: v.no, tam: [], sis: [], ad: k.ad, bot: k.bot }; }
  function adlar(k) { var p = oyun.alan.querySelector(".yl-puan"); A.et = k.map(function (x, i) { if (i === A.B) return null; var e = document.createElement("em"); e.textContent = x.ad; e.setAttribute("data-ceviri-yok", ""); p.parentNode.appendChild(e); e.className = "yl-ad"; return e; }); }
  function ileti(m) {
    if (!A || m.t !== "k") return; var d = A.d, i; A.sn = m.n; A.sz = performance.now(); if (A.n < m.n - 40 || A.n > m.n + 20) A.n = m.n;
    m.y.forEach(function (v, i) {
      var q = A.y[i], no = v[5]; if (no !== q.dg) { var k = q; q = A.y[i] = yilanYap({ x: v[0] / 10, y: v[1] / 10, a: v[2], l: v[3], no: no }, i, A.mac[i]); q.dogum = 1; if (i === A.B) { ben = q; kes = true; yon = null; yazi(""); } k = null; } q.hizli = !!(v[4] & 4); q.koru = !!(v[4] & 2); q.y.boy += (v[3] - q.y.boy) * .5;
      if (v[4] & 8) { q.gizli = true; return; } if (v[4] & 1) { if (!q.oz) olsun(q); return; } if (i !== A.B) { q.tam.push([m.n, v[0] / 10, v[1] / 10, v[2]]); if (q.tam.length > 12) q.tam.shift(); return; }
      /* kendi yılanım: hakemin bildiği yer, yoldaki gecikme kadar ileri alınıp benimkiyle karşılaştırılır */
      if (v[6] === A.c % 64 && A.cz) { var g = (performance.now() - A.cz) / 1000 * 60; A.bek += (Math.min(40, g) - A.bek) * .3; A.cz = 0; } var t = { x: v[0] / 10, y: v[1] / 10, a: v[2] }, hv = q.hizli ? 6.4 : 3.9, hd = yon == null ? -1 : yon * 4; for (var n = 0; n < A.bek * .6; n++) { if (hd >= 0) { var f = ((hd - t.a + 6144) & 4095) - 2048; t.a = t.a + (f > 55 ? 55 : f < -55 ? -55 : f) + 4096 & 4095; } t.x += Y.cos(t.a) * hv; t.y += Y.sin(t.a) * hv; }
      var ex = t.x - q.y.x, ey = t.y - q.y.y, u = ex * ex + ey * ey; q.ex = ex; q.ey = ey; if (u > 14400) { q.y.x = t.x; q.y.y = t.y; q.y.a = t.a; q.ex = q.ey = 0; }
    });
    m.o.forEach(function (o) {
      if (o[0] === "yem") { if (!d.yem.some(function (f) { return f.id === o[1][0]; })) d.yem.push(yemYap(o[1])); } else if (o[0] === "ye") { for (i = 0; i < d.yem.length; i++) if (d.yem[i].id === o[2]) { var f = d.yem[i]; d.yem.splice(i, 1); sahne.patla(0, f.x, f.y, 6, 120, 13, [1, .95, .75], [1, .75, .4], { ek: 1 }); if (o[1] === A.B) { K.ses("nota" + (A.gz++ % 5)); K.titret(5); balon(f.x, f.y, "+" + o[4]); } A.y[o[1]].sis.push(0); break; } }
      else if (o[0] === "ol") { olsun(A.y[o[1]]); if (o[1] === A.B) { yazi(o[2] >= 0 ? "Yakalandın" : "Çarptın", "3 saniye sonra yeniden başlıyorsun"); K.ses("kalin"); K.titret(60); hizla(false); } else if (o[2] === A.B) { K.ses("yildiz"); K.titret(25); balon(A.y[o[1]].y.x, A.y[o[1]].y.y, "+50", "k"); } }
    });
  }
  function olsun(q) { if (q.oz) return; q.oz = .001; sahne.olum(q); }
  function alanKare(dt) {
    var i, q, d = A.d; A.n += dt * 60; if (A.sz) A.n += (A.sn + (performance.now() - A.sz) * .06 - A.n) * Math.min(1, dt * 3); if (oyun.oynuyor()) fareYon();
    for (i = 0; i < A.y.length; i++) {
      q = A.y[i]; if (q.oz) { q.oz += dt; q.olu = Math.min(1, q.oz / 1.1); continue; } q.saydam = q.koru ? .5 + .3 * Math.sin(performance.now() / 90) : 1; q.oran = 1; for (var z = q.sis.length - 1; z >= 0; z--) { q.sis[z] += dt * 460; if (q.sis[z] > q.y.boy) q.sis.splice(z, 1); }
      if (i === A.B) { bir += dt * 60; var hv = hizli && q.y.boy > 250 ? 6.4 : 3.9; while (bir >= 1) { bir--; if (yon != null) q.y.hd = yon; if (q.ex) { var k = .035; q.y.x += q.ex * k; q.y.y += q.ey * k; q.ex *= 1 - k; q.ey *= 1 - k; } Y.yuru(q.y, hv, 55); } q.oran = bir; q.hiz = hv; continue; }
      var t = A.n - 9, T = q.tam, a = null, b = null; for (var j = T.length - 1; j > 0; j--) if (T[j - 1][0] <= t) { a = T[j - 1]; b = T[j]; break; } if (!a) { if (T.length > 1 && t > T[T.length - 1][0]) { a = T[T.length - 2]; b = T[T.length - 1]; } else continue; } var h = Math.min(1.5, (t - a[0]) / (b[0] - a[0])), L = 3.9 * (q.hizli ? 1.64 : 1) * (b[0] - a[0]), h2 = h * h, h3 = h2 * h, c0 = 2 * h3 - 3 * h2 + 1, c1 = h3 - 2 * h2 + h, c2 = 3 * h2 - 2 * h3, c3 = h3 - h2;
      var x = c0 * a[1] + c1 * Y.cos(a[3]) * L + c2 * b[1] + c3 * Y.cos(b[3]) * L, y = c0 * a[2] + c1 * Y.sin(a[3]) * L + c2 * b[2] + c3 * Y.sin(b[3]) * L, dx = x - q.y.x, dy = y - q.y.y, u = Math.sqrt(dx * dx + dy * dy); if (u < 1.5) continue; q.y.x = x; q.y.y = y; q.y.yol += u; q.y.ix.push(x); q.y.iy.push(y); q.y.id.push(q.y.yol); while (q.y.id[q.y.b] < q.y.yol - q.y.boy - 170) q.y.b++; if (q.y.b > 3000) { q.y.ix.splice(0, q.y.b); q.y.iy.splice(0, q.y.b); q.y.id.splice(0, q.y.b); q.y.b = 0; }
    }
    /* yön değişince hakeme: saniyede en çok 10 kez */
    A.gn = (A.gn || 0) - dt; if (oyun.oynuyor() && (A.degis || yon != null && yon !== A.gy) && (A.gn <= 0 || A.degis)) { A.gn = .1; A.degis = false; A.gy = yon; A.c++; if (!A.cz) A.cz = performance.now(); else A.cz = A.cz && A.c % 4 === 0 ? performance.now() : A.cz; A.yolla({ t: "y", d: yon == null ? -1 : yon, h: hizli ? 1 : 0, c: A.c % 64 }); }
    var y = ben.y; if (!ben.oz) { kam.x = y.x + Y.cos(y.a) * 60; kam.y = y.y + Y.sin(y.a) * 40; } var sr = [ben].concat(A.y.filter(function (x) { return x !== ben; })); sahne.ciz({ en: d.en, boyu: d.boyu, engel: d.engel, zem: [], yem: d.yem, elmas: [], n: 0, yilanlar: sr, kam: kam, kes: kes, gorus: innerHeight < 520 || R.classList.contains("yl-dik") ? 540 : 0 }, dt); kes = false;
    A.et.forEach(function (e, i) { if (!e) return; var q = A.y[i]; if (q.oz || q.gizli || q.hx == null) { e.style.opacity = 0; return; } var p = sahne.ekran(q.hx, q.hy); e.style.opacity = .92; e.style.transform = "translate(" + p.x.toFixed(1) + "px," + (p.y - 38).toFixed(1) + "px) translate(-50%,-100%)"; });
    var ks = Math.max(0, A.bit - performance.now()), sa = K.sure(Math.ceil(ks / 1000)); if (A.sir !== sa) { A.sir = sa; var e = oyun.alan.querySelector(".yl-saat"); if (e) { e.textContent = sa; e.classList.toggle("az", ks < 15000); } }
  }

  var AD = [["orman", "Orman"], ["col", "Çöl"], ["buz", "Buz gölü"], ["tapinak", "Tapınak"]];
  var oyun = KC_OYUN.kur({
    id: "yilan", ad: "Yılan", seviyeler: AD, serbest: "Sonsuz", bolumBilet: true, anlat: ["Tabakları topla, kendi gövdene ve engellere çarpma.", "Ara vermeden toplarsan puanın 5 katına kadar çıkar.", "Görevleri bitir, elmas kazan. Oyun giderek hızlanır, yeni engeller düşer."],
    karsiAnlat: "2–8 kişi aynı alanda. Tabak topla, büyü, rakiplerini gövdene çarptır. Süre bitince en çok puan toplayan kazanır.", kisiEk: function () { return { y: D.takili() }; },
    giris: function () { A = null; s = null; acik = false; bitince = null; dongu(false); if (sahne) { sahne.bitir(); sahne = null; } yatay(false); }, ek: function (el, don) { D.serit(el, don); },
    basla: function (sev) { basla(Y.sonsuzKur(oyun.oturum.t, sev), Y.HARITA.indexOf(sev)); }, dur: function () { acik = false; dongu(false); }, surdur: function () { acik = true; hizla(false); if (!bekler) { bekler = true; yazi("Hazır olunca yön ver"); } dongu(true); },
    bolum: { gorev: gorev, basla: function (n, V) { basla(Y.bolumKur(V[n]), V[n].h); } }, karsi: karsi
  });
  window.__yl = { get s() { return s; }, get A() { return A; }, get sahne() { return sahne; }, yon: function (v) { yon = v; basla_(); } };
})();
