/* Vampir Köylü: oyuncunun telefonu. Rol sayfada yalnızca kart basılı tutulurken yazılır, bırakınca silinir.
   Gece ekranı herkeste aynıdır (aynı başlık, aynı liste, aynı iki kart): dışarıdan bakan kimin rolü olduğunu anlayamaz. */
(function () {
  "use strict";
  var K = KC_KOY, e = K.e, IK = K.IK, A = "kc-vampir", kok = document.getElementById("vk"), d = null, bag = null, sec = 0, anahtarSon = "", KOD = /^[A-Z0-9]{5}$/, bagli = true, tutulan = null;
  K.manzara(); KC_KOY_SES.kur("oyuncu", false); K.sayac(function (s, dur) { if (s > 0 && s < 6 && !dur && d && (d.asama === "gece" || d.asama === "oylama")) KC_KOY_SES.cal("tik"); });
  kok.innerHTML = '<header class="vk-ust"><button type="button" class="vk-ik" id="vk-geri" aria-label="Geri">' + IK.geri + '</button><p id="vk-kod" data-ceviri-yok></p><div class="vk-ses"></div></header><div class="vk-serit" role="status" hidden></div><section id="vk-e"></section><div class="vk-tut" hidden><div class="vk-tk"><img class="on" alt="" draggable="false"><img class="ark" src="' + K.kart("arka") + '" alt="" draggable="false"></div><div class="vk-ty"></div></div>';
  var ek = document.getElementById("vk-e"), serit = kok.querySelector(".vk-serit"), tut = kok.querySelector(".vk-tut"), ses = kok.querySelector(".vk-ses"), geriB = document.getElementById("vk-geri"); K.sesDugme(ses);
  /* rol görselleri her telefonda hep birlikte iner: hangi kartın indiğinden rol anlaşılmaz */
  setTimeout(function () { ["vampir", "koylu", "doktor", "buyucu"].forEach(function (r) { new Image().src = K.kart(r); }); }, 600);
  function q(s) { return ek.querySelector(s); }
  function kisi(id) { var x = d.kisi.find(function (y) { return y[0] === id; }); return x ? x[1] : ""; }

  /* ---- katılma ---- */
  function giris(hata) {
    d = null; anahtarSon = ""; K.gok("gece"); document.getElementById("vk-kod").textContent = ""; serit.hidden = true; kok.dataset.a = "giris"; var p = new URLSearchParams(location.search), kod = (p.get("oda") || "").toUpperCase(), var_ = KOD.test(kod); if (!var_) kod = "";
    ek.innerHTML = '<div class="vk-g"><h1>Vampir Köylü</h1><p class="vk-alt">' + (var_ ? "Adını yaz, köye gir." : "Sınıfta, 5–60 kişi, herkes kendi telefonunda.") + '</p><form novalidate>' + (var_ ? '<p class="vk-ok">Oyun kodu <b data-ceviri-yok>' + kod + "</b></p>" : '<label><span>Oyun kodu</span><input name="kod" class="kod" maxlength="5" autocomplete="off" autocapitalize="characters" spellcheck="false" inputmode="text"></label>') +
      '<label><span>Adın</span><input name="ad" maxlength="18" autocomplete="off" spellcheck="false" enterkeyhint="go"></label><p class="vk-h" role="alert"></p><button class="vk-d">Köye gir</button></form>' + (var_ ? "" : '<a class="vk-l" href="hakem/">Hakem ol, oda kur</a>') + '<details><summary>Nasıl oynanır?</summary><ul><li>Hakem odayı kurar ve oyunu yönetir. Rolleri sunucu gizlice dağıtır.</li><li>Gece vampirler ortak birini seçer, doktor bir kişiyi korur, büyücü birinin rolünü öğrenir.</li><li>Gündüz konuşur, gizli oyla birini köyden gönderirsiniz.</li><li>Vampirler bitince köy, sayıları kalanlara eşitlenince vampirler kazanır.</li></ul></details></div>';
    var f = q("form"), h = q(".vk-h"); f.ad.value = K.oku("kc-vampir-ad") || ""; h.textContent = hata || ""; if (f.kod) f.kod.oninput = function () { var v = f.kod.value.toLocaleUpperCase("en").replace(/[^A-Z0-9]/g, ""); if (v !== f.kod.value) f.kod.value = v; };
    f.onsubmit = function (x) { x.preventDefault(); var k = f.kod ? f.kod.value : kod, a = f.ad.value.trim().replace(/\s+/g, " "); if (!KOD.test(k)) { h.textContent = "Oyun kodu 5 harf ya da rakamdır"; f.kod.focus(); return; } if (a.length < 2) { h.textContent = "Adını yaz"; f.ad.focus(); return; } K.yaz("kc-vampir-ad", a); q(".vk-d").disabled = true; var o = K.oku(A); gir(k, o && o.kod === k ? o.an : K.rasgele(), a, true); };
  }
  function gir(kod, an, ad, yeni) {
    var once = false; K.uyanik(); if (bag) bag.kapat();
    bag = K.baglan({ kod: kod, ilk: { t: "gir", an: an, ad: ad }, hal: function (v) { bagli = v; seritYaz(); if (!v && !once && yeni && navigator.onLine === false) { bag.kapat(); giris("İnternet bağlantın yok"); } },
      al: function (m) { if (m.t === "say") { if (d) { d.say = m.say; d.kalan = m.kalan; K.sureKur(d); sayYaz(); } return; } if (m.t === "olmaz") { sec = d && d.ben.sec || 0; if (q(".vk-u")) q(".vk-u").textContent = m.m === "gec" ? "" : "Bu kişiyi seçemezsin"; isaret(); return; } if (m.t !== "d") return; if (!once) { once = true; K.yaz(A, { kod: kod, an: an, z: Date.now() }); try { history.replaceState(null, "", "?oda=" + kod); } catch (x) {} } durum(m); },
      bitti: function (n) { birak(); if (n !== "yeni") K.yaz(A, null); if (n === "ciktin") { try { history.replaceState(null, "", location.pathname); } catch (x) {} } else if (n === "kapandi" && d && d.asama === "son") return son(d, true); giris(n === "ciktin" ? "" : K.HATA[n] || K.HATA.sure); } });
  }

  /* ---- oyun ---- */
  function seritYaz() { var t = !bagli && d ? "Bağlantı koptu, yeniden bağlanılıyor" : d && d.dur === "durdu" ? "Hakem oyunu durdurdu" : d && d.dur === "hakem" ? "Hakemin bağlantısı koptu, dönünce oyun sürecek" : d && d.dur === "bekle" ? "Bağlantısı kopan oyuncu bekleniyor" : ""; serit.hidden = !t; if (serit.textContent !== t) serit.textContent = t; }
  function sayYaz() { var s = q("[data-say]"); if (s && d) s.textContent = d.say[0] + " / " + d.say[1]; }
  function durum(m) {
    var once = d; d = m; K.sureKur(m); K.gok(K.gokten(m)); seritYaz(); document.getElementById("vk-kod").textContent = m.kod; if (tutulan) tutYaz();
    if (!once || once.asama !== m.asama || once.tur !== m.tur) { sec = 0; if (once) { var g = { gece: "gece", safak: "sabah", oylama: "oy", karar: "karar", rol: "kart" }[m.asama] || m.asama === "son" && m.sonuc; if (g) KC_KOY_SES.cal(g); } birak(); } if (m.ben.sec) sec = m.ben.sec;
    var an = [m.asama, m.tur, m.ben.sag, m.ben.onay, m.ben.gordu, m.aday, m.asama === "lobi" || m.asama === "tartisma" || m.ben.onay ? "" : m.kisi.length].join(); if (an !== anahtarSon) { anahtarSon = an; kok.dataset.a = m.asama; ciz(); scrollTo(0, 0); } else if (m.asama === "lobi") koylu(); else if (m.asama === "tartisma") listeYaz(); isaret(); sayYaz();
  }
  function bas(t, sure, alt) { return '<div class="vk-b"><h1>' + t + "</h1>" + (sure ? '<b class="vk-sure" data-sure data-ceviri-yok>' + K.sure(K.kalan()) + "</b>" : "") + (alt ? "<p>" + alt + "</p>" : "") + "</div>"; }
  function kart(ne, yazi) { return '<button type="button" class="vk-kart" data-tut="' + ne + '"><img src="' + K.kart("arka") + '" alt="" draggable="false"><span>' + yazi + "</span></button>"; }
  function liste(l) { return '<div class="vk-li' + (l.length > 12 ? " cok" : "") + '" role="group" aria-label="Oyuncular">' + l.map(function (x) { return '<button type="button" data-id="' + x[0] + '" aria-pressed="false" data-ceviri-yok>' + e(x[1]) + "</button>"; }).join("") + "</div>"; }
  function sagOlum() { return '<div class="vk-sy">' + d.kisi.map(function (x) { return '<span data-ceviri-yok' + (x[2] ? "" : ' class="yok"') + ">" + e(x[1]) + "</span>"; }).join("") + "</div>"; }
  function koylu() { var y = q(".vk-kl"); if (!y) return; y.innerHTML = d.kisi.map(function (x) { return '<span data-ceviri-yok' + (x[0] === d.ben.id ? ' class="ben"' : "") + ">" + e(x[1]) + "</span>"; }).join(""); q(".vk-ks").textContent = d.kisi.length + " kişi köyde"; }
  function listeYaz() { var y = q(".vk-sy"); if (y) y.outerHTML = sagOlum(); }
  function ciz() {
    var a = d.asama, b = d.ben, izle = !b.sag && a !== "lobi" ? '<p class="vk-iz">Elendin, artık izliyorsun. Rolünü söyleme, ipucu verme.</p>' : "", h;
    if (a === "lobi") h = '<div class="vk-g">' + bas("Köydesin", false, "Hakem başlatınca kartın gelecek.") + '<p class="vk-ks"></p><div class="vk-kl"></div></div>';
    else if (a === "rol") h = '<div class="vk-o">' + bas("Kartın geldi", true, "Kimse görmeden kartını basılı tut.") + kart("rol", "Basılı tut") + (b.gordu ? '<p class="vk-bek"><span>Rolünü görenler</span> <b data-say data-ceviri-yok></b></p>' : '<button type="button" class="vk-d" data-is="gordum" disabled>Rolümü gördüm</button>') + "</div>";
    else if ((a === "gece" || a === "oylama") && b.sag) {
      var g = a === "gece", l = d.kisi.filter(function (x) { return x[2] && (g || x[0] !== b.id) && (!d.aday || d.aday.indexOf(x[0]) >= 0); });
      if (b.onay) h = '<div class="vk-o">' + bas(g ? "Gece " + d.tur : "Oy verdin", true, g ? "Seçimini yaptın. Kartların yalnızca basılı tutunca açılır." : "Kime oy verdiğini yalnızca hakem görür.") + (g ? '<div class="vk-iki">' + kart("rol", "Rolün") + kart("gece", "Bu gece") + "</div>" : "") + '<p class="vk-bek"><span>Seçimini yapanlar</span> <b data-say data-ceviri-yok></b></p></div>';
      else h = '<div class="vk-s">' + bas(g ? "Gece " + d.tur : d.aday ? "İkinci oylama" : "Oylama", true, g ? "" : d.aday ? "Oylar eşit çıktı. Yalnızca bu kişilerden birini seç." : "Kim köyden gitsin? Oylar gizli.") + (g ? '<div class="vk-go">' + kart("rol", "Basılı tut") + "<p>Kartında bu geceki görevin yazıyor. Sonra bir isim seç.</p></div>" : "") + liste(l) + '<div class="vk-al"><p class="vk-u" role="status"></p><button type="button" class="vk-d" data-is="onay" disabled>' + (g ? "Seçimimi onayla" : "Oyumu ver") + "</button></div></div>";
    }
    else if (a === "gece") h = '<div class="vk-o">' + bas("Gece " + d.tur, true) + izle + "</div>"; else if (a === "oylama") h = '<div class="vk-o">' + bas(d.aday ? "İkinci oylama" : "Oylama", true) + izle + '<p class="vk-bek"><span>Oy verenler</span> <b data-say data-ceviri-yok></b></p></div>';
    else if (a === "safak") { var o = d.olay && d.olay.id; h = '<div class="vk-o buyuk">' + (o ? '<p class="vk-kk">Sabah oldu</p><h1 data-ceviri-yok>' + e(kisi(o)) + "</h1><p>" + (o === b.id ? "Bu gece sen elendin." : "Bu gece köyden ayrıldı.") + "</p>" : '<p class="vk-kk">Sabah oldu</p><h1>Herkes sağ salim</h1><p>Bu gece kimse elenmedi.</p>') + "</div>"; }
    else if (a === "tartisma") h = '<div class="vk-o">' + bas("Tartışma", true, izle ? "" : "Kim vampir olabilir? Konuşun, dinleyin, ikna edin.") + izle + sagOlum() + (b.sag ? '<div class="vk-kc">' + kart("rol", "Rolün") + "</div>" : "") + "</div>";
    else if (a === "karar") { var t = d.olay || {}, ust = Math.max.apply(null, [1].concat((t.oy || []).map(function (x) { return x[1]; }))); h = '<div class="vk-o buyuk">' + (t.id ? '<p class="vk-kk">Köy kararını verdi</p><h1 data-ceviri-yok>' + e(kisi(t.id)) + "</h1><p>" + (t.id === b.id ? "Oylamayla sen elendin." : "Oylamayla köyden gönderildi.") + "</p>" : '<p class="vk-kk">Köy karar veremedi</p><h1>Kimse gitmedi</h1><p>Oylar yine eşit kaldı ya da kimse oy vermedi.</p>') + '<div class="vk-oy">' + (t.oy || []).slice(0, 6).map(function (x) { return "<p><span data-ceviri-yok>" + e(kisi(x[0])) + '</span><i style="--o:' + (x[1] / ust).toFixed(3) + '"></i><b data-ceviri-yok>' + x[1] + "</b></p>"; }).join("") + "</div></div>"; }
    else if (a === "son") return son(d);
    ek.innerHTML = h; if (a === "lobi") koylu();
  }
  function son(m, kapandi) { var v = m.sonuc === "vampir", b = m.ben, kaz = (b.rol === "vampir") === v; ek.innerHTML = '<div class="vk-o buyuk alt"><p class="vk-kk">Oyun bitti</p><h1>' + (v ? "Vampirler kazandı" : "Köy kazandı") + "</h1><p>" + (kapandi ? "Hakem odayı kapattı." : "Burada kal: hakem yeni oyunu kurunca kendiliğinden katılırsın.") + '</p><div class="vk-kc">' + kart("rol", "Rolün") + "</div>" + (kapandi ? '<a class="vk-d" href="/oyunlar/">Oyunlara dön</a>' : "") + "</div>"; ek.dataset.k = kaz ? 1 : 0; }
  function isaret() { ek.querySelectorAll(".vk-li [data-id]").forEach(function (x) { x.setAttribute("aria-pressed", +x.dataset.id === sec); }); var o = q('[data-is="onay"]'); if (o) o.disabled = !sec || !!d.dur || !bagli; }

  /* ---- basılı tutulan kart ---- */
  function tutYaz() {
    var b = d.ben, r = b.rol, y = K.ROL[r], h = "", gor = r; if (!y) return;
    if (tutulan === "gece") {
      var s = (b.bilgi || []).filter(function (x) { return x.tur === d.tur; })[0], ad = K.ad(kisi(b.sec));
      if (r === "buyucu" && s) { gor = s.rol; h = "<h2>" + K.ad(kisi(s.id)) + "</h2><p>" + K.ROL[s.rol][0] + "</p>"; } else h = "<h2>" + ad + "</h2><p>" + (r === "vampir" ? "Bu gece onu seçtin." : r === "doktor" ? "Bu gece onu koruyorsun." : "Ondan şüphelendin. Bunu yalnızca hakem görür.") + "</p>";
    } else h = "<h2>" + y[0] + "</h2><p>" + y[1] + "</p>";
    if (r === "vampir" && b.es && (tutulan === "rol" || b.onay)) h += '<div class="vk-es">' + (b.es.length ? "<h3>Öbür vampirler</h3>" + b.es.map(function (x) { return "<p>" + K.ad(kisi(x[0])) + (x[1] ? "<span>seçti:</span>" + K.ad(kisi(x[1])) : "<span>henüz seçmedi</span>") + "</p>"; }).join("") : "<h3>Tek vampir sensin</h3>") + "</div>";
    if (tutulan === "rol" && b.bilgi) h += '<div class="vk-es"><h3>Öğrendiklerin</h3>' + b.bilgi.map(function (x) { return "<p>" + K.ad(kisi(x.id) || "–") + "<span>" + K.ROL[x.rol][0] + "</span></p>"; }).join("") + "</div>";
    if (tutulan === "rol" && b.son && d.asama === "gece") h += '<div class="vk-es"><h3>Dün gece koruduğun</h3><p>' + K.ad(kisi(b.son)) + "</p></div>";
    tut.querySelector(".on").src = K.kart(gor); var t = tut.querySelector(".vk-ty"); if (t.innerHTML !== h) t.innerHTML = h;
  }
  function tutBas(x) { if (!d || !d.ben.rol) return; tutulan = x; tutYaz(); tut.hidden = false; void tut.offsetWidth; tut.classList.add("ac"); KC_KOY_SES.cal("kart"); var g = q('[data-is="gordum"]'); if (g) g.disabled = false; }
  function birak() { if (!tutulan) return; tutulan = null; tut.classList.remove("ac"); tut.hidden = true; tut.querySelector(".on").removeAttribute("src"); tut.querySelector(".vk-ty").textContent = ""; }
  kok.addEventListener("pointerdown", function (x) { var b = x.target.closest("[data-tut]"); if (b && x.button < 1) { try { b.releasePointerCapture(x.pointerId); } catch (h) {} tutBas(b.dataset.tut); } });
  ["pointerup", "pointercancel", "blur", "pagehide"].forEach(function (x) { addEventListener(x, birak); }); document.addEventListener("visibilitychange", birak);
  kok.addEventListener("keydown", function (x) { var b = x.target.closest("[data-tut]"); if (b && (x.key === " " || x.key === "Enter")) { x.preventDefault(); if (!x.repeat) tutBas(b.dataset.tut); } }); addEventListener("keyup", birak);
  kok.addEventListener("contextmenu", function (x) { if (x.target.closest("[data-tut]") || tutulan) x.preventDefault(); });
  kok.addEventListener("click", function (x) {
    var b = x.target.closest("[data-id],[data-is]"); if (!b || b.disabled || !bag) return;
    if (b.dataset.id) { sec = +b.dataset.id; isaret(); var u = q(".vk-u"); if (u) u.textContent = ""; KC_KOY_SES.cal("sec"); bag.de({ t: "sec", id: sec, onay: false }); }
    else if (b.dataset.is === "onay") { b.disabled = true; KC_KOY_SES.cal("onay"); bag.de({ t: "sec", id: sec, onay: true }); } else if (b.dataset.is === "gordum") { b.disabled = true; bag.de({ t: "gordum" }); }
  });
  /* çıkış: oyun sürerken yanlışlıkla çıkılmasın */
  geriB.onclick = function () { if (!d) { location.href = "/oyunlar/"; return; } if (geriB.dataset.emin) { if (!bag.de({ t: "cik" })) { K.yaz(A, null); location.href = "/oyunlar/"; } delete geriB.dataset.emin; return; } geriB.dataset.emin = 1; serit.hidden = false; serit.textContent = "Oyundan çıkmak için geri düğmesine yeniden dokun"; setTimeout(function () { delete geriB.dataset.emin; seritYaz(); }, 3500); };
  /* telefonu kapanan aynı yere, aynı role döner */
  var o = K.oku(A), p = (new URLSearchParams(location.search).get("oda") || "").toUpperCase(); if (o && o.an && Date.now() - o.z < 4 * 36e5 && (!p || p === o.kod)) { ek.innerHTML = '<div class="vk-o"><p class="vk-bek"><span>Köye dönülüyor</span></p></div>'; gir(o.kod, o.an, K.oku("kc-vampir-ad") || ""); } else giris();
})();
