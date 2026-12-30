/* Yılan'ın elması ve mağazası. Hesabı sunucu tutar (workers/kc-oyun, POST /yilan): sayfa yalnızca oyun kaydını gönderir, kaç elmas kazanıldığını sunucu oyunu baştan oynatarak bulur.
   Telefonda duran kopya ("kc-yilan") yalnızca gösterim içindir; değiştirilmesi bir şey kazandırmaz. Elmas satılmaz ve paraya çevrilmez.
   Her yılanın bir gücü vardır (cekirdek.js, GUC): altı güç her sınıfta aynıdır, pahalı yılan daha güçlü değildir. Hangi güçle oynandığını sunucu, yılan hesapta mı diye bakarak denetler. */
(function () {
  "use strict";
  var K = KC_OYUN, Y = KC_YILAN, A = "kc-yilan", F = Y.FIYAT, c = { elmas: 0, acik: [0], tak: 0, gun: null }, ulasildi = null, don = null, serEl = null;
  var AD = ["Toprak", "Zeytin", "Kum Baklavası", "Kiremit", "Duman", "Kum Saati", "Mısır", "Gece Mavisi", "Mercan", "Zümrüt Boa", "Turkuaz Çini", "Patinalı Bakır", "Kar Tanesi", "Ametist", "Yıldız Tozu", "Yakut Taç", "Alev Tüyü", "Kaplan", "Orman Ruhu", "Derin Deniz", "Anadolu Kilimi", "Saat Ustası", "Buz Ejderi", "Lav"], SINIF = ["Sıradan", "Nadir", "Destansı", "Efsane"];
  var GUC = [["Atılım", "İleri fırlar, engelleri kırarsın"], ["Mıknatıs", "7 saniye tabaklar sana gelir"], ["Kalkan", "12 saniye içinde bir çarpmayı karşılar"], ["Hayalet", "3 saniye engellerin ve yılanların içinden geçersin"], ["Ağır çekim", "5 saniye her şey yavaşlar"], ["Küçülme", "Gövden kısalır, yer açılır"]];
  var IKON = ['<path d="M5 5l7 7-7 7M12 5l7 7-7 7"/>', '<path d="M5 4v8a7 7 0 0 0 14 0V4h-4.500v8a2.500 2.500 0 0 1-5 0V4zM5 8h4.500M14.500 8H19"/>', '<path d="M12 3l7.500 2.600v5.600c0 4.700-3 8-7.500 9.800-4.500-1.800-7.500-5.100-7.500-9.800V5.600z"/>', '<path d="M5 20.500V11a7 7 0 0 1 14 0v9.500l-2.400-1.900-2.300 1.900-2.300-1.900-2.300 1.900-2.300-1.900zM9.500 11v.6M14.500 11v.6"/>', '<circle cx="12" cy="12" r="8.500"/><path d="M12 7v5l3.300 2"/>', '<path d="M9.500 4v5.500H4M14.500 4v5.500H20M9.500 20v-5.500H4M14.500 20v-5.500H20"/>'].map(function (x) { return K.S(x); });
  function gucAdi(i) { return '<span class="yl-gu">' + IKON[i % 6] + "<b>" + GUC[i % 6][0] + "</b></span>"; }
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
    if (!ot || !ot.b) { if (var_ && ulasildi !== false) odul("Elmas için internet gerekir."); return; } g.bilet = ot.b; g.kayit = k;
    return iste(g).then(function (v) { if (v.kazanc > 0) odul("+" + v.kazanc + " elmas", true); else if (var_ && v.sinir) odul("Bugünün elmas sınırına ulaştın."); return v; }, function (h) { if (var_ && h.kod !== "yol") odul(h.kod === "gecersiz" || h.kod === "bilet" ? "Bu oyun doğrulanamadı, elmas yazılmadı." : "Elmasın şu an yazılamadı."); });
  }
  function kart(i, sec) { var a = c.acik.indexOf(i) >= 0; return '<li><button type="button" data-yl="' + i + '" aria-pressed="' + (i === sec) + '" class="s' + (i / 6 | 0) + (i === sec ? " sec" : "") + (a ? " acik" : "") + '"><img src="/gorseller/oyun/yilan/k/' + i + '.webp?v=1" alt="" width="672" height="72" loading="lazy"><span><b>' + AD[i] + "</b><small>" + GUC[i % 6][0] + "</small></span>" + (i === c.tak ? "<em>Takılı</em>" : a ? "<em>Senin</em>" : "<em data-ceviri-yok>" + TAS + F[i] + "</em>") + "</button></li>"; }
  function seritYaz() { if (!serEl || !serEl.isConnected) return; var e = serEl.querySelector("[data-e]"); if (e) e.textContent = K.sayi(c.elmas); var g = serEl.querySelector(".yl-sg"); if (g) g.hidden = !alinacak(); }
  function alinacak() { return !!c.gun && Y.ELMAS.gorev.some(function (g, i) { return c.gun[g[0]] >= g[1] && !(c.gun.alinan >> i & 1); }); }

  /* yılanı canlı yüzdüren küçük sahne: giriş ekranında ve mağazada. y(): { no, h } ; olum verilirse ara sıra ölüm efekti de gösterilir */
  function canli(kv, y_, olum) {
    var S = KC_YL_SAHNE.kur(kv), n = 0, bir = 0, olu = 0, y = null, q = null, sonZ = performance.now(), sis = [], no = -1, h = -1, bos = 0, tz = matchMedia("(prefers-reduced-motion: reduce)").matches;
    function dogur() { y = Y.yilan(5000, 5000, 0, 330); q = { y: y, no: no, oran: 1, olu: 0, sis: sis }; n = 0; olu = 0; for (var i = 0; i < 120; i++) yuz(); }
    function yuz() { n++; var a = Math.atan2(-(y.y - 5000) * .9 + 150 * Math.sin(n * .034), 90); y.hd = Math.round(a * 1024 / 6.2832) + 1024 & 1023; Y.yuru(y, 3.3, 42); }
    function kare(z) {
      if (!S) return; if (!kv.isConnected) { if (++bos > 90) { S.bitir(); S = null; return; } sonZ = z; requestAnimationFrame(kare); return; } bos = 0; requestAnimationFrame(kare); if (document.hidden) { sonZ = z; return; }
      var g = y_(), dt = Math.min(.05, (z - sonZ) / 1000), kes = false; sonZ = z; if (g.h !== h) { h = g.h; S.harita(h); } if (g.no !== no) { no = g.no; S.yilan(no); sis.length = 0; dogur(); kes = true; }
      if (olu) { olu += dt; q.olu = Math.min(1, olu / 1.2); if (olu > 1.9) { dogur(); kes = true; } } else if (!tz) { bir += dt * 60; while (bir >= 1) { bir--; yuz(); if (n % 200 === 170 || n % 200 === 120) sis.push(0); if (olum && n > 560) { olu = .001; S.olum(q); } } } for (var i = sis.length - 1; i >= 0; i--) { sis[i] += dt * 400; if (sis[i] > 330) sis.splice(i, 1); }
      q.oran = bir; q.hiz = 3.3; S.ciz({ engel: [], yilanlar: [q], n: 0, kam: { x: y.x - 105 - (g.sag || 0) * (g.gorus || 300) * kv.clientWidth / (kv.clientHeight || 1), y: 5000 + (g.alt || 0) * (g.gorus || 300) * kv.clientHeight / (kv.clientWidth || 1) * .82 }, kes: kes, gorus: g.gorus || 300 }, dt);
    }
    if (S) requestAnimationFrame(kare); return { get var() { return !!S; }, boyut: function () { if (S) S.boyut(); } };
  }
  /* menünün arkası: takılı yılan sıradaki bölümün dünyasında tam ekran yüzer. Yatayda sağda, dikeyde üstte durur ki yazılar üstüne binmesin */
  function kisayol() { return '<button type="button" class="yl-ser">' + K.S('<path d="M18.500 6.500c0-1.700-1.300-2.700-3-2.700H9.200a3.700 3.700 0 0 0 0 7.400h5.600a4.500 4.500 0 0 1 0 9H5.500M18.500 6.500l2.700 1.300M18.500 6.500l2-1.700"/>') + '<span>Yılanlarım</span><i class="yl-sg" role="img" aria-label="Ödülün var" hidden></i></button>'; }
  var vKv = null, vC = null, vH = 0;
  function vitrin(el, d, h) {
    vH = h; if (!vKv || !vC || !vC.var) { vKv = document.createElement("canvas"); vKv.setAttribute("aria-hidden", "true"); vC = null; }
    don = d; serEl = el.parentNode; el.appendChild(vKv); if (!vC) vC = canli(vKv, function () { var g = vKv.clientWidth > vKv.clientHeight; return { no: c.tak, h: vH, gorus: g ? 380 : 330, sag: !g ? -.2 : document.documentElement.dir === "rtl" ? -.32 : .2, alt: g ? 0 : .19 }; }); else vC.boyut();
    var e = document.createElement("button"); e.type = "button"; e.className = "mn-e"; e.setAttribute("aria-label", "Yılanlarım"); e.innerHTML = TAS + "<b data-e data-ceviri-yok>" + K.sayi(c.elmas) + "</b>"; serEl.appendChild(e);
    e.onclick = serEl.querySelector(".yl-ser").onclick = function () { K.ses("tik"); ac(); }; seritYaz(); if (!vitrin.z || Date.now() - vitrin.z > 20000) { vitrin.z = Date.now(); iste({ is: "bak" }).catch(function () {}); }
  }

  /* ---- mağaza ---- üstte seçilen yılan canlı yüzer; yedi saniyede bir ölüm efekti de görünür */
  function ac() { don.sayfa(function (el) {
    var sec = c.tak, h = '<div class="yl-d" data-baglam="oyun"><div class="yl-on"><canvas aria-hidden="true"></canvas><p class="yl-cz" data-ceviri-yok>' + TAS + '<b></b></p></div><div class="yl-bi"></div><div class="yl-go"></div>'; for (var s = 0; s < 4; s++) { h += '<h2 class="yl-sn s' + s + '">' + SINIF[s] + '</h2><ul class="yl-l"></ul>'; } el.innerHTML = h + '<p class="yl-not">Elmas oyunda toplanır, satılmaz. Altı güç her sınıfta vardır; pahalı yılan daha güçlü değildir.</p></div>';
    canli(el.querySelector("canvas"), function () { return { no: sec, h: sec / 6 | 0 }; }, true);
    function yaz() {
      el.querySelector(".yl-cz b").textContent = K.sayi(c.elmas); el.querySelectorAll(".yl-l").forEach(function (u, s) { u.innerHTML = [0, 1, 2, 3, 4, 5].map(function (i) { return kart(s * 6 + i, sec); }).join(""); });
      var a = c.acik.indexOf(sec) >= 0, f = F[sec], b = el.querySelector(".yl-bi"); b.className = "yl-bi s" + (sec / 6 | 0); b.innerHTML = "<div><small>" + SINIF[sec / 6 | 0] + "</small><h2>" + AD[sec] + "</h2>" + gucAdi(sec) + "<p>" + GUC[sec % 6][1] + "</p></div>" + (sec === c.tak ? '<button type="button" class="kd ikincil" disabled><span>Takılı</span></button>' : a ? '<button type="button" class="kd" data-y="tak"><span>Bunu tak</span></button>' : '<button type="button" class="kd" data-y="al"' + (c.elmas < f || ulasildi === false ? " disabled" : "") + ">" + TAS + '<b data-ceviri-yok>' + K.sayi(f) + "</b><span>Al</span></button>") + (!a && ulasildi === false ? "<p>Mağaza için internet gerekir.</p>" : !a && c.elmas < f ? "<p>" + K.sayi(f - c.elmas) + " elmas daha gerekiyor</p>" : "");
      var g = el.querySelector(".yl-go"), G = c.gun; g.innerHTML = !G ? "" : '<h2 class="yl-sn">Bugünün görevleri</h2><ul>' + Y.ELMAS.gorev.map(function (x, i) { var v = Math.min(x[1], G[x[0]] || 0), al = G.alinan >> i & 1, ta = v >= x[1]; return "<li" + (al ? ' class="al"' : "") + "><div><b>" + (x[0] === "tabak" ? x[1] + " tabak topla" : x[0] === "bolum" ? x[1] + " bölüm geç" : "Sonsuz modda " + x[1] + " puana ulaş") + '</b><i class="yl-gs"><u style="transform:scaleX(' + (v / x[1]).toFixed(3) + ')"></u></i></div>' + (al ? "<em>Alındı</em>" : ta ? '<button type="button" class="kd" data-y="gorev" data-i="' + i + '">' + TAS + "<b data-ceviri-yok>" + x[2] + "</b><span>Al</span></button>" : "<em data-ceviri-yok>" + TAS + x[2] + "</em>") + "</li>"; }).join("") + "</ul>";
    }
    yaz(); iste({ is: "bak" }).then(yaz, function () { if (el.isConnected) yaz(); });
    el.onclick = function (e) {
      var b = e.target.closest("[data-yl]"), d = e.target.closest("[data-y]"); if (b) { sec = +b.dataset.yl; K.ses("tik"); yaz(); var t = el.querySelector(".yl-d"); el.closest(".oy-ekran").scrollTo({ top: 0, behavior: "smooth" }); var x = el.querySelector('[data-yl="' + sec + '"]'); if (x) x.focus({ preventScroll: true }); return t; } if (!d) return; d.disabled = true; var is = d.dataset.y;
      if (is === "tak" && ulasildi === false) { c.tak = sec; try { localStorage.setItem(A, JSON.stringify({ elmas: c.elmas, acik: c.acik, tak: c.tak })); } catch (x) {} return yaz(); }
      iste(is === "gorev" ? { is: is, i: +d.dataset.i } : { is: is, no: sec }).then(function (v) { K.ses(is === "tak" ? "basari" : "yildiz"); if (is === "al") { K.titret(30); kcBildirim("Yeni yılanın takıldı", "ok"); } yaz(); }, function (h) { kcBildirim(h.kod === "yetmez" ? "Elmasın yetmiyor" : h.kod === "yavas" ? "Çok sık denedin. Bir dakika sonra yeniden dene." : "Mağazaya şu an ulaşılamıyor.", "uyari"); yaz(); });
    };
  }, "Yılanlarım"); }
  window.KC_YL_DUKKAN = { AD: AD, takili: function () { return c.tak; }, vitrin: vitrin, kisayol: kisayol, GUC: GUC, IKON: IKON, guc: function () { return c.tak % 6; }, bolum: function (n, ot, k) { return gonder({ is: "bolum", n: n }, ot, k, true); }, sonsuz: function (sev, ot, k, var_) { return gonder({ is: "sonsuz", sev: sev }, ot, k, var_ > 0); } };
})();
