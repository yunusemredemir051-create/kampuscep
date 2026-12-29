/* Oyunlar — herkese açık "En iyi 10" tablosu. Sunucu: workers/kc-oyun (Cloudflare). Sayfa puan göndermez; hamleleri gönderir, puanı sunucu hesaplar.
   İnternet yokken oyunlar aynen çalışır; yalnızca tablo görünmez ve o oyun tabloya yazılmaz. */
(function () {
  "use strict";
  var SUNUCU = "https://kc-oyun.yunusemredemir051.workers.dev", BEK = "kc-oyun-bekleyen", GIR = "kc-oyun-giris", OTU = "kc-oyun-oturum", bilet = {}, ist = {}, hesapSoz = null;
  var S = KC_OYUN.S, esc = function (s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
  var oku = function (a, v) { try { return JSON.parse(localStorage.getItem(a)) || v; } catch (e) { return v; } }, sakla = function (a, v) { try { v == null ? localStorage.removeItem(a) : localStorage.setItem(a, JSON.stringify(v)); } catch (e) {} };
  var cevrim = function () { return navigator.onLine !== false; };
  var avatarim = function () { try { var a = localStorage.getItem("kc-avatar") || ""; return /^img:[a-z0-9]+$/.test(a) ? a : ""; } catch (e) { return ""; } };

  /* ---- hesap ---- */
  function betik(u) { return new Promise(function (t, r) { if (window.FIREBASE_AYAR) return t(); var s = document.createElement("script"); s.src = u; s.onload = t; s.onerror = r; document.head.appendChild(s); }); }
  /* Tarayıcı, internet yokken indirilemeyen bir modülü sayfa yenilenene dek "yok" sayar. O yüzden önce dosyalara ulaşılabildiğine bakılır; ulaşılamıyorsa hiç denenmez, internet gelince hesap kendiliğinden tanınır */
  function hazirla_() { return Promise.all(["app", "app-check", "auth"].map(function (x) { return fetch("https://www.gstatic.com/firebasejs/10.12.2/firebase-" + x + ".js").then(function (r) { if (!r.ok) throw 0; return r.text(); }); })); }
  function hesap() {
    if (window.KC_TABLO_DENEME) return Promise.resolve(KC_TABLO_DENEME.hesap);
    if (!hesapSoz) hesapSoz = betik("/yunusemredemir051-create/kampuscep/onizleme-not-final-1/firebase-ayar.js").then(hazirla_).then(function () { return import("/yunusemredemir051-create/kampuscep/onizleme-not-final-1/oyunlar/hesap.js?v=7"); }).then(function (h) { sakla(GIR, h.girisli() ? 1 : 0); return h; }); hesapSoz.catch(function () { hesapSoz = null; });
    return hesapSoz;
  }
  /* Sitenin neresinden girilmiş olursa olsun (yorum, Yol Arkadaşı, oyun) aynı oturum kullanılır. Firebase'i boşuna indirmemek için önce telefonda kayıtlı bir
     Google oturumu var mı diye bakılır; misafir oturumu sayılmaz. Emin olunamazsa Firebase yüklenip ona sorulur. */
  function izli(v) { try { if (typeof v === "string") v = JSON.parse(v); } catch (e) { return ""; } return v && v.uid && !v.isAnonymous ? v.uid : ""; }
  function oturumVar() { return window.KC_TABLO_DENEME || oturumum() || oku(GIR, 0) === 1 ? Promise.resolve(true) : kayitli().then(function (u) { return !!u; }); }
  /* telefonda kayıtlı Google hesabının kimliği; yoksa "", okunamadıysa "?" */
  function kayitli() {
    try { for (var i = 0; i < localStorage.length; i++) { var k = localStorage.key(i); if (/^firebase:authUser:/.test(k) && izli(localStorage.getItem(k))) return Promise.resolve(izli(localStorage.getItem(k))); } } catch (e) {}
    return new Promise(function (t) {
      var z = setTimeout(function () { t("?"); }, 1500), son = function (v) { clearTimeout(z); t(v); }, r, yeni = false; try { r = indexedDB.open("firebaseLocalStorageDb"); } catch (e) { return son("?"); }
      r.onupgradeneeded = function () { yeni = true; r.transaction.abort(); }; r.onerror = function (e) { if (e && e.preventDefault) e.preventDefault(); son(yeni ? "" : "?"); }; r.onblocked = function () { son("?"); };   // hiç kurulmamışsa boş veritabanı bırakılmaz
      r.onsuccess = function () { var d = r.result; try { var q = d.transaction("firebaseLocalStorage", "readonly").objectStore("firebaseLocalStorage").getAll(); q.onsuccess = function () { d.close(); son((q.result || []).reduce(function (a, x) { return a || (/^firebase:authUser:/.test(x.fbase_key) ? izli(x.value) : ""); }, "")); }; q.onerror = function () { d.close(); son("?"); }; } catch (e) { d.close(); son(e && e.name === "NotFoundError" ? "" : "?"); } };
    });
  }
  /* Oyun sunucusunun verdiği 90 günlük oturum: Google girişi bir kez doğrulanınca alınır, sonraki açılışlarda Firebase hiç yüklenmeden kullanılır.
     Hangi hesaba ait olduğu (u) yanında durur; sitede başka hesaba geçilmişse bırakılır, yenisi alınır. */
  function oturumum() { var o = oku(OTU, null); return o && /^kco_[0-9a-f]{64}$/.test(o.j || "") && o.u ? o : null; }
  function jeton(zorla) {
    var o = window.KC_TABLO_DENEME ? null : oturumum();
    if (o) return kayitli().then(function (u) { if (!u || u === "?" || u === o.u) return o.j; sakla(OTU, null); return jetonAl(); });
    return zorla ? jetonAl() : oturumVar().then(function (v) { return v ? jetonAl() : ""; });
  }
  function jetonAl() { return hesap().then(function (h) { return h.jeton().then(function (j) { if (j && h.kim) oturumAl(j, h.kim()); return j; }); }).catch(function () { return ""; }); }
  function oturumAl(j, u) { if (oturumAl.is || !u || window.KC_TABLO_DENEME) return; oturumAl.is = true; iste("/oturum", {}, j).then(function (v) { if (v && v.j && oku(GIR, 0) === 1) sakla(OTU, { j: v.j, u: u }); }).catch(function () {}).finally(function () { oturumAl.is = false; }); }
  /* sunucu bu oturumu artık tanımıyor (90 gün kullanılmadı, hesap silindi): bırakılır, bir sonraki istek Firebase'e sorar */
  function oturumBitti(j) { var o = oturumum(); if (o && o.j === j) sakla(OTU, null); }
  /* yönetici yetkisi oyun oturumunda yoktur: tabloda, telefonda Google oturumu varsa onun jetonu kullanılır */
  function jetonTam() { return window.KC_TABLO_DENEME ? jeton() : kayitli().then(function (u) { return u ? jetonAl().then(function (j) { return j || jeton(); }) : jeton(); }); }

  function iste(yol, g, j) {
    if (window.KC_TABLO_DENEME) return KC_TABLO_DENEME.iste(yol, g, j);
    return istek(yol, g, j).catch(function (e) { if (e.kod !== "oturumBitti") throw e; oturumBitti(j); return jeton().then(function (y) { if (!y || y === j) throw { kod: "giris" }; return istek(yol, g, y); }); });
  }
  function istek(yol, g, j) {
    var k = window.AbortController ? new AbortController() : null, z = setTimeout(function () { if (k) k.abort(); }, 12000), b = {}; if (j) b.Authorization = "Bearer " + j; if (g) b["Content-Type"] = "application/json";
    return fetch((window.KC_MASA_SUNUCU || SUNUCU) + yol, { method: g ? "POST" : "GET", headers: b, body: g ? JSON.stringify(g) : undefined, signal: k && k.signal }).then(function (r) { return r.json().then(function (v) { if (!r.ok) throw { kod: v.hata || "sunucu" }; return v; }); })
      .catch(function (e) { throw e && e.kod ? e : { kod: "baglanti" }; }).finally(function () { clearTimeout(z); });
  }

  /* ---- bilet: oyunun tohumu. Oyun sayfası açılınca bir tane hazır beklenir ---- */
  function hazirla(id) { if (bilet[id] || ist[id] || !cevrim()) return; ist[id] = iste("/basla", { oyun: id }).then(function (v) { bilet[id] = v.bilet; }).catch(function () {}).finally(function () { ist[id] = null; }); }
  function al(id) {
    var b = bilet[id]; bilet[id] = null; if (!b || !cevrim()) { hazirla(id); return null; }
    var o = { b: b.id, t: b.tohum }; iste("/basla", { oyun: id, bilet: b.id }).then(function (v) { bilet[id] = v.bilet; }).catch(function () { o.b = null; }); return o;
  }

  /* ---- profil fotoğrafı: dokununca büyür, uygunsuzsa bildirilir ---- */
  function fotoAdres(id) { return (window.KC_MASA_SUNUCU || SUNUCU) + "/foto/" + id; }
  function cihaz() { try { var a = localStorage.getItem("kc-oyun-cihaz") || ""; if (!/^[a-z0-9-]{40,80}$/.test(a)) { a = Array.from(crypto.getRandomValues(new Uint8Array(30))).map(function (x) { return x.toString(16).padStart(2, "0"); }).join(""); localStorage.setItem("kc-oyun-cihaz", a); } return a; } catch (e) { return ""; } }
  function fotoBildir(id) { return jeton().then(function (j) { return iste("/fotosikayet", { foto: id, cihaz: cihaz() }, j); }).then(function () { kcBildirim("Fotoğraf yöneticiye bildirildi", "ok"); }, function (e) { kcBildirim(e.kod === "kendin" ? "Bu senin fotoğrafın" : "Bildirilemedi, sonra yeniden dene", "uyari"); }); }
  function fotoAc(id, ad) {
    var d = document.createElement("div"), once = document.activeElement; d.className = "tb-foto"; d.setAttribute("role", "dialog"); d.setAttribute("aria-modal", "true"); d.setAttribute("aria-label", ad); d.innerHTML = '<div><img src="' + fotoAdres(id) + '" alt="" width="256" height="256"><b data-ceviri-yok>' + esc(ad) + '</b><button type="button" class="kd ikincil" data-b><span>Uygunsuz fotoğrafı bildir</span></button><button type="button" class="kd"><span>Kapat</span></button></div>';
    var kapat = function () { d.remove(); removeEventListener("keydown", tus, true); if (once && once.focus) once.focus(); }, tus = function (e) { if (e.key === "Escape") { e.stopPropagation(); kapat(); } }; addEventListener("keydown", tus, true); d.onclick = function (e) { e.stopPropagation(); var b = e.target.closest("button"); if (b && "b" in b.dataset) fotoBildir(id); if (b || e.target === d) kapat(); }; (document.getElementById("yk") || document.body).appendChild(d); d.querySelector(".kd:not(.ikincil)").focus();
  }
  document.addEventListener("click", function (e) { var b = e.target.closest && e.target.closest("[data-foto]"); if (b) { e.stopPropagation(); fotoAc(b.dataset.foto, b.dataset.ad); } }, true);

  /* ---- tablo görünümü ---- */
  function avatar(x) { var f = /^foto:([0-9a-f]{24})$/.exec(x.av || ""); if (f) return '<button type="button" class="tb-av" data-foto="' + f[1] + '" data-ad="' + esc(x.ad) + '" aria-label="Fotoğrafı aç"><img src="' + fotoAdres(f[1]) + '" alt="" width="256" height="256" loading="lazy" onerror="this.remove()"></button>'; return /^img:[a-z0-9]+$/.test(x.av || "") ? '<span class="tb-av"><img src="/yunusemredemir051-create/kampuscep/onizleme-not-final-1/gorseller/avatar/' + x.av.slice(4) + '.webp" alt="" width="96" height="96" loading="lazy" onerror="this.remove()"></span>' : '<span class="tb-av harf" style="--h:' + (Array.from(x.ad).reduce(function (a, c) { return a * 31 + c.codePointAt(0) | 0; }, 7) >>> 0) % 360 + '">' + esc(Array.from(x.ad)[0].toLocaleUpperCase("tr-TR")) + "</span>"; }
  function sevAdi(o, s) { var x = (o.seviyeler || []).filter(function (y) { return y[0] === s; })[0]; return x ? '<small data-baglam="oyun">' + esc(x[1]) + "</small>" : ""; }
  var TAC = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 8l4.5 3.5L12 5l4.5 6.5L21 8l-1.7 10.5H4.7z" fill="currentColor"/></svg>';
  function cizTablo(o, v) {
    var l = v.ilk, k = function (i) { var x = l[i]; return x ? '<li class="p' + (i + 1) + (x.ben ? " ben" : "") + '">' + (i ? "" : TAC) + avatar(x) + '<i class="tb-n">' + (i + 1) + '</i><b data-ceviri-yok>' + esc(x.ad) + '</b><strong data-ceviri-yok>' + o.yaz(x.puan) + "</strong>" + sevAdi(o, x.sev) + "</li>" : '<li class="p' + (i + 1) + ' bos"><span class="tb-av harf">?</span><i class="tb-n">' + (i + 1) + "</i><b>Yer boş</b></li>"; };
    if (!l.length) return '<div class="tb-ilk"><b>İlk sırayı sen al</b><p>Bu oyunda henüz kimse tabloda değil.</p></div>';
    return '<ol class="tb-kursu">' + k(1) + k(0) + k(2) + "</ol>" + (l.length > 3 ? '<ol class="tb-l" start="4">' + l.slice(3).map(function (x) { return "<li" + (x.ben ? ' class="ben"' : "") + '><i class="tb-n">' + x.sira + "</i>" + avatar(x) + "<span><b data-ceviri-yok>" + esc(x.ad) + "</b>" + sevAdi(o, x.sev) + "</span><strong data-ceviri-yok>" + o.yaz(x.puan) + "</strong></li>"; }).join("") + "</ol>" : "");
  }
  function kalanYazi(o, n) { return n == null ? "" : "<span>İlk 10’a " + (o.ters ? n + " ms kaldı" : KC_OYUN.sayi(n) + " puan kaldı") + "</span>"; }
  /* oyun altını: yalnızca Yalancılar Kahvesi'nde kazanılır ve orada harcanır */
  function altin(v) { return v.ben && v.ben.altin > 0 ? '<p class="tb-altin"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="#f6b52c"/><circle cx="12" cy="12" r="7.4" fill="none" stroke="#a8670c" stroke-width="1.6"/></svg><span>Altının</span><b data-ceviri-yok>' + v.ben.altin + "</b></p>" : ""; }
  function benim(o, v, uyeMi) { return benimSira(o, v, uyeMi) + altin(v); }
  function benimSira(o, v, uyeMi) {
    var b = v.ben; if (!b) return uyeMi ? '<p class="tb-ben yok"><span>Hesabına şu an ulaşılamıyor, sıran bağlantı düzelince görünecek</span></p>' : '<button type="button" class="kd ikincil tb-gir" data-tb="giris"><span>Tabloya girmek için giriş yap</span></button>';
    if (!b.sira) return '<p class="tb-ben yok"><span>Bu oyunda henüz tabloda değilsin</span></p>';
    return '<div class="tb-ben"><span class="tb-sira"><small>Sıran</small><b data-ceviri-yok>' + b.sira + "</b></span><span><small>Puanın</small><b data-ceviri-yok>" + o.yaz(b.puan) + "</b></span>" + (b.sira > 10 ? '<em>' + kalanYazi(o, b.kalan) + "</em>" : b.sira === 1 ? "<em>Zirvedesin</em>" : "<em>İlk 10’dasın</em>") + "</div>";
  }
  function tablo(el, o) {
    el.innerHTML = '<h2 class="og-b">En iyi 10</h2><div class="tb-ic"><div class="tb-bek" aria-hidden="true"><i></i><i></i><i></i></div></div>'; var ic = el.querySelector(".tb-ic"), sayac = el.__s = (el.__s || 0) + 1, son = {};
    var yok = function (m, d) { if (el.__s === sayac) ic.innerHTML = '<p class="tb-yok"><span>' + m + "</span>" + (d ? '<button type="button" data-tb="yenile">Yeniden dene</button>' : "") + "</p>"; };
    function getir() {
      if (!cevrim()) return yok("Tablo internet gelince görünür.");
      Promise.all([(o.yonet ? jetonTam : jeton)(), oturumVar()]).then(function (c) { var j = c[0]; el.__uye = c[1]; return (j ? bekleyenler(j) : Promise.resolve()).then(function () { return iste("/tablo?oyun=" + o.id, null, j).then(function (v) {
        if (el.__s !== sayac) return; son = v; if (v.ben && v.ben.ad && avatarim() && avatarim() !== v.ben.av) iste("/ad", { ad: v.ben.ad, av: avatarim() }, j).catch(function () {});
        ic.innerHTML = cizTablo(o, v) + benim(o, v, !j && el.__uye) + (o.yonet && v.ben && v.ben.ad ? '<button type="button" class="tb-sil" data-tb="sil">Adımı ve puanlarımı tablodan sil</button>' : "") + (o.yonet && v.yonetici ? '<button type="button" class="tb-sil" data-tb="cikar">Yönetici: birini tablodan çıkar</button><button type="button" class="tb-sil" data-tb="sikayet">Yönetici: şikâyetler</button><button type="button" class="tb-sil" data-tb="hatalar">Yönetici: oyun hataları</button>' : ""); }); }); })
        .catch(function () { yok("Tabloya şu an ulaşılamıyor.", true); });
    }
    el.onclick = function (e) {
      var b = e.target.closest("[data-tb]"); if (!b) return; var is = b.dataset.tb;
      if (is === "yenile") getir();
      else if (is === "giris") { b.disabled = true; girisYap().then(function (ok) { b.disabled = false; if (ok) getir(); }); }
      else if (is === "sil") { if (b.dataset.emin) jeton().then(function (j) { return iste("/sil", {}, j); }).then(function () { kcBildirim("Tablodan silindin", "ok"); getir(); }).catch(function () { kcBildirim("Tabloya şu an ulaşılamıyor.", "hata"); }); else { b.dataset.emin = 1; b.classList.add("emin"); b.textContent = "Emin misin? Silmek için yeniden dokun"; } }
      else if (is === "sikayet") { var sk = document.createElement("div"); sk.className = "tb-sk"; sk.setAttribute("data-ceviri-yok", ""); b.replaceWith(sk); var AD = { kufur: "Küfür ve hakaret", taciz: "Taciz ya da tehdit", spam: "Rahatsız edici mesaj", hile: "Hile", foto: "Uygunsuz fotoğraf", diger: "Başka bir neden" }, yaz = function (sil) { jetonTam().then(function (j) { return iste("/sikayetler", sil ? { sil: sil } : {}, j); }).then(function (c) { sk.textContent = c.l.length ? "" : "Şikâyet yok"; c.l.forEach(function (s) { var d = document.createElement("article"), h = document.createElement("b"), p = document.createElement("small"), k = document.createElement("button"); h.textContent = s.kimAd + ": " + (AD[s.neden] || s.neden); p.textContent = "Şikâyet eden: " + s.edenAd + ", " + new Date(s.zaman).toLocaleString("tr-TR") + ", masa " + s.masa; d.append(h, p); if (/^[0-9a-f]{24}$/.test(s.foto || "")) { var fr = document.createElement("img"), fk = document.createElement("button"); fr.src = fotoAdres(s.foto); fr.alt = ""; fr.width = fr.height = 128; fr.onerror = function () { fr.remove(); fk.remove(); }; fk.type = "button"; fk.className = "tb-sil"; fk.textContent = "Fotoğrafı kaldır"; fk.onclick = function () { jetonTam().then(function (j) { return iste("/fotokaldir", { foto: s.foto }, j); }).then(function () { kcBildirim("Fotoğraf kaldırıldı", "ok"); yaz(s.id); }, function () { kcBildirim("Kaldırılamadı", "uyari"); }); }; d.append(fr, fk); } (s.mesajlar || []).forEach(function (m) { var q = document.createElement("p"); q.textContent = m.ad + ": " + m.m; d.append(q); }); k.type = "button"; k.className = "tb-sil"; k.textContent = "Kaydı sil"; k.onclick = function () { yaz(s.id); }; d.append(k); sk.append(d); }); }, function () { kcBildirim("Şikâyetler alınamadı", "uyari"); }); }; yaz(); }
      else if (is === "hatalar") { var hk = document.createElement("div"); hk.className = "tb-sk"; hk.setAttribute("data-ceviri-yok", ""); b.replaceWith(hk); var hy = function (sil) { jetonTam().then(function (j) { return iste("/hatalar", sil ? { sil: true } : {}, j); }).then(function (c) { hk.textContent = c.l.length ? "" : "Hata kaydı yok"; c.l.forEach(function (x) { var d = document.createElement("article"), h = document.createElement("b"), p = document.createElement("small"), q = document.createElement("p"); h.textContent = x.n + " kez · " + x.yer; p.textContent = x.cihaz + " · sürüm " + (x.surum || "-") + " · son " + new Date(x.son).toLocaleString("tr-TR"); q.textContent = x.m; d.append(h, p, q); hk.append(d); }); if (c.l.length) { var t = document.createElement("button"); t.type = "button"; t.className = "tb-sil"; t.textContent = "Kayıtları temizle"; t.onclick = function () { hy(true); }; hk.append(t); } }, function () { hk.textContent = "Şu an ulaşılamıyor"; }); }; hy(); }
      else if (is === "cikar") { var f = document.createElement("form"); f.className = "tb-form"; f.innerHTML = '<input class="ka-g" aria-label="Oyuncu adı" placeholder="Oyuncu adı" maxlength="24"><button class="kd"><span>Çıkar</span></button>'; b.replaceWith(f); f.onsubmit = function (x) { x.preventDefault(); jetonTam().then(function (j) { return iste("/cikar", { ad: f.firstChild.value }, j); }).then(getir, function () { kcBildirim("Bu adda oyuncu yok", "uyari"); }); }; }
    };
    if (oku(GIR, 0) !== 1 && !oturumum() && !window.KC_TABLO_DENEME) setTimeout(function () { if (el.isConnected && cevrim()) hesap().catch(function () {}); }, 2500);   // düğmeye basınca pencere gecikmesin (tarayıcı engellemesin)
    getir();
  }
  function cikisYap() { return hesap().then(function (h) { return h.cikis(); }).then(function () { sakla(GIR, 0); sakla(OTU, null); try { dispatchEvent(new Event("kc-oyun-giris")); } catch (e) {} return true; }, function () { kcBildirim("Çıkış yapılamadı, yeniden dene.", "hata"); return false; }); }
  function girisYap() {
    return hesap().then(function (h) { return h.giris(); }).then(function (s) { if (s === true) { sakla(GIR, 1); try { dispatchEvent(new Event("kc-oyun-giris")); } catch (e) {} return true; } if (s === "tarayici") kcBildirim("Bu tarayıcı Google girişine izin vermiyor. Sayfayı Chrome veya Safari'de aç.", "uyari"); else if (s) kcBildirim("Giriş yapılamadı, yeniden dene.", "hata"); return false; }, function () { kcBildirim("Giriş yapılamadı, yeniden dene.", "hata"); return false; });
  }

  /* ---- sonuç: gönderilemeyen skor (giriş yok, bağlantı koptu) saklanır, ilk fırsatta gönderilir ---- */
  function beklet(o) { var b = oku(BEK, {}), e = b[o.id]; if (!e || (o.ters ? o.puan <= e.puan : o.puan >= e.puan)) { b[o.id] = { sev: o.sev, puan: o.puan, bilet: o.oturum.b, kayit: o.kayit, z: Date.now() }; sakla(BEK, b); } }
  function bekleme(id, bl) { var b = oku(BEK, {}); if (b[id] && (!bl || b[id].bilet === bl)) { delete b[id]; sakla(BEK, Object.keys(b).length ? b : null); } }
  function bekleyenler(j) {
    var b = oku(BEK, {}), is = Object.keys(b); if (!is.length || bekleyenler.is) return Promise.resolve(); bekleyenler.is = true;
    return is.reduce(function (s, id) { var x = b[id]; if (!x || Date.now() - x.z > 25 * 864e5) { bekleme(id); return s; } return s.then(function () { return iste("/bitir", { oyun: id, sev: x.sev, bilet: x.bilet, kayit: x.kayit }, j).then(function () { bekleme(id, x.bilet); }, function (e) { if (!/baglanti|adYok|giris|sunucu|yavas|anahtar/.test(e.kod)) bekleme(id, x.bilet); }); }); }, Promise.resolve()).finally(function () { bekleyenler.is = false; });
  }
  function sonuc(el, o) {
    var ac = function (h, c) { el.hidden = false; el.className = "ts" + (c ? " " + c : ""); el.innerHTML = h; };
    if (!o.kayit || !o.ters && !(o.puan > 0)) return;
    if (!o.oturum || !o.oturum.b) return ac('<p class="ts-not"><span>' + (cevrim() ? "Bu oyun bağlantı kurulmadan başladı, tabloya yazılmadı." : "İnternet yok. Puanın yalnızca bu cihazda duruyor.") + "</span></p>");
    beklet(o); if (!cevrim()) return ac('<p class="ts-not"><span>İnternet gelince puanın tabloya gönderilecek.</span></p>');
    ac('<div class="ts-bek" aria-label="Sıran hesaplanıyor"><i></i></div>');
    jeton(true).then(function (j) { if (!el.isConnected) return; j ? gonder(j) : misafir(); });
    function misafir() {
      ac('<button type="button" class="kd ts-gir">' + S('<path d="M7 4h10v5a5 5 0 0 1-10 0zM7 6H4v1.500A3 3 0 0 0 7 10.500M17 6h3v1.500a3 3 0 0 1-3 3M12 14v4M8.500 20h7"/>') + "<span>Skorunu kaydetmek için giriş yap</span></button>"); var b = el.firstChild;
      b.onclick = function () { b.disabled = true; girisYap().then(function (ok) { b.disabled = false; if (ok) jeton(true).then(gonder); }); };
    }
    function gonder(j) {
      ac('<div class="ts-bek" aria-label="Sıran hesaplanıyor"><i></i></div>');
      iste("/bitir", { oyun: o.id, sev: o.sev, bilet: o.oturum.b, kayit: o.kayit }, j).then(function (v) { bekleme(o.id, o.oturum.b); goster(v); }, function (e) {
        if (e.kod === "adYok") return adForm(j); if (e.kod === "giris") return misafir();
        if (/baglanti|sunucu|yavas|anahtar/.test(e.kod)) { ac('<p class="ts-not"><span>Puanın gönderilemedi, sonra yeniden denenecek.</span><button type="button">Yeniden dene</button></p>'); el.querySelector("button").onclick = function () { gonder(j); }; return; }
        bekleme(o.id, o.oturum.b); ac('<p class="ts-not"><span>' + (e.kod === "yasak" ? "Bu hesap tabloya yazamıyor." : "Bu oyun doğrulanamadı, tabloya yazılmadı.") + "</span></p>");
      });
    }
    function adForm(j) {
      var a = ""; try { a = localStorage.getItem("kc-ad") || ""; } catch (e) {}
      ac('<form class="tb-form"><label for="ts-ad">Tabloda görünecek adını yaz</label><div><input id="ts-ad" class="ka-g" maxlength="24" autocomplete="nickname" enterkeyhint="done" value="' + esc(a) + '" data-ceviri-yok><button class="kd"><span>Kaydet</span></button></div><p class="ts-hata" role="alert"></p></form>');
      var f = el.firstChild, i = f.querySelector("input"), b = f.querySelector("button"); f.scrollIntoView({ block: "nearest" });
      f.onsubmit = function (e) { e.preventDefault(); b.disabled = true; iste("/ad", { ad: i.value, av: avatarim() }, j).then(function () { gonder(j); }, function (e) { b.disabled = false; f.querySelector(".ts-hata").textContent = { ad: "2–24 karakter, uygun bir ad yaz.", alinmis: "Bu ad alınmış, başka bir ad dene." }[e.kod] || "Tabloya şu an ulaşılamıyor."; }); };
    }
    function goster(v) {
      var ust = v.girdi ? (v.sira === 1 ? "Zirve senin!" : "İlk 10’dasın!") : v.yeni ? "Sıran yükseldi" : "Tablodaki yerin"; if (v.yeni && v.onceki && v.sira >= v.onceki) ust = "Puanın yükseldi"; if (v.yeni && !v.onceki && !v.girdi) ust = "Tabloya girdin";
      var cev = v.ilk.filter(function (x) { return v.sira && Math.abs(x.sira - v.sira) <= 1; });
      ac('<div class="ts-u"><span class="tb-sira"><small>Sıran</small><b data-ceviri-yok>' + v.sira + "</b></span><div><b>" + ust + "</b>" + (v.sira > 10 ? kalanYazi(o, v.kalan) : v.yeni && v.onceki > v.sira ? "<span>" + (v.onceki - v.sira) + " basamak çıktın</span>" : v.sira > 1 && cev[0] && !cev[0].ben ? "<span>Öndekine " + (o.ters ? v.enIyi - cev[0].puan + 1 + " ms kaldı" : KC_OYUN.sayi(cev[0].puan - v.enIyi + 1) + " puan kaldı") + "</span>" : "") + "</div></div>" +
        (v.sira <= 10 ? '<ol class="tb-l">' + cev.map(function (x) { return "<li" + (x.ben ? ' class="ben"' : "") + '><i class="tb-n">' + x.sira + "</i>" + avatar(x) + "<span><b data-ceviri-yok>" + esc(x.ad) + "</b></span><strong data-ceviri-yok>" + o.yaz(x.puan) + "</strong></li>"; }).join("") + "</ol>" : ""), v.girdi ? "kutla" : "");
      if (v.girdi) { kutla(); KC_OYUN.ses("yildiz"); KC_OYUN.titret(40); }
    }
  }
  /* ilk 10'a girince kısa bir konfeti; hareket azaltma açıksa çizilmez */
  function kutla() {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return; var c = document.createElement("canvas"), x = c.getContext("2d"), g = innerWidth, y = innerHeight, d = Math.min(2, devicePixelRatio || 1), R = ["#ffb21e", "#3f6bff", "#12a37a", "#e0457b", "#8a4bf0"], P = [], t0 = performance.now(), once = t0;
    c.className = "tb-konfeti"; c.width = g * d; c.height = y * d; x.scale(d, d); document.body.appendChild(c);
    for (var i = 0; i < 90; i++) { var s = i % 2 ? 1 : -1, a = -Math.PI / 2 - s * (0.15 + Math.random() * 0.55), h = 520 + Math.random() * 620; P.push({ x: s > 0 ? g + 8 : -8, y: y * 0.62, vx: Math.cos(a) * h * (s > 0 ? 1 : 1), vy: Math.sin(a) * h, r: Math.random() * 6, w: (Math.random() - 0.5) * 12, e: 6 + Math.random() * 6, k: R[i % 5] }); }
    requestAnimationFrame(function f(z) { var dt = Math.min(0.04, (z - once) / 1000), t = (z - t0) / 1000; once = z; x.clearRect(0, 0, g, y); P.forEach(function (p) { p.vy += 1150 * dt; p.vx *= 1 - 0.9 * dt; p.vy *= 1 - 0.5 * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.r += p.w * dt; x.save(); x.globalAlpha = Math.max(0, Math.min(1, (2.6 - t) * 2)); x.translate(p.x, p.y); x.rotate(p.r); x.scale(1, Math.cos(p.r * 1.7)); x.fillStyle = p.k; x.fillRect(-p.e / 2, -p.e / 3, p.e, p.e / 1.5); x.restore(); }); if (t < 2.6) requestAnimationFrame(f); else c.remove(); });
  }
  window.KC_TABLO = { hazirla: hazirla, al: al, tablo: tablo, sonuc: sonuc, jeton: jeton, oturumVar: oturumVar, oturumBitti: oturumBitti, giris: girisYap, cikis: cikisYap, fotoAc: fotoAc, fotoBildir: fotoBildir };
})();
