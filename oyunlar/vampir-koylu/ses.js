/* Vampir Köylü'nün sesleri: hepsi kodla üretilir, dosya inmez. gok("gece") rüzgâr, baykuş, uzaktan kurt; gok("sabah") kuşlar ve ferah akorlar.
   Ses yalnızca açılan cihazdan çıkar: tahta ve hakemde açık, oyuncu telefonunda kapalı başlar (her sayfa KC_KOY_SES.kur(varsayılan) çağırır). */
(function () {
  "use strict";
  var A = "kc-vampir-ses", c = null, sessiz = false, ana, muz, efk, yan, katman = null, simdiki = "gece", d = { m: false, e: false }, sayfa = "", R = Math.random;
  function kaydet() { try { localStorage.setItem(A + sayfa, JSON.stringify(d)); } catch (e) {} }
  function kur(ad, v) { sayfa = "-" + ad; d = { m: v, e: v }; try { var k = JSON.parse(localStorage.getItem(A + sayfa)); if (k) d = { m: !!k.m, e: !!k.e }; } catch (e) {} ["pointerdown", "keydown"].forEach(function (x) { addEventListener(x, uyan, { passive: true }); }); document.addEventListener("visibilitychange", function () { if (c) document.hidden && sayfa === "-oyuncu" ? c.suspend() : c.resume(); }); }
  function uyan() {
    if (!d.m && !d.e) return; if (c) { if (c.state === "suspended" && !document.hidden) c.resume(); return; } var AC = window.AudioContext || window.webkitAudioContext; if (!AC) return; c = new AC();
    var s = c.createDynamicsCompressor(); s.threshold.value = -16; s.connect(c.destination); ana = c.createGain(); ana.gain.value = sessiz ? 0 : .85; ana.connect(s); muz = c.createGain(); muz.gain.value = d.m ? 1 : 0; efk = c.createGain(); efk.gain.value = d.e ? 1 : 0; muz.connect(ana); efk.connect(ana);
    yan = c.createConvolver(); var n = c.sampleRate * 3.2, b = c.createBuffer(2, n, c.sampleRate); for (var k = 0; k < 2; k++) { var v = b.getChannelData(k), al = 0; for (var i = 0; i < n; i++) { al += ((R() * 2 - 1) - al) * .35; v[i] = al * Math.pow(1 - i / n, 2.6); } } yan.buffer = b; var y = c.createGain(); y.gain.value = .9; yan.connect(y); y.connect(muz); yanE = c.createConvolver(); yanE.buffer = b; yanE.connect(efk); ortam(simdiki);
  } var yanE;
  function ayar(a) { if (!a) return d; if ("m" in a) d.m = a.m; if ("e" in a) d.e = a.e; kaydet(); uyan(); if (c) { muz.gain.setTargetAtTime(d.m ? 1 : 0, c.currentTime, .15); efk.gain.setTargetAtTime(d.e ? 1 : 0, c.currentTime, .05); } return d; }
  function gok(g) { if (simdiki === g && katman) return; simdiki = g; if (c) ortam(g); }

  /* bir ses: tür, başlangıç ve bitiş frekansı, süre, güç */
  function ot(h, o) { var t = c.currentTime + (o.t || 0), x = c.createOscillator(), g = c.createGain(); x.type = o.tur || "sine"; x.frequency.setValueAtTime(o.f, t); (o.egri || []).forEach(function (e) { x.frequency.exponentialRampToValueAtTime(e[1], t + e[0]); }); g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(o.g, t + (o.gir || .02)); g.gain.setValueAtTime(o.g, t + Math.max(o.gir || .02, o.s * .5)); g.gain.exponentialRampToValueAtTime(.0001, t + o.s); x.connect(g); if (o.tit) { var l = c.createOscillator(), lg = c.createGain(); l.frequency.value = 5.2; lg.gain.value = o.tit; l.connect(lg); lg.connect(x.frequency); l.start(t); l.stop(t + o.s); } (Array.isArray(h) ? h : [h]).forEach(function (y) { g.connect(y); }); x.start(t); x.stop(t + o.s + .05); }
  function hisir(k) { var n = c.sampleRate * 6, b = c.createBuffer(1, n, c.sampleRate), v = b.getChannelData(0), a = 0; for (var i = 0; i < n; i++) { a = a * .985 + (R() * 2 - 1) * .09; v[i] = a; } for (i = 0; i < 9000; i++) v[i] = v[i] * i / 9000 + v[n - 9000 + i] * (1 - i / 9000); var x = c.createBufferSource(); x.buffer = b; x.loop = true; x.loopEnd = (n - 9000) / c.sampleRate; x.connect(k); return x; }

  function ortam(g) {
    var t = c.currentTime, e = katman; if (e) { e.g.gain.setTargetAtTime(0, t, 1.1); clearInterval(e.z); setTimeout(function () { e.dur.forEach(function (x) { try { x.stop(); } catch (h) {} }); e.g.disconnect(); }, 6000); }
    var k = { g: c.createGain(), dur: [], z: 0 }, gece = g === "gece" || g === "vampir", aksam = g === "aksam"; k.g.gain.value = 0; k.g.gain.setTargetAtTime(1, t, 1.3); k.g.connect(muz); katman = k; var is = [], say = 0;
    /* rüzgâr */ var f = c.createBiquadFilter(), rg = c.createGain(), l = c.createOscillator(), lg = c.createGain(); f.type = "bandpass"; f.frequency.value = gece ? 420 : 700; f.Q.value = gece ? 1.6 : .7; rg.gain.value = gece ? .5 : aksam ? .3 : .12; l.frequency.value = .07; lg.gain.value = gece ? 190 : 120; l.connect(lg); lg.connect(f.frequency); l.start(); var h = hisir(f); h.start(); f.connect(rg); rg.connect(k.g); k.dur.push(l, h);
    /* zemin akoru: gece karanlık ve titrek, sabah ferah */
    var ak = gece ? [[55, 82.4, 110, 130.8], [51.9, 77.8, 103.8, 123.5], [55, 82.4, 110, 146.8], [49, 73.4, 98, 116.5]] : aksam ? [[73.4, 110, 146.8, 174.6], [65.4, 98, 130.8, 164.8]] : [[130.8, 196, 261.6, 329.6], [98, 196, 246.9, 293.7], [110, 164.8, 261.6, 329.6], [87.3, 174.6, 261.6, 349.2]];
    function akor() { var a = ak[say++ % ak.length]; a.forEach(function (x, i) { ot([k.g, yan], { f: x * (1 + (R() - .5) * .004), tur: gece ? "triangle" : "sine", g: (gece ? .055 : .042) / (1 + i * .25), gir: 3.2, s: 11, tit: gece ? .5 : 0 }); }); if (gece && say % 2 === 0) ot(yan, { f: a[3] * 4, g: .018, gir: 1.4, s: 5, t: 3, egri: [[4.5, a[3] * 3.96]] });
      if (!gece) for (var i = 0; i < (aksam ? 2 : 5); i++) ot([k.g, yan], { f: a[1 + i % 3] * (i > 2 ? 4 : 2), g: .032, gir: .01, s: 1.8, t: .6 + i * 1.35 + R() * .1, tur: "triangle" }); }
    is.push([0, 8000, akor]);
    if (gece) { is.push([5000, 15000, baykus]); is.push([17000, 34000, kurt]); is.push([1200, 2600, cirik]); } else if (!aksam) is.push([900, 1500, kus]); else is.push([3000, 9000, kus]);
    var son = is.map(function (x) { return Date.now() + x[0]; }); k.z = setInterval(function () { if (!d.m || c.state !== "running") return; is.forEach(function (x, i) { if (Date.now() >= son[i]) { son[i] = Date.now() + x[1] * (x[2] === akor ? 1 : .6 + R() * .9); x[2](k.g); } }); }, 120);
  }
  function baykus(h) { var f = 330 + R() * 40; [[0, .22], [.42, .5], [1.15, .22], [1.5, .7]].forEach(function (x) { ot([yan, h], { f: f, t: x[0], s: x[1], g: .05, gir: .06, egri: [[x[1] * .4, f * 1.07], [x[1], f * .94]] }); }); }
  function kurt() { var f = 290 + R() * 50, s = 3.4 + R(); [1, 2.01].forEach(function (k, i) { ot(yan, { f: f * k, g: i ? .012 : .05, gir: .7, s: s, tit: 5, egri: [[.9, f * 1.75 * k], [s * .7, f * 1.62 * k], [s, f * .9 * k]] }); }); }
  function cirik(h) { for (var i = 0; i < 5; i++) ot(h, { f: 4300, t: i * .06, s: .035, g: .006, gir: .008 }); }
  function kus(h) { var f = 2200 + R() * 1900, n = 2 + Math.floor(R() * 5), a = .07 + R() * .06; for (var i = 0; i < n; i++) ot([h, yan], { f: f * (1 + R() * .15), t: i * a * 1.6, s: a, g: .018, gir: .012, egri: [[a * .5, f * (1.2 + R() * .35)], [a, f * .95]] }); }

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
  function sus(v) { if (v === sessiz) return; sessiz = v; if (c) ana.gain.setTargetAtTime(v ? 0 : .85, c.currentTime, .4); }
  window.KC_KOY_SES = { kur: kur, sus: sus, ayar: ayar, gok: gok, cal: function (a) { if (c && d.e && EF[a] && c.state === "running") EF[a](); } };
})();
