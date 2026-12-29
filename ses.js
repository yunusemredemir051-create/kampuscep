/* KampüsCepte ses efektleri — ses dosyası yoktur; hepsi bu dosyadaki kodla (WebAudio) üretilir. Hazır kayıt ya da örnek kullanılmadığı için telif/lisans sorunu yoktur.
   Dinleme sayfası: /tasarim/sesler.html
   window.KC_SES.cal(ad); KC_SES.acik(bool). Arka planda medya bildirimi çıkarmaz (<audio> kullanılmaz). */
(function () {
  var ctx = null, ana = null, yank = null;
  function zincir(c, hedef) {
    var g = c.createGain(); g.gain.value = 0.85;
    var lp = c.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.value = 6500; lp.Q.value = 0.4;
    var kuru = c.createGain(); kuru.gain.value = 1;
    var islak = c.createGain(); islak.gain.value = 0.07;
    var cv = c.createConvolver();
    var n = Math.floor(c.sampleRate * 0.7), ir = c.createBuffer(2, n, c.sampleRate);
    for (var ch = 0; ch < 2; ch++) { var d = ir.getChannelData(ch); for (var i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 2.6); }
    cv.buffer = ir;
    var k = c.createDynamicsCompressor();
    g.connect(lp); lp.connect(kuru); lp.connect(cv); cv.connect(islak); kuru.connect(k); islak.connect(k); k.connect(hedef || c.destination);
    return g;
  }
  function hazir() {
    if (ctx) return ctx;
    var AC = window.AudioContext || window.webkitAudioContext; if (!AC) return null;
    ctx = new AC(); ana = zincir(ctx);
    return ctx;
  }
  /* Tek çalgı: keçe tokmaklı, kısa ve yumuşak bir tuş. Bütün sesler aynı çalgıdan ve aynı dizideki notalardan
     (Re majör pentatonik) kurulur; bu yüzden art arda gelseler de birbirleriyle uyumlu kalırlar. */
  function kece(f, t, d, v) {
    var c = ctx, z = c.currentTime + t, lp = c.createBiquadFilter(), cik = c.createGain();
    lp.type = "lowpass"; lp.Q.value = 0.3; lp.frequency.setValueAtTime(Math.min(5200, f * 5), z); lp.frequency.exponentialRampToValueAtTime(Math.max(700, f * 1.6), z + d * 0.6);
    cik.gain.setValueAtTime(0.0001, z); cik.gain.linearRampToValueAtTime(v, z + 0.009); cik.gain.exponentialRampToValueAtTime(v * 0.32, z + d * 0.38); cik.gain.exponentialRampToValueAtTime(0.0001, z + d);
    lp.connect(cik); cik.connect(ana);
    [["sine", 1, 1, 0], ["triangle", 1, 0.16, 3], ["sine", 2, 0.13, -2]].forEach(function (p) {
      var o = c.createOscillator(), g = c.createGain();
      o.type = p[0]; o.frequency.value = f * p[1]; o.detune.value = p[3]; g.gain.value = p[2];
      o.connect(g); g.connect(lp); o.start(z); o.stop(z + d + 0.04);
    });
  }
  /* dokunma: 30 ms'lik çok hafif, tok bir temas; tiz yok */
  function temas(f, v) {
    var c = ctx, z = c.currentTime, o = c.createOscillator(), g = c.createGain();
    o.type = "sine"; o.frequency.setValueAtTime(f, z); o.frequency.exponentialRampToValueAtTime(f * 0.7, z + 0.03);
    g.gain.setValueAtTime(0.0001, z); g.gain.linearRampToValueAtTime(v, z + 0.004); g.gain.exponentialRampToValueAtTime(0.0001, z + 0.034);
    o.connect(g); g.connect(ana); o.start(z); o.stop(z + 0.05);
  }
  var N = { A3: 220, B3: 246.94, D4: 293.66, E4: 329.63, Fs4: 369.99, A4: 440, B4: 493.88, D5: 587.33, E5: 659.25, Fs5: 739.99, A5: 880 };
  var SESLER = {
    acilis: function () { kece(N.D4, 0, 0.5, 0.10); kece(N.A4, 0.09, 0.55, 0.09); kece(N.Fs5, 0.19, 0.7, 0.06); },
    menu: function () { kece(N.A4, 0, 0.2, 0.09); kece(N.D5, 0.05, 0.28, 0.08); },
    kapat: function () { kece(N.D5, 0, 0.18, 0.07); kece(N.A4, 0.05, 0.26, 0.08); },
    basari: function () { kece(N.A4, 0, 0.26, 0.12); kece(N.D5, 0.08, 0.45, 0.12); },
    hata: function () { kece(N.E4, 0, 0.24, 0.14); kece(N.B3, 0.1, 0.4, 0.15); },
    bilgi: function () { kece(N.B4, 0, 0.38, 0.12); },
    sekme: function () { temas(250, 0.10); },
    tik: function () { temas(210, 0.07); },
    yildiz: function () { kece(N.D5, 0, 0.24, 0.09); kece(N.Fs5, 0.07, 0.28, 0.08); kece(N.A5, 0.14, 0.5, 0.07); },
    nota: function (i) { kece([N.D4, N.E4, N.Fs4, N.A4, N.B4, N.D5, N.E5, N.Fs5][i || 0], 0, 0.26, 0.13); },
    tiz: function () { kece(N.A5, 0, 0.3, 0.2); }, kalin: function () { kece(N.A3, 0, 0.4, 0.3); },
    yenile: function () { kece(N.A4, 0, 0.2, 0.07); kece(N.B4, 0.06, 0.2, 0.07); kece(N.E5, 0.12, 0.36, 0.07); }
  };
  var acik = true; try { acik = localStorage.getItem("kc-ses") !== "0"; } catch (e) {}
  function ac() { var c = hazir(); if (c && c.state === "suspended") c.resume(); }
  ["touchend", "pointerup", "click", "keydown"].forEach(function (o) { addEventListener(o, ac, { capture: true, passive: true }); });
  window.KC_SES = {
    cal: function (ad, zorla) {
      if (!acik && !zorla || document.documentElement.classList.contains("ozel-anma")) return; if (!hazir()) return; var no = /^nota(\d)$/.exec(ad); if (no) ad = "nota"; if (!SESLER[ad]) return;
      try { if (ctx.state !== "running") { ctx.resume().then(function () { SESLER[ad](no && +no[1]); }); return; } SESLER[ad](no && +no[1]); } catch (e) {}
    },
    titret: function (ms) { if (acik && navigator.vibrate) try { navigator.vibrate(ms || 8); } catch (e) {} },
    acik: function (v) { if (v === undefined) return acik; acik = !!v; try { localStorage.setItem("kc-ses", acik ? "1" : "0"); } catch (e) {} return acik; },
    gecikme: function () { return ctx ? ((ctx.outputLatency || 0) + (ctx.baseLatency || 0)) * 1000 : 0; },   // sesin hoparlöre varma süresi (ms); tepki ölçülürken düşülür
    guc: function (v) { if (hazir()) ana.gain.setTargetAtTime(0.85 * v, ctx.currentTime, 0.1); },   // oyun müziği çalarken kısa sesler biraz yükselir
    calisiyor: function () { if (!ctx && !document.documentElement.classList.contains("uyg")) return false;   /* tarayıcı ilk dokunuştan önce ses çaldırmaz: açılışta ses sistemi boşuna kurulmasın */ var c = hazir(); return !!c && c.state === "running"; },
    adlar: Object.keys(SESLER),
    /* test: çevrimdışı çiz, tepe ve süre döndür */
    _ciz: function (ad) {
      var off = new OfflineAudioContext(2, 44100 * 3, 44100), eski = [ctx, ana];
      ctx = off; ana = zincir(off); SESLER[ad]();
      return off.startRendering().then(function (b) { ctx = eski[0]; ana = eski[1]; var d = b.getChannelData(0), p = 0, son = 0; for (var i = 0; i < d.length; i++) { var a = Math.abs(d[i]); if (a > p) p = a; if (a > 0.003) son = i; } return { ad: ad, tepe: +p.toFixed(3), sure: +(son / 44100).toFixed(2) }; });
    }
  };
})();
