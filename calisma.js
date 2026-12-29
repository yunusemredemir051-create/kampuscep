/* KampüsCepte — çalışma ilerlemesi, yanlışlar ve final planı (Notlar sayfası ve ders.html).
   Yalnızca bu cihazdaki kayıtları okur: kc-test:<ders>:<ünite> (testler), kc-oku:<ders>:<belge> (okunan sayfa).
   Kendi kayıtları: kc-final { "<ders>": "2027-01-06" } sınav günleri · kc-plan-ok { "<ders>|<iş>": 1 } elle işaretlenen işler.
   Plan her gün kalan işlerden yeniden kurulur: bitirilen iş çıkar, kaçırılan iş önündeki günlere dağılır. */
(function () {
  "use strict";
  var oku = function (k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } };
  var yaz = function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  var SORU = /^(test|dy|bosluk)\d+$/, GUN = 864e5;
  /* Gün numarası: yaz saati ve saat dilimi farkından etkilenmez */
  var gunNo = function (t) { var x = /^(\d{4})-(\d\d)-(\d\d)$/.exec(t || ""); return x ? Date.UTC(+x[1], x[2] - 1, +x[3]) / GUN : NaN; };
  var bugun = function () { var t = window.KC_SIMDI ? new Date(window.KC_SIMDI) : new Date(); return Date.UTC(t.getFullYear(), t.getMonth(), t.getDate()) / GUN; };

  function uniteBitti(d, no) {
    var t = oku("kc-test:" + d + ":" + no), o = oku("kc-oku:" + d + ":" + no);
    return !!(t && t.bitti) || !!(o && o.n && o.s >= o.n);
  }
  /* k: notlar/dizin.json kaydı (u: ünite numaraları) → { biten, toplam } ; ünitesi olmayan derste null */
  function ilerleme(d, k) { if (!k || !k.u || !k.u.length) return null; return { biten: k.u.filter(function (n) { return uniteBitti(d, n); }).length, toplam: k.u.length }; }
  /* Yanlış cevaplanan test soruları: [{ d, n }], en çok yanlıştan aza */
  function yanlislar() {
    var s = {}, i, k, m, t;
    for (i = 0; i < localStorage.length; i++) {
      k = localStorage.key(i); m = /^kc-test:([a-z0-9\-\/]+):\d+$/.exec(k || ""); if (!m) continue; t = oku(k);
      var n = t && t.durum ? Object.keys(t.durum).filter(function (x) { return SORU.test(x) && t.durum[x] === false; }).length : 0; if (n) s[m[1]] = (s[m[1]] || 0) + n;
    }
    return Object.keys(s).map(function (d) { return { d: d, n: s[d] }; }).sort(function (a, b) { return b.n - a.n; });
  }

  var elle = function () { return oku("kc-plan-ok") || {}; };
  function isaretle(id) { var e = elle(); if (e[id]) delete e[id]; else e[id] = 1; yaz("kc-plan-ok", e); }
  /* Bir dersin kalan işleri: önce üniteler, son günlerde çıkmış sorular, prova ve özet */
  function isler(d, k) {
    var e = elle(), l = [], son = [], ekle = function (h, tur, no) { var id = d + "|" + tur + (no || ""); h.push({ id: id, d: d, tur: tur, no: no || 0, ok: !!e[id] || (tur === "unite" && uniteBitti(d, no)) }); };
    (k && k.u || []).forEach(function (n) { ekle(l, "unite", n); });
    if (k && k.c) ekle(son, "cikmis"); if (k && k.p) ekle(son, "prova"); if (k && k.z) ekle(son, "ozet", k.z);
    return { konu: l, son: son };
  }
  /* sinav: [{ d, t }] → [{ gun: gün numarası, isler: [...] }] ; bugünün bitenleri de listede kalır */
  function plan(sinav, dizin, b) {
    b = b === undefined ? bugun() : b; var g = {}, koy = function (x, n) { (g[n] = g[n] || []).push(x); };
    sinav.map(function (s) { return { d: s.d, n: gunNo(s.t) }; }).filter(function (s) { return s.n >= b; }).sort(function (x, y) { return x.n - y.n; }).forEach(function (s) {
      var i = isler(s.d, dizin[s.d]), kalan = i.konu.filter(function (x) { return !x.ok; }), son = i.son.filter(function (x) { return !x.ok; });
      var gun = Math.max(1, s.n - b), sonGun = son.length && gun > 2 ? (gun > 5 && son.length > 1 ? 2 : 1) : 0, konuGun = Math.max(1, gun - sonGun);
      kalan.forEach(function (x, j) { koy(x, b + (kalan.length >= konuGun ? Math.floor(j * konuGun / kalan.length) : j)); });
      son.forEach(function (x, j) { koy(x, b + gun - 1 - (sonGun === 2 && j === 0 ? 1 : 0)); });
    });
    return Object.keys(g).map(Number).sort(function (x, y) { return x - y; }).map(function (n) { return { gun: n, isler: g[n] }; });
  }
  window.KC_CALISMA = { uniteBitti: uniteBitti, ilerleme: ilerleme, yanlislar: yanlislar, plan: plan, isaretle: isaretle, bugun: bugun, gunNo: gunNo, sinavlar: function () { return oku("kc-final") || {}; }, sinavYaz: function (v) { yaz("kc-final", v); }, oku: oku, yaz: yaz };
})();
