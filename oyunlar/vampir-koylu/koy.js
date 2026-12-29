/* Vampir Köylü'nün üç sayfasının (oyuncu, hakem, tahta) ortak parçası: köy manzarası, sunucu bağlantısı, süre ve küçük yardımcılar.
   Kurallar burada yoktur: sayfa yalnızca seçimi yollar, sunucu her telefona yalnızca görmesi gerekeni gönderir (workers/kc-oyun/vampir-kural.js). */
(function () {
  "use strict";
  var G = "/gorseller/oyun/vampir/", V = "?v=1", SUNUCU = "https://kc-oyun.yunusemredemir051.workers.dev", R = document.documentElement;
  var S = function (d) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + "</svg>"; };
  var IK = { geri: S('<path d="M15 5l-7 7 7 7"/>'), ses: S('<path d="M4 10v4h3.500L12 18V6L7.500 10zM15.500 9a4 4 0 0 1 0 6M18 6.500a7.500 7.500 0 0 1 0 11"/>'), sessiz: S('<path d="M4 10v4h3.500L12 18V6L7.500 10zM16 9.500l5 5M21 9.500l-5 5"/>'), dur: S('<path d="M9 6v12M15 6v12"/>'), sur: S('<path d="M8 5.500v13l11-6.500z"/>'), ileri: S('<path d="M5 6l8 6-8 6zM18 6v12"/>'), ekle: S('<path d="M12 6v12M6 12h12"/>'), eksi: S('<path d="M6 12h12"/>'), carpi: S('<path d="M7 7l10 10M17 7L7 17"/>'), goz: S('<path d="M4 4l16 16M9.900 5.800A9.600 9.600 0 0 1 12 5.500c5.500 0 9 6.500 9 6.500a16 16 0 0 1-2.700 3.300M6.300 7.700A15.800 15.800 0 0 0 3 12s3.500 6.500 9 6.500a9 9 0 0 0 4.200-1"/>'), kilit: S('<path d="M6 11h12v8.500H6zM8.500 11V8a3.500 3.500 0 0 1 7 0v3"/>'), acik: S('<path d="M6 11h12v8.500H6zM8.500 11V8A3.500 3.500 0 0 1 15 6.500"/>'), tahta: S('<path d="M4 5h16v11H4zM9 20h6M12 16v4"/>'), bekle: S('<path d="M5 9.500a10 10 0 0 1 14 0M8 12.700a5.700 5.700 0 0 1 8 0M12 17h.010"/>'), tam: S('<path d="M5 9V5h4M15 5h4v4M19 15v4h-4M9 19H5v-4"/>') };
  var ROL = {
    vampir: ["Vampir", "Geceleri öbür vampirlerle ortak birini seçersiniz. Gündüz köylü gibi davran."],
    koylu: ["Köylü", "Gündüz vampirleri bulmaya çalış. Gece kimden şüphelendiğini işaretle."],
    doktor: ["Doktor", "Her gece bir kişiyi koru. Aynı kişiyi üst üste iki gece koruyamazsın."],
    buyucu: ["Büyücü", "Her gece merak ettiğin bir kişinin rolünü öğren."]
  };
  var HATA = { yok: "Bu kodla açık bir oda yok", basladi: "Bu oyun başlamış, yeni oyuncu alınmıyor", dolu: "Oda dolu", kilitli: "Hakem odayı kilitledi", adVar: "Bu ad odada var, başka bir ad yaz", ad: "Bu ad kullanılamıyor, başka bir ad yaz", cikarildin: "Hakem seni oyundan çıkardı", ciktin: "Oyundan çıktın", kapandi: "Hakem odayı kapattı", yeni: "Oyun başka bir sekmede açıldı", yavas: "Çok sık denedin, biraz bekle", yogun: "Şu an çok oda açık, biraz sonra dene", giris: "Oda kurmak için giriş yap", sure: "Bağlanılamadı, yeniden dene" };
  function e(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function ad(s) { return "<b data-ceviri-yok>" + e(s) + "</b>"; }
  function oku(a) { try { return JSON.parse(localStorage.getItem(a)); } catch (x) { return null; } }
  function yaz(a, v) { try { v == null ? localStorage.removeItem(a) : localStorage.setItem(a, JSON.stringify(v)); } catch (x) {} }
  function rasgele() { return Array.from(crypto.getRandomValues(new Uint8Array(20))).map(function (x) { return x.toString(16).padStart(2, "0"); }).join(""); }

  /* ---- manzara: aynı meydanın gece ve sabah çizimi üst üste durur, gün doğarken yumuşakça geçer; dik telefonda dik çizimler (gece-t, sabah-t) ---- */
  function manzara() {
    var m = document.createElement("div"); m.className = "vs"; m.setAttribute("aria-hidden", "true");
    m.innerHTML = '<div class="vs-k"><picture><source media="(max-aspect-ratio: 1/1)" srcset="' + G + "gece-t.webp" + V + '"><img class="vs-g" src="' + G + "gece.webp" + V + '" alt=""></picture><i class="vs-f"></i><i class="vs-f iki"></i><i class="vs-ay"></i><picture><source media="(max-aspect-ratio: 1/1)"><img class="vs-s" alt=""></picture><i class="vs-gn"></i><img class="vs-son" alt=""></div><i class="vs-sis"></i><i class="vs-sis iki"></i><i class="vs-p"></i>';
    document.body.insertBefore(m, document.body.firstChild); gok("gece");
    setTimeout(function () { var s = m.querySelector(".vs-s"); s.previousElementSibling.srcset = G + "sabah-t.webp" + V; s.src = G + "sabah.webp" + V; }, 1200);
  }
  function gok(g) { if (R.dataset.gok === g) return; R.dataset.gok = g; if (g === "koy" || g === "vampir") document.querySelector(".vs-son").src = G + g + ".webp" + V; if (window.KC_KOY_SES) KC_KOY_SES.gok(g); }
  function gokten(d) { return d.asama === "son" ? d.sonuc : d.asama === "safak" || d.asama === "tartisma" ? "sabah" : d.asama === "oylama" || d.asama === "karar" ? "aksam" : "gece"; }

  /* ---- bağlantı: koparsa kendiliğinden yeniden bağlanır. al(m) her iletide, hal(true|false) bağlantı değişince ---- */
  function baglan(o) {
    var ws = null, bitti = false, n = 0, zmn = 0, son = 0;
    function ac() {
      clearTimeout(zmn); if (bitti) return; var w; try { w = ws = new WebSocket((window.KC_MASA_SUNUCU || SUNUCU).replace(/^http/, "ws") + "/vampir/" + o.kod); } catch (x) { return sonra(); }
      var z = setTimeout(function () { try { w.close(); } catch (x) {} if (ws === w) { ws = null; sonra(); } }, 9000);
      w.onopen = function () { w.send(JSON.stringify(o.ilk)); };
      w.onmessage = function (x) { if (ws !== w) return; var m; try { m = JSON.parse(x.data); } catch (h) { return; } clearTimeout(z); son = Date.now(); if (m.t === "p") return w.send('{"t":"q"}'); if (m.t === "hata") { if (m.m === "sure") return; bitti = true; ws = null; try { w.close(); } catch (h) {} o.bitti(m.m); return; } if (n || !o.__v) { n = 0; o.__v = true; o.hal(true); } o.al(m); };
      w.onclose = w.onerror = function () { clearTimeout(z); if (ws !== w) return; ws = null; sonra(); };
    }
    function sonra() { if (bitti) return; n++; o.hal(false); clearTimeout(zmn); zmn = setTimeout(ac, Math.min(8000, 400 * Math.pow(1.7, n)) + Math.random() * 600); }   // 60 telefon aynı anda yüklenmesin
    /* telefon uykudan dönünce ölü bağlantı beklenmez */
    function uyan() { if (bitti || document.hidden) return; if (!ws) { n = 0; ac(); } else if (Date.now() - son > 12000) { var w = ws; ws = null; try { w.close(); } catch (x) {} ac(); } }
    document.addEventListener("visibilitychange", uyan); addEventListener("online", uyan); ac();
    return { de: function (m) { if (ws && ws.readyState === 1) { ws.send(JSON.stringify(m)); return true; } return false; }, kapat: function () { bitti = true; var w = ws; ws = null; if (w) try { w.close(); } catch (x) {} } };
  }

  /* ---- süre: sunucunun verdiği kalan süreden sayılır; telefonun saati yanlış olsa da doğrudur ---- */
  var bitis = 0, durdu = false, tikli = null;
  function sureKur(d) { durdu = !!d.dur; bitis = performance.now() + d.kalan; }
  function kalan() { return Math.max(0, durdu ? donuk : bitis - performance.now()); } var donuk = 0;
  function sure(ms) { var s = Math.ceil(ms / 1000); return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0"); }
  function sayac(f) { clearInterval(tikli); var once = ""; tikli = setInterval(function () { var k = kalan(), y = sure(k); document.querySelectorAll("[data-sure]").forEach(function (x) { if (x.textContent !== y) x.textContent = y; x.classList.toggle("az", k > 0 && k < 10500 && !durdu); }); if (y !== once) { once = y; if (f) f(Math.ceil(k / 1000), durdu); } }, 200); }
  /* ekran oyun boyunca kararmasın */
  var kilit = null; function uyanik() { if (navigator.wakeLock && !document.hidden) navigator.wakeLock.request("screen").then(function (k) { kilit = k; }).catch(function () {}); } document.addEventListener("visibilitychange", function () { if (!document.hidden && kilit) uyanik(); });

  function karekod(el, metin) { return import("/viral/karekod.js").then(function (m) { var q = m.default(0, "M"), n, d = "", x, y; q.addData(metin); q.make(); n = q.getModuleCount(); for (y = 0; y < n; y++) for (x = 0; x < n; x++) if (q.isDark(y, x)) d += "M" + x + " " + y + "h1v1h-1z"; el.innerHTML = '<svg viewBox="-3 -3 ' + (n + 6) + " " + (n + 6) + '" role="img" aria-label="Odaya katılma karekodu" shape-rendering="crispEdges"><path d="' + d + '"/></svg>'; }).catch(function () { el.hidden = true; }); }
  /* ses düğmesi: müzik ve efekt ayrı ayrı açılır */
  function sesDugme(el) {
    if (!window.KC_KOY_SES) return; el.innerHTML = '<button type="button" class="vk-ik" aria-label="Ses ayarları" aria-expanded="false"></button><div class="vk-sm" hidden><button type="button" role="switch" data-s="m"><span>Müzik ve ortam</span><i></i></button><button type="button" role="switch" data-s="e"><span>Efektler</span><i></i></button></div>';
    var b = el.firstChild, m = el.lastChild, ciz = function () { var a = KC_KOY_SES.ayar(); b.innerHTML = a.m || a.e ? IK.ses : IK.sessiz; m.querySelectorAll("[data-s]").forEach(function (x) { x.setAttribute("aria-checked", !!a[x.dataset.s]); }); };
    b.onclick = function () { m.hidden = !m.hidden; b.setAttribute("aria-expanded", !m.hidden); }; m.onclick = function (x) { var t = x.target.closest("[data-s]"); if (!t) return; var a = {}; a[t.dataset.s] = !KC_KOY_SES.ayar()[t.dataset.s]; KC_KOY_SES.ayar(a); ciz(); };
    document.addEventListener("pointerdown", function (x) { if (!el.contains(x.target)) { m.hidden = true; b.setAttribute("aria-expanded", "false"); } }); ciz(); el.yenile = ciz;
  }
  window.KC_KOY = { S: S, IK: IK, ROL: ROL, HATA: HATA, G: G, V: V, e: e, ad: ad, oku: oku, yaz: yaz, rasgele: rasgele, manzara: manzara, gok: gok, gokten: gokten, baglan: baglan, sureKur: function (d) { sureKur(d); donuk = d.kalan; }, kalan: kalan, sure: sure, sayac: sayac, uyanik: uyanik, karekod: karekod, sesDugme: sesDugme, sunucu: function () { return window.KC_MASA_SUNUCU || SUNUCU; }, kart: function (r) { return G + "kart-" + r + ".webp" + V; } };
})();
