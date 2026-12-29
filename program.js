/* Akademik profil (Ayarlar) + haftalık ders programı kartı.
   Bölüm: YBS (genel takvim) veya Tıp (F.Ü. Tıp Fakültesi 1-3. sınıf). Seçim telefonda saklanır. */
(function () {
  var GUNLER = ["Pazartesi", "Salı", "Çarşamba", "Perşembe", "Cuma"], KISA = ["Pzt", "Sal", "Çar", "Per", "Cum"];
  var BOLUMLER = [
    ["Tıp Fakültesi", ["Tıp"]],
    ["Diş Hekimliği Fakültesi", ["Diş Hekimliği"]],
    ["Eczacılık Fakültesi", ["Eczacılık"]],
    ["Veteriner Fakültesi", ["Veteriner"]],
    ["İktisadi ve İdari Bilimler Fakültesi", ["Çalışma Ekonomisi ve Endüstri İlişkileri", "İktisat", "İşletme", "Maliye", "Siyaset Bilimi ve Kamu Yönetimi", "Sosyal Hizmet", "Yönetim Bilişim Sistemleri"]],
    ["Mühendislik Fakültesi", ["Bilgisayar Mühendisliği", "Elektrik-Elektronik Mühendisliği", "İnşaat Mühendisliği", "Kimya Mühendisliği", "Makine Mühendisliği", "Mekatronik Mühendisliği", "Yapay Zeka ve Veri Mühendisliği"]],
    ["Teknoloji Fakültesi", ["Adli Bilişim Mühendisliği", "Makine Mühendisliği (Teknoloji)", "Otomotiv Mühendisliği", "Yazılım Mühendisliği"]],
    ["Fen Fakültesi", ["Biyoloji", "Fizik", "İstatistik", "Kimya", "Matematik", "Moleküler Biyoloji ve Genetik"]],
    ["Sağlık Bilimleri Fakültesi", ["Beslenme ve Diyetetik", "Ebelik", "Fizyoterapi ve Rehabilitasyon", "Hemşirelik"]],
    ["Eğitim Fakültesi", ["İlköğretim Matematik Öğretmenliği", "İngilizce Öğretmenliği", "Okul Öncesi Öğretmenliği", "Rehberlik ve Psikolojik Danışmanlık", "Sınıf Öğretmenliği", "Sosyal Bilgiler Öğretmenliği", "Türkçe Öğretmenliği"]],
    ["İnsan ve Toplum Bilimleri Fakültesi", ["Alman Dili ve Edebiyatı", "Çağdaş Türk Lehçeleri ve Edebiyatları", "Coğrafya", "İngiliz Dili ve Edebiyatı", "Sanat Tarihi", "Sosyoloji", "Tarih", "Türk Dili ve Edebiyatı"]],
    ["İletişim Fakültesi", ["Gazetecilik", "Görsel İletişim Tasarımı", "Halkla İlişkiler ve Tanıtım", "Radyo, Televizyon ve Sinema"]],
    ["İlahiyat Fakültesi", ["İlahiyat"]],
    ["Spor Bilimleri Fakültesi", ["Spor Yöneticiliği"]],
    ["Su Ürünleri Fakültesi", ["Su Ürünleri Mühendisliği"]],
    ["Sivil Havacılık Yüksekokulu", ["Havacılık Elektrik ve Elektroniği", "Uçak Bakım ve Onarım"]],
    ["Sağlık Hizmetleri MYO", ["Anestezi", "Fizyoterapi (Ön Lisans)", "Odyometri", "Otopsi Yardımcılığı", "Tıbbi Dokümantasyon ve Sekreterlik", "Tıbbi Görüntüleme Teknikleri", "Tıbbi Laboratuvar Teknikleri"]],
    ["Teknik Bilimler MYO", ["Bilgisayar Programcılığı", "Biyomedikal Cihaz Teknolojisi", "Elektrik", "Elektronik Teknolojisi", "Grafik Tasarımı", "Hibrid ve Elektrikli Taşıtlar Teknolojisi", "İç Mekan Tasarımı", "İnşaat Teknolojisi", "İş Sağlığı ve Güvenliği", "Makine", "Mekatronik", "Mimari Restorasyon", "Otomotiv Teknolojisi"]],
    ["Sosyal Bilimler MYO", ["Aşçılık", "Bankacılık ve Sigortacılık", "Büro Yönetimi ve Yönetici Asistanlığı", "Dış Ticaret", "İşletme Yönetimi", "Muhasebe ve Vergi Uygulamaları", "Pazarlama", "Turizm ve Otel İşletmeciliği", "Yerel Yönetimler"]],
    ["Diğer MYO'lar", ["Alternatif Enerji Kaynakları Teknolojisi", "Bahçe Tarımı", "Organik Tarım", "Raylı Sistemler Makinistliği", "Atçılık ve Antrenörlüğü", "Harita ve Kadastro", "Laborant ve Veteriner Sağlık", "Çevre Koruma ve Kontrol", "Elektrik Enerjisi Üretim, İletim ve Dağıtımı", "Geoteknik", "Gıda Teknolojisi", "Peyzaj ve Süs Bitkileri Yetiştiriciliği", "Çocuk Gelişimi", "Tapu ve Kadastro", "Doğalgaz ve Tesisatı Teknolojisi", "Endüstri Ürünleri Tasarımı", "Giyim Üretim Teknolojisi", "Kaynak Teknolojisi", "Kimya Teknolojisi", "Yapı Denetimi", "Eczane Hizmetleri", "Evde Hasta Bakımı", "İlk ve Acil Yardım", "Optisyenlik", "Sağlık Kurumları İşletmeciliği"]]
  ];
  window.KC_BOLUM_LISTESI = BOLUMLER;
  var st = document.createElement("style");
  st.textContent =
    ".kc-prog[hidden]{display:none}.kc-prog{padding:20px 18px 18px;margin-top:14px;position:relative}" +
    ".kc-pust{display:flex;align-items:center;gap:8px}.kc-pust>div{flex:1;min-width:0}.kc-prog h2{margin:0;font:800 23px/1.15 var(--font-b);letter-spacing:-.035em}.kc-prog .alt{margin-top:4px;color:var(--soluk);font:500 14px/1.4 var(--font)}" +
    ".kc-ok{all:unset;cursor:pointer;width:42px;height:42px;border-radius:14px;display:grid;place-items:center;background:var(--mavi-acik);color:var(--mavi);flex:none}.kc-ok svg{width:18px;height:18px}.kc-ok:disabled{opacity:.35;cursor:default}[dir=rtl] .kc-ok svg{transform:scaleX(-1)}" +
    ".kc-gunler{display:grid;grid-template-columns:repeat(5,1fr);gap:7px;margin:16px 0 0}" +
    ".kc-gun{all:unset;box-sizing:border-box;cursor:pointer;text-align:center;border-radius:15px;padding:9px 0 8px;font:600 13px/1.2 var(--font);background:var(--kart-2);color:var(--soluk);border:1.5px solid transparent}" +
    ".kc-gun b{display:block;margin-top:2px;font:800 19px/1.15 var(--font);color:var(--yazi);font-variant-numeric:tabular-nums}.kc-gun i{display:flex;justify-content:center;gap:3px;height:5px;margin-top:5px}.kc-gun i u{width:5px;height:5px;border-radius:50%;background:var(--mavi);text-decoration:none}" +
    ".kc-gun.bugun{border-color:var(--mavi)}.kc-gun.aktif{background:var(--dolgu);border-color:var(--dolgu);color:var(--vurgu-yazi)}.kc-gun.aktif b{color:inherit}.kc-gun.aktif i u{background:currentColor}.kc-gun:focus-visible,.kc-ok:focus-visible{outline:3px solid var(--mavi);outline-offset:2px}" +
    /* şu an / sıradaki ders panosu */
    ".kc-simdi{position:relative;margin-top:14px;padding:17px 17px 18px;border-radius:20px;background:var(--gece);color:#fff;overflow:hidden}.kc-simdi small{display:flex;align-items:center;gap:8px;font:700 13.5px/1.3 var(--font);color:var(--gece-yazi)}.kc-simdi.canli small::before{content:'';width:8px;height:8px;border-radius:50%;background:var(--menu-cizgi,var(--ikincil))}" +
    ".kc-simdi b{display:block;margin-top:6px;font:800 21px/1.22 var(--font-b);letter-spacing:-.03em;text-wrap:balance}.kc-simdi .yer{margin-top:7px;font:500 14px/1.45 var(--font);color:rgba(255,255,255,.82)}" +
    ".kc-simdi .kal{display:flex;align-items:baseline;gap:8px;margin-top:14px;font:600 14.5px/1.3 var(--font);color:rgba(255,255,255,.86)}.kc-simdi .kal strong{font:800 30px/1 var(--font);letter-spacing:-.03em;color:#fff;font-variant-numeric:tabular-nums}" +
    ".kc-simdi .cub{height:7px;margin-top:13px;border-radius:9px;background:rgba(255,255,255,.18);overflow:hidden}.kc-simdi .cub i{display:block;height:100%;border-radius:9px;background:var(--menu-cizgi,var(--mavi))}" +
    ".kc-simdi .son{margin-top:14px;padding-top:13px;border-top:1px solid rgba(255,255,255,.16);font:500 14px/1.45 var(--font);color:rgba(255,255,255,.82)}.kc-simdi .son em{font-style:normal;font-weight:700;color:#fff}" +
    /* günün çizelgesi */
    ".kc-liste{margin:16px 0 0;padding:0;list-style:none}.kc-ders{position:relative;display:grid;grid-template-columns:52px minmax(0,1fr);gap:0 26px;padding-bottom:12px}.kc-ders::before{content:'';position:absolute;top:22px;bottom:-14px;inset-inline-start:64px;width:2px;background:var(--cizgi)}.kc-ders:last-child::before{display:none}.kc-ders:last-child{padding-bottom:0}" +
    ".kc-ders::after{content:'';position:absolute;top:15px;inset-inline-start:59px;box-sizing:border-box;width:12px;height:12px;border-radius:50%;border:3px solid var(--mavi);background:var(--kart)}" +
    ".kc-saat{padding-top:10px;text-align:end;font:700 14.5px/1.35 var(--font);font-variant-numeric:tabular-nums;color:var(--yazi)}.kc-saat span{display:block;font-weight:500;font-size:13px;color:var(--soluk)}" +
    ".kc-kart{display:block;min-width:0;padding:11px 14px 12px;border-radius:16px;background:var(--kart-2);color:inherit;text-decoration:none}.kc-kart b{display:block;font:700 15.5px/1.32 var(--font);letter-spacing:-.01em;overflow-wrap:anywhere;text-wrap:balance}.kc-kart .bil{display:flex;flex-wrap:wrap;gap:3px 14px;margin-top:6px;font:500 13.5px/1.4 var(--font);color:var(--soluk)}.kc-kart .bil span{display:inline-flex;align-items:center;gap:5px}.kc-kart .bil svg{width:14px;height:14px;flex:none}" +
    ".kc-kart .par{display:block;margin-top:7px;padding-top:7px;border-top:1px solid var(--cizgi);font:500 14px/1.4 var(--font)}.kc-kart .par em{display:block;font:700 13px/1.4 var(--font);color:var(--mavi)}.kc-kart .et{display:inline-block;margin:0 0 5px;margin-inline-end:6px;padding:3px 8px;border-radius:7px;background:var(--mavi-acik);color:var(--mavi);font:700 12px/1.3 var(--font)}" +
    ".kc-ders.gecti .kc-kart,.kc-ders.gecti .kc-saat{opacity:.66}.kc-ders.gecti::after{border-color:var(--cam-kenar);background:var(--cam-kenar)}.kc-ders.simdi .kc-kart{background:var(--mavi-acik);box-shadow:inset 0 0 0 2px var(--mavi)}.kc-ders.simdi::after{background:var(--mavi)}" +
    ".kc-ders.ara .kc-kart{padding:9px 14px;border:1.5px dashed var(--cam-kenar);background:none;font:500 14px/1.4 var(--font);color:var(--soluk)}.kc-ders.ara::after{width:8px;height:8px;top:16px;inset-inline-start:61px;border:0;background:var(--cam-kenar)}.kc-ders.ara .kc-saat{font-weight:500;color:var(--soluk)}" +
    ".kc-bos{display:grid;justify-items:center;padding:18px 6px 4px;text-align:center}.kc-bos img{width:150px;height:auto;margin-bottom:10px}.kc-bos b{font:800 18px/1.3 var(--font-b);letter-spacing:-.025em}.kc-bos p{max-width:32em;margin:6px 0 0;font:500 14.5px/1.5 var(--font);color:var(--soluk)}.kc-bos p em{font-style:normal;font-weight:700;color:var(--yazi)}" +
    "@media(min-width:821px){.kc-prog{padding:26px 28px 26px}.kc-prog h2{font-size:27px}}";
  document.head.appendChild(st);

  function iso(d) { return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); }
  function pazartesiOf(d) { var x = new Date(d); x.setHours(0, 0, 0, 0); var g = (x.getDay() + 6) % 7; x.setDate(x.getDate() - g); return x; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function profil() { return akademikProfil(); }

  var tipVeri = {}, adliVeri = null, hafta = null, gun = 0;      /* hafta: gösterilen haftanın pazartesisi */
  function varsayilanHafta() {
    var d = simdi(); d.setHours(0, 0, 0, 0);
    if (d.getDay() === 6) d.setDate(d.getDate() + 2); else if (d.getDay() === 0) d.setDate(d.getDate() + 1);
    hafta = pazartesiOf(d); gun = (d.getDay() + 6) % 7;
  }

  function ybsProgram(sinif) {
    var liste = (typeof ybsDersleri !== "undefined" && ybsDersleri[sinif]) || [];
    var out = [[], [], [], [], []];
    liste.forEach(function (d) {
      var i = GUNLER.indexOf(d.gun); if (i < 0 || !d.saat) return;
      var m = d.saat.match(/(\d{1,2})[:.](\d{2})\s*[–-]\s*(\d{1,2})[:.](\d{2})/);
      out[i].push({ s: m ? m[1].padStart(2, "0") + "." + m[2] : d.saat, e: m ? m[3].padStart(2, "0") + "." + m[4] : "", d: d.ad, hoca: d.hoca, yer: d.yer, link: d.link });
    });
    out.forEach(function (g) { g.sort(function (a, b) { return a.s < b.s ? -1 : 1; }); });
    return out;
  }

  function haftaBul(veri, pz) {
    var k = iso(pz);
    for (var i = 0; i < veri.haftalar.length; i++) { var w = veri.haftalar[i]; if (w.gunler[0] === k || w.gunler.indexOf(k) === 0) return w; }
    return veri.haftalar.filter(function (w) { return w.gunler.some(function (g) { return g === k; }); })[0] || null;
  }

  /* ---------- veri: herhangi bir günün dersleri ---------- */
  function simdi() { return window.KC_SIMDI ? new Date(window.KC_SIMDI) : new Date(); }
  function dk(t) { var m = String(t).match(/(\d{1,2})[.:](\d{2})/); return m ? +m[1] * 60 + +m[2] : null; }
  function ders(x, tip) {
    var o = window.kcDersAdi ? kcDersAdi(x.d, tip === "tip" ? x.h : "") : { ad: x.d, hoca: "", grup: "", kod: "" };
    return { s: x.s, e: x.e, bas: dk(x.s), bit: dk(x.e), ad: o.ad, kod: o.kod || x.kod || "", hoca: tip === "tip" ? o.hoca : x.hoca || "", yer: tip === "adli" ? x.h || "" : x.yer || "",
      lab: o.lab, grup: o.grup, sube: x.sube || "", bos: o.bos, tatil: o.tatil, sinav: o.sinav, parcalar: o.parcalar, link: x.link || "" };
  }
  /* Güz programı elde: ders dönemi dışında, tatilde ve sınav haftalarında ders gösterilmez; nedeni yazılır. */
  function gunDurumu(k, p) {
    if (typeof takvim === "undefined" || p.bolum === "tip") return "";
    var o = takvim.filter(function (t) { return k >= t.bas && k <= (t.bit || t.bas) && ((t.tur === "tatil" && !(t.yarim && k === t.bas)) || /^(Final|Bütünleme)/.test(t.ad)); })[0];
    if (o) return o.ad;
    if (k < "2026-09-01" || k > "2026-12-31") return k > "2026-12-31" && k < "2027-02-08" ? "Yarıyıl arası" : "Program henüz eklenmedi";
    return "";
  }
  function gunDersleri(d, p) {
    var k = iso(d), i = (d.getDay() + 6) % 7, l = [];
    if (i > 4) return [];
    if (p.bolum === "tip") {
      var v = tipVeri[p.sinif], w = v && haftaBul(v, pazartesiOf(d));
      l = ((w && w.p[w.gunler.indexOf(k)]) || []).map(function (x) { return ders(x, "tip"); });
    } else if (gunDurumu(k, p)) return [];
    else if (p.bolum === "adli") {
      ((adliVeri["o" + p.ogretim] || {})[p.sinif] || []).forEach(function (e) {
        if (e.g !== i || (p.sube !== "0" && e.sube && String(e.sube) !== p.sube)) return;
        l.push(ders({ s: e.s, e: e.e, d: e.d, h: e.h, sube: e.sube && p.sube === "0" ? e.sube : "" }, "adli"));
      });
    } else l = ybsProgram(p.sinif)[i].map(function (x) { return ders(x, "ybs"); });
    return l.sort(function (a, b) { return a.bas - b.bas; });
  }
  function gercek(l) { return l.filter(function (x) { return !x.bos && !x.tatil; }); }
  function sonrakiDersGunu(d, p) {
    for (var n = 1; n < 22; n++) { var x = new Date(d.getFullYear(), d.getMonth(), d.getDate() + n), l = gercek(gunDersleri(x, p)); if (l.length) return { d: x, n: n, l: l }; }
    return null;
  }
  function sureYaz(m) { var s = Math.floor(m / 60), r = m % 60; return (s ? s + " sa" : "") + (s && r ? " " : "") + (r || !s ? r + " dk" : ""); }
  function gunYaz(n, d) { return n === 1 ? "yarın" : d.toLocaleDateString("tr-TR", n < 7 ? { weekday: "long" } : { day: "numeric", month: "long", weekday: "long" }); }
  function dersYeri(x) { return [x.hoca, x.yer].filter(Boolean).map(function (y) { return '<span data-ceviri-yok>' + esc(y) + "</span>"; }).join(" · "); }
  var IK = {
    kisi: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4.5 20.5c.8-4 3.700-6 7.500-6s6.700 2 7.500 6"/></svg>',
    yer: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21.500s7-6 7-11.500a7 7 0 1 0-14 0c0 5.500 7 11.500 7 11.500z"/><circle cx="12" cy="10" r="2.500"/></svg>',
    ok: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>'
  };

  /* Bugün için pano: şu anki ders, sıradaki ders ve başlamasına kalan süre */
  function pano(l, p) {
    var t = simdi(), m = t.getHours() * 60 + t.getMinutes(), g = gercek(l), su = g.filter(function (x) { return x.bas <= m && (x.bit || x.bas + 45) > m; })[0], son = g.filter(function (x) { return x.bas > m; })[0], h = "";
    if (!g.length) return "";
    if (su) {
      h = '<div class="kc-simdi canli"><small>Şu an derste</small><b data-ceviri-yok>' + esc(su.ad) + '</b>' + (dersYeri(su) ? '<div class="yer">' + dersYeri(su) + "</div>" : "") +
        '<div class="cub"><i style="width:' + Math.round((m - su.bas) / (su.bit - su.bas) * 100) + '%"></i></div><div class="kal"><strong>' + sureYaz(su.bit - m) + "</strong> <span>sonra bitiyor</span></div>" +
        (son ? '<div class="son"><span>Sıradaki ders</span>: <em data-ceviri-yok>' + esc(son.ad) + "</em>, " + son.s + "</div>" : '<div class="son">Bu, bugünün son dersi.</div>') + "</div>";
    } else if (son) {
      h = '<div class="kc-simdi"><small>Sıradaki ders</small><b data-ceviri-yok>' + esc(son.ad) + '</b><div class="yer">' + son.s + (son.e ? "–" + son.e : "") + (dersYeri(son) ? " · " + dersYeri(son) : "") + "</div>" +
        '<div class="kal"><strong>' + sureYaz(son.bas - m) + "</strong> <span>sonra başlıyor</span></div></div>";
    } else {
      var y = sonrakiDersGunu(t, p);
      h = '<div class="kc-simdi"><small>Bugün</small><b>Dersler bitti</b>' + (y ? '<div class="son"><span>Sıradaki ders</span>: <em data-ceviri-yok>' + esc(y.l[0].ad) + "</em>, <span>" + gunYaz(y.n, y.d) + "</span> " + y.l[0].s + "</div>" : "") + "</div>";
    }
    return h;
  }
  function satir(x, durum) {
    var bil = (x.hoca ? '<span data-ceviri-yok>' + IK.kisi + esc(x.hoca) + "</span>" : "") + (x.yer ? '<span data-ceviri-yok>' + IK.yer + esc(x.yer) + "</span>" : "");
    var et = (x.lab ? '<span class="et">Laboratuvar</span>' : "") + (x.sinav ? '<span class="et">Sınav</span>' : "") + (x.grup ? '<span class="et">' + x.grup + " grubu</span>" : "") + (x.sube ? '<span class="et">Şube ' + x.sube + "</span>" : "");
    var ad = x.parcalar ? x.parcalar.map(function (q) { return '<span class="par"><em>' + (q.alan ? '<span>' + q.alan + "</span>" : "") + (q.grup ? (q.alan ? ", " : "") + "<span>" + q.grup + " grubu</span>" : "") + '</em><span data-ceviri-yok>' + esc(q.ad) + "</span></span>"; }).join("") : '<b data-ceviri-yok>' + esc(x.ad) + "</b>";
    var ic = et + ad + (bil ? '<span class="bil">' + bil + "</span>" : "");
    return '<li class="kc-ders ' + durum + '"><div class="kc-saat">' + esc(x.s) + (x.e ? "<span>" + esc(x.e) + "</span>" : "") + "</div>" + (x.link ? '<a class="kc-kart" href="' + esc(x.link) + '">' + ic + "</a>" : '<div class="kc-kart">' + ic + "</div>") + "</li>";
  }
  function araSatir(s, e, durum) { return '<li class="kc-ders ara ' + durum + '"><div class="kc-saat">' + s + '</div><div class="kc-kart">' + sureYaz(dk(e) - dk(s)) + " boş</div></li>"; }

  function ciz() {
    var kutu = document.getElementById("kc-program"); if (!kutu) return;
    var p = profil(), tip = p.bolum === "tip";
    if (p.bolum === "genel") { kutu.hidden = true; kutu.innerHTML = ""; return; }
    kutu.hidden = false;
    if (!hafta) varsayilanHafta();
    var bugun = simdi(), bugunIso = iso(bugun);
    var baslik = (tip ? "Tıp " : p.bolum === "adli" ? "Adli Bilişim " : "YBS ") + p.sinif + ". sınıf";
    function bosEkran(b, a) { return '<div class="kc-bos"><img src="/gorseller/sayfa/bos.webp?v=1" alt="" loading="lazy"><b>' + b + "</b>" + (a ? "<p>" + a + "</p>" : "") + "</div>"; }
    if (tip && +p.sinif > 3) { kutu.innerHTML = '<div class="kc-pust"><div><h2>Ders programı</h2><div class="alt">' + esc(baslik) + "</div></div></div>" + bosEkran("Klinik staj dönemi", "4–6. sınıfta staj rotasyonları olduğu için haftalık ders programı gösterilmiyor. Takvim ve sınav tarihleri aşağıda."); return; }
    if ((tip && !tipVeri[p.sinif]) || (p.bolum === "adli" && !adliVeri)) {
      kutu.innerHTML = '<div class="kc-bos"><p>Program yükleniyor…</p></div>';
      fetch(tip ? "/tip/sinif" + p.sinif + ".json" : "/adli/program.json").then(function (r) { return r.json(); }).then(function (j) { if (tip) tipVeri[p.sinif] = j; else adliVeri = j; ciz(); })
        .catch(function () { kutu.innerHTML = bosEkran("Ders programı yüklenemedi", '<button type="button" class="btn ana" style="margin-top:8px">Tekrar dene</button>'); kutu.querySelector("button").onclick = ciz; });
      return;
    }
    var gunler = []; for (var i = 0; i < 5; i++) gunler.push(new Date(hafta.getFullYear(), hafta.getMonth(), hafta.getDate() + i));
    var hepsi = gunler.map(function (d) { return gunDersleri(d, p); }), v = tipVeri[p.sinif];
    var ilkHafta = tip && iso(hafta) <= v.haftalar[0].gunler[0], sonHafta = tip && iso(hafta) >= v.haftalar[v.haftalar.length - 1].gunler[0];
    var ay = gunler[0].toLocaleDateString("tr-TR", { day: "numeric", month: "long" }) + " – " + gunler[4].toLocaleDateString("tr-TR", { day: "numeric", month: "long" });
    var html = '<div class="kc-pust"><div><h2>Ders programı</h2><div class="alt"><span>' + esc(baslik) + "</span> · <span>" + (tip ? ay : p.bolum === "adli" ? p.ogretim + ". öğretim" : "Güz dönemi") + "</span>" + (p.bolum === "adli" && p.sube !== "0" ? " · <span>Şube " + p.sube + "</span>" : "") + "</div></div>" +
      (tip ? '<button class="kc-ok" data-y="-1" aria-label="Önceki hafta"' + (ilkHafta ? " disabled" : "") + ">" + IK.ok + '</button><button class="kc-ok" data-y="1" aria-label="Sonraki hafta"' + (sonHafta ? " disabled" : "") + ">" + IK.ok.replace("M15 5l-7 7 7 7", "M9 5l7 7-7 7") + "</button>" : "") + "</div>";
    html += '<div class="kc-gunler">' + gunler.map(function (d, i) {
      var n = Math.min(4, gercek(hepsi[i]).length), nk = ""; while (n--) nk += "<u></u>";
      return '<button type="button" class="kc-gun' + (i === gun ? " aktif" : "") + (iso(d) === bugunIso ? " bugun" : "") + '" data-g="' + i + '" aria-pressed="' + (i === gun) + '"><span>' + KISA[i] + "</span><b>" + d.getDate() + "</b><i>" + nk + "</i></button>";
    }).join("") + "</div>";
    var secili = gunler[gun], k = iso(secili), l = hepsi[gun], buGun = k === bugunIso, m = bugun.getHours() * 60 + bugun.getMinutes();
    var tatil = l.filter(function (x) { return x.tatil; })[0], g = gercek(l);
    if (!g.length) {
      var neden = tatil ? tatil.ad : gunDurumu(k, p), y = sonrakiDersGunu(buGun || k > bugunIso ? secili : bugun, p);
      var ilkBaslik = neden === "Program henüz eklenmedi" ? "Bu dönemin programı henüz eklenmedi" : neden ? neden : l.length ? "Serbest çalışma günü" : buGun ? "Bugün ders yok" : "Bu gün ders yok";
      html += bosEkran(ilkBaslik, y ? '<span>Sıradaki ders</span>: <em data-ceviri-yok>' + esc(y.l[0].ad) + "</em>, <span>" + (buGun ? gunYaz(y.n, y.d) : y.d.toLocaleDateString("tr-TR", { day: "numeric", month: "long", weekday: "long" })) + "</span> " + y.l[0].s : "");
    } else {
      if (buGun) html += pano(l, p);
      var onceki = null;
      html += '<ol class="kc-liste">' + l.map(function (x) {
        var d = !buGun ? "" : x.bit && x.bit <= m ? "gecti" : x.bas <= m ? "simdi" : "", h = "";
        if (x.tatil) return "";
        if (onceki && x.bas - onceki.bit >= 45) h = araSatir(onceki.e, x.s, buGun && x.bas <= m ? "gecti" : "");
        onceki = x;
        return h + (x.bos ? '<li class="kc-ders ara ' + (d === "gecti" ? d : "") + '"><div class="kc-saat">' + x.s + '</div><div class="kc-kart">Serbest çalışma</div></li>' : satir(x, d));
      }).join("") + "</ol>";
    }
    kutu.innerHTML = html;
    kutu.querySelectorAll(".kc-gun").forEach(function (b) { b.onclick = function () { gun = +b.dataset.g; ciz(); }; });
    kutu.querySelectorAll(".kc-ok").forEach(function (b) { b.onclick = function () { hafta = new Date(hafta.getFullYear(), hafta.getMonth(), hafta.getDate() + 7 * +b.dataset.y); ciz(); }; });
  }

  function kartEkle() {
    var ana = document.getElementById("ana-durum"); if (!ana || document.getElementById("kc-program")) return;
    var k = document.createElement("div"); k.id = "kc-program"; k.className = "kc-prog cam"; k.hidden = true; ana.insertAdjacentElement("afterend", k);
    var v = document.createElement("div"); v.id = "kc-vize"; v.hidden = true; k.insertAdjacentElement("afterend", v);
  }

  function ayarEkle() {
    var form = document.getElementById("ayar-form"); if (!form || document.getElementById("kc-akademik")) return;
    var grup = form.closest(".ayar-grup"); if (!grup) return;
    var g = document.createElement("div"); g.className = "ayar-grup"; g.id = "kc-akademik";
    var opts = '<option value="">Bölümünü seç…</option>' + BOLUMLER.map(function (f) {
      return '<optgroup label="' + esc(f[0]) + '">' + f[1].map(function (b) { return '<option value="' + esc(b) + '">' + esc(b) + '</option>'; }).join("") + '</optgroup>';
    }).join("") + '<option value="__diger">Listede yok / diğer</option>';
    g.innerHTML = '<h3 class="ayar-grup-baslik">Bölüm ve Sınıf</h3>' +
      '<p style="margin:0 0 10px;font-size:13px;color:var(--soluk)">Fırat Üniversitesi bölümünü seç; akademik takvim ve (varsa) haftalık ders programı ona göre görünür.</p>' +
      '<select id="kc-bolum-sel" aria-label="Bölüm" style="width:100%;padding:12px;border-radius:var(--r-2);border:1.5px solid color-mix(in srgb,var(--yazi) 15%,transparent);font:inherit;font-weight:600;background:var(--kart);color:inherit">' + opts + '</select>' +
      '<div id="kc-sinif-blok" style="margin-top:12px"><div class="dil-sec" id="kc-sinif-sec" role="group" aria-label="Sınıf" style="grid-template-columns:repeat(3,1fr)"></div></div>' +
      '<div id="kc-adli-blok" hidden style="margin-top:12px;display:grid;gap:10px"><div><div style="font-size:12.5px;font-weight:700;color:var(--soluk);margin-bottom:6px">Öğretim türü</div><div class="dil-sec" id="kc-og-sec" style="grid-template-columns:repeat(2,1fr)"></div></div><div><div style="font-size:12.5px;font-weight:700;color:var(--soluk);margin-bottom:6px">Şube (lab ve bazı dersler şubeye göre değişir)</div><div class="dil-sec" id="kc-sube-sec" style="grid-template-columns:repeat(3,1fr)"></div></div></div>' +
      '<p id="kc-akademik-not" style="margin:10px 0 0;font-size:12.5px;color:var(--soluk)"></p>';
    grup.insertAdjacentElement("beforebegin", g);
    g.querySelector("#kc-bolum-sel").onchange = function () { kaydet(this.value === "__diger" ? "" : this.value, null, null, null); };
    ayarCiz();
  }
  function ayarCiz() {
    var p = profil(), sinifSec = document.getElementById("kc-sinif-sec"); if (!sinifSec) return;
    var sel = document.getElementById("kc-bolum-sel"); if (sel) sel.value = p.birim || "";
    var blok = document.getElementById("kc-sinif-blok"); blok.hidden = p.bolum === "genel";
    var n = []; for (var i = 1; i <= p.max; i++) n.push(i);
    sinifSec.innerHTML = n.map(function (i) { return '<button type="button" class="dil-chip' + (String(i) === p.sinif ? " aktif" : "") + '" data-s="' + i + '">' + i + '. sınıf</button>'; }).join("");
    sinifSec.querySelectorAll("button").forEach(function (b) { b.onclick = function () { kaydet(null, b.dataset.s, null, null); }; });
    var ab = document.getElementById("kc-adli-blok");
    if (ab) {
      ab.hidden = p.bolum !== "adli"; ab.style.display = p.bolum === "adli" ? "grid" : "none";
      var og = document.getElementById("kc-og-sec"), sb = document.getElementById("kc-sube-sec");
      og.innerHTML = [["1", "1. öğretim"], ["2", "2. öğretim"]].map(function (x) { return '<button type="button" class="dil-chip' + (x[0] === p.ogretim ? " aktif" : "") + '" data-o="' + x[0] + '">' + x[1] + '</button>'; }).join("");
      sb.innerHTML = [["0", "Tümü"], ["1", "Şube 1"], ["2", "Şube 2"]].map(function (x) { return '<button type="button" class="dil-chip' + (x[0] === p.sube ? " aktif" : "") + '" data-u="' + x[0] + '">' + x[1] + '</button>'; }).join("");
      og.querySelectorAll("button").forEach(function (b) { b.onclick = function () { kaydet(null, null, b.dataset.o, null); }; });
      sb.querySelectorAll("button").forEach(function (b) { b.onclick = function () { kaydet(null, null, null, b.dataset.u); }; });
    }
    var not = document.getElementById("kc-akademik-not"); if (!not) return;
    if (p.bolum === "tip") not.textContent = "Tıp: F.Ü. Tıp Fakültesi 2026–2027 akademik takvimi. Haftalık ders programı 1–3. sınıf için hazır; 4–6. sınıfta klinik uygulama/staj olduğu için yalnızca takvim tarihleri gösterilir.";
    else if (p.bolum === "adli") not.textContent = "Adli Bilişim Mühendisliği 2026–2027 güz haftalık ders programı (Teknoloji Fakültesi). 2. öğretimde yalnızca 3. ve 4. sınıf programı yayımlanmış. Genel akademik takvim gösterilir.";
    else if (p.bolum === "ybs") not.textContent = "Genel akademik takvim gösterilir; haftalık ders programı seçtiğin sınıfa göre ana sayfada görünür.";
    else if (p.birim === "Diş Hekimliği") not.textContent = "Diş Hekimliği'nin kendi takvimi ve ders programı henüz eklenmedi; şimdilik genel akademik takvim gösteriliyor.";
    else if (p.birim) not.textContent = "Bu bölüm için genel akademik takvim gösterilir. Ders programı henüz eklenmedi.";
    else not.textContent = "";
  }
  function kaydet(birim, sinif, og, sube) {
    try {
      if (birim !== null) { localStorage.setItem("kc-birim", birim); localStorage.removeItem("kc-bolum"); localStorage.setItem("kc-sinif", "1"); localStorage.setItem("kc-ogretim", "1"); localStorage.setItem("kc-sube", "0"); }
      if (sinif) localStorage.setItem("kc-sinif", sinif);
      if (og) localStorage.setItem("kc-ogretim", og);
      if (sube) localStorage.setItem("kc-sube", sube);
    } catch (e) {}
    yenile();
  }
  function not() {
    var el = document.querySelector("#takvim .not, #takvim p.aciklama, #takvim-not");
    if (!el) { var ps = document.querySelectorAll("#takvim p"); for (var i = 0; i < ps.length; i++) if (/Güz dönemi vizeleri/.test(ps[i].textContent)) { el = ps[i]; break; } }
    if (!el) return; if (el.dataset.ilk === undefined) el.dataset.ilk = el.innerHTML;
    el.innerHTML = profil().bolum === "tip" ? "Tarihler F.Ü. Tıp Fakültesi 2026–2027 akademik takvimi ve eğitim rehberlerine göredir. Değişiklik olursa fakülte duyurusu esastır." : el.dataset.ilk;
  }
  function yenile() {
    akademikUygula(); hafta = null; ayarCiz();
    if (typeof durumCiz === "function") { durumCiz("ana-durum", true); durumCiz("takvim-durum", false); sayaclarCiz(); tatillerCiz(); zamanCiz(); }
    not(); ciz(); vizeCiz();
  }
  /* Vize programı kartı: yalnızca seçili bölüm + sınıf için eklenmiş program varsa görünür (vize.js) */
  function vizeCiz() {
    var k = document.getElementById("kc-vize"); if (!k) return;
    var h = window.KC_VIZE ? KC_VIZE.kart(profil()) : "";
    var acik = k.querySelector("details[open]"); k.innerHTML = h; k.hidden = !h;
    if (acik && k.querySelector("details")) k.querySelector("details").open = true;   /* dakikada bir yenilenirken açık liste kapanmasın */
  }
  function basla() { kartEkle(); ayarEkle(); not(); ciz(); vizeCiz(); setInterval(function () { vizeCiz(); if (!document.hidden) ciz(); }, 60000); document.addEventListener("visibilitychange", function () { if (!document.hidden) ciz(); }); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", basla); else basla();
  if (document.getElementById("ayar-form") === null) setTimeout(ayarEkle, 800);
  window.kcProgramYenile = yenile;
})();
