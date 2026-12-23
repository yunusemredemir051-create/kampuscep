/* KampüsCepte — ortak seçim ekranı.
   Yurt, bölüm, sınıf ve diğer bütün açılır listeler telefonun kendi listesi yerine bu ekranı kullanır.
   Kullanım: KC_SECIM.bagla(selectElemani, { baslik, ara, gorsel })  → <select> gizlenir, değerini tutmaya devam eder (change olayı aynen çalışır).
             KC_SECIM.ac({ baslik, ara, gruplar: [{ ad, ogeler: [{ d, ad, alt, img }] }], secili, sec, ekle })  → doğrudan açar. */
(function () {
  "use strict";
  var SVG = function (d) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + "</svg>"; };
  var IK = { ok: SVG('<path d="M6 9l6 6 6-6"/>'), tik: SVG('<path d="M5 12.5l4.5 4.5L19 7.5"/>'), x: SVG('<path d="M6 6l12 12M18 6L6 18"/>'), ara: SVG('<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4 4"/>') };
  var kacis = function (t) { return String(t == null ? "" : t).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  var kucuk = function (t) { return String(t).toLocaleLowerCase("tr"); };

  var st = document.createElement("style");
  st.textContent =
    ".sc-perde{position:fixed;inset:0;z-index:10000;background:rgba(3,6,16,.62);display:flex;align-items:flex-end;justify-content:center}" +
    ".sc-perde[hidden]{display:none}" +
    ".sc{width:100%;max-width:560px;max-height:min(86dvh,760px);display:flex;flex-direction:column;background:var(--kart);color:var(--yazi);border-radius:26px 26px 0 0;box-shadow:0 -20px 60px rgba(0,0,0,.35);overflow:hidden}" +
    ".sc-ust{flex:none;display:flex;align-items:center;gap:12px;padding:20px 20px 14px}" +
    ".sc-ust h3{flex:1;min-width:0;margin:0;font:800 21px/1.2 var(--font-b);letter-spacing:-.03em}" +
    ".sc-x{flex:none;width:40px;height:40px;padding:0;border:0;border-radius:50%;display:grid;place-items:center;background:var(--kart-2);color:var(--yazi);cursor:pointer}.sc-x svg{width:19px;height:19px}" +
    ".sc-ara{flex:none;box-sizing:border-box;display:flex;align-items:center;gap:10px;margin:0 20px 10px;padding:0 14px;height:48px;border-radius:14px;background:var(--kart-2);border:1.5px solid transparent;color:var(--soluk)}.sc-ara:focus-within{border-color:var(--mavi)}" +
    ".sc-ara svg{flex:none;width:19px;height:19px}.sc-ara input{flex:1;min-width:0;height:100%;border:0!important;outline:0;background:none!important;color:var(--yazi);font:600 16px var(--font);padding:0}" +
    ".sc-ara input::placeholder{color:var(--soluk);opacity:1}" +
    ".sc-liste{overflow-y:auto;overscroll-behavior:contain;padding:0 12px calc(18px + env(safe-area-inset-bottom,0px))}" +
    ".sc-grup{margin:14px 8px 4px;font:700 13px/1.3 var(--font);color:var(--soluk)}" +
    ".sc-oge{display:flex;align-items:center;gap:12px;width:100%;min-height:54px;padding:8px 12px;border:0;border-radius:14px;background:none;color:var(--yazi);text-align:start;cursor:pointer;font:600 16px/1.3 var(--font)}" +
    ".sc-oge img{flex:none;width:58px;height:40px;object-fit:contain}" +
    ".sc-oge>span{flex:1;min-width:0}.sc-oge small{display:block;margin-top:1px;font:500 13px/1.3 var(--font);color:var(--soluk)}" +
    ".sc-oge i{flex:none;width:24px;height:24px;border-radius:50%;display:grid;place-items:center;border:2px solid var(--cam-kenar);color:transparent}.sc-oge i svg{width:14px;height:14px;stroke-width:3.2}" +
    ".sc-oge.secili{background:var(--mavi-acik);font-weight:800}.sc-oge.secili i{background:var(--dolgu);border-color:var(--dolgu);color:var(--vurgu-yazi)}" +
    "@media (hover:hover){.sc-oge:not(.secili):hover{background:var(--kart-2)}}" +
    ".sc-bos{padding:26px 16px;text-align:center;font:500 15px/1.5 var(--font);color:var(--soluk)}" +
    ".sc-dugme{display:flex;align-items:center;gap:12px;width:100%;box-sizing:border-box;min-height:54px;padding:8px 16px;border-radius:16px;border:1px solid var(--cam-kenar);background:var(--kart-2);color:var(--yazi);font:700 16px/1.25 var(--font);text-align:start;cursor:pointer}" +
    ".sc-dugme img{flex:none;width:54px;height:36px;object-fit:contain}.sc-dugme>span{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis}.sc-dugme svg{flex:none;width:19px;height:19px;color:var(--soluk)}.sc-dugme.bos>span{color:var(--soluk);font-weight:600}" +
    ".sc-dugme.kisa{min-height:46px;padding:6px 10px;border-radius:13px;gap:4px;font-size:15px}.sc-dugme.kisa svg{width:16px;height:16px}" +
    "select.sc-gizli{position:absolute!important;width:1px!important;height:1px!important;opacity:0!important;pointer-events:none!important;margin:0!important;padding:0!important;border:0!important}" +
    ".sc-soru{padding:0 20px calc(20px + env(safe-area-inset-bottom,0px))}.sc-soru p{margin:0 0 14px;font:500 15.5px/1.5 var(--font);color:var(--soluk)}.sc-soru p:empty{display:none}.sc-soru input{box-sizing:border-box;width:100%;min-height:52px;padding:10px 14px;border:1.5px solid var(--cam-kenar);border-radius:14px;background:var(--kart-2)!important;color:var(--yazi);font:700 16px var(--font)}" +
    "@media (min-width:700px){.sc-perde{align-items:center}.sc{border-radius:26px;max-height:min(80vh,720px)}}" +
    "@media (prefers-reduced-motion:no-preference){.sc-perde:not([hidden]) .sc{animation:sc-ac .26s cubic-bezier(.2,.85,.3,1)}@keyframes sc-ac{from{transform:translateY(36px);opacity:.4}}}";
  document.head.appendChild(st);

  var perde, o, eskiOdak;
  function kur() {
    perde = document.createElement("div"); perde.className = "sc-perde"; perde.hidden = true;
    perde.innerHTML = '<div class="sc" role="dialog" aria-modal="true"><div class="sc-ust"><h3></h3><button type="button" class="sc-x" aria-label="Kapat">' + IK.x + '</button></div>' +
      '<label class="sc-ara">' + IK.ara + '<input type="search" autocomplete="off" enterkeyhint="search"></label><div class="sc-liste" role="listbox"></div></div>';
    document.body.appendChild(perde);
    perde.addEventListener("click", function (e) {
      if (e.target === perde || e.target.closest(".sc-x")) return kapat();
      var b = e.target.closest(".sc-oge"); if (!b) return;
      var s = o.sec; kapat(); s(b.dataset.d);
    });
    perde.querySelector("input").addEventListener("input", ciz);
    addEventListener("keydown", function (e) { if (e.key === "Escape" && perde && !perde.hidden) { e.stopPropagation(); kapat(); } }, true);
  }
  function satir(x) {
    var s = String(x.d) === String(o.secili == null ? "" : o.secili);
    return '<button type="button" role="option" class="sc-oge' + (s ? " secili" : "") + '" aria-selected="' + s + '" data-d="' + kacis(x.d) + '">' +
      (x.img ? '<img src="' + kacis(x.img) + '" alt="" loading="lazy">' : "") + "<span><span>" + kacis(x.ad) + "</span>" + (x.alt ? "<small>" + kacis(x.alt) + "</small>" : "") + "</span><i>" + IK.tik + "</i></button>";
  }
  function ciz() {
    var ham = perde.querySelector("input").value.trim(), q = kucuk(ham), h = "";
    /* Arama hem Türkçe ada hem seçili dildeki ada bakar */
    var uy = function (t) { return kucuk(t).indexOf(q) >= 0 || (window.DIL && kucuk(DIL.cevir(t)).indexOf(q) >= 0); };
    o.gruplar.forEach(function (g) {
      var l = g.ogeler.filter(function (x) { return !q || uy(x.ad) || (g.ad && uy(g.ad)); });
      if (!l.length) return;
      if (g.ad) h += '<div class="sc-grup">' + kacis(g.ad) + "</div>";
      h += l.map(satir).join("");
    });
    if (!h) h = '<div class="sc-bos">Aramana uyan sonuç yok.</div>';
    if (o.ekle && ham) h += '<div class="sc-grup">Listede yok mu?</div><button type="button" class="sc-oge" data-d="' + kacis(ham) + '"><span><span data-ceviri-yok>' + kacis(ham) + "</span><small>Bu adla ekle</small></span></button>";
    perde.querySelector(".sc-liste").innerHTML = h;
  }
  function ac(s) {
    if (!perde) kur();
    o = s; eskiOdak = document.activeElement;
    perde.querySelector("h3").textContent = s.baslik || "";
    var a = perde.querySelector(".sc-ara"), i = a.querySelector("input"); a.style.display = s.ara ? "" : "none"; i.value = ""; if (s.ara) i.placeholder = s.ara;
    perde.querySelector(".sc").setAttribute("aria-label", s.baslik || "");
    ciz(); perde.hidden = false; document.body.style.overflow = "hidden";
    var l = perde.querySelector(".sc-liste"), k = l.querySelector(".secili"); l.scrollTop = 0;
    if (k && k.offsetTop > l.clientHeight) l.scrollTop = k.offsetTop - l.clientHeight / 2;
  }
  function kapat() { if (!perde || perde.hidden) return; perde.hidden = true; document.body.style.overflow = ""; try { eskiOdak && eskiOdak.focus({ preventScroll: true }); } catch (e) {} }

  function bagla(sel, s) {
    if (!sel || sel.dataset.sc) return; sel.dataset.sc = "1"; s = s || {};
    var b = document.createElement("button"); b.type = "button"; b.className = "sc-dugme" + (s.kisa ? " kisa" : "");
    sel.classList.add("sc-gizli"); sel.tabIndex = -1; sel.setAttribute("aria-hidden", "true"); sel.insertAdjacentElement("afterend", b);
    function yaz() {
      var x = sel.options[sel.selectedIndex], im = x && x.value && s.gorsel ? s.gorsel(x.value) : "";
      b.classList.toggle("bos", !x || !x.value);
      b.innerHTML = (im ? '<img src="' + im + '" alt="">' : "") + "<span>" + kacis(x ? x.textContent : "") + "</span>" + IK.ok;
      b.setAttribute("aria-label", (s.baslik ? s.baslik : "") );
    }
    b.addEventListener("click", function (e) {
      e.preventDefault();
      var g = [], bos = { ogeler: [] };
      Array.prototype.forEach.call(sel.children, function (c) {
        var oge = function (x) { return { d: x.value, ad: x.textContent, alt: x.dataset.alt, img: x.value && s.gorsel ? s.gorsel(x.value) : "" }; };
        if (c.tagName === "OPTGROUP") g.push({ ad: c.label, ogeler: Array.prototype.map.call(c.children, oge) });
        else if (c.value || s.bosGoster) { if (!bos.ogeler.length) g.push(bos); bos.ogeler.push(oge(c)); }
      });
      ac({ baslik: s.baslik, ara: s.ara, gruplar: g, secili: sel.value, sec: function (d) { sel.value = d; yaz(); sel.dispatchEvent(new Event("change", { bubbles: true })); } });
    });
    /* Değer koddan değişirse (sel.value = …) ya da seçenekler yeniden yazılırsa düğme de güncellensin */
    var oz = Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype, "value");
    Object.defineProperty(sel, "value", { configurable: true, get: function () { return oz.get.call(sel); }, set: function (v) { oz.set.call(sel, v); yaz(); } });
    new MutationObserver(yaz).observe(sel, { childList: true });
    yaz(); return b;
  }
  /* Tarayıcının confirm/prompt penceresi yerine: KC_SECIM.sor({ baslik, metin, evet, hayir, alan: { tur, deger, ipucu } }) → Promise (metin | true | null) */
  function sor(x) {
    return new Promise(function (coz) {
      var p = document.createElement("div"); p.className = "sc-perde";
      p.innerHTML = '<form class="sc" role="alertdialog" aria-modal="true"><div class="sc-ust"><h3></h3></div><div class="sc-soru"><p></p>' + (x.alan ? '<input type="' + (x.alan.tur || "text") + '" maxlength="300">' : "") + '<button type="submit" class="kd"></button><button type="button" class="kd ikincil"></button></div></form>';
      p.querySelector("h3").textContent = x.baslik; p.querySelector("p").textContent = x.metin || ""; p.querySelector(".kd").textContent = x.evet || "Tamam"; p.querySelector(".ikincil").textContent = x.hayir || "Vazgeç";
      var i = p.querySelector("input"); if (i) { i.value = x.alan.deger || ""; i.placeholder = x.alan.ipucu || ""; }
      function bit(v) { p.remove(); removeEventListener("keydown", esc, true); coz(v); }
      function esc(e) { if (e.key === "Escape") { e.stopPropagation(); bit(null); } }
      p.querySelector("form").onsubmit = function (e) { e.preventDefault(); bit(i ? i.value.trim() : true); };
      p.querySelector(".ikincil").onclick = function () { bit(null); }; p.onclick = function (e) { if (e.target === p) bit(null); };
      addEventListener("keydown", esc, true); document.body.appendChild(p); (i || p.querySelector(".kd")).focus();
    });
  }
  window.KC_SECIM = { sor: sor, ac: ac, kapat: kapat, acik: function () { return !!perde && !perde.hidden; }, bagla: bagla };
})();
