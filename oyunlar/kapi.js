/* Oyunların tek giriş kapısı: oyunlar Google hesabıyla açılır. Giriş yalnızca Oyunlar menüsünde, bir kez istenir; oyunların kendisi sormaz.
   Daha önce sitenin herhangi bir yerinde (yorum, Yol Arkadaşı, oyun) giriş yapmış olan kapıyı hiç görmez, internetsizken de içeri girer.
   Girişsiz biri doğrudan bir oyunun ya da odanın bağlantısını açarsa menüye gelir, girince o oyuna döner (?don=).
   Bu dosya yalnızca ekrandır: tablo, altın ve elmas için girişi sunucu ayrıca denetler (workers/kc-oyun). */
(function () {
  "use strict";
  if (window.KC_OYUN_ACIK === false) return;
  var R = document.documentElement, MENU = /\/oyunlar\/(index\.html)?$/.test(location.pathname), DON = /^\/oyunlar\/[a-z0-9-]+\/(?:[a-z0-9-]+\/)?(\?[A-Za-z0-9=&_.-]*)?$/, YER = location.pathname, ARA = location.search;   // adres baştan okunur: oyun davet kodunu (?oda=) adresten siler, girişten sonra odaya dönülemezdi
  function oku(a) { try { return JSON.parse(localStorage.getItem(a)); } catch (e) { return null; } }
  /* kayıttaki Google hesabının kimliği; misafir oturumu sayılmaz */
  function izli(v) { try { if (typeof v === "string") v = JSON.parse(v); } catch (e) { return ""; } return v && v.uid && !v.isAnonymous ? v.uid : ""; }
  /* telefonda kayıtlı Google hesabının kimliği; yoksa "", okunamadıysa "?" */
  function kayitli() {
    try { for (var i = 0; i < localStorage.length; i++) { var k = localStorage.key(i); if (/^firebase:authUser:/.test(k) && izli(localStorage.getItem(k))) return Promise.resolve(izli(localStorage.getItem(k))); } } catch (e) {}
    return new Promise(function (t) {
      var z = setTimeout(function () { t("?"); }, 1500), son = function (v) { clearTimeout(z); t(v); }, r, yeni = false; try { r = indexedDB.open("firebaseLocalStorageDb"); } catch (e) { return son("?"); }
      r.onupgradeneeded = function () { yeni = true; r.transaction.abort(); }; r.onerror = function (e) { if (e && e.preventDefault) e.preventDefault(); son(yeni ? "" : "?"); }; r.onblocked = function () { son("?"); };   // hiç kurulmamışsa boş veritabanı bırakılmaz
      r.onsuccess = function () { var d = r.result; try { var q = d.transaction("firebaseLocalStorage", "readonly").objectStore("firebaseLocalStorage").getAll(); q.onsuccess = function () { d.close(); son((q.result || []).reduce(function (a, x) { return a || (/^firebase:authUser:/.test(x.fbase_key) ? izli(x.value) : ""); }, "")); }; q.onerror = function () { d.close(); son("?"); }; } catch (e) { d.close(); son(e && e.name === "NotFoundError" ? "" : "?"); } };
    });
  }
  function hemen() { var o = oku("kc-oyun-oturum"); return !!window.KC_TABLO_DENEME || !!(o && o.j && o.u) || oku("kc-oyun-giris") === 1; }
  function donus() { var d = ""; try { d = new URLSearchParams(location.search).get("don") || ""; } catch (e) {} return DON.test(d) ? d : ""; }

  /* içeri: kapı kalkar; bir oyundan gelindiyse menü geçmişte bırakılıp o oyuna dönülür (geri tuşu menüye çıkar) */
  function iceri() {
    R.classList.remove("kapi-bak"); var k = document.querySelector(".kapi"), m = document.querySelector("main"); if (k) k.remove(); if (m) m.inert = false; R.classList.remove("kapi-var");
    if (MENU) { var d = donus(); if (d) { try { history.replaceState(null, "", "/oyunlar/"); } catch (e) {} location.href = d; } }
  }
  function disari() { if (!MENU) { location.replace("/oyunlar/?don=" + encodeURIComponent(YER.replace(/index\.html$/, "") + (DON.test("/oyunlar/a/" + ARA) ? ARA : ""))); return; } if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", goster); else goster(); }
  var OK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>';
  var G = '<svg viewBox="0 0 48 48" aria-hidden="true"><path fill="#EA4335" d="M24 9.500c3.540 0 6.710 1.220 9.210 3.600l6.850-6.850C35.900 2.380 30.470 0 24 0 14.620 0 6.510 5.380 2.560 13.220l7.980 6.190C12.430 13.720 17.740 9.500 24 9.500z"/><path fill="#4285F4" d="M46.980 24.550c0-1.570-.15-3.090-.38-4.550H24v9.020h12.940c-.58 2.960-2.260 5.480-4.780 7.180l7.730 6c4.510-4.180 7.090-10.360 7.090-17.650z"/><path fill="#FBBC05" d="M10.530 28.590c-.48-1.450-.76-2.990-.76-4.590s.27-3.140.76-4.590l-7.980-6.190C.92 16.460 0 20.120 0 24c0 3.880.92 7.540 2.560 10.780l7.970-6.190z"/><path fill="#34A853" d="M24 48c6.480 0 11.930-2.130 15.890-5.810l-7.730-6c-2.150 1.450-4.920 2.300-8.160 2.300-6.260 0-11.570-4.220-13.470-9.910l-7.980 6.190C6.510 42.620 14.620 48 24 48z"/></svg>';
  function goster() {
    R.classList.remove("kapi-bak"); if (document.querySelector(".kapi")) return; R.classList.add("kapi-var"); var m = document.querySelector("main"), k = document.createElement("section"), hedef = donus().split("/")[2] || "", yan = ["2048", "yalancilar-kahvesi", "elmas-yilan"]; if (m) m.inert = true;
    if (hedef && document.querySelector('[data-o="' + hedef + '"]')) yan = [yan[0] === hedef ? "yalancilar-kahvesi" : "2048", hedef, hedef === "elmas-yilan" ? "hafiza" : "elmas-yilan"]; k.className = "kapi"; k.setAttribute("aria-labelledby", "kapi-b");
    k.innerHTML = '<a class="oy-ik" href="/" aria-label="Geri">' + OK + '</a><div class="kapi-k" aria-hidden="true">' + yan.map(function (x) { var g = document.querySelector('[data-o="' + x + '"] img'); return '<img src="' + (g ? g.getAttribute("src") : "/gorseller/oyun/k/" + x + ".webp?v=1") + '" alt="" width="520" height="780">'; }).join("") + '</div><div class="kapi-y"><h1 id="kapi-b">Oynamak için giriş yap</h1><p>Bir kez girmen yeterli, bütün oyunlar açılır. Rekorların, elmasların ve altının hesabında durur.</p><button type="button" class="kapi-g">' + G + '<span>Google ile giriş yap</span></button><p class="kapi-n" role="status"></p><a class="kapi-v" href="/oyunlar/vampir-koylu/"><b>Vampir Köylü’ye kodla katıl</b><small>Oyuncular giriş yapmaz, yalnızca odayı kuran yapar</small></a></div>';
    document.body.appendChild(k); var b = k.querySelector("button"), n = k.querySelector(".kapi-n"), ag = function () { var y = navigator.onLine === false; b.disabled = y; n.textContent = y ? "Giriş için internete bağlan" : ""; }; ag(); addEventListener("online", ag); addEventListener("offline", ag);
    b.onclick = function () { b.disabled = true; n.textContent = "Google penceresi açılıyor"; KC_TABLO.giris().then(function (ok) { ag(); if (ok) iceri(); }); };
    /* hesap arkadan hazırlanır: düğmeye basınca pencere gecikmez; telefonda okunamayan ama açık olan oturum da burada tanınır */
    addEventListener("load", isit); if (document.readyState === "complete") isit();
  }
  function isit() { if (window.KC_TABLO && navigator.onLine !== false) KC_TABLO.hesap().then(function (h) { if (h && h.girisli && h.girisli()) iceri(); }, function () {}); }
  function bak() { if (hemen()) return iceri(); R.classList.add("kapi-bak"); kayitli().then(function (u) { if (u && u !== "?" || hemen()) iceri(); else disari(); }); }
  window.KC_KAPI = { kayitli: kayitli };
  addEventListener("kc-oyun-giris", bak); bak();
})();
