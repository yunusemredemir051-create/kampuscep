/* VİRAL — oyuncunun telefonu */
import { soruAl, KONULAR, CARK, BOLUM, AVATARLAR, sirala, binli } from "./oyun.js";
import { e, av, yol, LOGO, IK, sayDon, uyanik } from "./ortak.js";
const titre = x => { try { navigator.vibrate && navigator.vibrate(x); } catch {} };
const KUFUR = [/(bubiryorum|amc[ıi]k|orospu|porno|yarrak|siktir|sikik|sikiş|piç|götveren)/i, /(^|[^\p{L}])(s+i+k+|y+a+r+a*k+\p{L}*|a+m+c+[ıi]+k+\p{L}*)([^\p{L}]|$)/iu];
export const kaba = s => KUFUR.some(r => r.test(s));
export const adUygun = a => /^[\p{L}0-9][\p{L}0-9 ._-]{0,16}[\p{L}0-9.]$/u.test(a);

/* Giriş: kod, kanal adı, avatar */
export function girisKur(kok, { kod = "", gir }) {
  kok.classList.add("vr", "vr-tel"); kok.dataset.renk = "sari"; const s = [...AVATARLAR].sort(() => Math.random() - .5); let sec = s[0];
  kok.innerHTML = `<form class="giris" autocomplete="off"><h1>${LOGO}</h1><label ${kod ? "hidden" : ""}><span>Oyun kodu</span><input name="kod" inputmode="numeric" maxlength="5" pattern="[0-9]{5}" required value="${e(kod)}" placeholder="Tahtadaki 5 rakam"></label><label><span>Kanalının adı</span><input name="ad" maxlength="18" required placeholder="Örneğin: Son Sıra TV"></label><p class="ipucu">Gerçek adını yazmak zorunda değilsin.</p><div class="avlar" role="radiogroup" aria-label="Avatar">${s.map(a => `<button type="button" role="radio" aria-checked="${a === sec}" data-a="${a}" aria-label="Avatar">${av({ av: a })}</button>`).join("")}</div><p class="hata" role="alert"></p><button class="ana" type="submit">Kanalımı aç</button></form>`;
  const f = kok.querySelector("form"), h = kok.querySelector(".hata");
  f.onclick = ev => { const b = ev.target.closest("[data-a]"); if (!b) return; sec = b.dataset.a; f.querySelectorAll("[data-a]").forEach(x => x.setAttribute("aria-checked", x === b)); titre(8); };
  f.onsubmit = async ev => { ev.preventDefault(); const ad = f.ad.value.trim().replace(/\s+/g, " "); h.textContent = "";
    if (!adUygun(ad)) { h.textContent = "Kanal adı 2-18 karakter olmalı; harf, rakam ve boşluk kullan."; return; }
    if (kaba(ad)) { h.textContent = "Bu adla yayına çıkamazsın. Başka bir ad dene."; return; }
    const b = f.querySelector(".ana"); b.disabled = true; b.textContent = "Bağlanıyor";
    try { await gir({ kod: f.kod.value.trim(), ad, av: sec }); } catch (x) { h.textContent = x.message === "yok" ? "Bu kodla açık bir oyun yok. Tahtadaki kodu kontrol et." : "Bağlanamadık. İnternetini kontrol edip tekrar dene."; b.disabled = false; b.textContent = "Kanalımı aç"; } };
}

