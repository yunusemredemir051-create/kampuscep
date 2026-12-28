/* Kelime Avı: harflerin arasına gizlenmiş kelimeleri bul. Kelimeler oyunlar/veri/kelimeler.json içindedir.
   Yerleşim her oyunda yeniden kurulur; bütün kelimeler tahtaya sığmadıkça oyun başlamaz, yani her tahta çözülebilir. */
(function () {
  "use strict";
  var K = KC_OYUN, R = KC_KURAL.kelime, RENK = ["#3f6bff", "#12a37a", "#e0457b", "#f08a24", "#8a4bf0", "#0f9fc4", "#c9a20c", "#5a9a1f", "#d2502f", "#6f7bd8"];
  var kume, sevi, haric, kayit, T, konu, N, g, hedef, bulunan, saat, tik, svg, bas = null, simdi = null, ipucu, konuSon = "";
  var oyun = K.kur({
    id: "kelime-avi", ad: "Kelime Avı",
    anlat: ["Kelimenin üstünde parmağını sürükle.", "Kolayda düz, ortada çapraz, zorda ters yönler de var.", "Çabuk bitirirsen süre puanı alırsın."],
    seviyeler: [["kolay", "Kolay"], ["orta", "Orta"], ["zor", "Zor"]],
    basla: basla, dur: function () { saat && saat.dur(); }, surdur: function () { saat && saat.git(); }, karsi: karsi, karsiAnlat: "Aynı tahtada kelimeyi ilk çizen kapar.", bolum: { gorev: gorev, basla: bolumBasla }
  });
  function basla(sev) {
    sevi = sev;
    if (kume) return kurTahta();
    fetch("../veri/kelimeler.json").then(function (r) { return r.json(); }).then(function (j) { kume = j; kurTahta(); }).catch(function () { oyun.alan.innerHTML = '<div class="kb"><p>Kelimeler yüklenemedi. İnternete bir kez bağlanıp yeniden dene.</p></div>'; });
  }
  /* bölümler: konu, tahta, yön, gizli liste ve süre (oyunlar/bolumler.js) */
  var B = null;
  function gorev(n, veri) {
    var b = KC_BOLUM.kelime.oku(veri[n]), l = [b.w.length + " kelimeyi bul", b.yon === 1 ? "Kelimeler sağa ve aşağı yazılı" : b.yon === 2 ? "Çapraz kelimeler de var" : "Ters ve çapraz kelimeler de var"]; if (b.gizli) l.push("Listede yalnızca ilk harfler görünür"); if (b.sure) l.push(b.sure + " saniyen var"); return l;
  }
  function bolumBasla(n, veri) { B = KC_BOLUM.kelime.oku(veri[n]); sevi = "kolay"; T = KC_BOLUM.kelime.kur(B); tahtaBasla(); }
  function yazili(w) { return B && B.gizli ? '<span aria-hidden="true">' + w + "</span><b>" + w[0] + " · · ·  " + w.length + "</b>" : w; }   // yer baştan ayrılır ki kelime bulununca tahta kaymasın
  /* karşılıklı: aynı tahtada kelimeyi ilk çizen kapar. Kelimelerin yeri sayfaya gönderilmez */
  function karsi(m) {
    B = null; T = { N: m.s.N, g: m.s.g, konu: m.s.konu, hedef: m.s.w.map(function (w) { return { w: w }; }) }; N = T.N; g = T.g; hedef = T.hedef; konu = T.konu; bulunan = 0; bas = simdi = bekleyen = null; surukle = false; clearInterval(tik); tahtaCiz(); document.getElementById("ka-ip").remove();
    var bul = function (e) { var ben = e.kim === m.ben, r = ben ? "#12a37a" : "#d2502f", li = oyun.alt.querySelector('[data-w="' + e.w + '"]'); cizgi({ r: e.y[0], c: e.y[1] }, { r: e.y[2], c: e.y[3] }, r, "bul"); li.classList.add("tamam"); li.style.setProperty("--c", r); hedef.forEach(function (h) { if (h.w === e.w) h.b = true; }); }; m.s.bul.forEach(bul);
    return function (e) { if (e.t !== "bul") return; bul(e); K.ses(e.kim === m.ben ? "sekme" : "tik", e.kim === m.ben ? "bul" : ""); if (e.kim === m.ben) K.titret(14); };
  }
  function kurTahta() {
    B = null; haric = konuSon; T = R.kur(oyun.rnd, kume, sevi, haric); konuSon = T.konu; tahtaBasla();
  }
  function tahtaBasla() {
    N = T.N; g = T.g; hedef = T.hedef; konu = T.konu; bekleyen = simdi = null; surukle = false; kayit = []; bulunan = 0; ipucu = 3; bas = null; saat = K.saat(); saat.git(); tahtaCiz();
    document.getElementById("ka-ip").onclick = ipucuVer; clearInterval(tik); tik = setInterval(yaz, 500); yaz();
  }
  function tahtaCiz() {
    oyun.alan.innerHTML = '<div class="ka-t" dir="ltr" data-ceviri-yok style="--n:' + N + '"><svg viewBox="0 0 ' + N + " " + N + '"></svg>' + g.map(function (h) { return "<i>" + h + "</i>"; }).join("") + "</div>";
    oyun.alt.innerHTML = '<div class="ka-ust"><b class="ka-konu" data-ceviri-yok>' + konu + '</b><button type="button" class="oy-kucuk" id="ka-ip">' + K.S('<path d="M9.500 18h5M10.500 21h3M12 3a6 6 0 0 0-3.500 10.900c.6.5 1 1.200 1 2V16h5v-.1c0-.8.4-1.500 1-2A6 6 0 0 0 12 3z"/>') + '<span>İpucu</span><b data-ceviri-yok>3</b></button></div><ul class="ka-l" data-ceviri-yok>' + hedef.slice().sort(function (a, b) { return a.w.localeCompare(b.w, "tr"); }).map(function (x) { return '<li data-w="' + x.w + '">' + yazili(x.w) + "</li>"; }).join("") + "</ul>";
    svg = oyun.alan.querySelector("svg");
  }
  function yaz() { if (B && oyun.bolum != null) { if (!oyun.oynuyor()) return; var kal = B.sure - saat.sn(); oyun.cubuk([["Kelime", bulunan + "/" + hedef.length], ["Süre", K.sure(B.sure ? Math.ceil(kal) : saat.sn())]]); if (B.sure && kal <= 0) { clearInterval(tik); saat.dur(); hedef.forEach(function (h) { if (!h.b) cizgi({ r: h.r, c: h.c }, { r: h.r + h.y[0] * (h.w.length - 1), c: h.c + h.y[1] * (h.w.length - 1) }, "#d2502f", "bul"); }); oyun.bolumBitir({ gecti: false, baslik: "Süre doldu", satirlar: [["Kelime", bulunan + "/" + hedef.length]], bekle: 1600 }); } return; } if (oyun.oynuyor()) oyun.cubuk([["Puan", K.sayi(R.puan(T, sevi, 3 - ipucu))], ["Süre", K.sure(saat.sn())], ["Kelime", bulunan + "/" + hedef.length]]); }
  function hucre(e) { var t = oyun.alan.querySelector(".ka-t"); if (!t) return null; var R = t.getBoundingClientRect(), c = Math.floor((e.clientX - R.left) / R.width * N), r = Math.floor((e.clientY - R.top) / R.height * N); return { r: r, c: c, ic: r >= 0 && c >= 0 && r < N && c < N }; }
  function hizala(a, b) {                                      // parmağın bulunduğu yere en yakın düz ya da çapraz doğru
    var dr = b.r - a.r, dc = b.c - a.c, n = Math.max(Math.abs(dr), Math.abs(dc)); if (!n) return { r: a.r, c: a.c };
    var ac = Math.round(Math.atan2(dr, dc) / (Math.PI / 4)), yr = [0, 1, 1, 1, 0, -1, -1, -1][(ac + 8) % 8], yc = [1, 1, 0, -1, -1, -1, 0, 1][(ac + 8) % 8];
    while (n && (a.r + yr * n < 0 || a.r + yr * n >= N || a.c + yc * n < 0 || a.c + yc * n >= N)) n--; return { r: a.r + yr * n, c: a.c + yc * n };
  }
  function cizgi(a, b, renk, cls) { var l = document.createElementNS("http://www.w3.org/2000/svg", "line"); l.setAttribute("x1", a.c + 0.5); l.setAttribute("y1", a.r + 0.5); l.setAttribute("x2", b.c + 0.5 + (a.c === b.c && a.r === b.r ? 0.001 : 0)); l.setAttribute("y2", b.r + 0.5); l.setAttribute("stroke", renk); l.setAttribute("class", cls); svg.appendChild(l); }
  function secili() { svg.querySelectorAll(".sec").forEach(function (x) { x.remove(); }); if (bas && simdi) cizgi(bas, simdi, "var(--mavi)", "sec"); }
  function dene(a, b) {
    var yer = [a.r, a.c, b.r, b.c]; if (oyun.mac) { if ((a.r !== b.r || a.c !== b.c) && R.bul(T, yer)) oyun.mac.yolla({ t: "b", y: yer }); else K.titret(4); return false; }
    var x = R.bul(T, yer); if (!x) { if (a.r !== b.r || a.c !== b.c) K.titret(4); return false; }
    x.b = true; kayit.push(yer); cizgi(a, b, RENK[bulunan % RENK.length], "bul"); bulunan++; var li = oyun.alt.querySelector('[data-w="' + x.w + '"]'); li.textContent = x.w; li.classList.add("tamam"); li.style.setProperty("--c", RENK[(bulunan - 1) % RENK.length]); K.ses("sekme", "bul"); K.titret(14); yaz();
    if (bulunan === hedef.length) { saat.dur(); clearInterval(tik); var sn = Math.round(saat.sn()); if (oyun.bolum != null) { oyun.bolumBitir({ gecti: true, yildiz: KC_BOLUM.kelime.yildiz(B, 3 - ipucu, sn), satirlar: [["Süre", K.sure(sn)], ["İpucu", 3 - ipucu]], bekle: 900 }); return true; } var p = R.puan(T, sevi, 3 - ipucu, sn), ek = p - R.puan(T, sevi, 3 - ipucu); oyun.bitir({ puan: p, kayit: { haric: haric, b: kayit, ip: 3 - ipucu, sn: sn }, baslik: "Bütün kelimeleri buldun", satirlar: [["Süre", K.sure(sn)], ["Süre puanı", "+" + ek]], bekle: 900 }); }
    return true;
  }
  function ipucuVer() { if (!ipucu || !oyun.oynuyor()) return; var x = hedef.filter(function (h) { return !h.b; })[0]; if (!x) return; ipucu--; document.querySelector("#ka-ip b").textContent = ipucu; document.getElementById("ka-ip").disabled = !ipucu; var e = oyun.alan.querySelectorAll(".ka-t i")[x.r * N + x.c]; e.classList.remove("ip"); void e.offsetWidth; e.classList.add("ip"); var li = oyun.alt.querySelector('[data-w="' + x.w + '"]'); li.classList.add("ip"); setTimeout(function () { li.classList.remove("ip"); }, 2400); K.ses("bilgi", "ipucu"); yaz(); }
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
