/* Oyunların bölüm ekranı: giriş sayfasındaki "Bölümler" sekmesi, bölüm haritası ve bölüm sonu. Bölümlerin kendisi bolumler.js'dedir.
   Oyun, kur({ bolum: { gorev(n, veri) → [satır, …], basla(n, veri) } }) verir ve bölüm bitince oyun.bolumBitir({ gecti, yildiz, baslik, satirlar }) çağırır.
   Yıldızlar yalnızca bu cihazda durur: "kc-bolum" → { oyun: "3120…" } (her hane bir bölümün yıldızı). Sıradaki bölümle birlikte iki bölüm sonrası da açıktır ki kimse bir bölümde takılıp kalmasın. */
(function () {
  "use strict";
  var A = "kc-bolum", ILERI = 2;
  function oku() { try { return JSON.parse(localStorage.getItem(A)) || {}; } catch (e) { return {}; } }
  var YIL = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.800l2.800 5.900 6.400.8-4.700 4.500 1.200 6.400L12 17.300l-5.700 3.100 1.200-6.400L2.800 9.500l6.400-.8z"/></svg>';
  function yildiz(n) { return '<span class="bo-y y' + n + '" role="img" aria-label="' + n + ' yıldız">' + YIL + YIL + YIL + "</span>"; }

  function kur(ic) {
    var o = ic.o, id = o.id, K = KC_OYUN, B = KC_BOLUM, SAY = B.SAY[id], TK = B.TAKIM[id], veri = null, iniyor = null, sec = null, takim = 0;
    function haritaAc() { takim = Math.floor((sec == null ? sirada() : sec) / TK[0]); ic.harita(); }
    function al() { var s = oku()[id]; s = typeof s === "string" && /^[0-3]*$/.test(s) ? s : ""; return s.slice(0, SAY); }
    function y(n) { return +(al()[n] || 0); }
    function sirada() { var s = al(); for (var i = 0; i < SAY; i++) if (!+(s[i] || 0)) return i; return SAY - 1; }
    function isle(n, v) { var h = oku(), s = al(); if (v <= y(n)) return false; while (s.length <= n) s += "0"; h[id] = s.slice(0, n) + v + s.slice(n + 1); try { localStorage.setItem(A, JSON.stringify(h)); } catch (e) {} return true; }
    function acik(n) { return n <= sirada() + ILERI || y(n) > 0; }
    function yukle() {
      if (veri) return Promise.resolve(veri); if (!B.VERI[id]) { veri = []; return Promise.resolve(veri); }
      if (!iniyor) { iniyor = fetch("/oyunlar/veri/" + B.VERI[id] + ".json?v=2").then(function (r) { if (!r.ok) throw 0; return r.json(); }).then(function (j) { veri = j; return j; }); iniyor.catch(function () { iniyor = null; }); } return iniyor;
    }
    function ad(n) { return TK[1][Math.floor(n / TK[0])]; }
    function gorevler(n) { return o.bolum.gorev(n, veri).map(function (x) { return "<li>" + x + "</li>"; }).join(""); }
    /* yıldızların adı konmuşsa (Yılan) üç hedef yan yana yazılır; al: hangileri alındı */
    function hedef(n, al) { return !o.bolum.yildizlar ? "" : '<ul class="bo-yl">' + o.bolum.yildizlar(n, veri).map(function (x, i) { return "<li" + (al && al[i] ? ' class="ok"' : "") + ">" + YIL + "<span>" + x + "</span></li>"; }).join("") + "</ul>"; }
    function giris(kap) {
      if (sec == null) sec = sirada(); var s = al(), gec = 0, top = 0; for (var i = 0; i < s.length; i++) { if (+s[i]) gec++; top += +s[i]; }
      kap.innerHTML = '<div class="bo-b"><small data-baglam="oyun">' + ad(sec) + "</small><h2>" + (sec + 1) + ". bölüm</h2>" + (y(sec) ? yildiz(y(sec)) : "") + '</div><ul class="bo-g" aria-live="polite"></ul>' +
        '<button type="button" class="kd" data-bo="oyna" disabled>' + K.IK.oyna + '<span>Oyna</span></button><button type="button" class="kd ikincil" data-bo="harita"><span data-baglam="oyun">Bütün bölümler</span></button>' +
        '<div class="bo-i"><i><b style="width:' + (gec / SAY * 100).toFixed(1) + '%"></b></i><p><span>' + gec + " / " + SAY + " bölüm</span> <span>" + top + " yıldız</span></p></div>";
      var l = kap.querySelector(".bo-g"), n = sec; yukle().then(function () { if (!l.isConnected || n !== sec) return; l.innerHTML = gorevler(sec); if (o.bolum.yildizlar) l.insertAdjacentHTML("afterend", hedef(sec)); kap.querySelector('[data-bo="oyna"]').disabled = false; }, function () { if (l.isConnected) l.innerHTML = "<li>Bölümler yüklenemedi. İnternete bir kez bağlanıp yeniden dene.</li>"; });
    }
    function harita(kap) {
      var ilk = takim * TK[0], h = "", si = sirada(), gec = 0; for (var i = ilk; i < ilk + TK[0]; i++) { var v = y(i), a = acik(i); if (v) gec++; h += '<li><button type="button" data-bo="sec" data-n="' + i + '" class="' + (v ? "gecti" : "") + (i === si && !v ? " sira" : "") + '"' + (a ? "" : " disabled") + ' aria-label="' + (i + 1) + '. bölüm"><b data-ceviri-yok>' + (i + 1) + "</b></button>" + (v ? yildiz(v) : "") + "</li>"; }
      var ok = function (d, a, p) { return '<button type="button" class="oy-ik" data-bo="takim" data-n="' + (takim + d) + '" aria-label="' + a + '"' + (takim + d < 0 || takim + d >= TK[1].length ? " disabled" : "") + ">" + K.S('<path d="' + p + '"/>') + "</button>"; };
      kap.innerHTML = '<div class="bo-h">' + ok(-1, "Önceki bölümler", "M15 5l-7 7 7 7") + '<div><h2 data-baglam="oyun">' + TK[1][takim] + "</h2><small>" + gec + " / " + TK[0] + " bölüm</small></div>" + ok(1, "Sonraki bölümler", "M9 5l7 7-7 7") + '</div><ol class="bo-n' + (TK[0] === 30 ? " alti" : "") + '">' + h + "</ol>";
    }
    /* bölüm sonu penceresinin içi */
    function sonuc(n, s) {
      var ilk = !y(n), yeni = s.gecti && isle(n, s.yildiz), sonuncu = n + 1 >= SAY, h = '<div class="oy-sl">' + (s.gecti ? '<p class="oy-son-u">' + (n + 1) + '. bölüm</p><h2 id="oy-kutu-b" class="bo-sb">' + (s.baslik || "Bölümü geçtin") + "</h2>" + yildiz(s.yildiz) : '<p class="oy-son-u yok">' + (n + 1) + '. bölüm</p><h2 id="oy-kutu-b" class="bo-sb">' + (s.baslik || "Olmadı") + "</h2>") + (s.hedef ? hedef(n, s.hedef) : "");
      if (s.satirlar) h += '<dl class="oy-ozet">' + s.satirlar.map(function (x) { return "<div><dt>" + x[0] + "</dt><dd data-ceviri-yok>" + x[1] + "</dd></div>"; }).join("") + "</dl>"; var ara = '</div><div class="oy-sr">';
      var tekrar = K.IK.bastan + "<span>" + (s.gecti ? "Tekrar oyna" : "Yeniden dene") + "</span>", har = '<button type="button" class="kd ikincil" data-is="giris">' + K.IK.menu + '<span>Bölümler</span></button>', ay = '<button type="button" class="oy-ay" data-is="ayril">Oyunlara dön</button></div>';
      if (s.gecti && !sonuncu) { sec = n + 1; h += ara + '<div class="bo-sn"><small>' + (n + 2) + '. bölüm</small><ul class="bo-g">' + gorevler(n + 1) + '</ul></div><button type="button" class="kd" data-bo="sonraki" data-n="' + (n + 1) + '">' + K.IK.oyna + '<span>Sıradaki bölüm</span></button><div class="oy-iki"><button type="button" class="kd ikincil" data-is="basla">' + tekrar + "</button>" + har + "</div>" + ay; }
      else { sec = n; h += (s.gecti ? '<p class="kr-p">Bütün bölümleri bitirdin.</p>' : '<ul class="bo-g">' + gorevler(n) + "</ul>" + (o.bolum.yildizlar ? hedef(n) : "")) + ara + '<button type="button" class="kd" data-is="basla">' + tekrar + "</button>" + har + ay; }
      return { h: h, yeni: yeni, ilk: ilk };
    }
    ic.kok.addEventListener("click", function (e) {
      var b = e.target.closest("[data-bo]"); if (!b || b.disabled) return; var is = b.dataset.bo, n = +b.dataset.n; K.ses("tik");
      if (is === "oyna" && sec == null) sec = sirada(); if (is === "oyna") yukle().then(function () { if (b.isConnected) ic.basla(sec); }, function () { kcBildirim("Bölümler yüklenemedi. İnternete bir kez bağlanıp yeniden dene.", "uyari"); }); else if (is === "sonraki") ic.basla(n); else if (is === "harita") haritaAc(); else if (is === "takim") { takim = n; ic.harita(); } else if (is === "sec") { sec = n; ic.giris(); }
    });
    return { giris: giris, harita: harita, ac: haritaAc, yukle: yukle, sonuc: sonuc, basla: function (n) { sec = n; o.bolum.basla(n, veri); }, sirada: sirada, secili: function () { return sec == null ? sirada() : sec; } };
  }
  window.KC_BOLUM_EKRAN = { kur: kur };
})();
