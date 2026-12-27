/* KampüsCepte — "Not gönder" (Notlar sayfası, #not-gonder). Sunucusu workers/kc-not; kurulumu workers/kc-not/KURULUM.md.
   Fotoğraflar telefonda küçültülüp tek PDF yapılır; yeniden çizildikleri için konum gibi ek bilgiler gitmez. Asıl denetim sunucudadır.
   SUNUCU boşken düğme eskisi gibi hazır e-posta açar. */
(function () {
  "use strict";
  var SUNUCU = "";                                  /* kurulumdan sonra: https://kc-not.….workers.dev */
  if (location.hostname === "127.0.0.1") SUNUCU = "http://127.0.0.1:8141";
  var EN_BOY = 15e6, EN_FOTO = 40, p = null, eski = null, hesap = null, dosya = null, foto = [], gidiyor = false;
  var e = function (s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
  var S = function (d) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + "</svg>"; };
  var X = S('<path d="M6 6l12 12M18 6L6 18"/>'), YUKLE = S('<path d="M12 16V4M7 9l5-5 5 5M5 20h14"/>'), DOSYA = S('<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5"/>'), FOTO = S('<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.500"/>'), SOL = S('<path d="M15 5l-7 7 7 7"/>');
  var POSTA = "mailto:iletisim@kampuscepte.com.tr?subject=" + encodeURIComponent("Not gönderiyorum") + "&body=" + encodeURIComponent("Ders: \r\nKonu: \r\n\r\nNotunu bu e-postaya ekle.");
  var HATA = {
    tur: "Bu dosya türü alınmıyor. PDF, Word (.docx), PowerPoint (.pptx) ya da fotoğraf seç.", eski: "Eski Word ve PowerPoint dosyaları alınmıyor. Dosyayı PDF olarak kaydedip yeniden seç.", buyuk: "Dosya çok büyük, en fazla 15 MB olabilir.", bozuk: "Dosya açılamadı, bozuk olabilir.", sifreli: "Dosya şifreli. Şifresini kaldırıp yeniden seç.",
    zararli: "Dosyanın içinde makro ya da betik var. PDF olarak kaydedip yeniden dene.", ayni: "Bu dosya daha önce gönderilmiş.", cok: "Bugünlük gönderme sınırına ulaştın, yarın yeniden dene.", bekleyen: "İncelenmeyi bekleyen notların var. Onlar sonuçlanınca yenisini gönderebilirsin.", dolu: "Bugün çok fazla not geldi, yarın yeniden dene.",
    foto: "Bu fotoğraf açılamadı. JPG ya da PNG olarak kaydedip yeniden seç.", giris: "Giriş yapılamadı, yeniden dene.", tarayici: "Bu tarayıcıda Google girişi açılmıyor. Siteyi Chrome ya da Safari ile aç.", bos: "Önce notunu seç.", ag: "Gönderilemedi. Bağlantını kontrol edip yeniden dene."
  };
  var DURUM = { "incelemede": "İncelemede", "yayinlandi": "Yayınlandı", "uygun-degil": "Uygun bulunmadı", "suresi-doldu": "Süresi doldu" };
  var hata = function (k) { return Object.assign(new Error(k), { kod: k }); };

  function kapat() { if (!p || gidiyor) return; p.remove(); p = null; foto.forEach(function (f) { URL.revokeObjectURL(f.u); }); foto = []; dosya = null; document.body.style.overflow = ""; removeEventListener("keydown", tus, true); if (location.hash === "#not-gonder") history.replaceState(null, "", "#notlar"); try { eski && eski.focus({ preventScroll: true }); } catch (x) {} }
  function tus(x) {
    if (x.key === "Escape") { x.preventDefault(); x.stopPropagation(); return kapat(); } if (x.key !== "Tab") return;
    var l = [].filter.call(p.querySelectorAll("button,input"), function (b) { return !b.disabled && b.offsetParent; }), i = l.indexOf(document.activeElement); if (i < 0 || (x.shiftKey ? i === 0 : i === l.length - 1)) { x.preventDefault(); l[x.shiftKey ? l.length - 1 : 0].focus(); }
  }
  var al = function (s) { return p.querySelector(s); };
  function ac() {
    if (!SUNUCU) { location.href = POSTA; return; } if (p) return; eski = document.activeElement;
    p = document.createElement("div"); p.className = "sc-perde nt-pen";
    p.innerHTML = '<form class="sc" role="dialog" aria-modal="true" aria-labelledby="ng-b" novalidate><div class="sc-ust"><h3 id="ng-b">Not gönder</h3><button type="button" class="sc-x" aria-label="Kapat">' + X + '</button></div><div class="nt-pi">' +
      '<div class="ng-iki"><label class="ng-sec">' + FOTO + '<b>Fotoğraf ekle</b><input type="file" accept="image/*" multiple data-foto></label><label class="ng-sec">' + DOSYA + '<b>Dosya seç</b><input type="file" accept=".pdf,.docx,.pptx" data-dosya></label></div>' +
      '<p class="ng-ip">PDF, Word ya da PowerPoint, en fazla 15 MB. Fotoğraflar tek PDF olur.</p><div class="ng-l" aria-live="polite"></div>' +
      '<label class="ka"><span>Ders</span><input type="text" name="ders" maxlength="80" autocomplete="off"></label><label class="ka"><span>Konu</span><input type="text" name="konu" maxlength="120" autocomplete="off"></label><label class="ka"><span>Adın (isteğe bağlı)</span><input type="text" name="ad" maxlength="60" autocomplete="off"></label>' +
      '<label class="nt-o ng-hak"><input type="checkbox" name="hak"><span>Bu notu paylaşma hakkım var.</span><i>' + S('<path d="M5 12.500l4.500 4.500L19 7.500"/>') + '</i></label><div class="ng-g"></div></div>' +
      '<div class="nt-pa"><p class="ng-m" role="status"></p><button type="submit" class="kd">Gönder</button></div></form>';
    p.addEventListener("click", tikla); al("form").addEventListener("submit", function (x) { x.preventDefault(); gonder(); });
    al("[data-foto]").addEventListener("change", function (x) { fotoEkle([].slice.call(x.target.files)); x.target.value = ""; });
    al("[data-dosya]").addEventListener("change", function (x) { dosyaSec(x.target.files[0]); x.target.value = ""; });
    addEventListener("keydown", tus, true); document.body.appendChild(p); document.body.style.overflow = "hidden"; al(".sc-x").focus({ preventScroll: true });
    /* Giriş penceresi dokunmayla aynı anda açılmalı; bu yüzden giriş kodu önceden yüklenir */
    import("/oyunlar/hesap.js?v=7").then(function (m) { hesap = m; dugme(); listele(); }).catch(function () {});
  }
  function tikla(x) {
    if (x.target === p || x.target.closest(".sc-x")) return kapat(); var b = x.target.closest("[data-ng]"); if (!b || gidiyor) return; var i = +b.dataset.i;
    if (b.dataset.ng === "at") { if (dosya) dosya = null; else URL.revokeObjectURL(foto.splice(i, 1)[0].u); ciz(); }
    if (b.dataset.ng === "one") { foto.splice(i - 1, 0, foto.splice(i, 1)[0]); ciz(); }
    if (b.dataset.ng === "sil") { b.disabled = true; iste("POST", "/sil", JSON.stringify({ id: b.dataset.id })).then(listele, function () { b.disabled = false; mesaj("ag"); }); }
  }
  function mesaj(k) { var m = al(".ng-m"); if (m) m.textContent = k ? HATA[k] || k : ""; }
  function dugme() { if (p && !gidiyor) al("[type=submit]").textContent = hesap && !hesap.girisli() ? "Google ile giriş yap ve gönder" : "Gönder"; }
  function ciz() {
    al(".ng-l").innerHTML = dosya ? '<div class="ng-d">' + DOSYA + '<span data-ceviri-yok>' + e(dosya.name) + '</span><button type="button" data-ng="at" aria-label="Dosyayı kaldır">' + X + "</button></div>"
      : foto.length ? '<ol class="ng-f">' + foto.map(function (f, i) { return '<li><img src="' + f.u + '" alt=""><b>' + (i + 1) + "</b>" + (i ? '<button type="button" class="s" data-ng="one" data-i="' + i + '" aria-label="Bir sayfa öne al">' + SOL + "</button>" : "") + '<button type="button" data-ng="at" data-i="' + i + '" aria-label="Fotoğrafı kaldır">' + X + "</button></li>"; }).join("") + "</ol>" : "";
  }
  function dosyaSec(d) {
    if (!d) return; mesaj(); if (/^image\//.test(d.type)) return fotoEkle([d]); if (/\.(doc|ppt)$/i.test(d.name)) return mesaj("eski"); if (!/\.(pdf|docx|pptx)$/i.test(d.name)) return mesaj("tur"); if (d.size > EN_BOY) return mesaj("buyuk");
    foto.forEach(function (f) { URL.revokeObjectURL(f.u); }); foto = []; dosya = d; ciz();
  }
  /* Fotoğraf: uzun kenarı 1800 piksele iner, beyaz zemine yeniden çizilir */
  async function fotoEkle(l) {
    mesaj(); dosya = null;
    for (var d of l) {
      if (foto.length >= EN_FOTO) break;
      try {
        var b = await createImageBitmap(d), o = Math.min(1, 1800 / Math.max(b.width, b.height)), t = document.createElement("canvas"); t.width = Math.round(b.width * o); t.height = Math.round(b.height * o);
        var c = t.getContext("2d"); c.fillStyle = "#fff"; c.fillRect(0, 0, t.width, t.height); c.drawImage(b, 0, 0, t.width, t.height); b.close();
        var j = await new Promise(function (r) { t.toBlob(r, "image/jpeg", .78); }); if (!j) throw 0; if (!p) return; foto.push({ j: j, w: t.width, h: t.height, u: URL.createObjectURL(j) }); ciz();
      } catch (x) { mesaj("foto"); }
    }
  }
  /* Her sayfada bir JPEG olan en yalın PDF; sayfa eni A4 */
  async function pdfYap() {
    var y = [], boy = 0, yer = [], k = new TextEncoder(), yaz = function (s) { var b = typeof s === "string" ? k.encode(s) : s; y.push(b); boy += b.length; }, nes = function (n, s) { yer[n] = boy; yaz(n + " 0 obj\n" + s + "\nendobj\n"); };
    yaz("%PDF-1.4\n"); nes(1, "<</Type/Catalog/Pages 2 0 R>>"); nes(2, "<</Type/Pages/Count " + foto.length + "/Kids[" + foto.map(function (f, i) { return (3 + i * 3) + " 0 R"; }).join(" ") + "]>>");
    for (var i = 0; i < foto.length; i++) {
      var f = foto[i], n = 3 + i * 3, w = f.w > f.h ? 842 : 595, h = Math.round(w * f.h / f.w), c = "q " + w + " 0 0 " + h + " 0 0 cm /G Do Q", b = new Uint8Array(await f.j.arrayBuffer());
      nes(n, "<</Type/Page/Parent 2 0 R/MediaBox[0 0 " + w + " " + h + "]/Resources<</XObject<</G " + (n + 1) + " 0 R>>>>/Contents " + (n + 2) + " 0 R>>");
      yer[n + 1] = boy; yaz((n + 1) + " 0 obj\n<</Type/XObject/Subtype/Image/Width " + f.w + "/Height " + f.h + "/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length " + b.length + ">>stream\n"); yaz(b); yaz("\nendstream\nendobj\n");
      nes(n + 2, "<</Length " + c.length + ">>stream\n" + c + "\nendstream");
    }
    var son = 3 + foto.length * 3, bas = boy; yaz("xref\n0 " + son + "\n0000000000 65535 f \n"); for (i = 1; i < son; i++) yaz(String(yer[i]).padStart(10, "0") + " 00000 n \n"); yaz("trailer\n<</Size " + son + "/Root 1 0 R>>\nstartxref\n" + bas + "\n%%EOF\n");
    return new Blob(y, { type: "application/pdf" });
  }
  async function iste(m, yol, govde, bas, ilerle) {
    var j = await hesap.jeton(); if (!j) throw hata("giris");
    return new Promise(function (tamam, red) {
      var x = new XMLHttpRequest(); x.open(m, SUNUCU + yol); x.setRequestHeader("Authorization", "Bearer " + j); for (var k in bas || {}) x.setRequestHeader(k, bas[k]); x.timeout = 180000;
      if (ilerle) x.upload.onprogress = function (o) { if (o.lengthComputable) ilerle(Math.round(o.loaded / o.total * 100)); };
      x.onload = function () { var v = {}; try { v = JSON.parse(x.responseText); } catch (y) {} x.status === 200 ? tamam(v) : red(hata(v.hata || "ag")); }; x.onerror = x.ontimeout = function () { red(hata("ag")); }; x.send(govde || null);
    });
  }
  async function gonder() {
    if (gidiyor) return; var f = al("form"), d = f.ders.value.trim(), k = f.konu.value.trim(); mesaj();
    if (!dosya && !foto.length) return mesaj("bos"); if (d.length < 2) { f.ders.focus(); return mesaj("Dersin adını yaz."); } if (k.length < 2) { f.konu.focus(); return mesaj("Konuyu yaz."); } if (!f.hak.checked) { f.hak.focus(); return mesaj("Göndermek için paylaşma hakkını onayla."); }
    if (!hesap) return mesaj("ag"); var b = al("[type=submit]");
    if (!hesap.girisli()) { var g = await hesap.giris(); if (!p) return; if (g !== true) return mesaj(g === false ? "" : g === "tarayici" ? g : "giris"); dugme(); }
    gidiyor = true; b.disabled = true; b.textContent = "Hazırlanıyor…";
    try {
      var v = dosya || await pdfYap(); if (v.size > EN_BOY) throw hata("buyuk");
      await iste("POST", "/gonder", v, { "Content-Type": "application/octet-stream", "X-Not": encodeURIComponent(JSON.stringify({ ders: d, konu: k, ad: f.ad.value.trim(), dosya: dosya ? dosya.name : d + " " + k, hak: true })) }, function (n) { b.textContent = n < 100 ? "Gönderiliyor %" + n : "Denetleniyor…"; });
      foto.forEach(function (x) { URL.revokeObjectURL(x.u); }); foto = []; dosya = null; ciz(); f.konu.value = ""; f.hak.checked = false; mesaj("Notun bize ulaştı. Durumunu aşağıdan görebilirsin."); await listele(); var l = al(".ng-g"); if (l) l.scrollIntoView({ block: "end" });
    } catch (x) { mesaj(HATA[x.kod] ? x.kod : "ag"); }
    gidiyor = false; b.disabled = false; dugme();
  }
  function listele() {
    if (!p || !hesap || !hesap.girisli()) return Promise.resolve();
    return iste("GET", "/durum").then(function (v) {
      var g = al(".ng-g"); if (!g) return; g.innerHTML = v.l.length ? "<h4>Gönderdiklerin</h4><ul>" + v.l.map(function (n) { return '<li><span><b data-ceviri-yok>' + e(n.ders) + '</b><small data-ceviri-yok>' + e(n.konu) + '</small></span><em class="d-' + (DURUM[n.durum] ? n.durum : "") + '">' + (DURUM[n.durum] || "") + '</em><button type="button" data-ng="sil" data-id="' + e(n.id) + '" aria-label="' + (n.durum === "incelemede" ? "Notu geri çek" : "Listeden kaldır") + '">' + X + "</button></li>"; }).join("") + "</ul>" : "";
    }).catch(function () {});
  }
  window.KC_NOTGONDER = {
    ac: ac, kapat: kapat, acik: function () { return !!p; },
    kart: function () { return '<button type="button" class="ng-kart" data-notgonder>' + YUKLE + "<span><b>Not gönder</b><small>Sendeki notu ya da çıkmış soruyu paylaş, inceleyip ekleyelim.</small></span></button>"; }
  };
  document.addEventListener("click", function (x) { if (x.target.closest && x.target.closest("[data-notgonder]")) ac(); });
  if (window.notGonderAc || location.hash === "#not-gonder") setTimeout(ac, 0);
})();
