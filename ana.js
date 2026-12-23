/* KampüsCepte ana sayfa betiği (önceden index.html içindeydi; ayrı dosya olunca tarayıcı önbelleğe alır).
   Değiştirince index.html'deki ana.js?v= numarasını artır. */
/* =====================================================================
   TARİH YARDIMCILARI
   ===================================================================== */
const GUN = 86400000;
function T(s) { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d); }
function ekle(d, n) { const x = new Date(d); x.setDate(x.getDate() + n); return x; }
function fark(a, b) { return Math.round((b - a) / GUN); }
function haftaSonu(d) { const g = d.getDay(); return g === 0 || g === 6; }
function gunAdi(d) { return d.toLocaleDateString("tr-TR", { weekday: "long" }); }
function kisa(d) { return d.toLocaleDateString("tr-TR", { day: "numeric", month: "long" }); }
function aralik(o) {
  const b = T(o.bas), e = T(o.bit || o.bas);
  if (+b === +e) return kisa(b) + ", " + gunAdi(b);
  if (b.getMonth() === e.getMonth()) return b.getDate() + " – " + kisa(e);
  return kisa(b) + " – " + kisa(e);
}
function sayiYaz(n) { return n.toLocaleString("tr-TR"); }
function donemIcinde(d) { return donemler.some(p => d >= T(p.bas) && d <= T(p.bit)); }

const bugun = new Date(); bugun.setHours(0, 0, 0, 0);

/* =====================================================================
   SAYFA GEÇİŞLERİ
   ===================================================================== */
function sayfaAc(id) {
  if (!id) id = "ana";
  if (id === "yurtlar" && document.documentElement.classList.contains("yurtsuz")) id = "ana";
  document.querySelectorAll(".sayfa").forEach(s => s.classList.toggle("aktif", s.id === id));
  document.querySelectorAll(".sekme").forEach(b => b.classList.toggle("aktif", b.dataset.sayfa === id));
  if (id === "yurtlar") yurtListeyeDon();
  if (id === "notlar") bolumKapat();
  if (id === "ayarlar" && window.AYARLAR) window.AYARLAR.yukle();
  window.scrollTo({ top: 0 });

  hafizaYaz("kc-aktif-sayfa", id);
  try {
    if (id === "ana") {
      if (location.hash && location.hash !== "#admin") {
        history.replaceState(null, "", location.pathname + location.search);
      }
    } else {
      history.replaceState(null, "", "#" + id);
    }
  } catch (e) {}

  /* Ziyaret istatistiği: sekme değişimini ayrı sayfa görüntüleme olarak say */
  if (sayfaAc.ilk && window.gtag) gtag("event", "page_view", { page_title: "KampüsCepte – " + id, page_location: location.origin + "/#" + id });
}
addEventListener("load", () => { sayfaAc.ilk = true; });
document.querySelectorAll("button.sekme").forEach(b => b.onclick = () => sayfaAc(b.dataset.sayfa));
document.querySelectorAll("[data-git]").forEach(b => b.onclick = () => sayfaAc(b.dataset.git));

