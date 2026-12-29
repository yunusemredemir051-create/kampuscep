/* KampüsCepte — uygulama içi bildirim (tek tip: başarı, hata, uyarı, bilgi).
   window.kcBildirim(mesaj, tur?, secenek?)
     tur     : "ok" | "hata" | "uyari" | "bilgi" (verilmezse mesajdan çıkarılır)
     secenek : { dugme: "Tekrar dene", tikla: fn, sure: ms }  — düğmeli bildirim daha uzun kalır
   Yer: alt menünün (ya da ekrandaki sabit düğme çubuğunun) hemen üstü; içerik ve düğmeler kapanmaz. Dokununca ya da aşağı kaydırınca kapanır. */
(function () {
  var st = document.createElement("style");
  st.textContent =
    "#kc-bildirim{position:fixed;left:0;right:0;bottom:calc(env(safe-area-inset-bottom,0px) + 20px);z-index:10001;display:flex;justify-content:center;padding:0 14px;pointer-events:none}" +
    ".kcb{--kcb:var(--mavi);box-sizing:border-box;display:flex;align-items:center;gap:12px;width:100%;max-width:440px;min-height:60px;padding:10px 12px;border-radius:20px;background:var(--kart);color:var(--yazi);border:1px solid var(--cam-kenar);box-shadow:0 18px 40px -14px rgba(5,10,30,.42),0 3px 10px -4px rgba(5,10,30,.2);font:600 15px/1.35 var(--font);opacity:0;transform:translateY(14px) scale(.985);transition:opacity .2s ease,transform .3s cubic-bezier(.2,.8,.2,1);pointer-events:auto;touch-action:pan-x}" +
    ".kcb.goster{opacity:1;transform:none}.kcb.gidiyor{opacity:0;transform:translateY(10px)}" +
    ".kcb i{flex:none;width:38px;height:38px;border-radius:13px;display:grid;place-items:center;color:var(--kcb);background:color-mix(in srgb,var(--kcb) 15%,var(--kart))}" +
    ".kcb i svg{width:20px;height:20px;stroke:currentColor;fill:none;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round}" +
    ".kcb.ok{--kcb:var(--yesil)}.kcb.hata{--kcb:var(--pembe)}.kcb.uyari{--kcb:var(--turuncu)}" +
    ".kcb span{flex:1;min-width:0;overflow-wrap:anywhere;text-wrap:pretty}" +
    ".kcb button{all:unset;box-sizing:border-box;flex:none;min-height:40px;display:grid;place-items:center;padding:0 14px;border-radius:13px;background:var(--dolgu);color:var(--vurgu-yazi);font:700 14px/1 var(--font);white-space:nowrap;cursor:pointer}.kcb button:focus-visible{outline:3px solid var(--mavi);outline-offset:2px}" +
    "@media (min-width:821px) and (hover:hover){#kc-bildirim{bottom:28px}}@media (prefers-reduced-motion:reduce){.kcb{transition:opacity .2s;transform:none!important}}" +
    "#dg-toast,.kc-toast{display:none!important}";
  document.head.appendChild(st);
  var IK = {
    ok: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.500l4.500 4.500L19 7.500"/></svg>',
    hata: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 7l10 10M17 7L7 17"/></svg>',
    uyari: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4l9 16H3zM12 10v4M12 17h.01"/></svg>',
    bilgi: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 11v6M12 7h.01"/></svg>'
  };
  var SES = { ok: "basari", hata: "hata", uyari: "bilgi", bilgi: "bilgi" };
  var zaman;
  function temizle(m) {
    return String(m).replace(/^[\s✅⛔❌⭐\uD83C-\uDBFF\uDC00-\uDFFF\uFE0F\u200D]+/, "").replace(/[\s✅⛔❌⭐\uD83C-\uDBFF\uDC00-\uDFFF\uFE0F\u200D]+$/, "").trim();
  }
  function turBul(m) {
    if (/(⛔|❌)/.test(m)) return "hata";
    if (/(✅|⭐)/.test(m)) return "ok";
    if (/(yapılamadı|gönderilemedi|silinemedi|yüklenemedi|kurulamadı|kaydedilemedi|ulaşılamadı|alınamadı|banlanamadı|başarısız|olmadı|hata)/i.test(m)) return "hata";
    if (/(izin vermiyor|zaten|bağlantın yok|gerekiyor|en az|en fazla|önce )/i.test(m)) return "uyari";
    if (/(kaydedildi|kopyalandı|başarılı|yapıldı|kaldırıldı|silindi|teşekkür|verdin|eklendi|gönderildi|yayında|güncellendi)/i.test(m)) return "ok";
    return "bilgi";
  }
  /* Ekranın altında sabit duran menü ya da düğme çubuğu varsa bildirim onun üstünde durur */
  function altBosluk() {
    var en = 0;
    document.querySelectorAll(".yan,.alt-menu,.tu-alt").forEach(function (e) {
      var r = e.getBoundingClientRect(), c = getComputedStyle(e);
      if (c.display === "none" || !r.height || r.width < innerWidth * .6 || r.bottom < innerHeight - 4 || r.top < innerHeight * .5) return;
      en = Math.max(en, innerHeight - r.top + (e.classList.contains("tu-alt") ? 12 : 34));
    });
    return en;
  }
  function kapat(k) { clearTimeout(zaman); k.classList.add("gidiyor"); setTimeout(function () { if (k.parentNode) k.remove(); }, 320); }
  window.kcBildirim = function (mesaj, tur, sec) {
    var m = String(mesaj || ""); if (!m) return;
    if (!IK[tur]) tur = turBul(m);
    sec = sec || {};
    var kap = document.getElementById("kc-bildirim");
    if (!kap) { kap = document.createElement("div"); kap.id = "kc-bildirim"; document.body.appendChild(kap); }
    kap.setAttribute("role", tur === "hata" ? "alert" : "status"); kap.setAttribute("aria-live", tur === "hata" ? "assertive" : "polite");
    var ab = altBosluk(); kap.style.bottom = ab ? ab + "px" : "";
    kap.innerHTML = '<div class="kcb ' + tur + '"><i>' + IK[tur] + "</i><span></span></div>";
    var k = kap.firstChild; k.querySelector("span").textContent = temizle(m) || m;
    if (sec.dugme) {
      var b = document.createElement("button"); b.type = "button"; b.textContent = sec.dugme;
      b.onclick = function (e) { e.stopPropagation(); kapat(k); if (sec.tikla) sec.tikla(); };
      k.appendChild(b);
    }
    var y0 = null;
    k.addEventListener("pointerdown", function (e) { y0 = e.clientY; });
    k.addEventListener("pointermove", function (e) { if (y0 !== null && e.clientY - y0 > 16) { y0 = null; kapat(k); } });
    k.addEventListener("click", function () { kapat(k); });
    void k.offsetWidth; k.classList.add("goster");
    if (window.KC_SES) try { window.KC_SES.cal(SES[tur]); } catch (e) {}
    clearTimeout(zaman);
    zaman = setTimeout(function () { kapat(k); }, sec.sure || (sec.dugme ? 7000 : tur === "hata" || tur === "uyari" ? 4600 : 2800));
  };
  window.bildir = window.kcBildirim;   // dil.js bu adla çağırır
  /* sw.js: zayıf internette son menü gösterildi, ardından yenisi indi */
  if ("serviceWorker" in navigator) navigator.serviceWorker.addEventListener("message", function (e) {
    if (e.data && e.data.t === "menu-yeni") window.kcBildirim("Menü güncellendi.", "bilgi", { dugme: "Yenile", tikla: function () { location.reload(); } });
  });
})();
