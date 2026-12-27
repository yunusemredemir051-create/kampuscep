/* Taslağın ortak parçaları: saat, manzara, tepsi, kar, üst/alt çubuk. Deneme: ?saat=19.30 ?gun=2026-12-28 ?tema=koyu */
(function () {
  "use strict";
  var h = document.documentElement, q = new URLSearchParams(location.search), kok = h.dataset.kok || "", V = window.YON_VERI, azalt = matchMedia("(prefers-reduced-motion:reduce)").matches;
  var $ = function (s, e) { return (e || document).querySelector(s); }, yaz = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  var S = function (p) { return '<svg class="ik" viewBox="0 0 24 24" aria-hidden="true">' + p.split("|").map(function (d) { return '<path d="' + d + '"/>'; }).join("") + "</svg>"; };
  var IK = { ev: "M4 11.5 12 4.500l8 7V20h-5.500v-5.500h-5V20H4z", yurt: "M5 21V5.500L15 3v18M15 9.500h4V21M3 21h18|M8.500 9h3M8.500 13h3M8.500 17h3", not: "M6 3.500h9l4 4V20.500H6zM14.500 3.500V8H19|M9 12.500h7M9 16h5", takvim: "M4 6h16v14H4z|M4 10.500h16M8.500 3.500V8M15.500 3.500V8", daha: "M4 7h16M4 12h16M4 17h10", ay: "M20 14.500A8 8 0 0 1 9.500 4a8 8 0 1 0 10.500 10.500z", ara: "M11 4.500a6.500 6.500 0 1 1 0 13 6.500 6.500 0 0 1 0-13z|M16 16l4 4", geri: "M15 5l-7 7 7 7", ileri: "M9 5l7 7-7 7", kalp: "M12 20S4 15 4 9.300A4.300 4.300 0 0 1 12 7a4.300 4.300 0 0 1 8 2.300C20 15 12 20 12 20z", paylas: "M12 15V4M8 7.500 12 3.500l4 4M5 12.500V20h14v-7.500", geriAl: "M8 5 4 9l4 4|M4 9h10a6 6 0 0 1 0 12h-3", yeni: "M19 12a7 7 0 1 1-2.200-5.100M19 4v4h-4", tamam: "M5 12.500l4.500 4.500L19 7.500" };
  var AY = "Ocak Şubat Mart Nisan Mayıs Haziran Temmuz Ağustos Eylül Ekim Kasım Aralık".split(" "), GUN = "Pazar Pazartesi Salı Çarşamba Perşembe Cuma Cumartesi".split(" ");
  var T = function (s) { return new Date(s + "T12:00:00"); }, an = function (d) { return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); };
  function simdi() { var d = new Date(); if (q.get("gun")) { var g = T(q.get("gun")); d.setFullYear(g.getFullYear(), g.getMonth(), g.getDate()); } if (q.get("saat")) { var s = q.get("saat").split(/[.:]/); d.setHours(+s[0], +(s[1] || 0), 0); } return d; }
  function hava() { var s = simdi().getHours() + simdi().getMinutes() / 60; return s >= 5.5 && s < 9 ? "sabah" : s >= 9 && s < 15.5 ? "gunduz" : s >= 15.5 && s < 18 ? "aksam" : "gece"; }
  var hs = function (d) { return d.getDay() === 0 || d.getDay() === 6; }, sa = function (m) { return String(Math.floor(m / 60)).padStart(2, "0") + "." + String(m % 60).padStart(2, "0"); };
  function sureYaz(m) { var s = Math.floor(m / 60), k = m % 60; return (s ? s + " saat " : "") + (k || !s ? k + " dakika" : "").trim(); }
  /* öğün saatleri ana.js ile aynı: kahvaltı 06.30–12.00 (hafta sonu 12.30), akşam 16.00–22.00 */
  function ogun() {
    var d = simdi(), m = d.getHours() * 60 + d.getMinutes(), kb = hs(d) ? 750 : 720, y = new Date(d); y.setDate(y.getDate() + 1);
    if (m < 390) return { gun: an(d), ogun: "kahvalti", baslik: "Kahvaltı " + sa(390) + "’da açılıyor", kalan: sureYaz(390 - m) + " sonra", acik: false };
    if (m < kb) return { gun: an(d), ogun: "kahvalti", baslik: "Kahvaltı " + sa(kb) + "’" + (kb === 720 ? "ye" : "a") + " kadar", kalan: sureYaz(kb - m) + " kaldı", acik: true };
    if (m < 960) return { gun: an(d), ogun: "aksam", baslik: "Akşam yemeği 16.00’da", kalan: sureYaz(960 - m) + " sonra açılıyor", acik: false };
    if (m < 1320) return { gun: an(d), ogun: "aksam", baslik: "Akşam yemeği 22.00’ye kadar", kalan: sureYaz(1320 - m) + " kaldı", acik: true };
    return { gun: an(y), ogun: "kahvalti", baslik: "Yarın kahvaltı 06.30’da", kalan: sureYaz(1440 - m + 390) + " sonra", acik: false };
  }
  function tema(t) { h.dataset.tema = t; try { localStorage.setItem("yon-tema", t); } catch (e) {} document.dispatchEvent(new Event("tema")); }
  var kt = null; try { kt = localStorage.getItem("yon-tema"); } catch (e) {} h.dataset.tema = q.get("tema") || kt || (matchMedia("(prefers-color-scheme:dark)").matches ? "koyu" : "acik"); h.dataset.hava = q.get("hava") || hava(); if (self !== top) h.classList.add("cerceve");

  function manzara(el) { var a = h.dataset.hava, r = document.createElement("div"); r.className = "resim"; r.innerHTML = '<picture><source media="(min-width:760px)" srcset="g/' + a + '-genis.webp"><img src="g/' + a + '-dar.webp" alt="" fetchpriority="high"></picture>'; el.prepend(r); var i = $("img", r); if (!azalt) addEventListener("scroll", function () { if (scrollY < 1000) i.style.transform = "translateY(" + scrollY * 0.16 + "px)"; }, { passive: true }); }

  /* tabakları tepsiye yerleştir: daireler birbirini iterek boş yer bulur */
  var AZ = /zeytin|peynir|reçel|çay|labne|turşu|yoğurt|ayran|bal|tereyağ|meyve|elma/i;
  function tepsi(el, tabak, ana, tik) {
    var en = el.clientWidth, boy = el.clientHeight, p = 0.075 * Math.min(en, boy) + 6, dar = boy > en, n = tabak.length;
    var enIyi = null, C = function (tohum) { return tabak.map(function (t, i) { var a = i * 2.4 + tohum; return { r: i === ana ? 1 : AZ.test(t.ad) ? 0.5 : 0.7, x: i === ana ? (dar ? en * 0.42 : en * 0.33) : en * (0.5 + 0.36 * Math.cos(a)), y: i === ana ? (dar ? boy * 0.62 : boy * 0.52) : boy * (0.5 + 0.36 * Math.sin(a)) }; }); }, c = C(3.6);
    var top = c.reduce(function (s, x) { return s + x.r * x.r * Math.PI; }, 0), ol = Math.sqrt((en - 2 * p) * (boy - 2 * p) * 0.8 / top); ol = Math.min(ol, (Math.min(en, boy) - 2 * p) / 2 * 0.9);
    ara: for (var dene = 0; dene < 26; dene++) { for (var th = 0; th < 8; th++) {
      var y = C(3.6 + th * 0.79).map(function (o) { return { r: o.r * ol, x: o.x, y: o.y }; }), kotu = 0;
      for (var k = 0; k < 220; k++) { kotu = 0; for (var i = 0; i < n; i++) { for (var j = i + 1; j < n; j++) { var a = y[i], b = y[j], dx = b.x - a.x || 0.1, dy = b.y - a.y || 0.1, u = Math.hypot(dx, dy), g = a.r + b.r + en * 0.012 - u; if (g > 0) { kotu = Math.max(kotu, g); var w = a.r / (a.r + b.r); a.x -= dx / u * g * (1 - w); a.y -= dy / u * g * (1 - w); b.x += dx / u * g * w; b.y += dy / u * g * w; } } var o = y[i]; o.x = Math.min(en - p - o.r, Math.max(p + o.r, o.x)); o.y = Math.min(boy - p - o.r, Math.max(p + o.r, o.y)); } }
      if (kotu < 1.5) break ara; } ol *= 0.965;
    }
    var eski = {}; el.querySelectorAll("button").forEach(function (b) { eski[b.dataset.i] = b.dataset.ad; }); el.innerHTML = "";
    y.forEach(function (o, i) { var b = document.createElement("button"), t = tabak[i]; b.type = "button"; b.dataset.i = i; b.dataset.ad = t.ad; b.setAttribute("aria-label", t.ad + ", büyüt"); b.style.cssText = "left:" + o.x / en * 100 + "%;top:" + o.y / boy * 100 + "%;width:" + o.r * 2 / en * 100 + "%;animation-delay:" + (eski[i] ? 0 : i * 45) + "ms"; if (eski[i] !== t.ad) b.className = "kon"; b.innerHTML = '<img src="' + kok + t.f + '" alt="" draggable="false">'; b.onclick = function () { (tik || buyut)(t, i); }; el.appendChild(b); });
  }
  function buyut(t) { var d = document.createElement("dialog"); d.className = "buyuk"; d.innerHTML = '<img src="' + kok + t.f + '" alt=""><p>' + yaz(t.ad) + "<small>" + [t.g, t.tl ? t.tl + " ₺" : "", t.t ? "Temsili görsel" : ""].filter(Boolean).map(yaz).join(" · ") + "</small></p>"; document.body.appendChild(d); d.onclick = function () { d.close(); }; d.onclose = function () { d.remove(); }; d.showModal(); }

  /* kar: parmak ya da fare geçince taneler savrulur */
  function kar(el, adet) {
    if (azalt || q.get("kar") === "0") return; var c = document.createElement("canvas"), x = c.getContext("2d"), en, boy, o = Math.min(devicePixelRatio || 1, 2), P = [], fx = -999, fy = 0, gor = true, koyu = h.dataset.hava !== "gece"; el.appendChild(c);
    function olc() { en = c.clientWidth; boy = c.clientHeight; c.width = en * o; c.height = boy * o; } olc(); addEventListener("resize", olc);
    for (var i = 0; i < adet; i++) { var z = Math.random(); P.push({ x: Math.random() * en, y: Math.random() * boy, z: z, r: 0.7 + z * z * 2.3, v: 14 + z * 34, f: Math.random() * 7, vx: 0 }); }
    el.addEventListener("pointermove", function (e) { var k = c.getBoundingClientRect(); fx = e.clientX - k.left; fy = e.clientY - k.top; }); new IntersectionObserver(function (e) { gor = e[0].isIntersecting; if (gor) requestAnimationFrame(ciz); }).observe(c); var son = 0;
    function ciz(t) { if (!gor || document.hidden) { son = 0; if (gor) setTimeout(function () { requestAnimationFrame(ciz); }, 500); return; } var dt = Math.min(0.05, son ? (t - son) / 1000 : 0.016); son = t; x.setTransform(o, 0, 0, o, 0, 0); x.clearRect(0, 0, en, boy); x.fillStyle = "#fff";
      P.forEach(function (p) { p.f += dt; var dx = p.x - fx, dy = p.y - fy, u = dx * dx + dy * dy; if (u < 4900) { p.vx += dx / 70 * 60 * dt * 9; p.y += dy / 70 * 40 * dt; } p.vx *= 0.96; p.x += (Math.sin(p.f * 0.9) * 9 * p.z + 5 + p.vx) * dt; p.y += p.v * dt; if (p.y > boy + 4) { p.y = -4; p.x = Math.random() * en; } if (p.x > en + 4) p.x = -4; if (p.x < -4) p.x = en + 4; x.globalAlpha = (0.35 + 0.6 * p.z) * Math.min(1, (boy - p.y) / (boy * 0.3)); x.beginPath(); x.arc(p.x, p.y, p.r, 0, 7); x.fill(); }); requestAnimationFrame(ciz); }
    requestAnimationFrame(ciz);
  }
  function cerceve(secili, baslik) {
    var L = [["ana.html", "ev", "Ana sayfa"], ["yurt.html", "yurt", "Yurtlar"], ["#", "not", "Notlar"], ["#", "takvim", "Takvim"], ["#", "daha", "Daha fazla"]], M = [["ana.html", "Ana sayfa"], ["yurt.html", "Yurtlar"], ["#", "Notlar"], ["#", "Takvim"], ["#", "Araçlar"], ["2048.html", "Oyunlar"], ["#", "Haberler"]], e = q.toString() ? "?" + q : "", bg = function (u) { return u === "#" ? "#" : u + e; };
    var u = document.createElement("header"); u.className = "ust"; u.innerHTML = '<div><a class="marka" href="' + bg("ana.html") + '"><img src="' + kok + 'ikonlar/ikon-192.png" alt="">KampüsCepte</a><nav aria-label="Sayfalar">' + M.map(function (m) { return '<a href="' + bg(m[0]) + '"' + (m[1] === secili ? ' aria-current="page"' : "") + ">" + m[1] + "</a>"; }).join("") + '</nav><div class="sag"><button class="yd" type="button" aria-label="Ara">' + S(IK.ara) + '</button><button class="yd" type="button" data-tema-d aria-label="Açık ya da koyu görünüm">' + S(IK.ay) + "</button></div></div>"; document.body.prepend(u);
    $("[data-tema-d]").onclick = function () { tema(h.dataset.tema === "koyu" ? "acik" : "koyu"); }; var f = function () { u.classList.toggle("dolu", scrollY > 40); }; addEventListener("scroll", f, { passive: true }); f();
    var a = document.createElement("nav"); a.className = "alt"; a.setAttribute("aria-label", "Alt menü"); a.innerHTML = L.map(function (m) { return '<a href="' + bg(m[0]) + '"' + (m[2] === secili ? ' aria-current="page"' : "") + ">" + S(IK[m[1]]) + m[2] + "</a>"; }).join(""); document.body.appendChild(a);
    var s = document.createElement("footer"); s.className = "son"; s.innerHTML = "<div><ul>" + "Yurtlar|Notlar ve çıkmış sorular|Araçlar|Takvim|Oyunlar|Öğrenci Rehberi|Not gönder|Uygulamayı indir|Reklam ver|İletişim".split("|").map(function (x) { return '<li><a href="' + bg(x === "Yurtlar" ? "yurt.html" : x === "Oyunlar" ? "2048.html" : "#") + '">' + x + "</a></li>"; }).join("") + "</ul><small>KampüsCepte, Elazığ’daki öğrenciler için.</small></div>"; a.before(s);
    document.addEventListener("click", function (e) { var b = e.target.closest('a[href="#"]'); if (b) e.preventDefault(); });
  }
  window.YON = { $: $, S: S, IK: IK, AY: AY, GUN: GUN, T: T, an: an, simdi: simdi, ogun: ogun, yaz: yaz, kok: kok, V: V, manzara: manzara, tepsi: tepsi, buyut: buyut, kar: kar, cerceve: cerceve, azalt: azalt, tarih: function (d) { return d.getDate() + " " + AY[d.getMonth()] + " " + GUN[d.getDay()]; } };
})();