function hafizaOku(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
function hafizaYaz(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }

/* =====================================================================
   TARİH VE SELAM
   ===================================================================== */
const saat = new Date().getHours();
const tarihYazi = bugun.toLocaleDateString("tr-TR", { weekday: "long", day: "numeric", month: "long" });
document.getElementById("tarih").textContent = tarihYazi;
const dtEl = document.getElementById("detay-tarih"); if (dtEl) dtEl.textContent = tarihYazi;
document.getElementById("selam").textContent =
  saat < 6 ? "İyi geceler" : saat < 12 ? "Günaydın" : saat < 18 ? "İyi günler" : "İyi akşamlar";
/* Öğün saatleri: yurt kahvaltısı 06.30–12.00 (hafta sonu 12.30'a kadar), akşam 16.00–22.00;
   Üniversite Evi 11.00–13.30 ve 15.00–16.30. Kahvaltı saati bitince akşam yemeği öne gelir. */
const kahvaltiBitis = d => haftaSonu(d) ? "12.30" : "12.00";
const OGUN_SAAT = { kahvalti: d => "06.30–" + kahvaltiBitis(d), aksam: () => "16.00–22.00" };
const dakika = new Date().getHours() * 60 + new Date().getMinutes();
const varsayilanOgun = dakika < (haftaSonu(new Date()) ? 750 : 720) ? "kahvalti" : "aksam";

/* =====================================================================
   AKADEMİK TAKVİM
   ===================================================================== */
function olayBitis(o) { return T(o.bit || o.bas); }
function siradaki(tur) {
  /* Mazeret sınavları yalnızca sınava giremeyenleri ilgilendirir; "Sınava X gün" sayaçlarında sıradaki sınav sayılmaz
     (takvim listesinde görünmeye devam eder). */
  return takvim.find(o => o.tur === tur && olayBitis(o) >= bugun && !(tur === "sinav" && /mazeret/i.test(o.ad)));
}
function kalanYazi(o) {
  const b = T(o.bas), e = olayBitis(o);
  if (bugun >= b && bugun <= e) return { sayi: "Şu an", ek: "" };
  const g = fark(bugun, b);
  return g === 1 ? { sayi: "Yarın", ek: "" } : { sayi: g, ek: "gün" };
}

/* Bugün hangi dönemdeyiz, kaçıncı hafta? */
function durumHesapla() {
  for (const p of donemler) {
    const b = T(p.bas), e = T(p.bit);
    if (bugun >= b && bugun <= e) {
      const hafta = Math.floor(fark(b, bugun) / 7) + 1;
      const toplam = Math.ceil((fark(b, e) + 1) / 7);
      const yuzde = Math.min(100, Math.round(fark(b, bugun) / fark(b, e) * 100));
      return { baslik: `${p.ad} · ${hafta}. hafta`, alt: `Derslerin bitmesine ${fark(bugun, e)} gün var`, yuzde, sol: `1. hafta`, sag: `${toplam}. hafta`, etiket: "Ders dönemi" };
    }
  }
  const sinavda = takvim.find(o => o.tur === "sinav" && bugun >= T(o.bas) && bugun <= olayBitis(o));
  if (sinavda) return { baslik: sinavda.ad, alt: `${kisa(olayBitis(sinavda))} tarihine kadar sürüyor, başarılar`, etiket: "Sınav dönemi" };
  const sonraki = donemler.find(p => T(p.bas) > bugun);
  if (sonraki) return { baslik: "Tatildesin", alt: `${sonraki.ad} ${kisa(T(sonraki.bas))} tarihinde başlıyor (${fark(bugun, T(sonraki.bas))} gün)`, etiket: "Tatil" };
  return { baslik: "Yaz tatili", alt: "2026–2027 akademik yılı tamamlandı", etiket: "Tatil" };
}

function durumCiz(elId, kisaltilmis) {
  if (!document.getElementById(elId)) return;
  const d = durumHesapla();
  const tatil = siradaki("tatil"), sinav = siradaki("sinav");
  let html = `
    <div class="durum-ust">
      <div><h2>${d.baslik}</h2><p>${d.alt}</p></div>
      <span class="etiket mor">${d.etiket}</span>
    </div>`;
  if (d.yuzde !== undefined) html += `
    <div class="cubuk"><div style="width:${d.yuzde}%"></div></div>
    <div class="cubuk-alt"><span>${d.sol}</span><span>%${d.yuzde}</span><span>${d.sag}</span></div>`;
  if (kisaltilmis) {
    const s = sinav ? kalanYazi(sinav) : null, t = tatil ? kalanYazi(tatil) : null;
    html += `<div class="sayaclar" style="margin-top:16px">
      ${sinav ? `<div class="sayac cam" style="box-shadow:none"><small>Sıradaki sınav</small><div class="sayi pembe">${s.sayi}<span>${s.ek}</span></div><b>${sinav.ad}</b><span class="tarih">${aralik(sinav)}</span></div>` : ""}
      ${tatil ? `<div class="sayac cam" style="box-shadow:none"><small>Sıradaki tatil</small><div class="sayi yesil">${t.sayi}<span>${t.ek}</span></div><b>${tatil.ad}</b><span class="tarih">${aralik(tatil)}</span></div>` : ""}
      <button class="sayac cam" style="box-shadow:none;cursor:pointer;font:inherit;color:inherit;text-align:left;border:1px solid var(--cam-kenar)" onclick="sayfaAc('takvim')"><small>Akademik takvim</small><div class="sayi mavi" style="font-size:30px">Aç<span>›</span></div><b>Tüm tarihler</b><span class="tarih">Sınav, tatil, kayıt</span></button>
    </div>`;
  }
  document.getElementById(elId).innerHTML = html;
  if (elId === "ana-durum") selamSinavCiz();
}

/* Tıp seçiliyse selamın altında sıradaki sınava kalan gün: "Sınava 16 gün kaldı" */
function selamSinavCiz() {
  const h = document.getElementById("selam"); if (!h) return;
  let el = document.getElementById("selam-sinav");
  const tip = typeof akademikProfil === "function" && akademikProfil().bolum === "tip";
  const s = tip ? siradaki("sinav") : null;
  if (!s) { if (el) el.remove(); h.parentNode.classList.remove("sinavli"); return; }
  if (!el) { el = document.createElement("div"); el.id = "selam-sinav"; h.after(el); }
  const b = T(s.bas), g = fark(bugun, b);
  const yazi = bugun >= b ? "Bugün sınav günü, başarılar" : g === 1 ? "Sınav yarın, başarılar" : `Sınava ${g} gün kaldı`;
  el.innerHTML = `<b>${yazi}</b><span>${s.ad}</span><span>${kisa(b)}</span>`;
  h.parentNode.classList.add("sinavli");
}

/* Tatil analizi: kaç gün, kaç ders günü, köprü */
function tatilAnaliz(o) {
  const s = T(o.bas), e = olayBitis(o);
  const resmi = fark(s, e) + 1 - (o.yarim ? 0.5 : 0);
  // Arife hafta içine denk geliyorsa yarım gün düşülür
  const kesinti = (o.yarim && !haftaSonu(s)) ? 0.5 : 0;

  let dersKaybi = 0;
  for (let d = new Date(s); d <= e; d = ekle(d, 1))
    if (!haftaSonu(d) && donemIcinde(d)) dersKaybi += (o.yarim && +d === +s) ? 0.5 : 1;

  // Hafta sonlarıyla birleşince
  let bas = new Date(s), bit = new Date(e);
  while (haftaSonu(ekle(bas, -1))) bas = ekle(bas, -1);
  while (haftaSonu(ekle(bit, 1))) bit = ekle(bit, 1);
  const birlesik = fark(bas, bit) + 1 - kesinti;

  // Köprü: hafta sonuna en fazla 2 iş günü kalıyorsa
  let kopru = null;
  if (dersKaybi > 0) {
    const say = (yon) => {
      let n = 0, d = ekle(yon > 0 ? bit : bas, yon);
      while (!haftaSonu(d) && n < 3) { n++; d = ekle(d, yon); }
      return n;
    };
    const sonra = say(1), once = say(-1);
    const n = Math.min(sonra, once);
    if (n > 0 && n <= 2) {
      const yon = sonra <= once ? 1 : -1;
      let kb = new Date(bas), ke = new Date(bit), gunler = [];
      for (let i = 1; i <= n; i++) {
        const d = ekle(yon > 0 ? bit : bas, yon * i);
        gunler.push(gunAdi(d));
      }
      if (yon > 0) { ke = ekle(bit, n); while (haftaSonu(ekle(ke, 1))) ke = ekle(ke, 1); }
      else { kb = ekle(bas, -n); while (haftaSonu(ekle(kb, -1))) kb = ekle(kb, -1); }
      const toplam = fark(kb, ke) + 1 - kesinti;
      if (yon < 0) gunler.reverse();
      kopru = { gunler: gunler.join(" ve "), toplam };
    }
  }
  return { resmi, dersKaybi, birlesik, kopru, donemDisi: dersKaybi === 0 };
}

/* Takvim sayfası: takvim-izgara.js (zamanCiz). Eski adlar program.js için duruyor. */
function sayaclarCiz() {}
function tatillerCiz() {}
function zamanCiz() {}

/* Telefon takvimine ekle (.ics dosyası) */
function takvimIndir() {
  const f = d => d.getFullYear() + String(d.getMonth() + 1).padStart(2, "0") + String(d.getDate()).padStart(2, "0");
  let ics = "BEGIN:VCALENDAR\r\nVERSION:2.0\r\nPRODID:-//KampusCep//Akademik Takvim//TR\r\nCALSCALE:GREGORIAN\r\nX-WR-CALNAME:Fırat Üni Akademik Takvim\r\n";
  takvim.forEach((o, i) => {
    ics += "BEGIN:VEVENT\r\n" +
      `UID:kampuscep-${i}-${o.bas}@kampuscep\r\n` +
      `DTSTAMP:${f(new Date())}T000000Z\r\n` +
      `DTSTART;VALUE=DATE:${f(T(o.bas))}\r\n` +
      `DTEND;VALUE=DATE:${f(ekle(olayBitis(o), 1))}\r\n` +
      `SUMMARY:${o.ad}${o.tahmini ? " (tahmini)" : ""}\r\n` +
      "END:VEVENT\r\n";
  });
  ics += "END:VCALENDAR\r\n";
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([ics], { type: "text/calendar;charset=utf-8" }));
  a.download = "firat-akademik-takvim-2026-2027.ics";
  document.body.appendChild(a); a.click(); a.remove();
}

