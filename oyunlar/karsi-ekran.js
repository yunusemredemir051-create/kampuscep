/* Karşılıklı oyunun ekranı: arkadaşınla kodla, rastgele rakip, bot. Kurallar karsi.js'de, sunucu workers/kc-oyun/duello.js'de.
   Sayfa yalnızca hamle gönderir; puanı ve sonucu hakem söyler. Bota karşı maçta aynı hakem bu telefonda çalışır, internet gerekmez.
   Her oyun kendi sahnesini kur({ karsi: function (mac) { …; return function (ileti) {…}; } }) ile kurar; bağlantı kopup gelince aynı işlev yeniden çağrılır.
     mac: { ben, kisi, sev, s (oyunun hâli), yolla(ileti), bot }
   Oyuncu adları her yerde textContent ile yazılır. */
(function () {
  "use strict";
  var A = "kc-duello", SAATLI = { "2048": 1, sudoku: 1, "kelime-avi": 1 }, DONUS = 60000;
  function oku(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } }
  function yaz(k, v) { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function rasgele(n) { return Array.prototype.map.call(crypto.getRandomValues(new Uint8Array(n)), function (x) { return ("0" + x.toString(16)).slice(-2); }).join(""); }
  function cihaz() { return KC_TABLO.cihaz(); }                // altın ve elmas bu anahtara bağlıdır: tek yerden okunur, başka biçimde yazılmaz
  function sunucu() { return KC_TABLO.sunucu(); }
  function jeton() { return KC_TABLO.oturumVar().then(function (v) { return v ? Promise.race([KC_TABLO.jeton(), new Promise(function (t) { setTimeout(function () { t(""); }, 8000); })]) : ""; }).catch(function () { return ""; }); }
  var HATA = { yok: "Böyle bir oda yok. Kodu kontrol et.", dolu: "Bu oda dolu.", basladi: "Bu odada oyun başlamış.", yeni: "Bu maça başka bir yerden girdin.", yavas: "Çok sık denedin. Bir dakika sonra yeniden dene.", yogun: "Şu an çok oyuncu var. Biraz sonra yeniden dene.", sure: "Oda uzun süre boş kaldığı için kapandı.", net: "Bağlanılamadı. İnternetini kontrol et." };

  function kur(ic) {
    var o = ic.o, don = ic.don, K = KC_OYUN, AY = KC_KARSI.AYAR[o.id], kutu = ic.kutu, cub = ic.cub, IK = K.IK;
    var ws = null, bag = null, yerel = null, isle = null, son = null, oda = null, ekran = "", kal = 0, tik = 0, arama = 0, puan = [], sonuc = null, bitis = 0;
    var KISI = K.S('<circle cx="9" cy="8.500" r="3.500"/><path d="M3 19.500c.6-3.500 3-5 6-5s5.400 1.500 6 5M16 5.500a3.200 3.200 0 0 1 0 6M17.500 14.800c2 .6 3.200 2.100 3.500 4.700"/>'), ZAR = K.S('<path d="M4 8h4l8 8h4M4 16h4l2.200-2.200M13.800 10.200L16 8h4M17.500 5.500L20 8l-2.500 2.500M17.500 13.500L20 16l-2.500 2.500"/>');
    function dugmeler() { return '<h2 class="kr-b">Karşılıklı oyna</h2><div class="oy-iki kr-ac"><button type="button" class="kd ikincil" data-kr="arkadas">' + KISI + '<span>Arkadaşınla</span></button><button type="button" class="kd ikincil" data-kr="rastgele">' + ZAR + "<span>Rastgele rakip</span></button></div>"; }
    function pencere(ad, h) { ekran = ad; kutu.innerHTML = h; ic.perde.hidden = false; kutu.scrollTop = 0; if (ic.durum() === "giris" || ic.durum() === "harita") ic.durum("oda"); ic.tuzak(); }
    function kapa() { clearTimeout(arama); ekran = ""; ic.perde.hidden = true; }
    function metin(s, t) { var e = kutu.querySelector(s); if (e && e.textContent !== t) e.textContent = t; }
    function vazgec(bitti) { ayril(); kapa(); ic.durum("giris"); if (bitti !== true) ic.giris(); }

    /* ---- pencereler ---- */
    function arkadas(hata, deger) {
      ayril(); var sv = o.seviyeler && o.seviyeler.filter(function (x) { return x[0] === ic.sev(); })[0];
      pencere("arkadas", '<h2 id="oy-kutu-b">Arkadaşınla oyna</h2><p class="kr-p">' + (AY.en > 2 ? "Oda kur, kodu gönder. 2–8 kişi oynayabilirsiniz." : "Oda kur, kodu arkadaşına gönder.") + "</p>" + (sv ? '<p class="kr-sv" data-baglam="oyun"><span>Seviye</span> <b>' + sv[1] + "</b></p>" : "") +
        '<button type="button" class="kd" data-kr="kur"><span>Oda kur</span></button><form class="kr-f"><label for="kr-kod">Sana kod geldiyse</label><div><input id="kr-kod" maxlength="5" autocomplete="off" autocapitalize="characters" spellcheck="false" inputmode="text" placeholder="KODU YAZ" enterkeyhint="go"><button type="submit" class="kd ikincil"><span>Katıl</span></button></div><p class="kr-h" role="alert"></p></form><button type="button" class="kd ikincil" data-kr="vazgec"><span>Vazgeç</span></button>');
      if (hata) metin(".kr-h", hata); var i = kutu.querySelector("input"); if (deger) i.value = deger;
      i.oninput = function () { i.value = i.value.toLocaleUpperCase("en-US").replace(/[^A-Z0-9]/g, ""); }; kutu.querySelector("form").onsubmit = function (e) { e.preventDefault(); var k = i.value; if (k.length !== 5) return metin(".kr-h", "Kod 5 karakter olmalı."); katil(k); };
    }
    function bekliyor(baslik, alt) { pencere("bekle", '<div class="kr-don" aria-hidden="true"></div><h2 id="oy-kutu-b">' + baslik + '</h2><p class="kr-p" aria-live="polite">' + alt + '</p><div class="kr-ek"></div><button type="button" class="kd ikincil" data-kr="vazgec"><span>Vazgeç</span></button>'); }
    function botOner(m) { if (ekran !== "bekle") return; metin(".kr-p", m); kutu.querySelector(".kr-ek").innerHTML = '<button type="button" class="kd" data-kr="bot">' + IK.oyna + "<span>Bota karşı oyna</span></button>"; }
    function rastgele() {
      ayril(); bekliyor("Rakip aranıyor", "Uygun bir oyuncu çıkınca maç kendiliğinden başlar."); clearTimeout(arama); arama = setTimeout(function () { if (!son) botOner("Şu an arayan başka kimse yok. Beklemeye devam edebilir ya da bota karşı oynayabilirsin."); }, 12000);
      odaAc("acik").then(function (k) { if (ekran === "bekle") baglan(k, "acik"); }).catch(function (e) { if (ekran === "bekle") botOner(HATA[e] || HATA.net); });
    }
    function odaAc(tur) {
      if (navigator.onLine === false) return Promise.reject("net");
      return fetch(sunucu() + "/duello", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ oyun: o.id, sev: ic.sev(), tur: tur }) }).then(function (r) { return r.json(); }, function () { throw "net"; }).then(function (v) { if (!v.kod) throw v.hata; return v.kod; });
    }
    function katil(k) { bekliyor("Odaya giriliyor", "Birkaç saniye sürer."); baglan(k, "ozel"); }
    function odaCiz() {
      var k = oda.kisi, kuran = oda.ben === 0, n = k.filter(function (x) { return !x.kopuk; }).length;
      if (oda.tur === "acik") { if (ekran === "bekle" && AY.en > 2 && n > 1) metin("h2", n + " oyuncu bulundu"); return; }
      if (ekran !== "oda") pencere("oda", '<h2 id="oy-kutu-b">Oda kodu</h2><p class="kr-kod" dir="ltr" data-ceviri-yok></p><button type="button" class="kd" data-kr="paylas">' + IK.paylas + '<span>Kodu gönder</span></button><ul class="kr-l" data-ceviri-yok></ul><p class="kr-p" aria-live="polite"></p><div class="kr-ek"></div><button type="button" class="kd ikincil" data-kr="vazgec"><span>Odadan çık</span></button>');
      metin(".kr-kod", oda.kod); var l = kutu.querySelector(".kr-l"); l.textContent = ""; k.forEach(function (x, i) { var e = document.createElement("li"); e.textContent = x.ad; if (i === oda.ben) e.className = "ben"; if (x.kopuk) e.classList.add("yok"); l.appendChild(e); });
      var cok = AY.en > 2; metin(".kr-p", !cok ? "Arkadaşın katılınca oyun kendiliğinden başlar." : kuran ? (n > 1 ? "Herkes geldiyse başlat." : "En az bir arkadaşın katılmalı.") : "Odayı kuran başlatınca oyun açılır.");
      kutu.querySelector(".kr-ek").innerHTML = cok && kuran && n > 1 ? '<button type="button" class="kd" data-kr="basla">' + IK.oyna + "<span>Başlat</span></button>" : "";
    }
    function paylas() {
      var m = "KampüsCepte’de " + o.ad + " oynayalım. Oda kodu: " + oda.kod, u = "https://kampuscepte.com.tr/oyunlar/" + o.id + "/?oda=" + oda.kod;
      if (navigator.share) navigator.share({ text: m, url: u }).catch(function () {}); else navigator.clipboard.writeText(m + " " + u).then(function () { kcBildirim("Kopyalandı", "ok"); }, function () { kcBildirim("Kopyalanamadı", "uyari"); });
    }

    /* ---- bağlantı ---- kopunca aynı koltuk anahtarıyla döner; sunucu yeri 60 saniye tutar */
    function baglan(kod, tur, donus) {
      var e = donus || oku(A), b = bag = { kod: kod, tur: tur, kim: e && e.kod === kod && e.kim ? e.kim : rasgele(24), n: 0, bas: 0, girdi: false }; jeton().then(function (j) { if (bag !== b) return; b.j = j; ac(b); });
    }
    function ac(b) {
      var w, z; try { w = ws = new WebSocket(sunucu().replace(/^http/, "ws") + "/duello/" + b.kod); } catch (e) { return koptu(b); }
      b.ses = performance.now(); z = setTimeout(function () { if (w.readyState === 0) { w.onclose = null; try { w.close(); } catch (e) {} koptu(b); } }, 8000);
      w.onopen = function () { clearTimeout(z); w.send(JSON.stringify({ t: "gir", kim: b.kim, ad: oku("kc-ad") || "", jeton: b.j, cihaz: cihaz() })); };
      w.onmessage = function (e) { if (ws !== w) return; b.ses = performance.now(); var m; try { m = JSON.parse(e.data); } catch (x) { return; } if (m.t === "p") return w.send(JSON.stringify({ t: "q", n: m.n })); if (m.t === "hata") return hata(b, m.m); b.n = 0; b.bas = 0; b.girdi = true; al(m); };
      w.onclose = function () { clearTimeout(z); if (ws === w) koptu(b); };
    }
    function koptu(b) {
      ws = null; if (bag !== b) return; if (!b.girdi && b.n > 1) return hata(b, "net"); if (sonuc) { son = null; return rovansYaz("Bağlantın koptu."); }
      if (!b.bas) b.bas = performance.now(); if (performance.now() - b.bas > DONUS) return hata(b, "net"); serit("Bağlantın koptu, yeniden bağlanılıyor"); clearTimeout(b.z); b.z = setTimeout(function () { if (bag === b && !ws) ac(b); }, Math.min(3000, 400 * Math.pow(1.7, b.n++)));
    }
    function hata(b, m) {
      var maci = !!son && !sonuc, tur = b.tur; if (sonuc) { ws = null; bag = null; return rovansYaz("Rövanş süresi doldu."); } birak(); yaz(A, null); serit("");
      if (maci || b.donus) { son = null; ic.oyna(false); return pencere("bilgi", '<h2 id="oy-kutu-b">' + (m === "yeni" ? "Maç başka yerde açık" : "Maça dönülemedi") + '</h2><p class="kr-p"></p><button type="button" class="kd" data-kr="vazgec"><span>Oyun menüsü</span></button>'), metin(".kr-p", m === "yok" || m === "basladi" ? "Maç sona ermiş." : HATA[m] || HATA.net); }
      if (tur === "acik") { if (ekran !== "bekle") bekliyor("Rakip aranamadı", ""); return botOner(HATA[m] || HATA.net); } arkadas(HATA[m] || HATA.net, b.kod);
    }
    function birak() { var w = ws; ws = null; if (bag) clearTimeout(bag.z); bag = null; if (w) { w.onclose = w.onmessage = null; try { w.close(); } catch (e) {} } }
    function ayril() { clearTimeout(arama); if (ws && ws.readyState === 1) ws.send('{"t":"cik"}'); birak(); if (yerel) { yerel.kapat(); yerel = null; } clearInterval(tik); tik = 0; son = oda = sonuc = isle = null; ic.oyna(false); don.mac = null; serit(""); yaz(A, null); }
    function yolla(e) { if (yerel) yerel.hamle(0, e); else if (ws && ws.readyState === 1) ws.send(JSON.stringify(e)); }
    setInterval(function () { var b = bag; if (!b || !ws || ws.readyState !== 1) return; if (!document.hidden && performance.now() - b.ses > 12500) { var w = ws; w.onclose = null; try { w.close(); } catch (e) {} koptu(b); } else if (son && !sonuc) yaz(A, { kod: b.kod, kim: b.kim, oyun: o.id, tur: b.tur, z: Date.now() }); }, 2500);
    /* sayfadan çıkınca tarayıcı bağlantıyı bazen açık tutar; rakip hemen haber alsın diye biz kapatırız, geri gelinince yeniden bağlanılır */
    addEventListener("pagehide", function () { if (!bag || !ws) return; var w = ws; ws = null; w.onclose = w.onmessage = null; try { w.close(); } catch (e) {} });
    addEventListener("pageshow", function (e) { if (e.persisted && bag && !ws) ac(bag); });
    addEventListener("online", function () { if (bag && !ws) { clearTimeout(bag.z); ac(bag); } });
    document.addEventListener("visibilitychange", function () { if (!document.hidden && bag) { if (ws && ws.readyState === 1) yolla({ t: "esitle" }); else if (!ws) { clearTimeout(bag.z); ac(bag); } } });

    /* ---- bota karşı: hakem bu telefonda ---- */
    function bot() {
      ayril(); var ad = { sudoku: "sudoku", "kelime-avi": "kelimeler", bilgi: "sorular" }[o.id], veri = {}; if (ekran !== "bekle") bekliyor("Hazırlanıyor", "Birkaç saniye sürer.");
      (ad ? fetch("/oyunlar/veri/" + ad + ".json").then(function (r) { if (!r.ok) throw 0; return r.json(); }).then(function (j) { veri[ad] = j; }) : Promise.resolve()).then(function () {
        if (ekran !== "bekle") return; sonuc = null;
        yerel = new KC_KARSI.Mac({ oyun: o.id, sev: AY.sev.indexOf(ic.sev()) >= 0 ? ic.sev() : AY.acik, kisi: [Object.assign({ ad: "Sen" }, o.kisiEk && o.kisiEk())].concat(AY.bot ? AY.bot.map(function (a, i) { return { ad: a, bot: true, y: i * 5 + Math.floor(Math.random() * 4) }; }) : [{ ad: "Bot", bot: true }]), tohum: crypto.getRandomValues(new Int32Array(1))[0], veri: veri, simdi: function () { return Date.now(); }, sonra: function (ms, f) { return setTimeout(f, ms); }, iptal: function (n) { clearTimeout(n); },
          gonder: function (i, e) { var y = yerel, j = JSON.stringify(e); setTimeout(function () { if (!y || y === yerel) al(JSON.parse(j)); }, 0); }, bitti: function () {} }); yerel.basla();
      }).catch(function () { if (ekran === "bekle") metin(".kr-p", "Oyun dosyası inemedi. İnternete bir kez bağlanıp yeniden dene."); });
    }

    /* ---- maç ---- */
    function al(m) {
      if (m.t === "oda") { oda = m; if (sonuc) return rovansBak(); if (!son) odaCiz(); return; }
      if (m.t === "toplan") return metin(".kr-p", "Yarışma birkaç saniye içinde başlıyor.");
      if (m.t === "mac") return macKur(m);
      if (!son) return;
      if (m.t === "puan") { puan = m.p; return cubuk(); }
      if (m.t === "kop") { son.kop[m.kim] = m.v; if (m.kim !== son.ben && son.kisi.length === 2) serit(m.v ? "Rakibinin bağlantısı koptu, bekleniyor" : ""); return cubuk(); }
      if (m.t === "gitti") { son.cik[m.kim] = true; return cubuk(); }
      if (m.t === "son") return bitti(m); if (isle) isle(m);
    }
    function macKur(m) {
      kapa(); son = m; sonuc = null; puan = m.puan; ic.durum("mac"); ic.gor(true); ic.tuzak(); serit(m.kisi.length === 2 && m.kop[1 - m.ben] ? "Rakibinin bağlantısı koptu, bekleniyor" : ""); kal = performance.now() + m.kal; bitis = m.evre === "oyna";
      ic.alan.className = "oy-alan"; clearInterval(tik); tik = setInterval(saniye, 200); don.mac = null; ic.oyna(false); cub.dataset.ad = "";
      if (m.evre === "say") { ic.alt.innerHTML = ""; isle = null; ic.alan.innerHTML = '<div class="kr-say"><p></p><b data-ceviri-yok></b><p></p></div>'; var p = ic.alan.querySelectorAll("p"); p[0].textContent = m.kisi.length > 2 ? "Yarışma başlıyor" : "Sen"; if (m.kisi.length === 2) p[1].textContent = m.kisi[1 - m.ben].ad; else p[1].textContent = m.kisi.length + " kişi"; kal = performance.now() + m.say; saniye.o = 0; saniye(); return cubuk(); }
      if (bag) yaz(A, { kod: bag.kod, kim: bag.kim, oyun: o.id, tur: bag.tur, z: Date.now() });
      don.mac = { ben: m.ben, kisi: m.kisi, sev: m.sev, s: m.s, kal: m.kal, yolla: yolla, bot: !!yerel }; ic.oyna(true); isle = o.karsi(don.mac); cubuk(); saniye();
    }
    function saniye() {
      var ms = kal - performance.now(), e; if (!son) return;
      if (!bitis) { e = ic.alan.querySelector(".kr-say b"); if (!e) return; var n = Math.max(1, Math.min(3, Math.ceil((ms - 300) / 1000))); if (saniye.o !== n) { saniye.o = n; e.textContent = n; e.classList.remove("at"); void e.offsetWidth; e.classList.add("at"); K.ses("tik"); } return; }
      e = cub.querySelector(".kr-z"); if (e) { var t = K.sure(Math.ceil(ms / 1000)); if (e.textContent !== t) e.textContent = t; e.classList.toggle("az", ms < 15000); }
    }
    function puanYaz(p) { return o.karsiYaz ? o.karsiYaz(p, don.mac && don.mac.s) : K.sayi(p); }
    function cubuk() {
      if (!son) return; var k = son.kisi, iki = k.length === 2, l = iki ? [son.ben, 1 - son.ben] : k.map(function (_, i) { return i; }).sort(function (a, b) { return puan[b] - puan[a] || (a === son.ben ? -1 : 0); }); cub.className = "oy-cubuk kr-c" + (iki ? "" : " cok"); cub.textContent = "";
      l.forEach(function (i, x) { var d = document.createElement("div"), s = document.createElement("small"), b = document.createElement("b"); d.className = (i === son.ben ? "ben" : "") + (son.kop[i] || son.cik[i] ? " yok" : "") + (don.sira === i && ic.durum() === "mac" ? " sira" : ""); if (i === son.ben) s.textContent = "Sen"; else { s.setAttribute("data-ceviri-yok", ""); s.textContent = k[i].ad; } b.setAttribute("data-ceviri-yok", ""); b.textContent = puanYaz(puan[i]); d.appendChild(s); d.appendChild(b); cub.appendChild(d); if (iki && !x && SAATLI[o.id]) { var z = document.createElement("span"); z.className = "kr-z"; z.setAttribute("data-ceviri-yok", ""); cub.appendChild(z); } });
    }
    don.siraYaz = function (i) { don.sira = i; cubuk(); };
    function serit(t) { var e = document.getElementById("kr-serit"); if (!t) { if (e) e.remove(); return; } if (!e) { e = document.createElement("p"); e.id = "kr-serit"; e.setAttribute("role", "status"); ic.kok.appendChild(e); } if (e.textContent !== t) e.textContent = t; }

    /* ---- sonuç ---- */
    function bitti(m) {
      sonuc = m; puan = m.puan; don.sira = -1; cubuk(); ic.oyna(false); clearInterval(tik); yaz(A, null); serit(""); var ben = son.ben, kz = m.kazanan === ben, br = m.kazanan < 0, s = son; K.ses(kz ? "yildiz" : br ? "basari" : "kapat"); if (kz) K.titret(30);
      setTimeout(function () {
        if (sonuc !== m) return; ic.durum("mac");
        pencere("son", '<p class="oy-son-u"></p><h2 id="oy-kutu-b" class="kr-son">' + (br ? "Berabere" : kz ? "Kazandın" : s.kisi.length > 2 ? m.sira.indexOf(ben) + 1 + ". oldun" : "Kaybettin") + '</h2><ol class="kr-sl"></ol><p class="kr-p" aria-live="polite"></p><button type="button" class="kd" data-kr="tekrar">' + IK.bastan + '<span>Rövanş</span></button><button type="button" class="kd ikincil" data-kr="vazgec"><span>Oyun menüsü</span></button><a class="oy-ay" href="/oyunlar/">Oyunlara dön</a>');
        metin(".oy-son-u", m.neden === "ayrildi" ? (kz ? "Rakibin oyundan ayrıldı" : "Oyun bitti") : m.neden === "sure" ? "Süre doldu" : "Oyun bitti"); var l = kutu.querySelector("ol");
        m.sira.forEach(function (i) { var e = document.createElement("li"), a = document.createElement("span"), b = document.createElement("b"); if (i === ben) { e.className = "ben"; a.textContent = "Sen"; } else { a.setAttribute("data-ceviri-yok", ""); a.textContent = s.kisi[i].ad; } b.setAttribute("data-ceviri-yok", ""); b.textContent = puanYaz(puan[i]); e.appendChild(a); e.appendChild(b); l.appendChild(e); }); if (oda) rovansBak(); else if (!yerel && !ws) rovansYaz("Bağlantın koptu.");
      }, 900);
    }
    function rovansYaz(t) { var b = kutu.querySelector('[data-kr="tekrar"]'); if (ekran !== "son" || !b) return; b.hidden = true; metin(".kr-p", t); }
    function rovansBak() {
      if (ekran !== "son" || yerel) return; var d = oda.kisi.filter(function (x, i) { return i !== oda.ben; }), b = kutu.querySelector('[data-kr="tekrar"]'), ben = oda.kisi[oda.ben]; if (!d.length) return rovansYaz(sonuc && sonuc.neden === "ayrildi" ? "" : "Rakibin ayrıldı."); if (!oda.bitti) return;
      b.disabled = !!ben.tekrar; metin(".kr-p", ben.tekrar ? "Rövanş için karşı taraf bekleniyor." : d.some(function (x) { return x.tekrar; }) ? "Rakibin rövanş istiyor." : "");
    }

    function cikSor() { pencere("sor", '<h2 id="oy-kutu-b">Maçtan çıkmak istiyor musun?</h2><p class="kr-p">Çıkarsan maçı kaybetmiş sayılırsın.</p><button type="button" class="kd" data-kr="kal">' + IK.oyna + '<span>Oyuna dön</span></button><button type="button" class="kd ikincil" data-kr="vazgec">' + IK.cik + "<span>Maçtan çık</span></button>"); }
    ic.kok.addEventListener("click", function (e) {
      var b = e.target.closest("[data-kr]"); if (!b) return; var is = b.dataset.kr; K.ses("tik");
      if (is === "arkadas") arkadas(); else if (is === "rastgele") rastgele(); else if (is === "bot") bot(); else if (is === "vazgec") vazgec(); else if (is === "paylas") paylas(); else if (is === "kal") kapa(); else if (is === "basla") yolla({ t: "basla" });
      else if (is === "tekrar") { if (yerel) { ekran = ""; bot(); } else yolla({ t: "tekrar" }); }
      else if (is === "kur") { b.disabled = true; odaAc("ozel").then(function (k) { if (ekran === "arkadas") baglan(k, "ozel"); }).catch(function (h) { if (ekran === "arkadas") { b.disabled = false; metin(".kr-h", HATA[h] || HATA.net); } }); }
    });
    /* sayfa bir davet bağlantısıyla ya da yarım kalmış maçla açıldıysa */
    setTimeout(function () {
      var k = (/[?&]oda=([A-Z0-9]{5})\b/i.exec(location.search) || [])[1], e = oku(A); if (k) { try { history.replaceState(history.state, "", location.pathname); } catch (x) {} if (!(e && e.kod === k.toUpperCase())) return katil(k.toUpperCase()); }
      if (!e || e.oyun !== o.id || Date.now() - e.z > DONUS) return; bekliyor("Maça dönülüyor", "Bağlantın koptuğu yerden sürecek."); baglan(e.kod, e.tur, e); bag.donus = true;
    }, 0);
    return { dugmeler: dugmeler, geri: function () { if (ekran === "sor") kapa(); else if (ic.durum() === "mac" && !sonuc && son) cikSor(); else vazgec(); } };
  }
  window.KC_KARSI_EKRAN = { kur: kur };
})();
