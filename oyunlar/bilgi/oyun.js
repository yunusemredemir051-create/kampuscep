/* Bilgi Yarışması: her turda 10 soru, soru başına 20 saniye. Sorular oyunlar/veri/sorular.json içindedir:
   { "Kategori": [[soru, doğru, yanlış, yanlış, yanlış], …] } — şıklar her seferinde karışır; görülen soru, kategori bitene dek yinelenmez. */
(function () {
  "use strict";
  var K = KC_OYUN, SURE = 20, D, soru, i, puan, dogru, seri, kal, son, kayit, id = 0, cevapli, yari, sev, gec = 0;
  var oyun = K.kur({
    id: "bilgi", ad: "Bilgi Yarışması",
    anlat: ["10 soru, her soru için 20 saniye.", "Hızlı cevap ve art arda doğru daha çok puan getirir.", "Yarı yarıya hakkın bir turda bir kez geçerli."],
    seviyeler: [["karisik", "Karışık"], ["Genel kültür", "Genel kültür"], ["Bilim", "Bilim"], ["Tarih", "Tarih"], ["Teknoloji", "Teknoloji"], ["Coğrafya", "Coğrafya"], ["Üniversite hayatı", "Üniversite hayatı"]],
    karsiAnlat: "Soru herkese aynı anda gelir, puanı en yüksek olan kazanır.", bolum: { gorev: function (n, v) { return [v[n][0], v[n][2].length + " sorudan en az " + v[n][1] + " tanesini bil"]; }, basla: function (n, v) { bolumTur(v[n]); } },
    basla: basla, karsi: karsi, dur: function () { cancelAnimationFrame(id); id = 0; }, surdur: function () { if (!cevapli && soru) { son = performance.now(); say(son); } }
  });
  function gorulen() { try { return JSON.parse(localStorage.getItem("kc-oyun-bilgi")) || {}; } catch (e) { return {}; } }
  function sec(ad, n) {
    var h = gorulen(), g = h[ad] || [], t = D[ad].map(function (_, x) { return x; }), k = t.filter(function (x) { return g.indexOf(x) < 0; }); if (k.length < n) { g = []; k = t; }
    var s = K.karistir(k).slice(0, n); h[ad] = g.concat(s); try { localStorage.setItem("kc-oyun-bilgi", JSON.stringify(h)); } catch (e) {} return s.map(function (x) { return [ad, D[ad][x], x]; });
  }
  function basla(v) {
    sev = v; soru = null; if (D) return kurTur();
    fetch("../veri/sorular.json").then(function (r) { return r.json(); }).then(function (j) { D = j; kurTur(); }).catch(function () { oyun.alan.innerHTML = '<div class="kb"><p>Sorular yüklenemedi. İnternete bir kez bağlanıp yeniden dene.</p></div>'; });
  }
  /* karşılıklı: aynı soru herkese aynı anda gelir; doğru cevabı sunucu, herkes cevaplayınca ya da süre dolunca söyler */
  function karsi(m) {
    var no = -1, ben = null, dogruN = m.s.dogru || 0, sayi = 0, Q = function (x) { return oyun.alan.querySelectorAll(".bl-c button")[x]; }; cancelAnimationFrame(id); id = 0; cevapli = true; soru = null; oyun.alan.classList.add("bl-alan");
    oyun.alan.innerHTML = ""; oyun.alt.innerHTML = '<p class="kr-n"></p>'; var not = function (t) { oyun.alt.querySelector(".kr-n").textContent = t; };
    function goster(e, c) {
      no = e.n; ben = c; sayi = 0; not((no + 1) + ". soru"); oyun.alan.scrollTop = 0; oyun.alan.innerHTML = '<div class="bl"><div class="bl-s"><i></i></div><small class="bl-k" data-baglam="oyun"></small><h2 data-ceviri-yok data-yalniz-tr></h2><div class="bl-c" data-ceviri-yok data-yalniz-tr></div></div>'; oyun.alan.querySelector(".bl-k").textContent = e.k; oyun.alan.querySelector("h2").textContent = e.q;
      var k = oyun.alan.querySelector(".bl-c"), i = oyun.alan.querySelector(".bl-s i"); e.c.forEach(function (x, n) { var b = document.createElement("button"); b.type = "button"; b.innerHTML = "<em>" + "ABCD"[n] + "</em><span></span>"; b.lastChild.textContent = x; b.onclick = function () { if (ben != null || !oyun.oynuyor()) return; sec(n); m.yolla({ t: "c", n: no, s: n }); K.ses("tik"); K.titret(5); }; k.appendChild(b); });
      i.style.animation = "krSure " + e.top + "ms linear " + (e.kal - e.top) + "ms both"; if (c != null) sec(c);
    }
    function sec(n) { ben = n; oyun.alan.querySelectorAll(".bl-c button").forEach(function (b, x) { b.disabled = true; b.classList.add(x === n ? "secti" : "sonuk"); }); not(m.kisi.length > 2 ? "Öbür oyuncular bekleniyor" : "Rakibin bekleniyor"); }
    if (m.s.soru) goster(m.s.soru, m.s.c); else not("Sıradaki soru geliyor");
    return function (e) {
      if (e.t === "soru") return goster(e, null);
      if (e.t !== "ac" || !Q(e.d)) return; var ok = e.c[m.ben] === e.d; oyun.alan.querySelector(".bl-s i").style.animationPlayState = "paused";
      oyun.alan.querySelectorAll(".bl-c button").forEach(function (b, x) { b.disabled = true; b.className = x === e.d ? "dogru" : x === e.c[m.ben] ? "yanlis" : "sonuk"; }); if (ok) dogruN++; K.ses(ok ? "basari" : "hata", ok ? "dogru" : "yanlis"); K.titret(ok ? 12 : 40);
      oyun.alt.innerHTML = '<div class="bl-son ' + (ok ? "ok" : "yok") + '"><b>' + (ok ? "Doğru" : e.c[m.ben] < 0 ? "Süre doldu" : "Yanlış") + "</b>" + (ok ? '<span data-ceviri-yok>+' + (+e.ek[m.ben]) + "</span>" : "") + '</div><p class="kr-n"></p>';
    };
  }
  /* bölüm: beş sabit soru; konu ve geçme sınırı oyunlar/veri/bolum-bilgi.json içindedir */
  function bolumTur(b) { soru = b[2].map(function (s, x) { return [b[0], s, x]; }); gec = b[1]; tur(); }
  function kurTur() {
    if (sev === "karisik") { var a = K.karistir(Object.keys(D)); soru = []; a.forEach(function (ad, x) { soru = soru.concat(sec(ad, x < 4 ? 2 : 1)); }); soru = K.karistir(soru); } else soru = sec(sev, 10);
    tur();
  }
  function tur() {
    i = 0; kayit = []; puan = 0; dogru = 0; seri = 0; yari = true; oyun.alan.classList.add("bl-alan"); goster();
  }
  function cubuk() { oyun.cubuk(oyun.bolum != null ? [["Soru", (i + 1) + "/" + soru.length], ["Doğru", dogru + "/" + gec]] : [["Soru", (i + 1) + "/10"], ["Puan", K.sayi(puan)], ["Doğru", dogru]]); }
  function goster() {
    var s = soru[i]; cevapli = false; kal = SURE; cubuk();
    oyun.alan.innerHTML = '<div class="bl"><div class="bl-s"><i></i></div><small class="bl-k" data-baglam="oyun">' + s[0] + '</small><h2 data-ceviri-yok data-yalniz-tr></h2><div class="bl-c" data-ceviri-yok data-yalniz-tr></div></div>'; oyun.alan.querySelector("h2").textContent = s[1][0];
    var c = oyun.alan.querySelector(".bl-c"); K.karistir(s[1].slice(1)).forEach(function (x, n) { var b = document.createElement("button"); b.type = "button"; b.innerHTML = "<em>" + "ABCD"[n] + "</em><span></span>"; b.lastChild.textContent = x; b.dataset.d = x === s[1][1] ? "1" : ""; b.dataset.n = s[1].indexOf(x, 1) - 1; b.onclick = function () { cevap(b); }; c.appendChild(b); });
    oyun.alt.innerHTML = '<button type="button" class="oy-kucuk" id="bl-y"' + (yari ? "" : " disabled") + "><b data-ceviri-yok>50:50</b><span>Yarı yarıya</span></button>"; document.getElementById("bl-y").onclick = yariYari;
    cancelAnimationFrame(id); son = performance.now(); say(son);
  }
  function say(z) { id = requestAnimationFrame(say); if (z > son) { kal -= (z - son) / 1000; son = z; } var t = oyun.alan.querySelector(".bl-s"); if (!t) return; t.firstChild.style.transform = "scaleX(" + Math.max(0, kal / SURE) + ")"; t.classList.toggle("az", kal < 5); if (kal <= 0) cevap(null); }
  function yariYari() { if (!yari || cevapli || !oyun.oynuyor()) return; yari = false; document.getElementById("bl-y").disabled = true; K.karistir([].slice.call(oyun.alan.querySelectorAll(".bl-c button")).filter(function (b) { return !b.dataset.d; })).slice(0, 2).forEach(function (b) { b.disabled = true; b.classList.add("elendi"); }); K.ses("bilgi"); }
  function cevap(b) {
    if (cevapli || !oyun.oynuyor()) return; cevapli = true; cancelAnimationFrame(id); id = 0; kayit.push([soru[i][0], soru[i][2], b ? +b.dataset.n : -1, Math.round(Math.max(0, kal) * 100) / 100]);
    kal = Math.round(Math.max(0, kal) * 100) / 100;
    var ok = b && b.dataset.d, ek = 0; oyun.alan.querySelectorAll(".bl-c button").forEach(function (x) { x.disabled = true; if (x.dataset.d) x.classList.add("dogru"); else if (x === b) x.classList.add("yanlis"); else x.classList.add("sonuk"); });
    if (ok) { dogru++; seri++; ek = KC_KURAL.bilgi.puan(kal, seri); puan += ek; K.ses("basari", "dogru"); K.titret(12); } else { seri = 0; K.ses("hata", "yanlis"); K.titret(40); }
    cubuk();
    oyun.alt.innerHTML = '<div class="bl-son ' + (ok ? "ok" : "yok") + '"><b>' + (ok ? "Doğru" : b ? "Yanlış" : "Süre doldu") + "</b>" + (ok ? '<span data-ceviri-yok>+' + ek + "</span>" : "") + '</div><button type="button" class="kd" id="bl-i"><span>' + (i === soru.length - 1 ? "Sonucu gör" : "Sıradaki soru") + "</span></button>";
    var d = document.getElementById("bl-i"); d.onclick = function () { if (!oyun.oynuyor()) return; if (i === soru.length - 1) bitti(); else { i++; goster(); oyun.alan.scrollTop = 0; } }; d.focus({ preventScroll: true });
  }
  function bitti() { if (oyun.bolum != null) { var ok = dogru >= gec; return oyun.bolumBitir({ gecti: ok, yildiz: ok ? KC_BOLUM.bilgiYildiz(dogru) : 0, baslik: ok ? "" : "Bu kez yetmedi", satirlar: [["Doğru", dogru + "/" + soru.length], ["Gereken", gec]], bekle: 100 }); } oyun.bitir({ puan: puan, kayit: { s: kayit }, baslik: dogru === 10 ? "Kusursuz tur" : dogru >= 7 ? "Çok iyi" : dogru >= 4 ? "Fena değil" : "Bir tur daha dene", satirlar: [["Doğru", dogru + "/10"], ["Yanlış", 10 - dogru]], bekle: 100 }); }
  addEventListener("keydown", function (e) { var n = "1234".indexOf(e.key); if (n < 0) n = "abcd".indexOf(e.key.toLowerCase()); if (n >= 0 && e.key && oyun.oynuyor()) { var b = oyun.alan.querySelectorAll(".bl-c button")[n]; if (b && !b.disabled) b.click(); } });
})();