durumCiz("ana-durum", true);

/* =====================================================================
   YURT MENÜLERİ
   ===================================================================== */
function listeYaz(elId, liste) {
  document.getElementById(elId).innerHTML = liste.map(y => `<li>${y}</li>`).join("");
}
/* Yurt menüsü: veri.js'de tarihli ("2026-10-20": {...}) ya da sabit ({kahvalti, aksam}) olabilir */
function yurtMenusu(id, d = bugun) {
  const m = yurtMenuleri[id];
  if (!m) return null;
  if (m.kahvalti || m.aksam) return m;
  return m[tarihAnahtar(d)] || null;
}
function yurtMenuYaz(elId, id, ogun, d = bugun) {
  const m = yurtMenusu(id, d), el = document.getElementById(elId);
  const notEl = document.getElementById(elId === "ana-yemekler" ? "ana-menu-not" : "detay-menu-not");
  const dg = document.getElementById(elId === "ana-yemekler" ? "dg-ana" : "dg-detay");
  if (dg) dg.dataset.menu = m && m[ogun] && m[ogun].length ? `${id}_${tarihAnahtar(d)}_${ogun}` : "";
  if (m && m[ogun] && m[ogun].length) {
    listeYaz(elId, m[ogun]);
  } else {
    el.innerHTML = `<li class="bos-menu" style="list-style:none">${yurtMenuleri[id] ? "Bu günün menüsü henüz eklenmedi." : "Bu yurdun menüsü henüz eklenmedi."}</li>`;
  }
  if (notEl) {
    const ym = yurtMenuleri[id];
    const notMetni = ogun === "kahvalti" ? (ym && ym.kahvaltiNotu) : (m && m.aksamNotu);
    if (notMetni) {
      notEl.innerHTML = `📌 <b>Not:</b> ${notMetni.replace(/^Not:\s*/i, "")}`;
      notEl.classList.add("aktif");
    } else {
      notEl.classList.remove("aktif");
    }
  }
}

