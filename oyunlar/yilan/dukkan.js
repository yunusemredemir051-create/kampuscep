/* Yılan'ın elması ve mağazası. Hesabı sunucu tutar (workers/kc-oyun, POST /yilan): sayfa yalnızca oyun kaydını gönderir, kaç elmas kazanıldığını sunucu oyunu baştan oynatarak bulur.
   Telefonda duran kopya ("kc-yilan") yalnızca gösterim içindir; değiştirilmesi bir şey kazandırmaz. Elmas satılmaz ve paraya çevrilmez, yılanlar yalnızca görünümü değiştirir. */
(function () {
  "use strict";
  var K = KC_OYUN, Y = KC_YILAN, A = "kc-yilan", F = Y.FIYAT, c = { elmas: 0, acik: [0], tak: 0, gun: null }, ulasildi = null, don = null, serEl = null;
  var AD = ["Toprak", "Zeytin", "Kum Baklavası", "Kiremit", "Duman", "Kum Saati", "Mısır", "Gece Mavisi", "Mercan", "Zümrüt Boa", "Turkuaz Çini", "Patinalı Bakır", "Kar Tanesi", "Ametist", "Yıldız Tozu", "Yakut Taç", "Alev Tüyü", "Kaplan", "Orman Ruhu", "Derin Deniz", "Anadolu Kilimi", "Saat Ustası", "Buz Ejderi", "Lav"], SINIF = ["Sıradan", "Nadir", "Destansı", "Efsane"];
  var TAS = '<img class="yl-el" src="/gorseller/oyun/yilan/elmas.webp?v=1" alt="" width="96" height="96">';
  try { var e = JSON.parse(localStorage.getItem(A)); if (e && Array.isArray(e.acik)) c = { elmas: +e.elmas || 0, acik: e.acik.filter(function (x) { return x >= 0 && x < 24 && x % 1 === 0; }), tak: +e.tak || 0, gun: null }; } catch (x) {}
  if (c.acik.indexOf(0) < 0) c.acik.push(0); if (c.acik.indexOf(c.tak) < 0) c.tak = 0;
  function iste(g) {
    if (navigator.onLine === false) return Promise.reject({ kod: "baglanti" }); g.cihaz = KC_TABLO.cihaz();
    return KC_TABLO.oturumVar().then(function (v) { return v ? KC_TABLO.jeton() : ""; }).catch(function () { return ""; }).then(function (j) { return KC_TABLO.iste("/yilan", g, j); }).then(function (v) { c = { elmas: v.elmas, acik: v.acik, tak: v.tak, gun: v.gun }; ulasildi = true; try { localStorage.setItem(A, JSON.stringify({ elmas: c.elmas, acik: c.acik, tak: c.tak })); } catch (x) {} seritYaz(); return v; }, function (h) { if (h.kod === "baglanti" || h.kod === "yol") ulasildi = false; seritYaz(); throw h; });
  }
  /* oyun sonu: ödül satırı sonuç penceresinde görünür */
  function odul(t, elmas) { setTimeout(function () { var e = document.getElementById("yl-od"); if (!e) return; e.hidden = false; e.innerHTML = (elmas ? TAS : "") + "<span>" + t + "</span>"; if (elmas) K.ses("tiz"); }, 150); }
  function gonder(g, ot, k, var_) {
    if (!ot || !ot.b) { if (var_) odul("Elmas kazanmak için internet gerekir."); return; } g.bilet = ot.b; g.kayit = k;
    return iste(g).then(function (v) { if (v.kazanc > 0) odul("+" + v.kazanc + " elmas", true); else if (var_ && v.sinir) odul("Bugünün elmas sınırına ulaştın."); return v; }, function (h) { if (var_) odul(h.kod === "gecersiz" || h.kod === "bilet" ? "Bu oyun doğrulanamadı, elmas yazılmadı." : "Elmas hesabına ulaşılamadı."); });
  }
  function kart(i, sec) { var a = c.acik.indexOf(i) >= 0; return '<li><button type="button" data-yl="' + i + '" aria-pressed="' + (i === sec) + '" class="s' + (i / 6 | 0) + (i === sec ? " sec" : "") + (a ? " acik" : "") + '"><img src="/gorseller/oyun/yilan/k/' + i + '.webp?v=1" alt="" width="672" height="72" loading="lazy"><b>' + AD[i] + "</b>" + (i === c.tak ? "<em>Takılı</em>" : a ? "<em>Senin</em>" : "<em data-ceviri-yok>" + TAS + F[i] + "</em>") + "</button></li>"; }
  function seritYaz() { if (!serEl || !serEl.isConnected) return; var e = serEl.querySelector("[data-e]"); if (e) e.textContent = K.sayi(c.elmas); var g = serEl.querySelector(".yl-sg"); if (g) g.hidden = !alinacak(); }
  function alinacak() { return !!c.gun && Y.ELMAS.gorev.some(function (g, i) { return c.gun[g[0]] >= g[1] && !(c.gun.alinan >> i & 1); }); }
  function serit(el, d) {
    don = d; serEl = el; el.innerHTML = '<button type="button" class="yl-ser"><img src="/gorseller/oyun/yilan/k/' + c.tak + '.webp?v=1" alt="" width="672" height="72"><span><b>Yılanlarım</b><i class="yl-sg" hidden>Ödülün var</i></span><em data-ceviri-yok>' + TAS + "<span data-e>" + K.sayi(c.elmas) + "</span></em></button>"; el.firstChild.onclick = function () { K.ses("tik"); ac(); }; seritYaz(); if (!serit.z || Date.now() - serit.z > 20000) { serit.z = Date.now(); iste({ is: "bak" }).catch(function () {}); }
  }

  /* ---- mağaza ---- üstte seçilen yılan canlı yüzer; yedi saniyede bir ölüm efekti de görünür */
  function ac() { don.sayfa(function (el) {
    var sec = c.tak, h = '<div class="yl-d" data-baglam="oyun"><div class="yl-on"><canvas aria-hidden="true"></canvas><p class="yl-cz" data-ceviri-yok>' + TAS + '<b></b></p></div><div class="yl-bi"></div><div class="yl-go"></div>'; for (var s = 0; s < 4; s++) { h += '<h2 class="yl-sn s' + s + '">' + SINIF[s] + '</h2><ul class="yl-l"></ul>'; } el.innerHTML = h + '<p class="yl-not">Elmas oyunda toplanır, satılmaz. Yılanlar yalnızca görünümü değiştirir, oyunda üstünlük vermez.</p></div>';
    var kv = el.querySelector("canvas"), S = KC_YL_SAHNE.kur(kv), W = 0, n = 0, bir = 0, olu = 0, y = null, q = null, sonZ = performance.now(), sis = [], h2 = 0;
    function dogur() { y = Y.yilan(5000, 5000, 0, 330); q = { y: y, no: sec, oran: 1, olu: 0, sis: sis }; n = 0; olu = 0; }
    function harita() { h2 = [0, 1, 2, 3][sec / 6 | 0]; if (S) { S.harita(h2); S.yilan(sec); } } dogur(); harita();
    function kare(z) {
      if (!kv.isConnected || !S) { if (S) { S.bitir(); S = null; } return; } requestAnimationFrame(kare); if (document.hidden) { sonZ = z; return; } var dt = Math.min(.05, (z - sonZ) / 1000); sonZ = z; if (olu) { olu += dt; q.olu = Math.min(1, olu / 1.2); if (olu > 1.9) dogur(); } else { bir += dt * 60; while (bir >= 1) { bir--; n++; var a = Math.atan2(-(y.y - 5000) * .9 + 150 * Math.sin(n * .034), 90); y.hd = Math.round(a * 1024 / 6.2832) + 1024 & 1023; Y.yuru(y, 3.3, 42); if (n === 170 || n === 270) sis.push(0); if (n > 460) { olu = .001; S.olum(q); } } } for (var i = sis.length - 1; i >= 0; i--) { sis[i] += dt * 400; if (sis[i] > 330) sis.splice(i, 1); }
      q.oran = bir; q.hiz = 3.3; S.ciz({ engel: [], yilanlar: [q], n: 0, kam: { x: y.x - 105, y: 5000 }, kes: n < 2 && !olu, gorus: 300 }, dt);
    } requestAnimationFrame(kare);
    function yaz() {
      el.querySelector(".yl-cz b").textContent = K.sayi(c.elmas); el.querySelectorAll(".yl-l").forEach(function (u, s) { u.innerHTML = [0, 1, 2, 3, 4, 5].map(function (i) { return kart(s * 6 + i, sec); }).join(""); });
      var a = c.acik.indexOf(sec) >= 0, f = F[sec], b = el.querySelector(".yl-bi"); b.className = "yl-bi s" + (sec / 6 | 0); b.innerHTML = "<div><small>" + SINIF[sec / 6 | 0] + "</small><h2>" + AD[sec] + "</h2></div>" + (sec === c.tak ? '<button type="button" class="kd ikincil" disabled><span>Takılı</span></button>' : a ? '<button type="button" class="kd" data-y="tak"><span>Bunu tak</span></button>' : '<button type="button" class="kd" data-y="al"' + (c.elmas < f || ulasildi === false ? " disabled" : "") + ">" + TAS + '<b data-ceviri-yok>' + K.sayi(f) + "</b><span>Al</span></button>") + (!a && ulasildi === false ? "<p>Mağaza için internet gerekir.</p>" : !a && c.elmas < f ? "<p>" + K.sayi(f - c.elmas) + " elmas daha gerekiyor</p>" : "");
      var g = el.querySelector(".yl-go"), G = c.gun; g.innerHTML = !G ? "" : '<h2 class="yl-sn">Bugünün görevleri</h2><ul>' + Y.ELMAS.gorev.map(function (x, i) { var v = Math.min(x[1], G[x[0]] || 0), al = G.alinan >> i & 1, ta = v >= x[1]; return "<li" + (al ? ' class="al"' : "") + "><div><b>" + (x[0] === "tabak" ? x[1] + " tabak topla" : x[0] === "bolum" ? x[1] + " bölüm geç" : "Sonsuz modda " + x[1] + " puana ulaş") + '</b><i class="yl-gs"><u style="transform:scaleX(' + (v / x[1]).toFixed(3) + ')"></u></i></div>' + (al ? "<em>Alındı</em>" : ta ? '<button type="button" class="kd" data-y="gorev" data-i="' + i + '">' + TAS + "<b data-ceviri-yok>" + x[2] + "</b><span>Al</span></button>" : "<em data-ceviri-yok>" + TAS + x[2] + "</em>") + "</li>"; }).join("") + "</ul>";
    }
    yaz(); iste({ is: "bak" }).then(yaz, function () { if (el.isConnected) yaz(); });
    el.onclick = function (e) {
      var b = e.target.closest("[data-yl]"), d = e.target.closest("[data-y]"); if (b) { sec = +b.dataset.yl; K.ses("tik"); sis.length = 0; dogur(); harita(); yaz(); var t = el.querySelector(".yl-d"); el.closest(".oy-ekran").scrollTo({ top: 0, behavior: "smooth" }); var x = el.querySelector('[data-yl="' + sec + '"]'); if (x) x.focus({ preventScroll: true }); return t; } if (!d) return; d.disabled = true; var is = d.dataset.y;
      if (is === "tak" && ulasildi === false) { c.tak = sec; try { localStorage.setItem(A, JSON.stringify({ elmas: c.elmas, acik: c.acik, tak: c.tak })); } catch (x) {} return yaz(); }
      iste(is === "gorev" ? { is: is, i: +d.dataset.i } : { is: is, no: sec }).then(function (v) { K.ses(is === "tak" ? "basari" : "yildiz"); if (is === "al") { K.titret(30); kcBildirim("Yeni yılanın takıldı", "ok"); } yaz(); }, function (h) { kcBildirim(h.kod === "yetmez" ? "Elmasın yetmiyor" : h.kod === "yavas" ? "Çok sık denedin. Bir dakika sonra yeniden dene." : "Mağazaya şu an ulaşılamıyor.", "uyari"); yaz(); });
    };
  }, "Yılanlarım"); }
  window.KC_YL_DUKKAN = { AD: AD, takili: function () { return c.tak; }, serit: serit, bolum: function (n, ot, k) { return gonder({ is: "bolum", n: n }, ot, k, true); }, sonsuz: function (sev, ot, k, var_) { return gonder({ is: "sonsuz", sev: sev }, ot, k, var_ > 0); } };
})();
