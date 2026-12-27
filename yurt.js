/* Yurt sayfalarının ortak kodu. Sayfa yalnızca <main data-yurt="ahmet-kabakli"> der; menü veri.js'ten, fotoğraf ve fiyat yemekfoto.js'ten gelir.
   Deneme: ?saat=18.40 (günün saati), ?gun=2026-12-29 */
(function () {
  "use strict";
  var ana = document.querySelector("main[data-yurt]"), YURT = ana.dataset.yurt, q = new URLSearchParams(location.search);
  var $ = function (s, e) { return (e || document).querySelector(s); }, kimlik = function (i) { return document.getElementById(i); };
  var azalt = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* WhatsApp'tan gelen biri geri tuşuna basınca uygulamadan çıkmak yerine
     KampüsCepte ana sayfasına gitsin: geçmişe önce ana sayfayı, üstüne bu sayfayı koy. */
  (function () {
    var disaridan = true;
    try { disaridan = !document.referrer || new URL(document.referrer).origin !== location.origin; } catch (e) {}
    if (!disaridan || !history.pushState) return;
    var buSayfa = location.href, anaSayfa = new URL("../", location.href).href;
    history.replaceState({ kc: "ana" }, "", anaSayfa);
    history.pushState({ kc: "menu" }, "", buSayfa);
    addEventListener("popstate", function (e) { if (e.state && e.state.kc === "ana") location.replace(anaSayfa); });
  })();

  var O = window.KC_YURT, simdi = O.simdi, anahtar = O.anahtar, haftaSonu = O.haftaSonu, esc = O.esc, tarihYaz = O.tarihYaz, ikon = O.ikon, foto = O.foto, ayir = O.ayir, satir = O.satir;
  var bugun = simdi(); bugun.setHours(0, 0, 0, 0);
  var gunEkle = function (n) { var d = new Date(bugun); d.setDate(d.getDate() + n); return d; }, fark = function (k) { return Math.round((new Date(k + "T00:00:00") - bugun) / 864e5); };
  var ym = (typeof yurtMenuleri !== "undefined" && yurtMenuleri[YURT]) || null, evi = typeof uniEviMenuleri !== "undefined" ? uniEviMenuleri : {};
  var gunler = ym ? Object.keys(ym).filter(function (k) { return /^\d{4}-\d\d-\d\d$/.test(k) && k >= anahtar(bugun); }).sort() : [];
  var secili = 0;

  /* ---- menü kartları ---- */
  function yaz(id, liste, bosYazi, not) {
    kimlik(id).innerHTML = liste && liste.length
      ? liste.map(function (y) { return "<li>" + esc(y) + "</li>"; }).join("") + (not ? '<li class="not">' + esc(not) + "</li>" : "")
      : '<li class="bos">' + bosYazi + "</li>";
  }
  function goster(ekGun) {
    secili = ekGun;
    var d = gunEkle(ekGun), k = anahtar(d), tum = $(".gun-sec [data-g=tum]");
    document.querySelectorAll(".gun-sec button").forEach(function (b) { var a = b === tum ? ekGun > 1 : +b.dataset.g === ekGun; b.classList.toggle("aktif", a); b.setAttribute("aria-pressed", a); });
    tum.textContent = ekGun > 1 ? d.toLocaleDateString("tr-TR", { day: "numeric", month: "long" }) : "Diğer günler";
    kimlik("tarih").textContent = tarihYaz(d) + " menüsü";
    var gun = ym ? (ym.kahvalti || ym.aksam ? ym : ym[k]) : null, bos = ym ? "Bu günün menüsü henüz eklenmedi." : "Bu yurdun menüsü henüz eklenmedi.";
    /* kahvaltı saati: hafta içi 12.00'ye, hafta sonu 12.30'a kadar; bugün için bu saat geçtiyse akşam yemeği öne gelir */
    kimlik("saat-kahvalti").textContent = "06.30–" + (haftaSonu(d) ? "12.30" : "12.00");
    var s = simdi(), dk = s.getHours() * 60 + s.getMinutes(), kk = kimlik("kart-kahvalti"), ka = kimlik("kart-aksam");
    if (ekGun === 0 && dk >= (haftaSonu(d) ? 750 : 720)) kk.before(ka); else ka.before(kk);
    var dg = function (i, var_, id) { var e = kimlik("dg-" + i); if (e) e.dataset.menu = var_ ? id : ""; };
    dg("kahvalti", gun && gun.kahvalti && gun.kahvalti.length, YURT + "_" + k + "_kahvalti");
    dg("aksam", gun && gun.aksam && gun.aksam.length, YURT + "_" + k + "_aksam");
    dg("unievi", evi[k], "unievi_" + k);
    yaz("kahvalti", gun && gun.kahvalti, bos, ym && ym.kahvaltiNotu);
    yaz("aksam", gun && gun.aksam, bos, gun && gun.aksamNotu);
    yaz("unievi", evi[k], haftaSonu(d) ? "Üniversite Evi hafta sonu yemek vermiyor." : "Bu günün menüsü henüz eklenmedi.");
  }

  /* ---- alttan açılan pencere ---- */
  function pencere(baslik) {
    var d = document.createElement("dialog"); d.className = "yh-p"; d.setAttribute("aria-label", baslik);
    d.innerHTML = "<header><h2>" + baslik + '</h2><button type="button" aria-label="Kapat">' + ikon("M6 6l12 12M18 6 6 18") + "</button></header><div></div>";
    document.body.appendChild(d); d.onclick = function (e) { if (e.target === d) d.close(); }; $("header button", d).onclick = function () { d.close(); };
    d.addEventListener("close", function () { d.remove(); }); d.showModal(); return d;
  }
  function tumGunler() {
    var d = pencere("Gün seç"), ic = d.lastElementChild;
    ic.innerHTML = gunler.length ? gunler.map(function (k) { var a = ym[k].aksam || ym[k].kahvalti || [], y = ayir(a[1] || a[0] || "")[0]; return satir(foto(y, "yurt"), tarihYaz(gunEkle(fark(k))), "<span>" + esc(y) + "</span>", k, fark(k) === secili); }).join("") : "<p>Bu yurdun menüsü henüz eklenmedi.</p>";
    ic.onclick = function (e) { var b = e.target.closest("[data-k]"); if (b) { d.close(); goster(fark(b.dataset.k)); } };
    var c = $("[aria-current]", ic); if (c && secili > 2) c.scrollIntoView({ block: "center" });
  }
  document.querySelectorAll(".gun-sec button").forEach(function (b) { b.onclick = function () { b.dataset.g === "tum" ? tumGunler() : goster(+b.dataset.g); }; });

  /* ---- kartları yana kaydırınca önceki ya da sonraki gün ---- */
  (function () {
    var e = $(".yh-kay"), x = null, y = 0, enCok = gunler.length ? fark(gunler[gunler.length - 1]) : 1;
    e.addEventListener("touchstart", function (o) { x = o.touches.length === 1 ? o.touches[0].clientX : null; y = o.touches[0].clientY; }, { passive: true });
    e.addEventListener("touchend", function (o) {
      if (x === null) return; var a = o.changedTouches[0], dx = a.clientX - x, dy = a.clientY - y; x = null;
      if (Math.abs(dx) < 64 || Math.abs(dx) < Math.abs(dy) * 1.8) return;
      var yeni = secili + ((dx < 0) !== (document.documentElement.dir === "rtl") ? 1 : -1); if (yeni < 0 || yeni > enCok) return;
      if (azalt) return goster(yeni); var yon = dx < 0 ? -1 : 1;
      e.style.transform = "translateX(" + yon * 48 + "px)"; e.style.opacity = 0;
      setTimeout(function () { goster(yeni); e.style.transition = "none"; e.style.transform = "translateX(" + -yon * 48 + "px)"; void e.offsetWidth; e.style.transition = ""; e.style.transform = ""; e.style.opacity = ""; }, 170);
    }, { passive: true });
  })();

  /* ---- yemek arama ---- */
  O.arama({ girdi: kimlik("yemek-ara"), liste: kimlik("yemek-bul"), dugme: kimlik("ara-ac"), alan: kimlik("yemek-ara").closest("label"), yurt: function () { return YURT; }, sec: function (k) { goster(fark(k)); $(".gun-sec").scrollIntoView({ behavior: azalt ? "auto" : "smooth", block: "start" }); } });

  /* ---- WhatsApp görseli: 1080 × 1350, telefonda çizilir, hiçbir yere gönderilmez ---- */
  var yukle = function (s) { return new Promise(function (r, h) { var i = new Image(); i.onload = function () { r(i); }; i.onerror = h; i.src = s; }); };
  async function gorsel() {
    var ilk = $(".yh-kay .kart"), aksam = ilk.id === "kart-aksam", k = anahtar(gunEkle(secili)), gun = ym && (ym.kahvalti || ym.aksam ? ym : ym[k]), L = gun && gun[aksam ? "aksam" : "kahvalti"];
    if (!L || !L.length) return null; L = L.slice(0, 8);
    var c = document.createElement("canvas"), x = c.getContext("2d"); c.width = 1080; c.height = 1350; await document.fonts.ready;
    var a = await yukle("/gorseller/manzara/" + document.documentElement.dataset.vakit + "-dar.webp"), o = Math.max(1080 / a.width, 1350 / a.height); x.drawImage(a, (1080 - a.width * o) / 2, 0, a.width * o, a.height * o);
    x.fillStyle = "rgba(8,16,44,.62)"; x.fillRect(0, 0, 1080, 1350); x.fillStyle = "#fff"; x.textBaseline = "alphabetic";
    x.font = "700 36px Manrope"; x.fillText($(".baslik-g h1").textContent, 72, 108); x.font = "800 84px Montserrat"; x.fillText(aksam ? "Akşam yemeği" : "Kahvaltı", 68, 204); x.font = "600 34px Manrope"; x.fillText(tarihYaz(gunEkle(secili)) + ", " + (aksam ? "16.00–22.00" : kimlik("saat-kahvalti").textContent), 72, 262);
    var boy = Math.min(212, 940 / L.length), r = boy * 0.42, y = 318;
    for (var i = 0; i < L.length; i++) {
      var p = ayir(L[i]), im = await yukle(foto(p[0], "yurt")), oy = y + boy / 2;
      x.save(); x.beginPath(); x.arc(72 + r, oy, r, 0, 7); x.fillStyle = "#fff"; x.fill(); x.clip(); x.drawImage(im, 72, oy - r, r * 2, r * 2); x.restore();
      var t = p.join(" / "), b = Math.min(46, boy * 0.34), sx = 72 + r * 2 + 34; do { x.font = "700 " + b + "px Manrope"; b--; } while (x.measureText(t).width > 1008 - sx && b > 22); x.fillText(t, sx, oy + b * 0.36); y += boy;
    }
    x.font = "700 30px Manrope"; x.fillStyle = "rgba(255,255,255,.82)"; x.fillText("kampuscepte.com.tr/" + YURT, 72, 1302);
    return new Promise(function (r2) { c.toBlob(r2, "image/jpeg", 0.92); });
  }
  kimlik("menu-paylas").onclick = async function () {
    var b = this, veri = null; b.disabled = true; try { veri = await gorsel(); } catch (e) {} b.disabled = false;
    if (!veri) { if (window.kcBildirim) kcBildirim("Bu günün menüsü henüz eklenmedi."); return; }
    var u = URL.createObjectURL(veri), d = pencere("Menüyü paylaş"), ic = d.lastElementChild, f = new File([veri], "menu-" + anahtar(gunEkle(secili)) + ".jpg", { type: "image/jpeg" });
    ic.innerHTML = '<img class="onizle" alt="Paylaşılacak menü görseli" src="' + u + '"><button type="button" class="yh-gonder">Gönder</button>'; d.addEventListener("close", function () { setTimeout(function () { URL.revokeObjectURL(u); }, 4000); });
    $(".yh-gonder", ic).onclick = async function () { if (navigator.canShare && navigator.canShare({ files: [f] })) { try { await navigator.share({ files: [f] }); } catch (e) {} } else { var l = document.createElement("a"); l.href = u; l.download = f.name; l.click(); } };
  };

  /* Telefonda üst çubuk (site bağlantısı, koyu mod) sayfanın sonunda durur; tarayıcının üst şeridi gökyüzünün rengini alır */
  addEventListener("load", function () {
    var u = $(".ust"), m = $('meta[name="theme-color"]'), dar = matchMedia("(max-width: 959px)"), ana = $("main"), son = $("main > footer"), gok = { sabah: "#b1bfd3", gunduz: "#86b6d5", aksam: "#6b5a86", gece: "#1e2943" };
    function renk() { var r = document.documentElement.dataset.tema === "koyu" ? "#1e2943" : gok[document.documentElement.dataset.vakit]; if (dar.matches && m && r && m.content !== r) m.content = r; }
    function yer() { if (!u) return; u.classList.toggle("alta", dar.matches); ana.insertBefore(u, dar.matches ? son : ana.firstChild); renk(); }
    yer(); dar.addEventListener("change", yer); if (m) new MutationObserver(renk).observe(m, { attributes: true });
  });

  goster(0); O.durum(kimlik("durum")); O.kar($(".yh-resim"));
})();