let anaYurt = hafizaOku("secilenYurt") || yurtlar[0].id;
let anaOgun = varsayilanOgun;
const anaSec = document.getElementById("ana-yurt");
anaSec.innerHTML =
  `<optgroup label="Kız yurtları">${yurtlar.filter(y => y.tur === "kiz").map(y => `<option value="${y.id}">${y.ad}</option>`).join("")}</optgroup>` +
  `<optgroup label="Erkek yurtları">${yurtlar.filter(y => y.tur === "erkek").map(y => `<option value="${y.id}">${y.ad}</option>`).join("")}</optgroup>`;
anaSec.value = anaYurt;
anaSec.onchange = () => { anaYurt = anaSec.value; hafizaYaz("secilenYurt", anaYurt); anaMenuGuncelle(); };

function anaMenuGuncelle() {
  document.querySelectorAll("#ana-secici button").forEach(b => b.classList.toggle("aktif", b.dataset.ogun === anaOgun));
  yurtMenuYaz("ana-yemekler", anaYurt, anaOgun, bugun);
  document.getElementById("ana-saat").textContent = (anaOgun === "kahvalti" ? "Kahvaltı " : "Akşam yemeği ") + OGUN_SAAT[anaOgun](bugun);
}
document.querySelectorAll("#ana-secici button").forEach(b => b.onclick = () => { anaOgun = b.dataset.ogun; anaMenuGuncelle(); });
anaMenuGuncelle();
if (window.KC_SECIM) KC_SECIM.bagla(anaSec, { baslik: "Yurdunu seç", gorsel: id => "gorseller/yurtlar/k/" + id + ".webp" });
/* Üniversite Evi: tarihe göre menü */
function tarihAnahtar(d) {
  return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
}
const uniGunler = Object.keys(uniEviMenuleri).sort().filter(k => T(k) >= ekle(bugun, -1) || k === tarihAnahtar(bugun));
function uniEviGoster(anahtar) {
  document.querySelectorAll("#unievi-gunler button").forEach(b => b.classList.toggle("aktif", b.dataset.gun === anahtar));
  const d = T(anahtar), g = fark(bugun, d);
  document.getElementById("unievi-bilgi").textContent =
    (g === 0 ? "Bugün" : g === 1 ? "Yarın" : gunAdi(d)) + " · " + kisa(d) + " öğle menüsü";
  const liste = uniEviMenuleri[anahtar];
  if (liste) listeYaz("unievi-yemekler", liste);
  else document.getElementById("unievi-yemekler").innerHTML = '<li class="bos-menu" style="list-style:none">Bu gün için menü yayımlanmadı.</li>';
}
/* Üniversite Evi: yalnızca bugünün menüsü gösterilir */
(function () {
  const d = bugun, hs = d.getDay() === 0 || d.getDay() === 6;
  document.getElementById("unievi-gunler").style.display = "none";
  document.getElementById("unievi-bilgi").textContent = "Bugün · " + kisa(d) + " · 11.00–13.30 ve 15.00–16.30";
  const liste = uniEviMenuleri[tarihAnahtar(d)];
  document.getElementById("dg-unievi").dataset.menu = liste ? "unievi_" + tarihAnahtar(d) : "";
  const kapali = typeof uniEviKapali !== "undefined" ? uniEviKapali[tarihAnahtar(d)] : null;
  if (liste) listeYaz("unievi-yemekler", liste);
  else document.getElementById("unievi-yemekler").innerHTML =
    `<li class="bos-menu" style="list-style:none">${kapali ? "Yemekhane kapalı · " + kapali : hs ? "Üniversite Evi hafta sonu yemek vermiyor." : "Bugünün menüsü henüz eklenmedi."}</li>`;
})();

