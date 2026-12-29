/* KampüsCepte Oyunlar — bütün oyunların ortak iskeleti.
   Her oyun KC_OYUN.kur({...}) ile kurulur; başlangıç ekranı, duraklatma, sonuç ekranı, rekor, geri tuşu ve paylaşma buradadır.
   Kişisel rekorlar bu cihazda durur (localStorage "kc-oyunlar"); herkese açık "En iyi 10" tablosu tablo.js'dedir.
   Rastgelelik oyun.rnd() ile üretilir, bitir({ kayit }) hamleleri taşır: sunucu oyunu baştan oynatıp puanı kendisi hesaplar (kurallar.js).
     kur({ id, ad, anlat:[…], seviyeler:[[id, ad], …], ters: true (düşük olan iyi), birim, yaz(p),
           basla(seviye, devam), dur(), surdur(), devamVar(), giris() })
     → { alan, alt, cubuk([[ad, değer], …]), bitir({ puan, baslik, satirlar, kaydetme }), seviye() } */
(function () {
  "use strict";
  /* Oyun dosyaları internetsiz de açılsın diye arkadan iner: ilk ziyarette değil, oyunlar bölümü açılınca (sw.js · OYUN) */
  if ("serviceWorker" in navigator) addEventListener("load", function () { setTimeout(function () { navigator.serviceWorker.ready.then(function (k) { if (k.active) k.active.postMessage({ t: "oyun" }); }).catch(function () {}); }, 1500); });
  var S = function (d) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + "</svg>"; };
  var IK = { geri: S('<path d="M15 5l-7 7 7 7"/>'), dur: S('<path d="M9 5.500v13M15 5.500v13"/>'), oyna: S('<path d="M8 5.500v13l11-6.500z" fill="currentColor"/>'), bastan: S('<path d="M4.500 12a7.500 7.500 0 1 0 2.400-5.500M4.500 4v4.500H9"/>'),
    ses: S('<path d="M4 10v4h3.500L12 18V6L7.500 10zM15.500 9a4 4 0 0 1 0 6M18 6.500a7.500 7.500 0 0 1 0 11"/>'), sessiz: S('<path d="M4 10v4h3.500L12 18V6L7.500 10zM16 9.500l5 5M21 9.500l-5 5"/>'), paylas: S('<path d="M12 15V4M8 7.500L12 3.500l4 4M5 12.500V19a1.500 1.500 0 0 0 1.500 1.500h11A1.500 1.500 0 0 0 19 19v-6.500"/>'), cik: S('<path d="M10 4H6a1.500 1.500 0 0 0-1.500 1.500v13A1.500 1.500 0 0 0 6 20h4M15 8l4 4-4 4M19 12H9.500"/>') };

  /* ---- kayıt ---- */
  var A = "kc-oyunlar";
  function oku() { try { return JSON.parse(localStorage.getItem(A)) || {}; } catch (e) { return {}; } }
  function kayit(id) { var k = oku()[id] || {}; return { n: k.n || 0, r: k.r || {}, s: k.s || [] }; }
  function isle(id, sev, puan, ters) {                       // yeni rekorsa true
    var h = oku(), k = kayit(id), o = k.r[sev], yeni = o == null || (ters ? puan < o : puan > o);
    k.n++; if (yeni) k.r[sev] = puan; k.s.push({ p: puan, v: sev, t: Date.now() }); k.s = k.s.slice(-10);
    h[id] = k; try { localStorage.setItem(A, JSON.stringify(h)); } catch (e) {}
    return yeni && (ters || puan > 0);
  }
  function enIyi(id, ters) { var r = kayit(id).r, v = Object.keys(r).map(function (x) { return r[x]; }); return v.length ? Math[ters ? "min" : "max"].apply(null, v) : null; }
  var sayi = function (n) { return Math.round(n).toLocaleString("tr-TR"); };

  /* ---- kapaklar: oyunun kendi parçalarından kurulan küçük sahneler ---- */
  var Y = "/yunusemredemir051-create/kampuscep/onizleme-not-final-1/gorseller/yemek/k/";
  function kapak(id) {
    var ic = {
      "2048": '<div class="kp-t">' + [["2", 2], ["16", 16], ["128", 128], ["4", 4], ["64", 64], ["2048", 2048], ["8", 8], ["32", 32], ["512", 512]].map(function (x) { return '<i class="t' + x[1] + '">' + x[0] + "</i>"; }).join("") + "</div>",
      yilan: '<svg viewBox="0 0 200 150" class="kp-y"><path d="M-10 122H62a18 18 0 0 0 18-18V62a18 18 0 0 1 18-18h26" fill="none" stroke="#36d399" stroke-width="24" stroke-linecap="round"/><path d="M-10 118H60a16 16 0 0 0 16-16V62a22 22 0 0 1 22-22h24" fill="none" stroke="#fff" stroke-opacity=".28" stroke-width="5" stroke-linecap="round"/><circle cx="124" cy="38" r="4.500" fill="#fff"/><circle cx="124" cy="50" r="4.500" fill="#fff"/><circle cx="125.500" cy="38" r="2.200" fill="#06281d"/><circle cx="125.500" cy="50" r="2.200" fill="#06281d"/></svg><img class="kp-ye" src="' + Y + 'yurt-simit.webp" alt="">',
      hafiza: '<div class="kp-h"><i></i><i class="on"><img src="' + Y + 'unievi-baklava.webp" alt=""></i><i></i><i class="on"><img src="' + Y + 'unievi-baklava.webp" alt=""></i><i></i><i class="on"><img src="' + Y + 'yurt-cay.webp" alt=""></i></div>',
      "kelime-avi": '<div class="kp-k"><span></span>' + "KAREÇOYUNÜLİMSBTAPGKŞERİ".slice(0, 20).split("").map(function (h) { return "<i>" + h + "</i>"; }).join("") + "</div>",
      sudoku: '<div class="kp-s">' + "5 7 3  9  ".slice(0, 9).split("").map(function (h, i) { return "<i" + (i === 4 ? ' class="s"' : i === 5 || i === 6 ? ' class="y"' : "") + ">" + ("5·7·3·49·"[i] === "·" ? "" : "5·7·3·49·"[i]) + "</i>"; }).join("") + "</div>",
      refleks: '<div class="kp-r"><i></i><b>214<small>ms</small></b></div>',
      bilgi: '<div class="kp-b"><b>?</b><i></i><i class="d"></i><i></i><i></i></div>'
    }[id];
    return '<div class="kp kp-' + id + '" data-ceviri-yok dir="ltr" aria-hidden="true">' + (ic || "") + "</div>";
  }

  function ses(ad) { if (window.KC_SES) KC_SES.cal(ad); }
  function titret(ms) { if (window.KC_SES) KC_SES.titret(ms); }

  /* ---- iskelet ---- */
  function kur(o) {
    var kok = document.getElementById("oy"), durum = "giris", sev = o.varsayilan || (o.seviyeler ? o.seviyeler[0][0] : "tek"), geldi = false, tuzak = false;
    try { var ks = localStorage.getItem("kc-oyun-sev-" + o.id); if (o.seviyeler && o.seviyeler.some(function (x) { return x[0] === ks; })) sev = ks; } catch (e) {}
    try { geldi = !!document.referrer && /\/oyunlar\/(index\.html)?([?#].*)?$/.test(document.referrer) && new URL(document.referrer).origin === location.origin; } catch (e) {}
    var yaz = o.yaz || sayi;
    kok.innerHTML =
      '<header class="oy-ust"><button type="button" class="oy-ik" id="oy-geri" aria-label="Geri">' + IK.geri + "</button><h1>" + o.ad + '</h1><button type="button" class="oy-ik" id="oy-dur" aria-label="Duraklat" hidden>' + IK.dur + "</button></header>" +
      '<div class="oy-cubuk" id="oy-cubuk" hidden></div><div class="oy-alan" id="oy-alan" hidden></div><div class="oy-alt" id="oy-alt" hidden></div><section class="oy-ekran" id="oy-ekran"></section>' +
      '<div class="oy-perde" id="oy-perde" hidden><div class="oy-kutu" role="dialog" aria-modal="true" aria-labelledby="oy-kutu-b"></div></div>';
    var q = function (x) { return document.getElementById(x); }, alan = q("oy-alan"), alt = q("oy-alt"), cub = q("oy-cubuk"), ekran = q("oy-ekran"), perde = q("oy-perde"), kutu = perde.firstChild;

    function gor(oyunda) { [alan, alt, cub].forEach(function (x) { x.hidden = !oyunda; }); ekran.hidden = oyunda; q("oy-dur").hidden = !oyunda || durum !== "oyun"; document.documentElement.classList.toggle("oy-oyunda", oyunda); }
    function sevSec() {
      return !o.seviyeler ? "" : '<div class="ks oy-sev' + (o.seviyeler.length > 4 ? " cok" : "") + '" role="group" data-baglam="oyun" aria-label="Seviye">' + o.seviyeler.map(function (x) { return '<button type="button" data-sev="' + x[0] + '" aria-pressed="' + (x[0] === sev) + '" class="' + (x[0] === sev ? "aktif" : "") + '">' + x[1] + "</button>"; }).join("") + "</div>";
    }
    function giris() {
      durum = "giris"; gor(false); if (o.giris) o.giris(); var k = kayit(o.id), r = k.r[sev], d = o.devamVar && o.devamVar();
      ekran.className = "oy-ekran oy-giris";
      ekran.innerHTML = kapak(o.id) + '<ul class="oy-anlat">' + o.anlat.map(function (x) { return "<li>" + x + "</li>"; }).join("") + "</ul>" + sevSec() +
        '<dl class="oy-ozet"><div><dt>Rekorun</dt><dd data-ceviri-yok>' + (r == null ? "–" : yaz(r)) + "</dd></div><div><dt>Oynadığın</dt><dd data-ceviri-yok>" + k.n + "</dd></div></dl>" +
        (d ? '<button type="button" class="kd" data-is="devam">' + IK.oyna + '<span>Kaldığın yerden sürdür</span></button><button type="button" class="kd ikincil" data-is="basla"><span>Yeni oyun</span></button>' : '<button type="button" class="kd" data-is="basla">' + IK.oyna + "<span>Başla</span></button>");
      if (window.KC_TABLO) { KC_TABLO.hazirla(o.id); var tb = document.createElement("section"); tb.className = "tb"; ekran.appendChild(tb); KC_TABLO.tablo(tb, { id: o.id, ters: !!o.ters, yaz: yaz, seviyeler: o.seviyeler }); }
    }
    function basla(devam) {
      durum = "oyun"; if (!devam) don.otur(window.KC_TABLO ? KC_TABLO.al(o.id) : null); perde.hidden = true; alan.innerHTML = ""; alt.innerHTML = ""; alan.className = "oy-alan"; gor(true); scrollTo(0, 0);
      if (!tuzak) { tuzak = true; try { history.pushState({ oy: 1 }, ""); } catch (e) {} }
      o.basla(sev, !!devam);
    }
    function duraklat(cikis) {
      if (durum !== "oyun") return; durum = "dur"; if (o.dur) o.dur(); q("oy-dur").hidden = true;
      kutu.innerHTML = '<h2 id="oy-kutu-b">' + (cikis ? "Çıkmak istiyor musun?" : "Duraklatıldı") + "</h2>" +
        '<button type="button" class="kd" data-is="surdur">' + IK.oyna + '<span>Devam et</span></button><div class="oy-iki"><button type="button" class="kd ikincil" data-is="basla">' + IK.bastan + '<span>Baştan başla</span></button><button type="button" class="kd ikincil" data-is="ses">' + sesYazi() + '</button></div><button type="button" class="kd ikincil" data-is="cik">' + IK.cik + "<span>Oyundan çık</span></button>";
      perde.hidden = false; kutu.querySelector(".kd").focus({ preventScroll: true });
    }
    function sesYazi() { var a = window.KC_SES && KC_SES.acik(); return (a ? IK.ses : IK.sessiz) + "<span>" + (a ? "Ses açık" : "Ses kapalı") + "</span>"; }
    function surdur() { perde.hidden = true; durum = "oyun"; q("oy-dur").hidden = false; if (o.surdur) o.surdur(); }
    function bitir(s) {
      if (durum === "son") return; durum = "son"; q("oy-dur").hidden = true;
      var eski = kayit(o.id).r[sev], yeni = isle(o.id, sev, s.puan, o.ters), son = kayit(o.id).s.filter(function (x) { return x.v === sev; }).slice(-6);
      ses(yeni ? "yildiz" : "basari"); if (yeni) titret(30);
      var v = son.map(function (x) { return x.p; }), mx = Math.max.apply(null, v), mn = Math.min.apply(null, v);
      setTimeout(function () {
        kutu.innerHTML = '<p class="oy-son-u">' + (yeni ? "Yeni rekor!" : s.baslik || "Oyun bitti") + '</p><h2 id="oy-kutu-b" class="oy-son-p" data-ceviri-yok>' + yaz(s.puan) + "</h2>" +
          (yeni ? (eski != null ? '<p class="oy-son-a"><span>Önceki rekorun</span> <b data-ceviri-yok>' + yaz(eski) + "</b></p>" : "") : '<p class="oy-son-a"><span>Rekorun</span> <b data-ceviri-yok>' + yaz(eski) + "</b></p>") +
          (s.satirlar ? '<dl class="oy-ozet">' + s.satirlar.map(function (x) { return "<div><dt>" + x[0] + "</dt><dd data-ceviri-yok>" + x[1] + "</dd></div>"; }).join("") + "</dl>" : "") + (s.ek || "") + '<div class="ts" id="oy-ts" hidden></div>' +
          (v.length > 2 ? '<div class="oy-grafik" aria-hidden="true">' + v.map(function (p, i) { return '<i class="' + (i === v.length - 1 ? "son" : "") + '" style="--b:' + (mx === mn ? 60 : 18 + 82 * (o.ters ? (mx - p) / (mx - mn) : (p - mn) / (mx - mn))).toFixed(0) + '%"></i>'; }).join("") + "<small>Son oyunların</small></div>" : "") +
          '<button type="button" class="kd" data-is="basla">' + IK.bastan + '<span>Tekrar oyna</span></button><div class="oy-iki"><button type="button" class="kd ikincil" data-is="giris"><span>' + (o.seviyeler ? "Seviye değiştir" : "Oyun ekranı") + '</span></button><button type="button" class="kd ikincil" data-is="paylas" data-p="' + yaz(s.puan) + '">' + IK.paylas + "<span>Paylaş</span></button></div>";
        perde.hidden = false; kutu.scrollTop = 0; if (window.KC_TABLO) KC_TABLO.sonuc(document.getElementById("oy-ts"), { id: o.id, sev: sev, puan: s.puan, kayit: s.kayit, oturum: don.oturum, ters: !!o.ters, yaz: yaz, seviyeler: o.seviyeler });
      }, s.bekle == null ? 650 : s.bekle);
    }
    function cik() { if (geldi) history.go(tuzak ? -2 : -1); else location.replace("../index.html"); }
    function geri() {                                         // üstteki ok, telefonun geri tuşu ve Android geri olayı
      if (durum === "oyun") duraklat(true); else cik();
    }
    addEventListener("popstate", function () { if (!tuzak) return; if (durum === "oyun") { try { history.pushState({ oy: 1 }, ""); } catch (e) {} duraklat(true); } else { tuzak = false; if (geldi) history.back(); else location.replace("../index.html"); } });
    try { var C = window.Capacitor, P = C && C.Plugins && C.Plugins.App; if (P && P.addListener) P.addListener("backButton", geri); } catch (e) {}
    document.addEventListener("visibilitychange", function () { if (document.hidden) duraklat(); });
    addEventListener("keydown", function (e) { if (e.key === "Escape" || e.key === "p" && durum === "oyun") { if (durum === "oyun") duraklat(); else if (durum === "dur") surdur(); } });
    q("oy-geri").onclick = geri; q("oy-dur").onclick = function () { duraklat(); };
    kok.addEventListener("click", function (e) {
      var b = e.target.closest("[data-is],[data-sev]"); if (!b) return;
      if (b.dataset.sev) { sev = b.dataset.sev; try { localStorage.setItem("kc-oyun-sev-" + o.id, sev); } catch (x) {} ses("tik"); giris(); return; }
      var is = b.dataset.is; if (is !== "ses") ses("tik");
      if (is === "basla") basla(); else if (is === "devam") basla(true); else if (is === "surdur") surdur(); else if (is === "cik") cik(); else if (is === "giris") { perde.hidden = true; giris(); }
      else if (is === "ses") { KC_SES.acik(!KC_SES.acik()); b.innerHTML = sesYazi(); ses("tik"); }
      else if (is === "paylas") paylas(b.dataset.p);
    });
    function paylas(p) {
      var m = "KampüsCepte’de " + o.ad + " oynadım: " + p + ". Sen kaç yaparsın?", u = "https://kampuscepte.com.tr/oyunlar/" + o.id + "/";
      if (navigator.share) navigator.share({ text: m, url: u }).catch(function () {});
      else navigator.clipboard.writeText(m + " " + u).then(function () { kcBildirim("Kopyalandı", "ok"); }, function () { kcBildirim("Kopyalanamadı", "uyari"); });
    }
    var don = { alan: alan, alt: alt, bitir: bitir, oynuyor: function () { return durum === "oyun"; }, rekor: function () { return kayit(o.id).r[sev]; },
      cubuk: function (l) {                                   // aynı başlıklar gelirse yalnızca değerler değişir (çeviri ve ekran okuyucu boşuna çalışmaz)
        var ad = l.map(function (x) { return x[0]; }).join("|");
        if (cub.dataset.ad !== ad) { cub.dataset.ad = ad; cub.innerHTML = l.map(function (x) { return "<div><small>" + x[0] + "</small><b data-ceviri-yok></b></div>"; }).join(""); }
        var b = cub.querySelectorAll("b"); l.forEach(function (x, i) { x = String(x[1]); if (b[i].textContent !== x) b[i].textContent = x; });
      },
      seviye: function (x) { sev = x; },                       // kaydedilmiş oyun başka seviyedeyse
      otur: function (x) { don.oturum = x || { b: null, t: (Math.random() * 4294967296) | 0 }; don.rnd = KC_KURAL.rastgele(don.oturum.t); } };
    giris(); return don;
  }
  function karistir(a) { return KC_KURAL.karistir(a, Math.random); }
  function sure(sn) { sn = Math.max(0, Math.floor(sn)); return Math.floor(sn / 60) + ":" + String(sn % 60).padStart(2, "0"); }
  /* oyun süresi: duraklatınca durur */
  function saat() { var top = 0, bas = 0; return { git: function () { if (!bas) bas = performance.now(); }, dur: function () { if (bas) { top += performance.now() - bas; bas = 0; } }, sn: function () { return (top + (bas ? performance.now() - bas : 0)) / 1000; } }; }
  window.KC_OYUN = { kur: kur, kapak: kapak, kayit: kayit, enIyi: enIyi, sayi: sayi, karistir: karistir, sure: sure, saat: saat, ses: ses, titret: titret, IK: IK, S: S };
})();
