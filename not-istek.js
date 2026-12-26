/* KampüsCepte — "Not isteği gönder", "Hata bildir" ve "İçerik kaldırma talebi" penceresi (Notlar ve ders sayfası).
   Sunucu ve kayıt yoktur: yazılanlar öğrencinin kendi e-posta uygulamasında hazır mesaj olarak açılır, gönderen öğrencidir.
   Kullanım: data-ni="istek|hata|kaldir" olan her düğme açar (data-ders, data-yer ile önceden doldurulur)  ·  KC_NOTISTEK.ac(tur, { ders, yer }) */
(function () {
  "use strict";
  if (window.KC_NOTISTEK) return;
  var ADRES = "iletisim@kampuscepte.com.tr";
  var TUR = {
    istek: { ad: "Not isteği gönder", konu: "Not isteği", bir: "Hangi dersin notu?", ipucu: "Örneğin: Mukavemet I", iki: "Ne lazım? (isteğe bağlı)", ornek: "Bölümün, sınıfın, eksik konu ya da çıkmış sınav" },
    hata: { ad: "Hata bildir", konu: "Notta hata", bir: "Hata nerede?", ipucu: "Ders, ünite ve sayfa", iki: "Yanlış olan ne?", ornek: "Doğrusunu biliyorsan onu da yaz", iste: 1 },
    kaldir: { ad: "İçerik kaldırma talebi", konu: "İçerik kaldırma talebi", bir: "Hangi içerik?", ipucu: "Ders adı ya da sayfanın bağlantısı", iki: "Neden kaldırılmalı?", ornek: "İçeriğin sahibiysen bunu belirt, sana dönebilelim", iste: 1 }
  };
  var p = null, eski = null;
  function kapat() { if (!p) return; p.remove(); p = null; removeEventListener("keydown", tus, true); try { eski && eski.focus({ preventScroll: true }); } catch (e) {} }
  function tus(e) {
    if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); kapat(); return; }
    if (e.key !== "Tab") return;
    var l = p.querySelectorAll("button,input,textarea"), i = [].indexOf.call(l, document.activeElement);
    if (i < 0 || (e.shiftKey ? i === 0 : i === l.length - 1)) { e.preventDefault(); l[e.shiftKey ? l.length - 1 : 0].focus(); }
  }
  function ac(tur, b) {
    var t = TUR[tur]; if (!t) return; kapat(); b = b || {}; eski = document.activeElement;
    p = document.createElement("div"); p.className = "ni-perde";
    p.innerHTML = '<form class="ni" role="dialog" aria-modal="true" aria-label="' + t.ad + '"><div class="ni-ust"><h3>' + t.ad + '</h3><button type="button" class="ni-x" aria-label="Kapat"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div>' +
      '<label class="ka"><span>' + t.bir + '</span><input type="text" maxlength="160" required autocomplete="off" placeholder="' + t.ipucu + '"></label>' +
      '<label class="ka"><span>' + t.iki + '</span><textarea rows="4" maxlength="1200"' + (t.iste ? " required" : "") + ' placeholder="' + t.ornek + '"></textarea></label>' +
      '<p class="ni-not" role="status">E-posta uygulaman hazır mesajla açılır, göndermek sana kalır.</p><button type="submit" class="kd">E-postayı hazırla</button><button type="button" class="kd ikincil" data-k>Metni kopyala</button></form>';
    var f = p.querySelector("form"), a = f.querySelector("input"), y = f.querySelector("textarea"), n = f.querySelector(".ni-not");
    a.value = [b.ders, b.yer].filter(Boolean).join(", ");
    var metin = function () { return t.bir + "\n" + a.value.trim() + (y.value.trim() ? "\n\n" + t.iki + "\n" + y.value.trim() : "") + "\n\nSayfa: " + location.href; };
    f.onsubmit = function (e) { e.preventDefault(); location.href = "mailto:" + ADRES + "?subject=" + encodeURIComponent(t.konu + ": " + a.value.trim()) + "&body=" + encodeURIComponent(metin().replace(/\n/g, "\r\n")); n.textContent = "E-posta uygulaman açılmadıysa metni kopyalayıp adresimize gönderebilirsin: " + ADRES; };
    f.querySelector("[data-k]").onclick = function () {
      if (!f.reportValidity()) return;
      var ol = function () { n.textContent = "Metin kopyalandı. Şu adrese gönder: " + ADRES; }, ol2 = function () { n.textContent = "Kopyalanamadı. Bize şu adresten yazabilirsin: " + ADRES; };
      try { navigator.clipboard.writeText(metin()).then(ol, ol2); } catch (e) { ol2(); }
    };
    f.querySelector(".ni-x").onclick = kapat; p.onclick = function (e) { if (e.target === p) kapat(); };
    addEventListener("keydown", tus, true); document.body.appendChild(p); (a.value ? y : a).focus();
  }
  document.addEventListener("click", function (e) { var b = e.target.closest && e.target.closest("[data-ni]"); if (b) { e.preventDefault(); ac(b.dataset.ni, { ders: b.dataset.ders, yer: b.dataset.yer }); } });
  var S = function (d) { return '<span class="kl-ik"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + "</svg></span>"; };
  var IK = { istek: S('<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5M12 11.500v6M9 14.500h6"/>'), hata: S('<path d="M12 4l9 16H3zM12 10v4M12 17h.01"/>'), kaldir: S('<path d="M12 3l7 3v5.500c0 4.300-2.900 7.900-7 9.500-4.100-1.600-7-5.200-7-9.500V6zM9.500 9.500l5 5M14.500 9.500l-5 5"/>') };
  window.KC_NOTISTEK = {
    ac: ac, kapat: kapat, acik: function () { return !!p; },
    /* Sayfa altındaki üç satır */
    satirlar: function (ders) {
      var d = ders ? ' data-ders="' + String(ders).replace(/&/g, "&amp;").replace(/"/g, "&quot;") + '"' : "", s = function (k, alt) { return '<button type="button" class="kl-s" data-ni="' + k + '"' + (k === "istek" ? "" : d) + ">" + IK[k] + '<span class="kl-or"><b>' + TUR[k].ad + "</b><small>" + alt + "</small></span></button>"; };
      return '<div class="kl ni-s">' + s("istek", "Aradığın ders ya da konu yoksa yaz.") + s("hata", "Notta ya da cevapta gördüğün yanlışı bildir.") + s("kaldir", "Sana ait bir içeriğin kaldırılmasını iste.") + "</div>";
    }
  };
})();