export function telefonKur(kok, arka, ben, { hiz = 1 } = {}) {
  kok.classList.add("vr", "vr-tel");
  kok.innerHTML = `<header class="tust">${av(ben)}<b>${e(ben.ad)}</b><strong>0</strong></header><main class="tel"></main><div class="tsure" hidden><i></i></div>`;
  const T = kok.querySelector(".tel"), ps = kok.querySelector(".tust strong"), sr = kok.querySelector(".tsure"), uid = arka.uid;
  let d = null, son = -1, zs = [], oy = {}, gosterilen = 0, kt, bitti = false; const sonra = (f, ms) => zs.push(setTimeout(f, ms / hiz));
  const dinO = arka.dinleOyuncular(o => { oy = o; }), kisi = u => oy[u] || { ad: "Kanal", av: "a01" };
  const puan = (p = d.puan[uid] || 0) => { sayDon(ps, gosterilen, p, 900); gosterilen = p; };
  const buyuk = (h, p, ek = "") => { T.innerHTML = `<div class="t-orta">${ek}<h1>${h}</h1>${p ? `<p>${p}</p>` : ""}</div>`; };
  const siram = () => sirala(d.puan).indexOf(uid) + 1;
  const gonder = async (deger, sonuc) => { titre(18); const tur = d.tur; sonuc && sonuc(); try { await arka.cevapla(tur, deger); return true; } catch { if (d.tur === tur && d.kabul) { return false; } return true; } };
  const gitti = m => { T.classList.add("kilit"); let k = T.querySelector(".gitti"); if (!k) { T.insertAdjacentHTML("beforeend", `<p class="gitti">${IK.tamam}${m}</p>`); } };
  const hataGoster = m => { T.classList.remove("kilit"); T.querySelector(".gitti")?.remove(); const h = T.querySelector(".hata"); if (h) h.textContent = m; };
  const fark = () => (d.puan[uid] || 0) - ((d.onceki || {})[uid] || 0);
  const sonucGoster = (baslik, iyi, alt) => { const f = fark(); kok.dataset.renk = iyi ? "yesil" : "siyah"; T.innerHTML = `<div class="t-orta sonuclu"><h1>${baslik}</h1>${f ? `<p class="fark">${f > 0 ? "+" : "-"}<b>0</b></p>` : ""}<p>${alt || `Sıran: ${siram()} / ${Object.keys(d.puan).length}`}</p></div>`; sayDon(T.querySelector(".fark b"), 0, Math.abs(f), 1100); puan(); titre(iyi ? [30, 50, 30] : 180); };

  const CIZ = {
    lobi() { kok.dataset.renk = "sari"; T.innerHTML = `<div class="t-orta"><div class="kimlik">${av(ben)}<b>${e(ben.ad)}</b></div><h1>Yayındasın</h1><p>Büyük ekrana bak, kanalın orada. Oyun birazdan başlıyor.</p></div>`; },
    tanitim() {
      const b = BOLUM[d.bolum], n = d.veri.adim, no = d.bolum === 5 ? "Final" : d.bolum + ". tur"; kok.dataset.renk = b.renk;
      if (!n) return buyuk(e(b.ad), "Nasıl oynanacağı tahtada anlatılıyor.", `<p class="t-no">${no}</p>`);
      T.innerHTML = `<div class="t-adim"><p>${no} · Adım ${n} / ${b.adim.length}</p><h1>${e(b.adim[n - 1])}</h1></div>`;
    },
    async hazir() {
      const no = d.no, b = BOLUM[d.bolum]; kok.dataset.renk = b.renk;
      T.innerHTML = `<div class="t-ozet"><h2 class="t-soru">Kısaca</h2><ol>${b.adim.map(x => `<li>${e(x)}</li>`).join("")}</ol></div><p class="hata"></p><button class="ana koca">Anladım, hazırım</button>`;
      const bas = () => { const k = T.querySelector(".ana"); k.disabled = true; k.innerHTML = `${IK.tamam} Hazırsın`; };
      T.querySelector(".ana").onclick = async () => { const ok = await gonder(1, bas); if (!ok && no === d.no) { const k = T.querySelector(".ana"); k.disabled = false; k.textContent = "Anladım, hazırım"; hataGoster("Gitmedi, tekrar bas."); } };
      if (await arka.cevabim(d.tur) !== undefined && no === d.no) bas();
    },
    sayim() { buyuk("Başlıyoruz", "Gözün tahtada olsun."); },
    "soru-oku"() { const q = soruAl(d.veri.i); kok.dataset.renk = "mavi"; T.innerHTML = `<div class="t-orta"><p class="t-no">${q.deneme ? "Deneme sorusu, puan yok" : "Soru " + (d.veri.i + 1)}</p><h1>${e(q.soru)}</h1><p>Seçenekler tahtada. Cevap düğmeleri birazdan burada açılacak.</p></div>`; },
    async soru() {
      const q = soruAl(d.veri.i), no = d.no; kok.dataset.renk = "mavi";
      T.innerHTML = `<h2 class="t-soru">${e(q.soru)}${q.yer ? ` <small>${e(q.yer)}</small>` : ""}</h2><div class="secim">${q.secenek.map((s, i) => `<button data-i="${i}">${s.p ? `<span class="plat">${IK[s.p]}</span>` : s.g ? `<img src="${yol("gorsel/" + s.g + ".webp")}" alt="">` : `<span class="plat harf" style="background:${s.renk}">${"ABC"[i]}</span>`}<span>${e(s.ad)}</span></button>`).join("")}</div><p class="hata"></p>`;
      const isaret = i => { T.querySelectorAll("[data-i]").forEach(b => { b.classList.toggle("secili", +b.dataset.i === i); b.disabled = true; }); gitti("Cevabın gitti"); };
      T.querySelector(".secim").onclick = async ev => { const b = ev.target.closest("[data-i]"); if (!b || b.disabled) return; const i = +b.dataset.i; const ok = await gonder(i, () => isaret(i)); if (!ok && no === d.no) { hataGoster("Gitmedi, tekrar dokun."); T.querySelectorAll("[data-i]").forEach(x => { x.disabled = false; x.classList.remove("secili"); }); } };
      const o = await arka.cevabim(d.tur); if (o !== undefined && no === d.no) isaret(o);
    },
    async "soru-sonuc"() {
      const no = d.no, v = d.veri; kok.dataset.renk = "mavi";
      if (v.i < 0) return buyuk("Oldu bile", "Oyun boyunca böyle cevap vereceksin.");
      if (v.adim === 0) return buyuk("Sınıf ne dedi?", "Tahtaya bak. Doğru cevap birazdan.");
      const c = await arka.cevabim("soru" + v.i); if (no !== d.no) return; const f = fark(), ac = () => c === v.dogru ? sonucGoster("Bildin", true, `Doğru cevap 9.000, hızın ${binli(f - 9000)}${v.bilen[0] === uid ? ". Sınıfın en hızlısı sendin" : ""}`) : sonucGoster(c === undefined ? "Cevap vermedin" : "Bu sefer olmadı", false, `Doğrusu: ${e(soruAl(v.i).secenek[v.dogru].ad)}`);
      if (v.adim === 2) return ac(); buyuk("Sayılar açılıyor", "Tahtaya bak."); sonra(ac, 5200);
    },
    ders() { kok.dataset.renk = BOLUM[d.bolum].renk; T.innerHTML = `<div class="t-adim"><p>Bu turdan aklında kalsın</p><h1>${e(BOLUM[d.bolum].ders)}</h1></div>`; },
    tablo() { kok.dataset.renk = "krem"; const s = siram(), o = sirala(Object.keys(d.onceki || {}).length ? d.onceki : d.puan).indexOf(uid) + 1; puan(); T.innerHTML = `<div class="t-orta"><p class="t-no">Sıran</p><h1 class="sira">${s || "-"}</h1><p>${o > s ? `${o - s} sıra yükseldin` : o && o < s ? `${s - o} sıra düştün` : "Yerini korudun"}</p></div>`; },
    async yaz() {
      const no = d.no; kok.dataset.renk = "kirmizi";
      T.innerHTML = `<form class="yazf"><p class="y-ne">Videonun konusu</p><h2>${e(KONULAR[d.veri.konu])}</h2><textarea name="c" maxlength="80" rows="3" placeholder="İlk cümleni yaz" aria-label="İlk cümle"></textarea><p class="kal">80</p><p class="hata" role="alert"></p><button class="ana">Yayınla</button></form>`;
      const f = T.querySelector("form"), reel = m => { T.innerHTML = `<div class="reel">${av(ben)}<blockquote>${e(m)}</blockquote><b>${e(ben.ad)}</b></div><p class="gitti">${IK.tamam}Cümlen sırada</p>`; };
      f.c.oninput = () => { f.querySelector(".kal").textContent = 80 - f.c.value.length; };
      f.onsubmit = async ev => { ev.preventDefault(); const m = f.c.value.trim().replace(/\s+/g, " "), h = f.querySelector(".hata"); if (m.length < 3) { h.textContent = "Biraz daha uzun yaz."; return; } if (kaba(m)) { h.textContent = "Bu cümle yayına giremez. Başka türlü anlat."; return; } const b = f.querySelector(".ana"); b.disabled = true; const ok = await gonder(m); if (no !== d.no) return; ok ? reel(m) : (h.textContent = "Bu cümle gitmedi. Biraz değiştirip tekrar dene.", b.disabled = false); };
      const o = await arka.cevabim("yaz"); if (o !== undefined && no === d.no) reel(o);
    },
    onay() { kok.dataset.renk = "kirmizi"; buyuk("Cümleler yolda", "Sağa: izle. Sola: geç."); },
    async kaydir() {
      const no = d.no, tur = d.tur; kok.dataset.renk = "kirmizi"; const h = Object.keys(d.veri.cumle).sort(), n = h.length, ben0 = h.indexOf(uid), bas = ben0 < 0 ? [...uid].reduce((a, c) => a * 31 + c.charCodeAt(0) >>> 0, 7) % n : ben0;
      const ids = []; for (let i = 1; i <= n && ids.length < 8; i++) { const u = h[(bas + i) % n]; if (u !== uid && !ids.includes(u)) ids.push(u); }
      const oylar = {}; let gitti1 = false; const yolla = async () => { if (gitti1) return; gitti1 = true; titre(20); try { await arka.cevapla(tur, oylar); } catch { gitti1 = false; } };
      const o = await arka.cevabim(tur); if (no !== d.no) return; if (o !== undefined) return buyuk("Bitti", "Sonuçlar büyük ekranda.");
      T.innerHTML = `<div class="deste">${ids.map((u, i) => `<div class="cum" data-u="${e(u)}" style="z-index:${20 - i}"><blockquote>${e(d.veri.cumle[u])}</blockquote><span class="dam izle">İzle</span><span class="dam gec">Geç</span></div>`).join("")}</div><p class="kacinci">1 / ${ids.length}</p><div class="iki"><button data-o="0" aria-label="Geç">${IK.gec}<b>Geç</b></button><button data-o="1" aria-label="İzle">${IK.izle}<b>İzle</b></button></div>`;
      const kart = () => T.querySelector(".cum:not(.ucan)"), at = v => { const k = kart(); if (!k) return; oylar[k.dataset.u] = v; k.classList.add("ucan"); k.style.transform = `translate(${v ? 130 : -130}%,-6%) rotate(${v ? 22 : -22}deg)`; titre(10); const i = Object.keys(oylar).length; T.querySelector(".kacinci").textContent = i < ids.length ? `${i + 1} / ${ids.length}` : ""; if (i >= ids.length) { yolla(); setTimeout(() => { if (no === d.no) buyuk("Bitti", "+2.000 izlenme oy verdiğin için. Sonuçlar büyük ekranda."); }, 280); } };
      T.querySelector(".iki").onclick = ev => { const b = ev.target.closest("[data-o]"); if (b) at(+b.dataset.o); };
      const ds = T.querySelector(".deste"); let x0 = null, dx = 0;
      ds.onpointerdown = ev => { x0 = ev.clientX; dx = 0; ds.setPointerCapture(ev.pointerId); };
      ds.onpointermove = ev => { if (x0 === null) return; dx = ev.clientX - x0; const k = kart(); if (k) { k.style.transition = "none"; k.style.transform = `translateX(${dx}px) rotate(${dx / 14}deg)`; k.style.setProperty("--iz", Math.max(0, dx / 90)); k.style.setProperty("--ge", Math.max(0, -dx / 90)); } };
      ds.onpointerup = ds.onpointercancel = () => { if (x0 === null) return; x0 = null; const k = kart(); if (!k) return; k.style.transition = ""; Math.abs(dx) > 70 ? at(dx > 0 ? 1 : 0) : (k.style.transform = "", k.style.setProperty("--iz", 0), k.style.setProperty("--ge", 0)); };
      sonra(() => { if (no === d.no && Object.keys(oylar).length) yolla(); }, (d.sure - 1.5) * 1000);
    },
    "kaydir-sonuc"() { const o = d.veri.oran[uid]; kok.dataset.renk = "kirmizi"; buyuk("Kimin cümlesi tuttu?", "Büyük ekrana bak."); sonra(() => o === undefined ? sonucGoster("Cümlen yarışmadı", false) : sonucGoster(`%${o} izledi`, o >= 50, d.veri.ilk[0].uid === uid ? "En iyi ilk cümle senindi" : ""), 6000); },
    async cark() {
      const no = d.no; kok.dataset.renk = "yesil"; T.innerHTML = `<h2 class="t-soru">Girecek misin?</h2><div class="risk"><button data-r="1"><b>Gir</b><span>Çarktan ne çıkarsa sana uygulanır</span></button><button data-r="0"><b>Bekle</b><span>${binli(d.puan[uid])} izlenmen sende kalsın</span></button></div><p class="hata"></p>`;
      const isaret = r => { T.querySelectorAll("[data-r]").forEach(b => { b.disabled = true; b.classList.toggle("secili", +b.dataset.r === r); }); gitti(r ? "Çarktasın" : "Bekliyorsun"); };
      T.querySelector(".risk").onclick = async ev => { const b = ev.target.closest("[data-r]"); if (!b || b.disabled) return; const r = +b.dataset.r; const ok = await gonder(r, () => isaret(r)); if (!ok && no === d.no) { hataGoster("Gitmedi, tekrar dokun."); T.querySelectorAll("[data-r]").forEach(x => { x.disabled = false; }); } };
      const o = await arka.cevabim(d.tur); if (o !== undefined && no === d.no) isaret(o);
    },
    "cark-don"() { const g = d.veri.gir.includes(uid), c = CARK[d.veri.dilim]; kok.dataset.renk = "yesil"; buyuk(g ? "Çarktasın" : "Bekledin", g ? "Kaderin dönüyor." : "Bakalım pişman olacak mısın."); sonra(() => g ? sonucGoster(e(c.alt), c.iyi) : buyuk(c.iyi ? "Kaçırdın" : "İyi ki girmedin", `Çark: ${c.ad}`), 6900); },
    async sabotaj() {
      const no = d.no; kok.dataset.renk = "siyah";
      const kartlar = () => { T.innerHTML = `<h2 class="t-soru">Kartını seç</h2><div class="kartsec"><button data-t="ban">${IK.ban}<b>Gölge ban</b><span>Hedef dörtte birini kaybeder</span></button><button data-t="cal">${IK.cal}<b>İzlenme çal</b><span>Bir parçası sana geçer</span></button><button data-t="kalkan">${IK.kalkan}<b>Kalkan</b><span>Saldıran kendisi yanar</span></button></div><p class="hata"></p>`; };
      const bitir = async k => { const ok = await gonder(k); if (no !== d.no) return; ok ? buyuk(k.t === "kalkan" ? "Kalkanın açık" : `${e(kisi(k.h).ad)} için hazır`, "Kim kime saldırdı, birazdan herkes görecek.", IK[k.t]) : (kartlar(), hataGoster("Gitmedi, tekrar dene.")); };
      const hedef = t => { const s = sirala(d.puan); T.innerHTML = `<h2 class="t-soru"><button class="geri" data-g aria-label="Geri">${IK.geri}</button>Kime?</h2><div class="hedefler">${s.map((u, i) => u === uid ? "" : `<button data-h="${e(u)}"><em>${i + 1}</em>${av(kisi(u))}<b>${e(kisi(u).ad)}</b><span>${binli(d.puan[u])}</span></button>`).join("")}</div>`; T.dataset.t = t; };
      T.onclick = ev => { if (d.no !== no) return; const b = ev.target.closest("[data-t]"), h = ev.target.closest("[data-h]"); if (ev.target.closest("[data-g]")) return kartlar(); if (h) return bitir({ t: T.dataset.t, h: h.dataset.h }); if (b && b !== T) { titre(10); b.dataset.t === "kalkan" ? bitir({ t: "kalkan" }) : hedef(b.dataset.t); } };
      kartlar(); const o = await arka.cevabim("sabotaj"); if (o !== undefined && no === d.no) buyuk("Kartını oynadın", "Büyük ekrana bak.");
    },
    "sabotaj-sonuc"() { kok.dataset.renk = "siyah"; buyuk("Kim kime saldırdı?", "Büyük ekrana bak."); const y = d.veri.akis.filter(x => x.h === uid && !x.geri).length; sonra(() => sonucGoster(fark() < 0 ? "Vuruldun" : fark() > 0 ? "Kâr ettin" : "Sana dokunan olmadı", fark() >= 0, y ? `${y} kişi sana saldırdı` : ""), 6500); },
    kalp() {
      kok.dataset.renk = "pembe"; const f = d.veri.finalist; clearInterval(kt); bitti = false;
      if (f.includes(uid)) return buyuk("Sahne senin", "Sınıfı bağırt, sana bassınlar.");
      T.innerHTML = `<h2 class="t-soru">Kimi viral yapacaksın?</h2><div class="hedefler buyuk">${f.map(u => `<button data-f="${e(u)}">${av(kisi(u))}<b>${e(kisi(u).ad)}</b></button>`).join("")}</div>`;
      T.querySelector(".hedefler").onclick = ev => { const b = ev.target.closest("[data-f]"); if (!b) return; const u = b.dataset.f; let n = 0, g = 0, sonY = 0;
        T.innerHTML = `<div class="basma"><p>${av(kisi(u))}<b>${e(kisi(u).ad)}</b></p><button class="dev" aria-label="Kalp gönder">${IK.kalp}<strong>0</strong></button><p>Durma, bas</p></div>`;
        const k = T.querySelector(".dev"), s = k.querySelector("strong"); k.onpointerdown = ev => { ev.preventDefault(); if (bitti) return; n++; s.textContent = n; titre(6); k.classList.remove("at"); void k.offsetWidth; k.classList.add("at"); const y = document.createElement("i"); y.innerHTML = IK.kalp; y.style.left = 20 + Math.random() * 60 + "%"; k.parentNode.append(y); setTimeout(() => y.remove(), 900); };
        const yolla = () => { if (n > g) { const m = Math.min(n, g + 30), z = Date.now(); if (z - sonY < 1200) return; sonY = z; g = m; n = Math.max(n, m); arka.kalp(u, m).catch(() => {}); } }; kt = setInterval(yolla, 1300); };
    },
    podyum() {
      bitti = true; kok.dataset.renk = "sari"; buyuk("Şampiyon belli oluyor", "Büyük ekrana bak.");
      sonra(() => { const s = siram(); puan(); titre([40, 60, 40, 60, 120]); T.innerHTML = `<div class="karne"><p>${s === 1 ? "Sınıfın virali" : s <= 3 ? "Kürsüdesin" : s <= 10 ? "İlk 10’dasın" : "Kanalın büyüyecek"}</p>${av(ben)}<h1>${e(ben.ad)}</h1><strong>${binli(d.puan[uid])}</strong><span>izlenme</span><p class="ks">${s}. sıra <small>/ ${Object.keys(d.puan).length} kanal</small></p></div><button class="ana" data-p>Karnemi paylaş</button>`; T.querySelector("[data-p]").onclick = () => karne(ben, d.puan[uid], s, Object.keys(d.puan).length); }, 7200);
    }
  };
  const birak = arka.dinleOyun(async y => {
    if (!y) { if (d) { zs.forEach(clearTimeout); clearInterval(kt); if (d.asama !== "podyum") buyuk("Oyun kapandı", "Katıldığın için teşekkürler."); } return; }
    if (y.atilan.includes(uid)) { d = y; zs.forEach(clearTimeout); clearInterval(kt); T.onclick = null; kok.dataset.renk = "siyah"; sr.hidden = true; buyuk("Yayından çıkarıldın", "Kanal adın ya da cümlen uygun bulunmadı."); return; }
    const ilk = !d; d = y; if (y.no === son) return; son = y.no; zs.forEach(clearTimeout); zs = []; clearInterval(kt); T.onclick = null; delete T.dataset.t; T.className = "tel"; void T.offsetWidth; T.classList.add("gir"); T.scrollTop = 0;
    if (ilk) { gosterilen = y.puan[uid] || 0; ps.textContent = binli(gosterilen); }
    else if (!/sonuc|don|podyum/.test(y.asama)) puan();
    sr.hidden = !(y.kabul && y.sure); if (!sr.hidden) { const k = sr.firstElementChild; k.style.animation = "none"; void k.offsetWidth; k.style.animation = `bitis ${y.sure / hiz}s linear forwards`; }
    (CIZ[y.asama] || (() => {}))();
  });
  uyanik();
  return { bitir() { birak(); dinO(); zs.forEach(clearTimeout); clearInterval(kt); } };
}