/* =====================================================================
   YURTLAR SAYFASI
   ===================================================================== */
let filtreTur = "hepsi";
function yurtListesiCiz() {
  const liste = yurtlar.filter(y => filtreTur === "hepsi" || y.tur === filtreTur);
  document.getElementById("yurt-liste").innerHTML = liste.map(y => `
    <button class="satir-kart cam" onclick="yurtAc('${y.id}')">
      <img class="yurt-k" src="gorseller/yurtlar/k/${y.id}.webp" alt="" width="84" height="56" loading="lazy">
      <div class="orta"><b>${y.ad}</b><small>${y.tur === "kiz" ? "Kız" : "Erkek"} yurdu · ${yurtMenuleri[y.id] ? "Menü var" : "Menü yakında"}</small></div>
      <span class="ok">›</span>
    </button>`).join("");
}
document.querySelectorAll("#yurt-filtre button").forEach(b => b.onclick = () => {
  filtreTur = b.dataset.tur;
  document.querySelectorAll("#yurt-filtre button").forEach(x => x.classList.toggle("aktif", x === b));
  yurtListesiCiz();
});
yurtListesiCiz();

let detayYurt = null, detayOgun = varsayilanOgun;
function yurtAc(id) {
  detayYurt = yurtlar.find(y => y.id === id);
  detayOgun = varsayilanOgun;
  document.getElementById("yurt-liste-gorunum").style.display = "none";
  document.getElementById("yurt-detay").style.display = "block";
  document.getElementById("detay-ad").textContent = detayYurt.ad;
  document.getElementById("detay-gorsel").src = "gorseller/yurtlar/" + detayYurt.id + ".webp";
  document.getElementById("detay-tur").textContent = (detayYurt.tur === "kiz" ? "Kız" : "Erkek") + " yurdu · KYK";
  yurtBilgiYaz(detayYurt.id);
  detayMenuGuncelle();
  window.scrollTo({ top: 0 });
}
/* Yurt hakkında: adres, telefon, ulaşım (yurtbilgi.js) */
const YB_IK = {
  konum: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>',
  tel: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/></svg>',
  otobus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="3" width="16" height="15" rx="3"/><path d="M4 11h16M8 18v2M16 18v2"/><circle cx="8" cy="14.5" r=".8" fill="currentColor"/><circle cx="16" cy="14.5" r=".8" fill="currentColor"/></svg>',
  ucak: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"/></svg>',
  bina: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 21h18M5 21V7l7-4 7 4v14"/><path d="M9 9h.01M15 9h.01M9 13h.01M15 13h.01M10 21v-4h4v4"/></svg>',
  harita: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2-6-2z"/><path d="M9 4v14M15 6v14"/></svg>'
};
function yurtBilgiYaz(id) {
  const kutu = document.getElementById("detay-bilgi");
  const b = typeof yurtBilgi !== "undefined" ? yurtBilgi[id] : null;
  if (!kutu) return;
  camasirhaneYaz(!!(b || (detayYurt && detayYurt.id)));
  if (!b) { kutu.hidden = true; return; }
  const telNo = b.tel ? "+90" + b.tel.replace(/\D/g, "").replace(/^0/, "") : "";
  kutu.innerHTML = `
    <div class="yb-ust">
      <span class="yb-rozet">${YB_IK.bina}</span>
      <div><h2>Yurt hakkında</h2><p>${b.tamAd}</p></div>
    </div>
    <p class="yb-aciklama">${b.aciklama}</p>
    <div class="yb-satir">
      <span class="yb-ik">${YB_IK.konum}</span>
      <div><small>Adres</small><b>${b.adres}</b></div>
    </div>
    ${b.tel ? `<a class="yb-satir yb-tik" href="tel:${telNo}"><span class="yb-ik">${YB_IK.tel}</span><div><small>Telefon</small><b>${b.tel}</b></div><span class="yb-git">Ara ›</span></a>` : ""}
    <div class="yb-mesafe">
      <div><span class="yb-ik">${YB_IK.otobus}</span><div><small>Otogara</small><b>~${b.otogar} km</b></div></div>
      <div><span class="yb-ik">${YB_IK.ucak}</span><div><small>Havalimanına</small><b>~${b.havalimani} km</b></div></div>
    </div>
    <div class="yb-eylem">
      <a class="yb-btn birincil" href="${yurtHaritaLinki(id)}" target="_blank" rel="noopener">${YB_IK.harita}Haritada aç</a>
      ${b.tel ? `<a class="yb-btn" href="tel:${telNo}">${YB_IK.tel}Yurdu ara</a>` : ""}
    </div>`;
  kutu.hidden = false;
}

