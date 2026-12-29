/* Oyunların müziği ve kayıtlı kısa sesleri (Yılan ile Elmas Yılan (ikisi yilan*.ses), 2048, Hafıza, Kelime Avı, Refleks, Bilgi, Sudoku). Dosyalar oyunlar/ses/*.ses, hazırlayan tasarim/oyun/oyun-ses.py.
   .ses = 8 baytlık işaret (KCSES1) + mp3: bilgisayardaki indirme yöneticileri mp3'ü yakalayıp sayfaya boş cevap verdiği için.
   Müzik yalnızca açıkken ve oyun başlayınca iner; duraklatınca durur, kaldığı yerden sürer. Müzik (kc-oyun-muzik) ve efekt (kc-ses) ayrı ayrı kapanır.
   ortak.js çağırır: kur(id), cal(), kis() oyun bitince kısık, dur(); oyunlar K.ses("yedek", "efekt", hız) der: kayıt inmediyse koddaki yedek ses çalar. */
(function () {
  "use strict";
  var Y = "/oyunlar/ses/", V = "?v=1", A = "kc-oyun-muzik", c = null, ana, muz, id = "", ham = {}, sesler = {}, tampon = null, inen = null, kay = null, yer = 0, bas = 0, hedef = 0, sus = false, dz = 0;
  /* döngünün başı ve sonu (sn); oyun-ses.py yazar. Müzik baştan başlar, sona gelince döngü başına döner */
  var DONGU = {yilan: [35.96771, 104.54971], "2048": [5.89787, 83.88388], hafiza: [18.11156, 81.27921], "kelime-avi": [5.7005, 84.91841], refleks: [19.07519, 86.57295], bilgi: [13.75782, 67.09737], sudoku: [46.48635, 76.48642]};
  var EF = { yilan: ["ye", "kapi", "kapan", "guc", "yuva"], 2048: ["birles", "buyuk"], hafiza: ["cevir", "es"], "kelime-avi": ["bul", "ipucu"], refleks: ["isabet", "erken"], bilgi: ["dogru", "yanlis"], sudoku: ["yaz", "tamam"] };
  var GUC = .9, KISIK = .28;
  /* hiç seçilmediyse açık başlar; telefonda veri tasarrufu açıksa kapalı */
  var acik = true; try { var k = localStorage.getItem(A); acik = k == null ? !(navigator.connection && navigator.connection.saveData) : k === "1"; } catch (e) {}
  function anma() { return document.documentElement.classList.contains("ozel-anma"); }
  function efektMi() { return !!window.KC_SES && KC_SES.acik() && !anma(); }
  function hazir() {
    if (c) return true; var AC = window.AudioContext || window.webkitAudioContext; if (!AC) return false; c = new AC();
    var s = c.createDynamicsCompressor(); s.threshold.value = -9; s.connect(c.destination); ana = c.createGain(); ana.gain.value = 1.3; ana.connect(s); muz = c.createGain(); muz.gain.value = 0; muz.connect(s); return true;
  }
  function uyan() { if (c && c.state !== "running" && !document.hidden) { var p = c.resume(); if (p && p.catch) p.catch(function () {}); } }
  ["pointerup", "click", "keydown"].forEach(function (x) { addEventListener(x, uyan, { capture: true, passive: true }); });
  document.addEventListener("visibilitychange", function () { if (!c) return; if (document.hidden) c.suspend(); else if (hedef) uyan(); });

  function coz(ad) { return fetch(Y + ad + ".ses" + V).then(function (r) { if (!r.ok) throw 0; return r.arrayBuffer(); }).then(function (b) { if (b.byteLength < 9) throw 0; return new Promise(function (t, r) { var p = c.decodeAudioData(b.slice(8), t, r); if (p && p.catch) p.catch(r); }); }); }
  function efektIndir() { if (!efektMi()) return; EF[id].forEach(function (x) { if (ham[x]) return; ham[x] = true; coz(id + "-" + x).then(function (b) { sesler[x] = b; }).catch(function () { ham[x] = false; }); }); }

  /* ---- müzik ---- */
  function neredeyim() { var p = yer + (kay ? c.currentTime - bas : 0), d = DONGU[id]; return p < d[1] ? p : d[0] + (p - d[0]) % (d[1] - d[0]); }
  function basla() {
    if (kay || !tampon) return; kay = c.createBufferSource(); kay.buffer = tampon; kay.loop = true; kay.loopStart = DONGU[id][0]; kay.loopEnd = DONGU[id][1]; kay.connect(muz); bas = c.currentTime; kay.start(bas, yer);
  }
  function kapat() { if (!kay) return; yer = neredeyim(); try { kay.stop(); } catch (e) {} kay.disconnect(); kay = null; }
  function uygula() {
    var v = hedef && acik && !sus && !anma() ? (hedef === 2 ? KISIK : GUC) : 0; clearTimeout(dz); if (window.KC_SES && KC_SES.guc) KC_SES.guc(v ? 2.4 : 1);      // müziğin üstünde koddaki kısa sesler de duyulsun
    if (!v) { if (!c || !kay) return; muz.gain.setTargetAtTime(0, c.currentTime, .07); dz = setTimeout(kapat, 420); return; }
    if (!hazir()) return; uyan();
    if (!tampon) { if (!inen) inen = coz(id).then(function (b) { tampon = b; uygula(); }).catch(function () { inen = null; }); return; }
    basla(); muz.gain.setTargetAtTime(v, c.currentTime, hedef === 2 ? .35 : .5);
  }
  function hedefle(h) { hedef = h; sus = false; if (h && hazir()) { uyan(); efektIndir(); } uygula(); }
  window.KC_MUZIK = {
    kur: function (x) { x = x === "elmas-yilan" ? "yilan" : x; id = DONGU[x] ? x : ""; },
    cal: function () { if (id) hedefle(1); }, kis: function () { if (id) hedefle(2); }, dur: function () { if (id) hedefle(0); },
    sus: function (v) { if (!id || sus === !!v) return; sus = !!v; uygula(); },                      // Refleks'in ses bölümünde müzik susar
    acik: function (v) { if (v === undefined) return acik; acik = !!v; try { localStorage.setItem(A, acik ? "1" : "0"); } catch (e) {} if (id) uygula(); return acik; },
    efektler: function () { if (id && c) efektIndir(); },
    efekt: function (ad, hiz) { var b = sesler[ad]; if (!b || !efektMi() || c.state !== "running") return false; var x = c.createBufferSource(); x.buffer = b; x.playbackRate.value = hiz || 1; x.connect(ana); x.start(); return true; },
    hal: function () { return { ctx: c && c.state, hedef: hedef, sus: sus, acik: acik, caliyor: !!kay, yer: kay ? neredeyim() : yer, guc: muz ? muz.gain.value : 0, efekt: Object.keys(sesler) }; }, _dugum: function () { return [c, muz, ana]; }
  };
})();
