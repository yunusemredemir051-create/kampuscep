/* Yılan: kampüs yemeklerini topla. Hareket kare kare değil, akıcıdır (konum iki hücre arasında ara değerle çizilir). */
(function () {
  "use strict";
  var K = KC_OYUN, SU = 13, cv, cx, dpr, h, SA, yil, kuyruk, yon, sira, yem, ozel, skor, sayac, adim, birik, once, id = 0, olu, sevi, renk = {};
  var YEM = ["yurt-simit", "unievi-elma", "yurt-cay", "yurt-haslanmis-yumurta", "yurt-karisik-pizza", "yurt-domates-salatalik", "yurt-sekerpare", "yurt-tulumba"].map(function (a) { var i = new Image(); i.src = "/yunusemredemir051-create/kampuscep/onizleme-103/gorseller/yemek/k/" + a + ".webp"; return i; });
  var BAK = new Image(); BAK.src = "/yunusemredemir051-create/kampuscep/onizleme-103/gorseller/yemek/k/unievi-baklava.webp";
  var SEV = { yavas: [190, 5], normal: [145, 10], hizli: [108, 15] };
  var oyun = K.kur({
    id: "yilan", ad: "Yılan",
    anlat: ["Kaydırarak ya da tuşlarla yön ver.", "Yemekleri topla; her lokmada hızlanırsın.", "Baklava kısa süre kalır, beş kat puan verir."],
    varsayilan: "normal", seviyeler: [["yavas", "Yavaş"], ["normal", "Normal"], ["hizli", "Hızlı"]],
    basla: basla, dur: function () { cancelAnimationFrame(id); id = 0; }, surdur: function () { once = performance.now() + 350; dongu(once); }
  });
  function basla(sev) {
    sevi = SEV[sev]; oyun.alan.innerHTML = '<canvas class="yl" aria-label="Yılan"></canvas>'; oyun.alan.classList.add("yl-alan");
    var ok = function (y, d) { return '<button type="button" data-y="' + y + '" aria-label="' + { u: "Yukarı", d: "Aşağı", l: "Sol", r: "Sağ" }[y] + '">' + K.S('<path d="' + d + '"/>') + "</button>"; };
    oyun.alt.innerHTML = '<div class="yl-tus" dir="ltr">' + ok("l", "M15 5l-7 7 7 7") + "<div>" + ok("u", "M5 15l7-7 7 7") + ok("d", "M5 9l7 7 7-7") + "</div>" + ok("r", "M9 5l7 7-7 7") + "</div>";
    cv = oyun.alan.firstChild; cx = cv.getContext("2d");
    var al = function (x) { cv.style.color = "var(" + x + ")"; return getComputedStyle(cv).color; };
    renk = { govde: al("--dolgu"), a: al("--kart"), b: al("--kart-2") };
    skor = 0; yil = [1, 1, 1, 1]; cubuk();                      // üst çubuk dolsun ki kalan yükseklik doğru ölçülsün
    var R = oyun.alan.getBoundingClientRect(); h = Math.floor(Math.min(R.width, 520) / SU); SA = Math.max(12, Math.min(24, Math.floor(R.height / h))); if (SA * h > R.height) h = Math.floor(R.height / SA);
    dpr = Math.min(3, devicePixelRatio || 1); cv.width = SU * h * dpr; cv.height = SA * h * dpr; cv.style.width = SU * h + "px"; cv.style.height = SA * h + "px";
    var oy = Math.floor(SA / 2); yil = [[5, oy], [4, oy], [3, oy], [2, oy]]; kuyruk = [1, oy]; yon = [1, 0]; sira = []; skor = 0; sayac = 0; adim = sevi[0]; birik = 0; ozel = null; olu = 0;
    yem = yeniYem(); cubuk(); cancelAnimationFrame(id); once = performance.now() + 500; dongu(once);
  }
  function cubuk() { oyun.cubuk([["Puan", K.sayi(skor)], ["Boy", yil.length], ["Rekor", K.sayi(Math.max(skor, oyun.rekor() || 0))]]); }
  function dolu(x, y) { return yil.some(function (p) { return p[0] === x && p[1] === y; }) || yem && yem.x === x && yem.y === y || ozel && ozel.x === x && ozel.y === y; }
  function yeniYem(k) { var x, y, n = 0; do { x = Math.floor(Math.random() * SU); y = Math.floor(Math.random() * SA); } while (dolu(x, y) && n++ < 900); return { x: x, y: y, g: k || YEM[Math.floor(Math.random() * YEM.length)], t: performance.now(), s: 7 }; }
  function don(x, y) { var s = sira.length ? sira[sira.length - 1] : yon; if (olu || !oyun.oynuyor() || s[0] === -x && s[1] === -y || s[0] === x && s[1] === y || sira.length > 1) return; sira.push([x, y]); }
  function ilerle() {
    if (sira.length) yon = sira.shift();
    var b = [yil[0][0] + yon[0], yil[0][1] + yon[1]], ye = b[0] === yem.x && b[1] === yem.y, oz = ozel && b[0] === ozel.x && b[1] === ozel.y;
    if (b[0] < 0 || b[1] < 0 || b[0] >= SU || b[1] >= SA || yil.some(function (p, i) { return (ye || i < yil.length - 1) && p[0] === b[0] && p[1] === b[1]; })) { bit(); return; }
    yil.unshift(b);
    if (ye) {
      kuyruk = yil[yil.length - 1]; skor += sevi[1]; sayac++; adim = Math.max(72, adim * 0.975); yem = null; yem = yeniYem(); K.ses("sekme"); K.titret(10);
      if (sayac % 5 === 0) ozel = yeniYem(BAK); cubuk();
    } else kuyruk = yil.pop();
    if (oz) { skor += sevi[1] * 5; ozel = null; K.ses("yildiz"); K.titret(20); cubuk(); }
  }
  function bit() { olu = performance.now(); K.ses("hata"); K.titret(60); var s = skor; oyun.bitir({ puan: s, baslik: "Çarptın", satirlar: [["Boy", yil.length], ["Yemek", sayac]], bekle: 800 }); }
  function dongu(z) {
    id = requestAnimationFrame(dongu); var dt = Math.min(80, Math.max(0, z - once)); if (z > once) once = z;
    if (!olu) { birik += dt; if (ozel) { ozel.s -= dt / 1000; if (ozel.s <= 0) ozel = null; } while (birik >= adim && !olu) { birik -= adim; ilerle(); } }
    ciz(olu ? 0 : birik / adim, z); if (olu && z - olu > 700) { cancelAnimationFrame(id); id = 0; }
  }
  function tane(y, z, buyuk) {
    var t = Math.min(1, (z - y.t) / 220), o = 1 + 2.2 * Math.pow(t - 1, 3) + 1.2 * Math.pow(t - 1, 2), r = h * (buyuk ? 0.7 : 0.6) * Math.max(0, o) * (1 + 0.04 * Math.sin(z / 260)), X = (y.x + 0.5) * h, Y = (y.y + 0.5) * h;
    if (r <= 0.5) return;
    cx.save(); cx.shadowColor = "rgba(5,10,30,.35)"; cx.shadowBlur = 6 * dpr; cx.shadowOffsetY = 2 * dpr; cx.fillStyle = "#fff"; cx.beginPath(); cx.arc(X, Y, r, 0, 7); cx.fill(); cx.restore();
    if (y.g.complete && y.g.naturalWidth) { cx.save(); cx.beginPath(); cx.arc(X, Y, r, 0, 7); cx.clip(); cx.drawImage(y.g, X - r * 1.06, Y - r * 1.06, r * 2.12, r * 2.12); cx.restore(); }
    if (buyuk) { cx.strokeStyle = "#ffb21e"; cx.lineWidth = h * 0.13; cx.lineCap = "round"; cx.beginPath(); cx.arc(X, Y, r + h * 0.08, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * Math.max(0, y.s / 7)); cx.stroke(); }
  }
  function ciz(t, z) {
    var sar = olu ? Math.sin((z - olu) / 22) * Math.max(0, 1 - (z - olu) / 380) * 5 : 0;
    cx.setTransform(dpr, 0, 0, dpr, sar * dpr, 0); cx.fillStyle = renk.a; cx.fillRect(-9, 0, SU * h + 18, SA * h); cx.fillStyle = renk.b;
    for (var y = 0; y < SA; y++) for (var x = y % 2; x < SU; x += 2) cx.fillRect(x * h, y * h, h, h);
    tane(yem, z); if (ozel) tane(ozel, z, true);
    var m = function (p) { return [(p[0] + 0.5) * h, (p[1] + 0.5) * h]; }, ara = function (a, b) { return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]; };
    var bas = m(olu ? yil[0] : ara(yil[1], yil[0])), P = [bas]; for (var i = 1; i < yil.length; i++) P.push(m(yil[i])); if (!olu) P.push(m(ara(kuyruk, yil[yil.length - 1])));
    var yol = function (g, c, dx) { cx.beginPath(); P.forEach(function (p, i) { i ? cx.lineTo(p[0] + dx, p[1] + dx) : cx.moveTo(p[0] + dx, p[1] + dx); }); cx.lineWidth = g; cx.strokeStyle = c; cx.lineJoin = cx.lineCap = "round"; cx.stroke(); };
    cx.globalAlpha = olu ? 0.55 : 1; cx.save(); cx.shadowColor = "rgba(5,10,30,.3)"; cx.shadowBlur = 5 * dpr; cx.shadowOffsetY = 2 * dpr; yol(h * 0.78, renk.govde, 0); cx.restore();
    yol(h * 0.16, "rgba(255,255,255,.22)", -h * 0.14);
    var nx = -yon[1], ny = yon[0];
    [1, -1].forEach(function (s) {
      var ex = bas[0] + yon[0] * h * 0.1 + nx * s * h * 0.19, ey = bas[1] + yon[1] * h * 0.1 + ny * s * h * 0.19;
      cx.fillStyle = "#fff"; cx.beginPath(); cx.arc(ex, ey, h * 0.13, 0, 7); cx.fill(); cx.fillStyle = "#0a1024"; cx.beginPath(); cx.arc(ex + yon[0] * h * 0.05, ey + yon[1] * h * 0.05, h * 0.07, 0, 7); cx.fill();
    });
    cx.globalAlpha = 1;
  }
  var Yn = { u: [0, -1], d: [0, 1], l: [-1, 0], r: [1, 0] };
  oyun.alt.addEventListener("pointerdown", function (e) { var b = e.target.closest("[data-y]"); if (!b) return; e.preventDefault(); don.apply(null, Yn[b.dataset.y]); K.titret(5); });
  var bx, by, aktif = false;
  oyun.alan.addEventListener("pointerdown", function (e) { aktif = true; bx = e.clientX; by = e.clientY; });
  addEventListener("pointermove", function (e) { if (!aktif) return; var x = e.clientX - bx, y = e.clientY - by; if (Math.max(Math.abs(x), Math.abs(y)) < 18) return; bx = e.clientX; by = e.clientY; Math.abs(x) > Math.abs(y) ? don(Math.sign(x), 0) : don(0, Math.sign(y)); });
  addEventListener("pointerup", function () { aktif = false; }); addEventListener("pointercancel", function () { aktif = false; });
  addEventListener("keydown", function (e) { var k = { ArrowUp: "u", ArrowDown: "d", ArrowLeft: "l", ArrowRight: "r", w: "u", s: "d", a: "l", d: "r" }[e.key]; if (k && oyun.oynuyor()) { e.preventDefault(); don.apply(null, Yn[k]); } });
  window.__yl = { durum: function () { return { bas: yil[0], yon: yon, yem: [yem.x, yem.y], boy: yil.length, skor: skor, olu: !!olu, SU: SU, SA: SA, yil: yil }; }, don: don };
})();
