/* Sudoku: dört seviye. Bulmaca kurallar.js'de kurulur (bankadan seçilip karılır, tek çözümlüdür). Her değişiklik kaydedilir; çıkınca kaldığın yerden sürer. */
(function () {
  "use strict";
  var K = KC_OYUN, R = KC_KURAL.sudoku, ANAHTAR = "kc-oyun-sudoku", BANAHTAR = "kc-oyun-sudoku-b", veri, D, g, not, sec, notMu, gecmis, kayit, hata, ip, saat, onceSn, tik, goster, sevi, tahta, h, yanlis;
  var oyun = K.kur({
    id: "sudoku", ad: "Sudoku", anlat: ["Her satır, sütun ve kutuda 1’den 9’a her rakam bir kez.", "Emin değilsen not al, takılırsan ipucu iste.", "Az hata, az ipucu ve kısa süre daha çok puan getirir."],
    seviyeler: [["kolay", "Kolay"], ["orta", "Orta"], ["zor", "Zor"], ["uzman", "Uzman"]],
    devamVar: function () { try { return !!JSON.parse(localStorage.getItem(ANAHTAR)); } catch (e) { return false; } },
    basla: function (sev, devam) { var git = function () { kur(sev, devam); }; if (veri) return git(); fetch("../veri/sudoku.json").then(function (r) { return r.json(); }).then(function (j) { veri = j; git(); }).catch(function () { oyun.alan.innerHTML = '<div class="kb"><p>Bulmacalar yüklenemedi. İnternete bir kez bağlanıp yeniden dene.</p></div>'; }); },
    dur: function () { if (saat) { saat.dur(); sakla(); } }, surdur: function () { if (saat) saat.git(); },
    bolum: { gorev: gorev, basla: bolumBasla, sil: function () { try { localStorage.removeItem(BANAHTAR); } catch (e) {} } }, karsiAnlat: "Aynı bulmacayı önce bitiren kazanır. Yanlış yazan 5 saniye bekler.",
    karsi: karsi, karsiYaz: function (p, s) { return s ? p + "/" + s.top : p; }
  });
  try { goster = localStorage.getItem("kc-sudoku-hata") !== "0"; } catch (e) { goster = true; }
  function sn() { return Math.floor(onceSn + saat.sn()); }
  /* bölümler: sabit bulmaca, zaman baskısı yok; yarım kalan bölüm kaldığı yerden sürer */
  function yarim(n) { try { var d = JSON.parse(localStorage.getItem(BANAHTAR)); return d && d.b === n ? d : null; } catch (e) { return null; } }
  function gorev(n, bv) { var y = yarim(n), l = [bv[n].replace(/[1-9]/g, "").length + " kutuyu doldur", "Az hata ve az ipucuyla üç yıldız al"]; if (y) l.push("Kaldığın yerden sürecek"); return l; }
  function bolumBasla(n, bv) { kur("orta", false, { q: bv[n].split("").map(Number), g: bv[n].split("").map(Number) }, n); }
  function sakla(bitti) { if (oyun.mac) return; if (oyun.bolum != null) { try { bitti ? localStorage.removeItem(BANAHTAR) : localStorage.setItem(BANAHTAR, JSON.stringify({ b: oyun.bolum, g: g.join(""), n: not, e: hata, i: ip, s: sn(), y: yanlis })); } catch (e) {} return; } try { bitti ? localStorage.removeItem(ANAHTAR) : localStorage.setItem(ANAHTAR, JSON.stringify({ v: sevi, q: D.soru.join(""), c: D.cozum.join(""), g: g.join(""), n: not, k: kayit, e: hata, i: ip, s: sn(), y: yanlis, o: oyun.oturum })); } catch (e) {} }
  /* karşılıklı: aynı bulmacayı önce bitiren kazanır; yanlış yazan 5 saniye bekler. İpucu ve geri alma yoktur, not alınabilir */
  var kilit = 0, kilitZ = 0;
  function kilitle(ms) { clearTimeout(kilitZ); kilit = performance.now() + ms; tahta.classList.toggle("kilit", ms > 0); if (ms > 0) kilitZ = setTimeout(function () { kilit = 0; tahta.classList.remove("kilit"); }, ms); }
  function karsi(m) { kur(m.sev, false, m.s); oyun.alt.classList.add("kr-su"); kilitle(m.s.k); return function (e) { if (e.t === "red") { if (kilit < performance.now()) { g[e.c] = 0; ciz(); kilitle(e.k); } } }; }
  function kur(sev, devam, mac, bn) {
    var d = null; if (devam) try { d = JSON.parse(localStorage.getItem(ANAHTAR)); } catch (e) {} var say = function (x) { return x.split("").map(Number); };
    gecmis = []; sec = -1; notMu = false; saat = K.saat();
    if (d) { sevi = d.v; oyun.seviye(sevi); oyun.otur(d.o); D = { soru: say(d.q), cozum: say(d.c) }; g = say(d.g); not = d.n; kayit = d.k; hata = d.e; ip = d.i; onceSn = d.s; yanlis = d.y; }
    else if (mac) { sevi = sev; D = { soru: mac.q, cozum: R.coz(mac.q) }; g = mac.g.slice(); not = g.map(function () { return 0; }); kayit = []; hata = 0; ip = 0; onceSn = 0; yanlis = {}; var y = bn != null && yarim(bn); if (y && y.g.length === 81) { g = say(y.g); not = y.n; hata = y.e; ip = y.i; onceSn = y.s; yanlis = y.y; } }
    else { sevi = sev; D = R.kur(oyun.rnd, veri, sev); g = D.soru.slice(); not = g.map(function () { return 0; }); kayit = []; hata = 0; ip = 0; onceSn = 0; yanlis = {}; }
    oyun.alt.classList.remove("kr-su"); oyun.alan.classList.add("su-alan");
    oyun.alan.innerHTML = '<div class="su" dir="ltr" data-ceviri-yok role="grid" aria-label="Sudoku">' + g.map(function (_, i) { return '<button type="button" role="gridcell" data-i="' + i + '" class="' + (i % 9 % 3 === 2 && i % 9 < 8 ? "sg " : "") + (Math.floor(i / 9) % 3 === 2 && i < 72 ? "al" : "") + '"></button>'; }).join("") + "</div>";
    var t = function (id, ik, ad, ek) { return '<button type="button" data-su="' + id + '">' + K.S(ik) + "<span>" + ad + "</span>" + (ek || "") + "</button>"; };
    oyun.alt.innerHTML = '<div class="su-ar">' + t("geri", '<path d="M8 5L4 9l4 4M4 9h10a6 6 0 0 1 0 12h-3"/>', "Geri al") + t("sil", '<path d="M9 5h10.5v14H9l-6-7zM12 9.5l5 5M17 9.5l-5 5"/>', "Sil") + t("not", '<path d="M4 20l1-4.5L16.5 4l3.5 3.5L8.5 19z"/>', "Not", '<em data-ceviri-yok></em>') + t("ip", '<path d="M9.5 18h5M10.5 21h3M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2V16h5v-.1c0-.8.4-1.5 1-2A6 6 0 0 0 12 3z"/>', "İpucu") + t("goster", '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="2.8"/>', "Hatalar") + '</div><div class="su-r" dir="ltr" data-ceviri-yok>' + [1, 2, 3, 4, 5, 6, 7, 8, 9].map(function (n) { return '<button type="button" data-n="' + n + '"><b>' + n + "</b><small></small></button>"; }).join("") + "</div>";
    tahta = oyun.alan.firstChild; h = tahta.children; clearInterval(tik); tik = setInterval(cubuk, 500); saat.git(); ciz(); sakla();
  }
  function cubuk() { if (oyun.oynuyor()) oyun.cubuk([["Süre", K.sure(sn())], ["Hata", hata], oyun.bolum != null ? ["İpucu", ip] : ["Puan", K.sayi(R.puan(sevi, sn(), hata, ip))]]); }
  function komsu(a, b) { return Math.floor(a / 9) === Math.floor(b / 9) || a % 9 === b % 9 || Math.floor(a / 27) === Math.floor(b / 27) && Math.floor(a % 9 / 3) === Math.floor(b % 9 / 3); }
  function ciz() {
    var v = sec >= 0 ? g[sec] : 0, say = {};
    for (var i = 0; i < 81; i++) {
      var e = h[i], c = e.className.replace(/\b(soru|sec|kom|ayni|yan|not|ip)\b/g, "").trim().split(/\s+/); if (g[i]) say[g[i]] = (say[g[i]] || 0) + 1;
      if (D.soru[i]) c.push("soru"); if (yanlis[i] === "ip") c.push("ip"); if (i === sec) c.push("sec"); else if (v && g[i] === v) c.push("ayni"); else if (sec >= 0 && komsu(i, sec)) c.push("kom"); if ((goster || oyun.mac) && g[i] && g[i] !== D.cozum[i]) c.push("yan");
      var ic = g[i] ? String(g[i]) : not[i] ? "<small>" + [1, 2, 3, 4, 5, 6, 7, 8, 9].map(function (n) { return "<i" + (n === v ? ' class="v"' : "") + ">" + (not[i] >> n & 1 ? n : "") + "</i>"; }).join("") + "</small>" : "";
      e.className = c.filter(Boolean).join(" "); if (e.__ic !== ic) { e.innerHTML = e.__ic = ic; } e.setAttribute("aria-label", (Math.floor(i / 9) + 1) + ". satır " + (i % 9 + 1) + ". sütun " + (g[i] || "boş"));
    }
    oyun.alt.querySelectorAll("[data-n]").forEach(function (b) { var k = 9 - (say[b.dataset.n] || 0); b.disabled = k <= 0; b.classList.toggle("ayni", +b.dataset.n === v); b.lastChild.textContent = k > 0 ? k : ""; });
    var q = function (x) { return oyun.alt.querySelector('[data-su="' + x + '"]'); }; q("geri").disabled = !gecmis.length; q("sil").disabled = sec < 0 || !!D.soru[sec] || !(g[sec] || not[sec]); q("not").setAttribute("aria-pressed", notMu); q("goster").setAttribute("aria-pressed", goster); q("ip").disabled = sec >= 0 && !!g[sec] && g[sec] === D.cozum[sec]; cubuk();
  }
  function iz(i) { gecmis.push([i, g[i], not.slice(), yanlis[i]]); if (gecmis.length > 200) gecmis.shift(); }
  function yaz(n) {
    if (!oyun.oynuyor()) return; if (sec < 0) { kcBildirim("Önce bir kutu seç", "bilgi"); return; } if (D.soru[sec] || yanlis[sec] === "ip") { K.titret(8); return; }
    if (notMu) { if (g[sec]) return; iz(sec); not[sec] ^= 1 << n; K.ses("tik"); ciz(); sakla(); return; }
    if (oyun.mac) {
      if (g[sec] || performance.now() < kilit) { K.titret(8); return; } var c = sec; g[c] = n; oyun.mac.yolla({ t: "h", c: c, v: n });
      if (n === D.cozum[c]) { not[c] = 0; temizle(c, n); K.ses("sekme", "yaz"); K.titret(8); parla(c); ciz(); } else { ciz(); K.ses("hata"); K.titret(40); h[c].classList.add("salla"); kilitle(5000); kcBildirim("Yanlış. 5 saniye bekle.", "uyari"); setTimeout(function () { h[c].classList.remove("salla"); if (g[c] === n) { g[c] = 0; ciz(); } }, 900); }
      return;
    }
    if (g[sec] === n) return; iz(sec); g[sec] = n; not[sec] = 0; kayit.push(sec, n);
    if (n !== D.cozum[sec]) { hata++; if (goster) { K.ses("hata"); K.titret(40); var e = h[sec]; e.classList.remove("salla"); void e.offsetWidth; e.classList.add("salla"); } else K.ses("tik"); }
    else { temizle(sec, n); K.ses("sekme", "yaz"); K.titret(8); parla(sec); } sonra();
  }
  function temizle(i, n) { for (var k = 0; k < 81; k++) if (k !== i && komsu(k, i)) not[k] &= ~(1 << n); }
  function parla(i) {                                          // satır, sütun ya da kutu tamamlanınca kısa bir dalga
    var u = [[], [], []]; for (var k = 0; k < 81; k++) { if (Math.floor(k / 9) === Math.floor(i / 9)) u[0].push(k); if (k % 9 === i % 9) u[1].push(k); if (Math.floor(k / 27) === Math.floor(i / 27) && Math.floor(k % 9 / 3) === Math.floor(i % 9 / 3)) u[2].push(k); }
    u.forEach(function (l) { if (l.every(function (k) { return g[k] === D.cozum[k]; })) { l.forEach(function (k) { var e = h[k], u = Math.abs(k % 9 - i % 9) + Math.abs(Math.floor(k / 9) - Math.floor(i / 9)); e.style.setProperty("--g", u * 32 + "ms"); e.classList.remove("parla"); void e.offsetWidth; e.classList.add("parla"); }); K.ses("basari", "tamam"); } });
  }
  function sonra() {
    ciz(); sakla(); if (g.indexOf(0) >= 0) return;
    if (g.some(function (v, i) { return v !== D.cozum[i]; })) { if (!goster) kcBildirim("Tahta doldu ama bir yerde hata var", "uyari"); return; }
    saat.dur(); clearInterval(tik); sec = -1; ciz(); for (var i = 0; i < 81; i++) { h[i].style.setProperty("--g", (i % 9 + Math.floor(i / 9)) * 34 + "ms"); h[i].classList.remove("parla"); void h[i].offsetWidth; h[i].classList.add("parla"); }
    var s = sn(); sakla(true); if (oyun.bolum != null) return oyun.bolumBitir({ gecti: true, yildiz: KC_BOLUM.sudokuYildiz(hata, ip), satirlar: [["Süre", K.sure(s)], ["Hata", hata], ["İpucu", ip]], bekle: 1100 }); oyun.bitir({ puan: R.puan(sevi, s, hata, ip), kayit: { h: kayit, sn: s }, baslik: "Bulmacayı çözdün", satirlar: [["Süre", K.sure(s)], ["Hata", hata], ["İpucu", ip]], bekle: 1100 });
  }
  function geriAl() { if (oyun.mac) return; var x = gecmis.pop(); if (!x) return; g[x[0]] = x[1]; not = x[2]; if (x[1]) kayit.push(x[0], x[1]); if (x[1] && x[1] !== D.cozum[x[0]]) hata++; sec = x[0]; K.ses("kapat"); ciz(); sakla(); }
  function ipucu() {
    if (oyun.mac) return;
    var i = sec; if (i < 0 || g[i] === D.cozum[i]) { var bos = []; g.forEach(function (v, k) { if (v !== D.cozum[k]) bos.push(k); }); bos.sort(function (a, b) { return aday(a) - aday(b); }); i = bos[0]; } if (i == null) return;
    sec = i; g[i] = D.cozum[i]; not[i] = 0; ip++; yanlis[i] = "ip"; kayit.push(i, 10 + g[i]); temizle(i, g[i]); gecmis = []; K.ses("bilgi"); K.titret(12); parla(i); sonra();
  }
  function aday(i) { var n = 0; for (var v = 1; v < 10; v++) { var u = true; for (var k = 0; k < 81; k++) if (g[k] === v && k !== i && komsu(k, i)) { u = false; break; } if (u) n++; } return n; }
  oyun.alan.addEventListener("click", function (e) { var b = e.target.closest("[data-i]"); if (!b || !oyun.oynuyor()) return; sec = +b.dataset.i; K.titret(4); ciz(); });
  oyun.alt.addEventListener("click", function (e) {
    var b = e.target.closest("[data-n],[data-su]"); if (!b || !oyun.oynuyor()) return; if (b.dataset.n) return yaz(+b.dataset.n); var is = b.dataset.su;
    if (is === "geri") geriAl(); else if (is === "not") { notMu = !notMu; K.ses("tik"); ciz(); } else if (is === "ip") ipucu();
    else if (is === "sil") { if (oyun.mac || sec < 0 || D.soru[sec] || yanlis[sec] === "ip") return; iz(sec); g[sec] = 0; not[sec] = 0; K.ses("kapat"); ciz(); sakla(); }
    else if (is === "goster") { goster = !goster; try { localStorage.setItem("kc-sudoku-hata", goster ? "1" : "0"); } catch (x) {} K.ses("tik"); ciz(); }
  });
  addEventListener("keydown", function (e) {
    if (!oyun.oynuyor() || !h) return; var y = { ArrowUp: -9, ArrowDown: 9, ArrowLeft: -1, ArrowRight: 1 }[e.key];
    if (y) { e.preventDefault(); var s = sec < 0 ? 40 : sec, n = s + y; if (n >= 0 && n < 81 && (Math.abs(y) === 9 || Math.floor(n / 9) === Math.floor(s / 9))) sec = n; else sec = s; ciz(); }
    else if (/^[1-9]$/.test(e.key)) yaz(+e.key); else if (e.key === "Backspace" || e.key === "Delete" || e.key === "0") oyun.alt.querySelector('[data-su="sil"]').click(); else if (e.key === "n") oyun.alt.querySelector('[data-su="not"]').click(); else if (e.key === "z" && (e.ctrlKey || e.metaKey)) geriAl();
  });
  window.__su = function () { return { g: g, c: D.cozum, q: D.soru }; };
})();
