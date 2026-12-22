/* VİRAL — sunucunun telefonu: oyunu ilerletir, cümleleri denetler, uygunsuz kanalı çıkarır */
import { BOLUM, BOY, KONULAR, sirala, binli } from "./oyun.js";
import { e, av, LOGO, IK } from "./ortak.js";
const ADIM = { lobi: ["Kanallar katılıyor", "Oyunu başlat"], tanitim: ["Turu anlat", "Sonraki adım"], hazir: ["Hazır olanları bekle", "Turu başlat"], sayim: ["Başlıyor", ""], "soru-oku": ["Seçenekleri oku", "Cevapları aç"], ders: ["Kapanış cümlesi", "Sıradaki tur"], soru: ["Sınıf cevaplıyor", "Süreyi bitir"], "soru-sonuc": ["Sonucu anlat", "Devam"], tablo: ["Yarış tablosu", "Devam"], yaz: ["Cümleler yazılıyor", "Süreyi bitir"], onay: ["Cümleleri denetle", "Sınıfa gönder"], kaydir: ["Sınıf kaydırıyor", "Süreyi bitir"], "kaydir-sonuc": ["En iyi cümleler", "Devam"], cark: ["Gir ya da bekle", "Çarkı çevir"], "cark-don": ["Çark dönüyor", "Devam"], sabotaj: ["Kartlar seçiliyor", "Süreyi bitir"], "sabotaj-sonuc": ["Saldırılar", "Devam"], kalp: ["Kalp yağmuru", "Bitir"], podyum: ["Şampiyon belli", ""] };
export function sunucuKur(kok, arka, { kapat } = {}) {
  kok.classList.add("vr", "vr-sun");
  kok.innerHTML = `<header class="sust">${LOGO}<span class="s-bil"></span></header><main class="sgov"><p class="s-asama"></p><h1></h1><div class="s-ic"></div><details class="s-kan"><summary>Kanallar</summary><div></div></details></main><footer><button class="ana dev-am">Devam</button></footer>`;
  const $ = q => kok.querySelector(q); let d, oy = {}, cv = {}, birC, hz = {}, kn = 0, son = -1;
  const yolla = k => { kn = Math.max(Date.now(), kn + 1); return arka.komut({ ...k, kn }); };
  const liste = () => { if (!d) return; const s = Object.keys(oy).filter(u => !d.atilan.includes(u)), p = sirala(d.puan), t = [...p.filter(u => s.includes(u)), ...s.filter(u => !p.includes(u))];
    $(".s-bil").textContent = `${s.length} kanal · Kod ${d.kod}`; $(".s-kan summary").textContent = `Kanallar (${s.length})`;
    $(".s-kan div").innerHTML = t.map(u => `<div class="sk">${av(oy[u])}<b>${e(oy[u].ad)}</b><span>${binli(d.puan[u])}</span><button data-at="${e(u)}">Çıkar</button></div>`).join("");
    if (d.asama === "lobi") $(".dev-am").disabled = s.length < 3; };
  /* Sunucuya ne söyleyeceğini hatırlatan not */
  const notu = () => d.asama === "hazir" ? `<p class="s-not"><b>${Object.keys(hz).length}</b> kişi hazır. Soran varsa kısaca tekrar anlat, sonra turu başlat.</p>` : `<p class="s-not">${d.veri.adim ? "Sesli oku: " + e(BOLUM[d.bolum].adim[d.veri.adim - 1]) : "Turun adını söyle, sonra adımlara geç."}</p>`;
  const SOYLE = { "soru-oku": "Soruyu ve seçenekleri sesli oku. Sınıf düşünsün.", soru: "Cevaplar geliyor. Süre bitince ya da herkes cevaplayınca kendiliğinden kapanır.", tablo: "Kim yükseldi, kim düştü? İlk üçü sesli söyle.", ders: "Cümleyi oku ve sunumdaki örneğe bağla.", cark: "Kararsızları kışkırt: giren mi kazanacak, bekleyen mi?", "sabotaj-sonuc": "Saldırıları tahtadan birlikte okuyun.", "kaydir-sonuc": "İlk üç cümleyi yazanlar ayağa kalksın.", kaydir: "Herkes kendi telefonunda oyluyor.", kalp: "İlk üç tahtada. Sınıfı bağırt." };
  const ic = () => { const k = $(".s-ic");
    if (d.asama === "yaz" || d.asama === "onay") { const sil = d.veri.silinen || [], c = Object.entries(cv).filter(([u]) => !d.atilan.includes(u)); k.innerHTML = `<p class="s-not">${d.asama === "onay" ? "Uygunsuz olanı sil. Sildiğin cümle sınıfa gitmez, kimse görmez." : "Gelen cümleler şimdilik yalnızca sende görünüyor."}</p>` + c.map(([u, x]) => `<div class="sc ${sil.includes(u) ? "silik" : ""}"><q>${e(x.deger)}</q><small>${e((oy[u] || {}).ad)}</small>${d.asama === "onay" ? `<button data-c="${e(u)}" data-y="${sil.includes(u) ? "geri" : "sil"}" aria-label="${sil.includes(u) ? "Geri al" : "Sil"}">${sil.includes(u) ? IK.geri : IK.sil}</button>` : ""}</div>`).join(""); }
    else if (d.asama === "tanitim" && d.bolum !== 2 || d.asama === "hazir" && d.bolum !== 2) k.innerHTML = notu();
    else if ((d.asama === "tanitim" || d.asama === "hazir") && d.bolum === 2) k.innerHTML = notu() + `<p class="s-not">Konu: <b>${e(KONULAR[d.veri.konu || 0])}</b></p><button class="iki2" data-konu>Konuyu değiştir</button>`;
    else if (d.asama === "lobi") k.innerHTML = `<p class="s-not">Herkes tahtadaki karekodu okutsun. En az 3 kanal gerekiyor.</p><div class="s-boy">${Object.entries(BOY).map(([a, b]) => `<button data-boy="${a}" aria-pressed="${(d.boy || "tam") === a}"><b>${b.ad}</b><span>${b.alt}</span></button>`).join("")}</div>`;
    else if (d.asama === "podyum") k.innerHTML = `<p class="s-not">Oyun bitti. Kapatınca kanal adları ve cümleler tamamen silinir.</p><button class="iki2" data-kapat>Oyunu kapat ve sil</button>`;
    else if (d.asama === "soru-sonuc") k.innerHTML = `<p class="s-not">${d.veri.i < 0 ? "Deneme bitti. Herkes cevap verebildi mi, sor." : ["Sınıfın oylarını yorumla. Sıradaki adımda gerçek sayılar açılacak.", "Sayılar tek tek açılıyor.", "Nedenini konuşun, sonra geç."][d.veri.adim]}</p>`;
    else k.innerHTML = SOYLE[d.asama] ? `<p class="s-not">${SOYLE[d.asama]}</p>` : ""; };
  kok.addEventListener("click", async ev => { const b = ev.target.closest("button"); if (!b || !d) return;
    if (b.matches(".dev-am")) { b.disabled = true; setTimeout(() => { b.disabled = false; liste(); }, 700); yolla({ ad: "ilerle", no: d.no }); }
    else if (b.dataset.at) { if (b.dataset.emin) yolla({ ad: "at", uid: b.dataset.at }); else { b.dataset.emin = 1; b.textContent = "Emin misin?"; setTimeout(() => { if (b.isConnected) { delete b.dataset.emin; b.textContent = "Çıkar"; } }, 2500); } }
    else if (b.dataset.c) yolla({ ad: b.dataset.y, uid: b.dataset.c });
    else if (b.dataset.boy) yolla({ ad: "boy", v: b.dataset.boy });
    else if ("konu" in b.dataset) yolla({ ad: "konu" });
    else if ("kapat" in b.dataset) { b.disabled = true; b.textContent = "Siliniyor"; try { await arka.temizle(); } catch (x) { console.warn(x); } kapat && kapat(); } });
  const bir = [arka.dinleOyuncular(o => { oy = o; liste(); if (d) ic(); }), arka.dinleOyun(y => { if (!y) return; d = y; const a = ADIM[y.asama] || ["", "Devam"];
    if (y.no !== son) { son = y.no; if (birC) { birC(); birC = null; } cv = {}; hz = {}; if (y.asama === "hazir") birC = arka.dinleCevaplar(y.tur, c => { hz = c; ic(); }); if (y.asama === "yaz" || y.asama === "onay") birC = arka.dinleCevaplar("yaz", c => { cv = c; ic(); }); }
    kok.dataset.renk = y.bolum ? BOLUM[y.bolum].renk : "sari"; $(".s-asama").textContent = y.bolum ? (y.bolum === 5 ? "Final" : y.bolum + ". tur") + " · " + BOLUM[y.bolum].ad : "Bekleme odası"; $("h1").textContent = a[0]; $(".dev-am").textContent = y.asama === "tanitim" && y.veri.adim >= BOLUM[y.bolum].adim.length ? "Hazır mısınız diye sor" : y.asama === "soru-sonuc" && y.veri.i >= 0 ? ["Sayıları aç", "Nedenini göster", "Devam"][y.veri.adim] : y.asama === "soru-sonuc" ? "Gerçek sorulara geç" : a[1]; $("footer").hidden = !a[1]; ic(); liste(); })];
  return { bitir() { bir.forEach(f => f()); birC && birC(); } };
}