/* Çamaşırhane bilgilendirmesi: Elazığ KYK yurtlarında aynı kurallar (yurt idaresi duyurularından derlendi) */
function camasirhaneYaz(goster) {
  const k = document.getElementById("detay-camasir");
  if (!k) return;
  if (!goster) { k.hidden = true; return; }
  if (k.dataset.hazir) { k.hidden = false; return; }
  const ik = {
    makine: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="2.5" width="16" height="19" rx="3"/><circle cx="12" cy="13.5" r="4.5"/><path d="M8 6h.01M11 6h.01"/></svg>',
    saat: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
    yasak: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M5.6 5.6l12.8 12.8"/></svg>',
    tik: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.2 4.2L19 7"/></svg>',
    ok: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>'
  };
  const yasaklar = ["Kilit programı", "1 sa 25 dk'yı aşan programlar", "Ayakkabı ve kemer", "Yastık, yorgan, nevresim", "File ile yıkama", "Elbise boyası", "Makine üstüne/içine deterjan kutusu", "Poşet, çanta, deterjan bırakmak"];
  const kurallar = [
    "Çamaşırın türüne uygun programı seç; israfı önlemek için makineyi ideal düzeyde doldur.",
    "Yeterli deterjan koy ve makinenin kapağının tam kapandığından emin ol.",
    "Program bitmeden makinenin başında ol; başkalarının da sıra beklediğini unutma. <b>Zamanında boşaltılmayan makineler görevlilerce boşaltılır.</b>",
    "Yıkanan çamaşırları kurutma makinesinde kurut; odada dağınık şekilde bırakma.",
    "Program bitince kapak bir süre kilitli kalır. Uyarı ışığı yanmadan kapağı zorlama; açılmazsa görevliden yardım iste.",
    "İşin bitince makinenin elektriğini kapat.",
    "Arıza olursa hemen görevliye bildir.",
    "Temizlik sırasında yerler kuruyana kadar çamaşırhaneye girme. Görevli sandalyelerine oturma.",
    "Çamaşırhane sorumlusu yokken yurt time çalışanları sorumludur. Çamaşırhanede ve yangın merdiveninde sigara içilmez."
  ];
  k.innerHTML = `
    <div class="yb-ust">
      <span class="yb-rozet cm">${ik.makine}</span>
      <div><h2>Çamaşırhane</h2><p>Tüm KYK yurtlarında geçerli kurallar</p></div>
    </div>

    <div class="cm-saatler">
      <div><small>Hafta içi</small><b>08:00 – 22:30</b></div>
      <div><small>Hafta sonu</small><b>09:00 – 22:30</b></div>
      <div class="vurgu"><small>Son yıkama</small><b>22:00</b></div>
    </div>
    <p class="cm-not">${ik.saat}22:00'den sonra makineler yıkama için kullanılmaz. Yurt time çalışanının olmadığı günlerde çamaşırhane 21:00'de kapanır.</p>

    <div class="cm-limit">
      <div><b>2</b><span>çamaşır makinesi<br><small>biri renkli, biri beyaz</small></span></div>
      <div><b>1</b><span>kurutma makinesi<br><small>aynı anda en fazla</small></span></div>
      <div><b>85</b><span>dakika<br><small>en uzun program</small></span></div>
    </div>

    <h3 class="cm-baslik kirmizi">${ik.yasak}Yasak olanlar</h3>
    <div class="cm-yasaklar">${yasaklar.map(y => `<span>${y}</span>`).join("")}</div>

    <details class="cm-detay">
      <summary><span>${ik.tik}Kullanım kuralları</span><i>${ik.ok}</i></summary>
      <ol class="cm-kurallar">${kurallar.map(x => `<li>${x}</li>`).join("")}</ol>
    </details>

    <p class="cm-alt">Kurallara uymayan öğrenciler hakkında Yurt İdare ve İşletme Yönetmeliği'ne göre disiplin işlemi başlatılır. · Yurt İdaresi</p>`;
  k.dataset.hazir = "1";
  k.hidden = false;
}
function detayMenuGuncelle() {
  document.querySelectorAll("#detay-secici button").forEach(b => b.classList.toggle("aktif", b.dataset.ogun === detayOgun));
  yurtMenuYaz("detay-yemekler", detayYurt.id, detayOgun, bugun);
  document.getElementById("detay-saat").textContent = (detayOgun === "kahvalti" ? "Kahvaltı " : "Akşam yemeği ") + OGUN_SAAT[detayOgun](bugun);
}
document.querySelectorAll("#detay-secici button").forEach(b => b.onclick = () => { detayOgun = b.dataset.ogun; detayMenuGuncelle(); });

