/* Kelime Avı: harflerin arasına gizlenmiş kelimeleri bul. Kelimeler oyunlar/veri/kelimeler.json içindedir.
   Yerleşim her oyunda yeniden kurulur; bütün kelimeler tahtaya sığmadıkça oyun başlamaz, yani her tahta çözülebilir. */
(function () {
  "use strict";
  var K = KC_OYUN, SEV = { kolay: [8, 6, [[0, 1], [1, 0]], 3, 6, 1, 120], orta: [10, 8, [[0, 1], [1, 0], [1, 1], [-1, 1]], 4, 8, 2, 210], zor: [11, 10, [[0, 1], [1, 0], [1, 1], [-1, 1], [0, -1], [-1, 0], [-1, -1], [1, -1]], 5, 9, 3, 330] };
  var HARF = "AAAAAAAEEEEEEEİİİİİNNNNNRRRRRLLLLIIIIKKKDDDMMMUUTTTSSSYYBBOOÜÜŞZGHÇĞVCÖP", RENK = ["#3f6bff", "#12a37a", "#e0457b", "#f08a24", "#8a4bf0", "#0f9fc4", "#c9a20c", "#5a9a1f", "#d2502f", "#6f7bd8"];
  var kume, konu, s, N, g, hedef, bulunan, saat, tik, svg, bas = null, simdi = null, ipucu, konuSon = "";
  var oyun = K.kur({
    id: "kelime-avi", ad: "Kelime Avı",
    anlat: ["Kelimenin üstünde parmağını sürükle.", "Kolayda düz, ortada çapraz, zorda ters yönler de var.", "Çabuk bitirirsen süre puanı alırsın."],
    seviyeler: [["kolay", "Kolay"], ["orta", "Orta"], ["zor", "Zor"]],
    basla: basla, dur: function () { saat && saat.dur(); }, surdur: function () { saat && saat.git(); }
  });
  function basla(sev) {
    s = SEV[sev]; N = s[0];
    if (kume) return kurTahta();
    fetch("../veri/kelimeler.json").then(function (r) { return r.json(); }).then(function (j) { kume = j; kurTahta(); }).catch(function () { oyun.alan.innerHTML = '<div class="kb"><p>Kelimeler yüklenemedi. İnternete bir kez bağlanıp yeniden dene.</p></div>'; });
  }
  function yerles() {
    var ad = Object.keys(kume).filter(function (k) { return k !== konuSon; }); konu = ad[Math.floor(Math.random() * ad.length)];
    var aday = K.karistir(kume[konu].filter(function (w) { return w.length >= s[3] && w.length <= Math.min(N, s[4]); })), sec = [];
    aday.forEach(function (w) { if (sec.length < s[1] && !sec.some(function (x) { return x.indexOf(w) >= 0 || w.indexOf(x) >= 0; })) sec.push(w); });
    if (sec.length < s[1]) return false; sec.sort(function (a, b) { return b.length - a.length; });
    g = []; for (var i = 0; i < N * N; i++) g.push(""); hedef = [];
    for (i = 0; i < sec.length; i++) {
      var w = sec[i], oldu = false;
      for (var d = 0; d < 240 && !oldu; d++) {
        var y = s[2][Math.floor(Math.random() * s[2].length)], r = Math.floor(Math.random() * N), c = Math.floor(Math.random() * N), rs = r + y[0] * (w.length - 1), cs = c + y[1] * (w.length - 1);
        if (rs < 0 || cs < 0 || rs >= N || cs >= N) continue; var uy = true;
        for (var k = 0; k < w.length; k++) { var h = g[(r + y[0] * k) * N + c + y[1] * k]; if (h && h !== w[k]) { uy = false; break; } }
        if (!uy) continue; for (k = 0; k < w.length; k++) g[(r + y[0] * k) * N + c + y[1] * k] = w[k]; hedef.push({ w: w, r: r, c: c, y: y }); oldu = true;
      }
      if (!oldu) return false;
    }
    return true;
  }
  function kirli(x) { return KIRLI.test(x) || KIRLI.test(x.split("").reverse().join("")); }
  /* rastgele harfler yan yana gelince uygunsuz bir sözcük oluşursa tahta yeniden doldurulur */
  var KIRLI = new RegExp("AMK|AMC|AMI[NK]|S[İI]K|G[ÖO]T|P[İI]Ç|YARR?A|OROS|KAHP|IBNE|İBNE|PUŞT|TAŞŞ|DÖL");
  function doldur() {
    var bosl = g.map(function (x) { return !x; });
    for (var d = 0; d < 60; d++) {
      g = g.map(function (x, i) { return bosl[i] ? HARF[Math.floor(Math.random() * HARF.length)] : x; });
      var h = []; for (var i = 0; i < N; i++) { var a = "", b = ""; for (var j = 0; j < N; j++) { a += g[i * N + j]; b += g[j * N + i]; } h.push(a, b); }
      for (i = -N + 1; i < 2 * N; i++) { var e = "", f = ""; for (j = 0; j < N; j++) { if (i + j >= 0 && i + j < N) e += g[j * N + i + j]; if (i - j >= 0 && i - j < N) f += g[j * N + i - j]; } h.push(e, f); }
      if (!h.some(kirli)) return;
    }
  }
  function kurTahta() {
    for (var d = 0; d < 400 && !yerles(); d++); konuSon = konu; doldur(); bulunan = 0; ipucu = 3; bas = null; saat = K.saat(); saat.git();
    oyun.alan.innerHTML = '<div class="ka-t" dir="ltr" data-ceviri-yok style="--n:' + N + '"><svg viewBox="0 0 ' + N + " " + N + '"></svg>' + g.map(function (h) { return "<i>" + h + "</i>"; }).join("") + "</div>";
    oyun.alt.innerHTML = '<div class="ka-ust"><b class="ka-konu" data-ceviri-yok>' + konu + '</b><button type="button" class="oy-kucuk" id="ka-ip">' + K.S('<path d="M9.500 18h5M10.500 21h3M12 3a6 6 0 0 0-3.500 10.900c.6.5 1 1.200 1 2V16h5v-.1c0-.8.4-1.500 1-2A6 6 0 0 0 12 3z"/>') + '<span>İpucu</span><b data-ceviri-yok>3</b></button></div><ul class="ka-l" data-ceviri-yok>' + hedef.slice().sort(function (a, b) { return a.w.localeCompare(b.w, "tr"); }).map(function (x) { return '<li data-w="' + x.w + '">' + x.w + "</li>"; }).join("") + "</ul>";
    svg = oyun.alan.querySelector("svg"); document.getElementById("ka-ip").onclick = ipucuVer; clearInterval(tik); tik = setInterval(yaz, 500); yaz();
  }
  function puan() { return hedef.reduce(function (t, x) { return t + (x.b ? x.w.length * 10 * s[5] : 0); }, 0) - (3 - ipucu) * 15 * s[5]; }
  function yaz() { if (oyun.oynuyor()) oyun.cubuk([["Puan", K.sayi(Math.max(0, puan()))], ["Süre", K.sure(saat.sn())], ["Kelime", bulunan + "/" + hedef.length]]); }
  function hucre(e) { var t = oyun.alan.querySelector(".ka-t"); if (!t) return null; var R = t.getBoundingClientRect(), c = Math.floor((e.clientX - R.left) / R.width * N), r = Math.floor((e.clientY - R.top) / R.height * N); return { r: r, c: c, ic: r >= 0 && c >= 0 && r < N && c < N }; }
  function hizala(a, b) {                                      // parmağın bulunduğu yere en yakın düz ya da çapraz doğru
    var dr = b.r - a.r, dc = b.c - a.c, n = Math.max(Math.abs(dr), Math.abs(dc)); if (!n) return { r: a.r, c: a.c };
    var ac = Math.round(Math.atan2(dr, dc) / (Math.PI / 4)), yr = [0, 1, 1, 1, 0, -1, -1, -1][(ac + 8) % 8], yc = [1, 1, 0, -1, -1, -1, 0, 1][(ac + 8) % 8];
    while (n && (a.r + yr * n < 0 || a.r + yr * n >= N || a.c + yc * n < 0 || a.c + yc * n >= N)) n--; return { r: a.r + yr * n, c: a.c + yc * n };
  }
  function cizgi(a, b, renk, cls) { var l = document.createElementNS("http://www.w3.org/2000/svg", "line"); l.setAttribute("x1", a.c + 0.5); l.setAttribute("y1", a.r + 0.5); l.setAttribute("x2", b.c + 0.5 + (a.c === b.c && a.r === b.r ? 0.001 : 0)); l.setAttribute("y2", b.r + 0.5); l.setAttribute("stroke", renk); l.setAttribute("class", cls); svg.appendChild(l); }
  function secili() { svg.querySelectorAll(".sec").forEach(function (x) { x.remove(); }); if (bas && simdi) cizgi(bas, simdi, "var(--mavi)", "sec"); }
  function oku(a, b) { var n = Math.max(Math.abs(b.r - a.r), Math.abs(b.c - a.c)), yr = Math.sign(b.r - a.r), yc = Math.sign(b.c - a.c), w = ""; for (var i = 0; i <= n; i++) w += g[(a.r + yr * i) * N + a.c + yc * i]; return w; }
  function dene(a, b) {
    var w = oku(a, b), t = w.split("").reverse().join(""), x = hedef.filter(function (h) { return !h.b && (h.w === w || h.w === t); })[0]; if (!x) { if (w.length > 1) K.titret(4); return false; }
    x.b = true; cizgi(a, b, RENK[bulunan % RENK.length], "bul"); bulunan++; var li = oyun.alt.querySelector('[data-w="' + x.w + '"]'); li.classList.add("tamam"); li.style.setProperty("--c", RENK[(bulunan - 1) % RENK.length]); K.ses("sekme"); K.titret(14); yaz();
    if (bulunan === hedef.length) { saat.dur(); clearInterval(tik); var sn = Math.round(saat.sn()), ek = Math.max(0, s[6] - sn) * s[5]; oyun.bitir({ puan: Math.max(0, puan()) + ek, baslik: "Bütün kelimeleri buldun", satirlar: [["Süre", K.sure(sn)], ["Süre puanı", "+" + ek]], bekle: 900 }); }
    return true;
  }
  function ipucuVer() { if (!ipucu || !oyun.oynuyor()) return; var x = hedef.filter(function (h) { return !h.b; })[0]; if (!x) return; ipucu--; document.querySelector("#ka-ip b").textContent = ipucu; document.getElementById("ka-ip").disabled = !ipucu; var e = oyun.alan.querySelectorAll(".ka-t i")[x.r * N + x.c]; e.classList.remove("ip"); void e.offsetWidth; e.classList.add("ip"); var li = oyun.alt.querySelector('[data-w="' + x.w + '"]'); li.classList.add("ip"); setTimeout(function () { li.classList.remove("ip"); }, 2400); K.ses("bilgi"); yaz(); }
  var surukle = false, bekleyen = null;
  oyun.alan.addEventListener("pointerdown", function (e) {
    if (!oyun.oynuyor() || !svg) return; var h = hucre(e); if (!h || !h.ic) return; e.preventDefault(); try { oyun.alan.setPointerCapture(e.pointerId); } catch (x) {}
    if (bekleyen) { var b = hizala(bekleyen, h); if (b.r === h.r && b.c === h.c && (h.r !== bekleyen.r || h.c !== bekleyen.c)) { dene(bekleyen, h); bekleyen = bas = simdi = null; secili(); return; } }
    bekleyen = null; bas = h; simdi = h; surukle = true; secili();
  });
  oyun.alan.addEventListener("pointermove", function (e) { if (!surukle || !bas) return; var h = hizala(bas, hucre(e)); if (h.r !== simdi.r || h.c !== simdi.c) { simdi = h; secili(); K.titret(3); } });
  function birak() { if (!surukle) return; surukle = false; if (bas.r === simdi.r && bas.c === simdi.c) { bekleyen = bas; return; } dene(bas, simdi); bas = simdi = null; secili(); }
  oyun.alan.addEventListener("pointerup", birak); oyun.alan.addEventListener("pointercancel", function () { surukle = false; bas = simdi = null; svg && secili(); });
  window.__ka = function () { return { N: N, hedef: hedef, konu: konu, g: g }; };
})();
