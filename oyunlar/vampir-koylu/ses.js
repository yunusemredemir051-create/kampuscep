/* Vampir Köylü'nün sesleri. Müzik ve doğa sesleri ses/*.ses (hazırlayan: tasarim/oyun/vampir-ses.py), kısa efektler kodla üretilir.
   .ses = 8 baytlık işaret (KCSES1) + mp3. Bilgisayardaki indirme yöneticileri (IDM) mp3'ü adından ya da içeriğinden tanıyıp yakalar, sayfaya boş cevap gelir; işaret bunu önler.
   Dosyalar yalnızca müzik açıkken ve sırası gelince iner. Ses yalnızca açılan cihazdan çıkar: tahta ve hakemde açık, oyuncu telefonunda kapalı başlar. */
(function () {
  "use strict";
  var A = "kc-vampir-ses", Y = "/oyunlar/vampir-koylu/ses/", V = "?v=1", c = null, sessiz = false, ana, muz, efk, yanE, katman = null, simdiki = "gece", d = { m: false, e: false }, sayfa = "", R = Math.random, ham = {}, coz_ = {}, sira = [];
  /* döngünün başı ve sonu (sn); vampir-ses.py yazar. Müzik baştan başlar, sona gelince döngü başına döner */
  var DONGU = {gece: [20.45678, 104.97676], sabah: [15.0117, 77.85202], oylama: [33.78503, 43.78982], ruzgar: [1.99692, 28.24907], kuslar: [3.40172, 27.00025]};
  /* her gökyüzünün müziği, doğa sesi, arada duyulan sesleri ve arkasından geleceği */
  var KAT = {
    gece: { m: "gece", mg: .85, o: "ruzgar", og: .9, ara: [["baykus", 7000, 24000, .32], ["kurt", 20000, 52000, .34]], sonra: "sabah" },
    sabah: { m: "sabah", mg: .7, o: "kuslar", og: .9, sonra: "oylama" },
    aksam: { m: "oylama", mg: .9, sonra: "gece" },
    koy: { m: "koy-kazandi", mg: .95, tek: true, o: "kuslar", og: .9 },
    vampir: { m: "vampir-kazandi", mg: .95, tek: true, o: "ruzgar", og: .9 }
  };
  function kaydet() { try { localStorage.setItem(A + sayfa, JSON.stringify(d)); } catch (e) {} }
  function kur(ad, v) { sayfa = "-" + ad; d = { m: v, e: v }; try { var k = JSON.parse(localStorage.getItem(A + sayfa)); if (k) d = { m: !!k.m, e: !!k.e }; } catch (e) {} ["pointerdown", "keydown"].forEach(function (x) { addEventListener(x, uyan, { passive: true }); }); document.addEventListener("visibilitychange", function () { if (c) document.hidden && sayfa === "-oyuncu" ? c.suspend() : c.resume(); }); }
  function uyan() {
    if (!d.m && !d.e) return; if (c) { if (c.state === "suspended" && !document.hidden) c.resume(); return; } var AC = window.AudioContext || window.webkitAudioContext; if (!AC) return; c = new AC();
    var s = c.createDynamicsCompressor(); s.threshold.value = -10; s.connect(c.destination); ana = c.createGain(); ana.gain.value = sessiz ? 0 : .85; ana.connect(s); muz = c.createGain(); muz.gain.value = d.m ? 1 : 0; efk = c.createGain(); efk.gain.value = d.e ? 1 : 0; muz.connect(ana); efk.connect(ana);
    var n = c.sampleRate * 3.2, b = c.createBuffer(2, n, c.sampleRate); for (var k = 0; k < 2; k++) { var v = b.getChannelData(k), al = 0; for (var i = 0; i < n; i++) { al += ((R() * 2 - 1) - al) * .35; v[i] = al * Math.pow(1 - i / n, 2.6); } } yanE = c.createConvolver(); yanE.buffer = b; yanE.connect(efk); if (cal_()) ortam(simdiki);
  }
  function cal_() { return d.m && !sessiz; }
  function ayar(a) { if (!a) return d; if ("m" in a) d.m = a.m; if ("e" in a) d.e = a.e; kaydet(); uyan(); if (c) { muz.gain.setTargetAtTime(d.m ? 1 : 0, c.currentTime, .15); efk.gain.setTargetAtTime(d.e ? 1 : 0, c.currentTime, .05); surdur(); } return d; }
  function gok(g) { if (simdiki === g) return; simdiki = g; if (c && cal_()) ortam(g); }
  function surdur() { if (cal_()) { if (!katman) ortam(simdiki); } else if (katman) sondur(katman, .4); }

  /* ---- dosyalar: inen bayt saklanır, çözülmüş uzun müzikten en çok ikisi bellekte tutulur ---- */
  function indir(ad) { return ham[ad] || (ham[ad] = fetch(Y + ad + ".ses" + V).then(function (r) { if (!r.ok) throw 0; return r.arrayBuffer(); }).then(function (b) { if (b.byteLength < 9) throw 0; return b; }).catch(function (e) { delete ham[ad]; throw e; })); }
  function coz(ad) {
    if (!coz_[ad]) { coz_[ad] = indir(ad).then(function (b) { return new Promise(function (t, r) { var p = c.decodeAudioData(b.slice(8), t, r); if (p && p.catch) p.catch(r); }); }); coz_[ad].catch(function () { delete coz_[ad]; }); }
    if (/^(gece|sabah|oylama)$/.test(ad)) { sira = sira.filter(function (x) { return x !== ad; }).concat(ad); while (sira.length > 2) delete coz_[sira.shift()]; } return coz_[ad];
  }
  function sondur(k, sn) { var t = c.currentTime; k.bitti = true; clearInterval(k.z); if (katman === k) katman = null; k.g.gain.cancelScheduledValues(t); k.g.gain.setTargetAtTime(0, t, sn); setTimeout(function () { k.dur.forEach(function (x) { try { x.stop(); } catch (h) {} }); k.g.disconnect(); }, sn * 6000); }
  function dosya(k, ad, guc, dongu, gir) { return coz(ad).then(function (b) { if (k.bitti) return; var x = c.createBufferSource(), g = c.createGain(), t = c.currentTime; x.buffer = b; g.gain.value = 0; g.gain.setTargetAtTime(guc, t, gir); x.connect(g); g.connect(k.g); if (dongu) { x.loop = true; x.loopStart = DONGU[ad][0]; x.loopEnd = DONGU[ad][1]; } x.start(t); k.dur.push(x); if (!dongu) x.onended = function () { var i = k.dur.indexOf(x); if (i >= 0) k.dur.splice(i, 1); }; }).catch(function () {}); }
  function ortam(ad) {
    var a = KAT[ad]; if (!a) return; if (katman) sondur(katman, a.tek ? .35 : 1.3); var k = katman = { ad: ad, g: c.createGain(), dur: [], z: 0 }; k.g.connect(muz);
    var h = dosya(k, a.m, a.mg, !a.tek, a.tek ? .02 : 1.1); if (a.o) dosya(k, a.o, a.og, true, a.tek ? 4 : 1.2); if (a.sonra) h.then(function () { if (!k.bitti) indir(KAT[a.sonra === "oylama" ? "aksam" : a.sonra].m).catch(function () {}); });
    if (a.ara) { var son = a.ara.map(function (x) { return Date.now() + x[1]; }); k.z = setInterval(function () { if (c.state !== "running") return; a.ara.forEach(function (x, i) { if (Date.now() >= son[i]) { son[i] = Date.now() + x[2] * (.7 + R() * .8); dosya(k, x[0], x[3] * (.75 + R() * .4), false, .01); } }); }, 500); }
  }

  /* ---- kodla üretilen kısa efektler: tür, başlangıç ve bitiş frekansı, süre, güç ---- */
  function ot(h, o) { var t = c.currentTime + (o.t || 0), x = c.createOscillator(), g = c.createGain(); x.type = o.tur || "sine"; x.frequency.setValueAtTime(o.f, t); (o.egri || []).forEach(function (e) { x.frequency.exponentialRampToValueAtTime(e[1], t + e[0]); }); g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(o.g, t + (o.gir || .02)); g.gain.setValueAtTime(o.g, t + Math.max(o.gir || .02, o.s * .5)); g.gain.exponentialRampToValueAtTime(.0001, t + o.s); x.connect(g); if (o.tit) { var l = c.createOscillator(), lg = c.createGain(); l.frequency.value = 5.2; lg.gain.value = o.tit; l.connect(lg); lg.connect(x.frequency); l.start(t); l.stop(t + o.s); } (Array.isArray(h) ? h : [h]).forEach(function (y) { g.connect(y); }); x.start(t); x.stop(t + o.s + .05); }
  var EF = {
    kart: function () { ot([efk], { f: 190, tur: "triangle", s: .16, g: .16, gir: .005, egri: [[.15, 90]] }); ot([efk, yanE], { f: 880, s: .5, g: .03, t: .05 }); },
    sec: function () { ot(efk, { f: 520, tur: "triangle", s: .09, g: .1, gir: .004, egri: [[.08, 700]] }); },
    onay: function () { ot([efk, yanE], { f: 392, s: .4, g: .09 }); ot([efk, yanE], { f: 587, s: .6, g: .08, t: .09 }); },
    tik: function () { ot(efk, { f: 1250, tur: "square", s: .03, g: .035, gir: .002 }); },
    gece: function () { [1, 2.76, 5.4].forEach(function (k, i) { ot([efk, yanE], { f: 98 * k, s: 4.5 - i, g: .15 / (1 + i * 2), gir: .006 }); }); ot([efk, yanE], { f: 220, tur: "triangle", s: 3, g: .05, gir: 1, egri: [[3, 104]] }); },
    sabah: function () { [523.3, 659.3, 784, 1046.5].forEach(function (f, i) { ot([efk, yanE], { f: f, s: 2.4, g: .07, t: i * .16, gir: .008 }); }); },
    oy: function () { [0, .22].forEach(function (t) { ot([efk, yanE], { f: 294, tur: "triangle", s: .7, g: .13, t: t, gir: .006 }); }); },
    karar: function () { for (var i = 0; i < 9; i++) ot([efk, yanE], { f: 82, tur: "triangle", s: .16, g: .05 + i * .013, t: i * .11, gir: .004, egri: [[.15, 60]] }); ot([efk, yanE], { f: 110, tur: "triangle", s: 2.2, g: .2, t: 1.05, gir: .005 }); },
    koy: function () { [392, 523.3, 659.3, 784, 659.3, 784, 1046.5].forEach(function (f, i) { ot([efk, yanE], { f: f, tur: "triangle", s: i === 6 ? 2.6 : .5, g: .1, t: i * .17, gir: .008 }); }); },
    vampir: function () { [220, 207.7, 174.6, 110].forEach(function (f, i) { [1, 1.5].forEach(function (k) { ot([efk, yanE], { f: f * k, tur: "triangle", s: i === 3 ? 4 : 1.1, g: .09, t: i * .62, gir: .05, tit: 2 }); }); }); }
  };
  /* tahta açıkken ses ondan çıkar, hakemin cihazı susar */
  function sus(v) { if (v === sessiz) return; sessiz = v; if (c) { ana.gain.setTargetAtTime(v ? 0 : .85, c.currentTime, .4); surdur(); } }
  window.KC_KOY_SES = { kur: kur, sus: sus, ayar: ayar, gok: gok, hal: function () { return { ctx: c && c.state, katman: katman && katman.ad, calan: katman ? katman.dur.length : 0, inen: Object.keys(ham), cozulen: Object.keys(coz_) }; },
    cal: function (a) { if (!c || !d.e || !EF[a] || c.state !== "running") return; if ((a === "koy" || a === "vampir") && d.m) return; EF[a](); } };          // sonuç müziği çalıyorsa kısa ezgi üstüne binmez
})();