/* Gelecek günlerin menüsü (aylikMenuAc, uniEviHaftaAc): menu-gun.js */
/* Menü sayfalarındaki gerçek yemek fotoğrafına dokununca büyüt */
document.addEventListener("click", e => {
  const img = e.target.closest && e.target.closest("img[data-buyut]");
  if (!img || !window.KC_FOTO) return;
  e.stopPropagation();
  KC_FOTO.buyut(img.dataset.buyut, img.dataset.ad || "");
}, true);
function aylikMenuKapat() {
  if (window.KC_SES && document.getElementById("aylik-modal").classList.contains("aktif")) KC_SES.cal("kapat");
  document.getElementById("aylik-modal").classList.remove("aktif");
  document.body.style.overflow = "";
}
document.addEventListener("keydown", e => { if (e.key === "Escape") aylikMenuKapat(); });
function yurtListeyeDon() {
  document.getElementById("yurt-liste-gorunum").style.display = "block";
  document.getElementById("yurt-detay").style.display = "none";
}

/* =====================================================================
   DERS NOTLARI
   ===================================================================== */
function ortakAc() {
  document.getElementById("bolum-gorunum").style.display = "none";
  document.getElementById("ortak-gorunum").style.display = "block";
  window.scrollTo({ top: 0 });
}
function secmeliAc() {
  document.getElementById("bolum-gorunum").style.display = "none";
  document.getElementById("secmeli-gorunum").style.display = "block";
  window.scrollTo({ top: 0 });
}
function bolumAc() {
  document.getElementById("ortak-gorunum").style.display = "none";
  document.getElementById("secmeli-gorunum").style.display = "none";
  document.getElementById("bolum-gorunum").style.display = "none";
  document.getElementById("sinif-gorunum").style.display = "block";
  sinifSec(hafizaOku("secilenSinif") || "1");
  window.scrollTo({ top: 0 });
}
function bolumKapat() {
  document.getElementById("bolum-gorunum").style.display = "block";
  document.getElementById("sinif-gorunum").style.display = "none";
  document.getElementById("ortak-gorunum").style.display = "none";
  document.getElementById("secmeli-gorunum").style.display = "none";
}
function sinifSec(s) {
  hafizaYaz("secilenSinif", s);
  const donem = hafizaOku("secilenDonem") || "1";
  document.querySelectorAll("#donem-sekme button").forEach(b => b.classList.toggle("aktif", b.dataset.donem === donem));
  document.querySelectorAll("#sinif-sekme button").forEach(b => b.classList.toggle("aktif", b.dataset.sinif === s));
  const dersler = ybsDersleri[s].filter(d => String(d.donem || 1) === donem);
  const renkler = ["m", "t", "y", "p", "r"];
  document.getElementById("ders-liste").innerHTML = dersler.length
    ? dersler.map((d, i) => {
      const program = [d.gun && d.saat ? `${d.gun} ${d.saat}` : "", d.hoca].filter(Boolean).join(" · ");
      return `
      <a class="satir-kart cam ${d.link ? "" : "soluk-kart"}" ${d.link ? `href="${d.link}"${/\.pdf$/i.test(d.link) ? ' target="_blank" rel="noopener"' : ""}` : ""}>
        <span class="ik ${renkler[i % renkler.length]}">${d.ad.charAt(0)}</span>
        <div class="orta"><b>${d.ad}</b><small>${program || (d.kod ? d.kod : s + ". sınıf")}</small></div>
        <span class="rozet ${d.link ? "acik" : "yakinda"}">${d.link ? "Notlar" : "Yakında"}</span>
      </a>`; }).join("")
    : `<div class="cam bos-kutu">${s}. sınıf ${donem}. dönem dersleri yakında eklenecek.</div>`;
}
document.querySelectorAll("#sinif-sekme button").forEach(b => b.onclick = () => sinifSec(b.dataset.sinif));
document.querySelectorAll("#donem-sekme button").forEach(b => b.onclick = () => { hafizaYaz("secilenDonem", b.dataset.donem); sinifSec(hafizaOku("secilenSinif") || "1"); });

/* Adres çubuğundan doğrudan açma ve yenilemede son bulunulan ekranda kalma */
function adresiAc() {
  const h = location.hash.slice(1);
  if (h === "admin") return; // Yönetici girişi kontrolü, sekmeyi değiştirme

  if (h === "ortak") { sayfaAc("notlar"); ortakAc(); return; }
  if (h === "secmeli") { sayfaAc("notlar"); secmeliAc(); return; }
  const m = h.match(/^ybs-([1-4])$/);
  if (m) {
    sayfaAc("notlar");
    bolumAc();
    sinifSec(m[1]);
    return;
  }

  if (["ana", "yurtlar", "notlar", "takvim", "araclar"].includes(h)) {
    sayfaAc(h);
    return;
  }

  // Hash yoksa veya geçersizse son kalınan sayfada kal
  const son = hafizaOku("kc-aktif-sayfa");
  if (son && ["ana", "yurtlar", "notlar", "takvim", "araclar"].includes(son)) {
    sayfaAc(son);
  } else {
    sayfaAc("ana");
  }
}
adresiAc();
window.addEventListener("hashchange", adresiAc);

/* Araçlar sayfası: araclar.js */
