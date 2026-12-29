/* KampüsCepte — Ayarlar ve Profil Yönetimi */

(function () {
  /* Avatar görselleri: /gorseller/avatar/ klasörüne konan dosya adları (uzantısız) buraya eklenir.
     Liste boşken geçici olarak emoji avatarlar kullanılır. */
  const AVATAR_BILGI = {
    a01:["Başörtülü Öğrenci","k"],a02:["Başörtülü Doktor","k"],a03:["Kulaklıklı Genç","e"],a04:["Takkeli Genç","e"],a05:["Gözlüklü Öğrenci","e"],a06:["Mezun Kız","k"],a07:["Sırt Çantalı Genç","e"],a08:["Sarıklı Genç","e"],a09:["Hintli Öğrenci","k"],a10:["Keşiş","e"],a12:["Kıvırcık Saçlı Kız","k"],a13:["Baretli Usta","e"],a14:["Uzun Saçlı Kız","k"],a15:["Ressam Kız","k"],a16:["Laboratuvarcı","e"],a17:["Kitap Kurdu","k"],a18:["Profesör","e"],a19:["Mimar Adayı","e"],a20:["Renkli Saçlı Kız","k"],a21:["Yayıncı","e"],a22:["Gözlüklü Abi","e"],a23:["Siyah Başörtülü","k"],a24:["Doktor Kız","k"],a25:["Mavi Sarıklı","e"],a26:["Bilge Hanım","k"],
    b01:["Yöresel Kız","k"],b02:["Zeybek","e"],b03:["Kot Ceketli Genç","e"],b04:["Kemençeci","e"],b05:["Kemençeci Kız","k"],b06:["Mezun","e"],b07:["Laborant","e"],b08:["Örgülü Kız","k"],b09:["Öğretmen Kız","k"],b10:["Hemşire (Erkek)","e"],b11:["Hemşire","k"],b12:["Öğretmen","e"],b13:["Pilot Kız","k"],b14:["Pilot","e"],b15:["Mühendis Kız","k"],b16:["Avukat","e"],b17:["Baklavacı Kız","k"],b18:["Aşçı","e"],b19:["Yazılımcı","e"],b20:["Avukat Kız","k"],b21:["Mimar Kız","k"],b22:["Bağlamacı","e"],b23:["Veteriner Kız","k"],b24:["Altınlı Yöresel Kız","k"],b25:["Yöresel Genç","e"],b26:["İtfaiyeci","e"],b27:["Kasketli Genç","e"],b28:["Çiftçi","e"],b29:["Bağlamacı Kız","k"],b30:["Antrenör Kız","k"],
    a27:["Gülümseyen Kız","k"]
  };
  const AVATAR_DOSYALAR = Object.keys(AVATAR_BILGI);
  const avatarAd = a => (AVATAR_BILGI[String(a).slice(4)] || ["Avatar"])[0];
  const AVATARLAR = AVATAR_DOSYALAR.length ? AVATAR_DOSYALAR.map(d => "img:" + d) : ["🎓", "⚡", "🚀", "💻", "🩺", "⚖️", "🎨", "🌟", "📚", "🦁"];
  const BOS_AV = '<span class="av-bos" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg></span>';
  const gecerliAv = a => AVATARLAR.includes(a) ? a : "";
  const avatarHtml = a => String(a).startsWith("img:") ? `<img src="/gorseller/avatar/${String(a).slice(4)}.webp" alt="" loading="lazy">` : a;
  /* Yalancılar Kahvesi'nde yüklenen profil fotoğrafı burada da görünür; sunucudan kaldırılmışsa avatara dönülür */
  const FOTO_SUNUCU = "https://kc-oyun.yunusemredemir051.workers.dev/foto/";
  const yuzHtml = (av, bos) => { const f = localStorage.getItem("kc-foto") || ""; return /^[0-9a-f]{24}$/.test(f) ? `<img src="${FOTO_SUNUCU + f}" alt="" onerror="localStorage.removeItem('kc-foto');window.kcYuzYenile&&kcYuzYenile()">` : av ? avatarHtml(av) : bos; };
  window.kcYuzYenile = () => { kartGuncelle(); profilPanel(); };
  const DIL_ADLARI = { tr: "Türkçe", en: "English", ku: "Kurdî", ar: "العربية" };
  const GORUNUMLER = { profil: "Profil", gorunum: "Görünüm", dil: "Dil", sss: "Sıkça Sorulan Sorular", iletisim: "Bize ulaş" };

  function anaGoster() {
    const ana = document.getElementById("ayar-ana"), alt = document.getElementById("ayar-alt");
    if (ana) ana.hidden = false;
    if (alt) alt.hidden = true;
  }
  function altGoster(ad) {
    const ana = document.getElementById("ayar-ana"), alt = document.getElementById("ayar-alt");
    if (!alt || !GORUNUMLER[ad]) return;
    document.querySelectorAll("[data-ayar-gorunum]").forEach(g => { g.hidden = g.dataset.ayarGorunum !== ad; });
    const b = document.getElementById("ayar-alt-baslik"); if (b) b.textContent = GORUNUMLER[ad];
    if (ana) ana.hidden = true;
    alt.hidden = false;
    window.scrollTo({ top: 0 });
  }
  function kartGuncelle() {
    const ad = localStorage.getItem("kc-ad") || "";
    const yurtDeger = localStorage.getItem("kc-yurt") || "";
    const bolum = localStorage.getItem("kc-birim") || "";
    const av = gecerliAv(localStorage.getItem("kc-avatar") || "");
    const yurtSel = document.getElementById("ayar-yurt");
    let yurtAd = "";
    if (yurtDeger && yurtSel) { const o = [...yurtSel.options].find(x => x.value === yurtDeger); yurtAd = o ? o.textContent : ""; }
    const parca = [yurtAd, bolum].filter(Boolean).join(" · ");
    const kAv = document.getElementById("ayar-kart-avatar"), kAd = document.getElementById("ayar-kart-ad"), kAlt = document.getElementById("ayar-kart-alt");
    if (kAv) kAv.innerHTML = yuzHtml(av, ad ? `<span class="av-harf">${ad.trim().charAt(0).toLocaleUpperCase("tr")}</span>` : BOS_AV);
    if (kAd) kAd.textContent = ad || "Profilini oluştur";
    if (kAlt) kAlt.textContent = ad ? (yurtAd || "Adını ve avatarını değiştir") : "Adını ve avatarını seç";
    satirYaz();
    const et = null;
    const dilAlt = document.getElementById("ayar-alt-dil");
    const dil = (window.DIL && window.DIL.aktif()) || localStorage.getItem("kc-dil") || "tr";
    if (dilAlt) dilAlt.textContent = DIL_ADLARI[dil] || "Türkçe";
  }


  /* ---- Ana sayfa profil paneli ---- */
  function profilPanel() {
    const ds = document.querySelectorAll(".profil-dugme"); if (!ds.length) return;
    const esc = t => String(t).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
    const ad = (localStorage.getItem("kc-ad") || "").trim();
    const av = gecerliAv(localStorage.getItem("kc-avatar") || "");
    const bolum = localStorage.getItem("kc-birim") || "", sinif = localStorage.getItem("kc-sinif") || "";
    const ic = yuzHtml(av, ad ? `<span class="av-harf">${esc(ad.charAt(0).toLocaleUpperCase("tr"))}</span>` : BOS_AV);
    const baslik = ad ? ad + (bolum ? " · " + bolum + (sinif ? " " + sinif + ". sınıf" : "") : "") + " — profili düzenle" : "Profilini oluştur";
    ds.forEach(d => {
      d.innerHTML = ic; d.title = baslik; d.setAttribute("aria-label", baslik);
      d.classList.toggle("bos", !av && !ad);
      d.onclick = () => { if (window.sayfaAc) sayfaAc("ayarlar"); setTimeout(() => altGoster("profil"), 30); };
    });
  }
  window.kcProfilPanel = profilPanel;

  /* ---- Bölüm seçici ---- */
  const bolumListesi = () => window.KC_BOLUM_LISTESI || [];
  const kisaAd = f => f;
  function sinifSecenekleri(secili) {
    const sel = document.getElementById("ayar-sinif"); if (!sel) return;
    const b = ((document.getElementById("ayar-bolum") || {}).value || "");
    const fak = (bolumListesi().find(f => f[1].includes(b)) || [""])[0];
    let n = 4;
    if (b === "Tıp") n = 6;
    else if (b === "Diş Hekimliği" || b === "Eczacılık" || b === "Veteriner") n = 5;
    else if (/MYO/.test(fak)) n = 2;
    const cur = secili !== undefined ? String(secili) : sel.value;
    let h = '<option value="">Seçilmedi</option>';
    for (let i = 1; i <= n; i++) h += `<option value="${i}">${i}. sınıf</option>`;
    sel.innerHTML = h;
    sel.value = +cur >= 1 && +cur <= n ? cur : "";
    const ad = b === "Adli Bilişim Mühendisliği";
    const blok = document.getElementById("ayar-adli-blok"); if (blok) blok.hidden = !ad;
  }
  function bolumMetinGuncelle() {
    const v = (document.getElementById("ayar-bolum") || {}).value || "";
    const m = document.getElementById("ayar-bolum-metin"), b = document.getElementById("ayar-bolum-btn");
    if (m) m.textContent = v || "Bölüm seç";
    if (b) b.classList.toggle("bos", !v);
    sinifSecenekleri();
  }
  /* Bölüm, sınıf ve yurt seçimi: üçü de ortak seçim ekranını (secim.js) kullanır */
  function bolumSec(secili, sec) {
    KC_SECIM.ac({ baslik: "Bölümünü seç", ara: "Bölüm ara", ekle: true, secili, sec,
      gruplar: bolumListesi().map(f => ({ ad: f[0], ogeler: f[1].map(b => ({ d: b, ad: b })) })) });
  }
  const yurtGorsel = v => v === "ev" ? "" : "gorseller/yurtlar/k/" + v + ".webp";
  function secimleriKur() {
    const btn = document.getElementById("ayar-bolum-btn"), hid = document.getElementById("ayar-bolum");
    if (!btn || !hid || !window.KC_SECIM) return;
    btn.onclick = () => bolumSec(hid.value, d => { hid.value = d; bolumMetinGuncelle(); });
    const $ = id => document.getElementById(id);
    KC_SECIM.bagla($("ayar-yurt"), { baslik: "Yurdunu seç", gorsel: yurtGorsel });
    KC_SECIM.bagla($("ayar-sinif"), { baslik: "Sınıfını seç" });
    KC_SECIM.bagla($("ayar-ogretim"), { baslik: "Öğretim türü" });
    KC_SECIM.bagla($("ayar-sube"), { baslik: "Şube" });
    /* Ayarlar ana ekranından tek dokunuşla değiştirme: seçilen hemen kaydedilir */
    const kaydetSessiz = () => { kaydetProfil(true); };
    $("ay-bolum").onclick = () => bolumSec(hid.value, d => { hid.value = d; bolumMetinGuncelle(); kaydetSessiz(); });
    [["ay-sinif", "ayar-sinif"], ["ay-yurt", "ayar-yurt"]].forEach(x => { $(x[0]).onclick = () => { bekle = true; $(x[1]).nextElementSibling.click(); }; $(x[1]).addEventListener("change", () => { if (bekle) { bekle = false; kaydetSessiz(); } }); });
    document.querySelectorAll("[data-ayar-ac]").forEach(b => b.addEventListener("click", () => { bekle = false; }));
  }
  let bekle = false;
  /* Notlar sayfasındaki ilk soru da aynı kaydı kullanır */
  window.kcBolumYaz = (b, s) => { document.getElementById("ayar-bolum").value = b; bolumMetinGuncelle(); sinifSecenekleri(s); kaydetProfil(true); };
  function satirYaz() {
    const y = (id, v) => { const e = document.getElementById(id); if (e) { e.textContent = v || "Seçilmedi"; e.classList.toggle("bos", !v); } };
    const o = localStorage.getItem("kc-yurt") || "", s = document.getElementById("ayar-yurt"), b = localStorage.getItem("kc-birim") || "";
    y("ay-bolum-d", b); y("ay-sinif-d", b && localStorage.getItem("kc-sinif") ? localStorage.getItem("kc-sinif") + ". sınıf" : "");
    y("ay-yurt-d", o === "ev" ? "Yurtta kalmıyorum" : o && s ? ([...s.options].find(x => x.value === o) || {}).textContent : "");
    y("ay-gorunum-d", { acik: "Açık", koyu: "Koyu", sistem: "Otomatik" }[localStorage.getItem("kc-tema") || "koyu"]);
  }

  function baslat() {
    secimleriKur();
    yukleProfil();
    baglaOlaylar();
  }

  function yukleProfil() {
    const adInput = document.getElementById("ayar-ad");
    const yurtSelect = document.getElementById("ayar-yurt");
    const bolumInput = document.getElementById("ayar-bolum");
    const avatarGrid = document.getElementById("ayar-avatar-secici");
    const adminRozet = document.getElementById("ayar-admin-rozet");

    const kayitliAd = localStorage.getItem("kc-ad") || "";
    const kayitliYurt = localStorage.getItem("kc-yurt") || "";
    const kayitliBolum = localStorage.getItem("kc-birim") || (localStorage.getItem("kc-bolum") === "tip" ? "Tıp" : "");
    const kayitliAvatar = gecerliAv(localStorage.getItem("kc-avatar") || "");

    if (adInput) adInput.value = kayitliAd;
    if (yurtSelect) yurtSelect.value = kayitliYurt;
    if (bolumInput) bolumInput.value = kayitliBolum;
    sinifSecenekleri(localStorage.getItem("kc-sinif") || "");
    const ogS = document.getElementById("ayar-ogretim"), sbS = document.getElementById("ayar-sube");
    if (ogS) ogS.value = localStorage.getItem("kc-ogretim") === "2" ? "2" : "1";
    if (sbS) sbS.value = ["1", "2"].includes(localStorage.getItem("kc-sube")) ? localStorage.getItem("kc-sube") : "0";
    bolumMetinGuncelle();

    /* Avatar: profilde yalnızca seçili olan ve "Değiştir" düğmesi durur; liste ayrı ekranda açılır */
    if (avatarGrid) {
      const GRUP = { e: "Erkek", k: "Kadın" };
      const grupOf = a => (AVATAR_BILGI[String(a).slice(4)] || ["", "e"])[1];
      const $ = id => document.getElementById(id), ekran = $("av-ekran");
      let secili = kayitliAvatar, gecici = secili, grup = secili ? grupOf(secili) : "e";
      const profilCiz = () => {
        avatarGrid.dataset.secili = secili;
        $("pf-av").innerHTML = secili ? avatarHtml(secili) : BOS_AV;
        $("pf-av-ad").textContent = secili ? avatarAd(secili) : "Henüz seçilmedi";
        $("pf-av-sec").textContent = secili ? "Değiştir" : "Avatar seç";
      };
      const ciz = () => {
        avatarGrid.innerHTML = `<div class="av-segment" role="group" aria-label="Avatar grubu">${Object.keys(GRUP).map(g => `<button type="button" data-g="${g}" aria-pressed="${g === grup}" class="${g === grup ? "aktif" : ""}">${GRUP[g]}</button>`).join("")}</div>
          <div class="av-izgara">${AVATARLAR.filter(a => grupOf(a) === grup).map(a => `<button type="button" class="ayar-avatar-btn ${a === gecici ? "secili" : ""}" data-avatar="${a}" aria-pressed="${a === gecici}" aria-label="${avatarAd(a)}"><span class="av-daire">${avatarHtml(a)}</span><span class="av-ad">${avatarAd(a)}</span></button>`).join("")}</div>`;
        $("av-tamam").disabled = !gecici; $("av-kaldir").hidden = !secili;
      };
      const kapat = () => { ekran.hidden = true; document.body.style.overflow = ""; $("pf-av-sec").focus({ preventScroll: true }); };
      const ac = () => { gecici = secili; ciz(); ekran.hidden = false; document.body.style.overflow = "hidden"; const s = avatarGrid.querySelector(".secili"); if (s) s.scrollIntoView({ block: "center" }); $("av-kapat").focus({ preventScroll: true }); };
      avatarGrid.onclick = ev => {
        const g = ev.target.closest("[data-g]"), b = ev.target.closest(".ayar-avatar-btn");
        if (g) { grup = g.dataset.g; ciz(); avatarGrid.scrollTop = 0; }
        else if (b) {
          gecici = b.dataset.avatar;
          avatarGrid.querySelectorAll(".ayar-avatar-btn").forEach(x => { const on = x === b; x.classList.toggle("secili", on); x.setAttribute("aria-pressed", on); });
          $("av-tamam").disabled = false; if (window.KC_SES) KC_SES.titret(8);
        }
      };
      $("pf-av-sec").onclick = ac; $("pf-av").onclick = ac; $("av-kapat").onclick = kapat;
      ekran.onclick = ev => { if (ev.target === ekran) kapat(); };
      $("av-tamam").onclick = () => { secili = gecici; profilCiz(); kapat(); };
      $("av-kaldir").onclick = () => { secili = ""; profilCiz(); kapat(); };
      profilCiz();
    }

    // Aktif dil butonunu vurgula
    const aktifDil = (window.DIL && window.DIL.aktif()) || localStorage.getItem("kc-dil") || "tr";
    document.querySelectorAll(".dil-chip").forEach(k => {
      k.classList.toggle("aktif", k.getAttribute("data-dil") === aktifDil);
    });
    yoneticiGoster();
    kartGuncelle();
    anaGoster();
  }

  /* Yönetici bölümü ve rozeti yalnızca yönetici hesabıyla girilmişse görünür */
  function yoneticiGoster() {
    const yonetici = !!(window.KC_ADMIN && window.KC_ADMIN.isAdmin && window.KC_ADMIN.isAdmin());
    const g = document.getElementById("ayar-yonetici");
    if (g) g.style.display = yonetici ? "" : "none";
    const r = document.getElementById("ayar-admin-rozet");
    if (r) r.style.display = yonetici ? "inline-flex" : "none";
  }

  function kaydetProfil(sessiz) {
    const adInput = document.getElementById("ayar-ad");
    const yurtSelect = document.getElementById("ayar-yurt");
    const bolumInput = document.getElementById("ayar-bolum");
    const seciliAvatarBtn = null; const seciliAv = (document.getElementById("ayar-avatar-secici") || {}).dataset;

    const yeniAd = (adInput ? adInput.value : "").trim();
    const yeniYurt = yurtSelect ? yurtSelect.value : "";
    const yeniBolum = (bolumInput ? bolumInput.value : "").trim();
    const yeniAvatar = gecerliAv((seciliAv && seciliAv.secili) || "");

    if (yeniAd) localStorage.setItem("kc-ad", yeniAd);
    else localStorage.removeItem("kc-ad");

    if (yeniYurt) {
      localStorage.setItem("kc-yurt", yeniYurt);
      // Ana sayfadaki yurt seçicisini de güncelle
      const anaYurtSecici = document.getElementById("ana-yurt");
      if (anaYurtSecici && yeniYurt !== "ev" && anaYurtSecici.value !== yeniYurt) {
        anaYurtSecici.value = yeniYurt;
        anaYurtSecici.dispatchEvent(new Event("change"));
      }
    } else {
      localStorage.removeItem("kc-yurt");
    }

    try { localStorage.removeItem("kc-bolum"); } catch (e) {}
    if (yeniBolum) localStorage.setItem("kc-birim", yeniBolum); else localStorage.removeItem("kc-birim");

    const yeniSinif = (document.getElementById("ayar-sinif") || {}).value || "";
    localStorage.setItem("kc-sinif", yeniSinif || "1");
    const og = (document.getElementById("ayar-ogretim") || {}).value, sb = (document.getElementById("ayar-sube") || {}).value;
    localStorage.setItem("kc-ogretim", og === "2" ? "2" : "1"); localStorage.setItem("kc-sube", sb === "1" || sb === "2" ? sb : "0");
    if (yeniAvatar) localStorage.setItem("kc-avatar", yeniAvatar); else localStorage.removeItem("kc-avatar");
    if (window.kcProfilPanel) window.kcProfilPanel();
    document.documentElement.classList.toggle("yurtsuz", yeniYurt === "ev");

    // Bildirim göster
    if (window.kcProgramYenile) window.kcProgramYenile();
    bildirimGoster("Kaydedildi");
    kartGuncelle();
    if (sessiz === true) return;
    anaGoster();
    window.scrollTo({ top: 0 });
  }

  function bildirimGoster(mesaj) { if (window.kcBildirim) window.kcBildirim(mesaj); }

  function baglaOlaylar() {
    const form = document.getElementById("ayar-form");
    if (form) {
      form.onsubmit = e => {
        e.preventDefault();
        kaydetProfil();
      };
    }

    // Dil seçimi butonları
    document.querySelectorAll(".dil-chip").forEach(kart => {
      kart.onclick = () => {
        const dil = kart.getAttribute("data-dil");
        if (window.DIL && dil) {
          window.DIL.degistir(dil);
          document.querySelectorAll(".dil-chip").forEach(k => k.classList.toggle("aktif", k === kart));
          kartGuncelle();
        }
      };
    });
    document.querySelectorAll("[data-ayar-ac]").forEach(b => { b.onclick = () => altGoster(b.dataset.ayarAc); });
    const geri = document.getElementById("ayar-geri");
    if (geri) geri.onclick = () => { satirYaz(); anaGoster(); window.scrollTo({ top: 0 }); };
    const kop = document.getElementById("iletisim-kopyala");
    if (kop) kop.onclick = async () => {
      const adres = "iletisim@kampuscepte.com.tr";
      try { await navigator.clipboard.writeText(adres); bildirimGoster("E-posta adresi kopyalandı"); }
      catch (e) {
        const r = document.createRange(); r.selectNodeContents(document.getElementById("iletisim-adres"));
        const sel = getSelection(); sel.removeAllRanges(); sel.addRange(r);
        bildirimGoster("Adresi seçtim, kopyalayabilirsin");
      }
    };
    window.addEventListener("kc-auth-degisti", yoneticiGoster);
    profilPanel(); setTimeout(profilPanel, 800);
  }

  window.AYARLAR = {
    yukle: yukleProfil,
    kaydet: kaydetProfil,
    bildirim: bildirimGoster
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", baslat);
  } else {
    baslat();
  }
})();