/* Hikâyeye uygun karne görseli (1080x1920) */
async function karne(ben, puan, sira, top) {
  const c = document.createElement("canvas"); c.width = 1080; c.height = 1920; const x = c.getContext("2d"); await document.fonts.ready;
  x.fillStyle = "#FFC21A"; x.fillRect(0, 0, 1080, 1920); x.fillStyle = "#12110F"; x.fillRect(0, 1250, 1080, 670); x.textAlign = "center";
  const yaz = (m, y, b, r, w = "900", g = 125) => { let s = b; do { x.font = `${w} ${s}px Archivo`; try { x.fontStretch = g > 110 ? "expanded" : "normal"; } catch {} s -= 4; } while (x.measureText(m).width > 960 && s > 30); x.fillStyle = r; x.fillText(m, 540, y); };
  yaz("VİRAL", 250, 190, "#12110F");
  const g = new Image(); g.src = yol("avatar/" + ben.av + ".webp"); await g.decode().catch(() => {}); x.save(); x.beginPath(); x.arc(540, 640, 270, 0, 7); x.clip(); try { x.drawImage(g, 270, 370, 540, 540); } catch {} x.restore();
  yaz(ben.ad, 1110, 110, "#12110F"); yaz(binli(puan), 1500, 200, "#FFC21A"); yaz("izlenme", 1590, 60, "#FFF6E6", "600", 100); yaz(`${sira}. sıra / ${top} kanal`, 1740, 70, "#FFF6E6"); yaz("kampuscepte.com.tr", 1850, 40, "#FFF6E6", "500", 100);
  c.toBlob(async b => { const f = new File([b], "viral-karnem.png", { type: "image/png" }); try { if (navigator.canShare && navigator.canShare({ files: [f] })) { await navigator.share({ files: [f] }); return; } } catch (h) { if (h.name === "AbortError") return; } const a = document.createElement("a"); a.href = URL.createObjectURL(b); a.download = f.name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); }, "image/png");
}
