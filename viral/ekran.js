/* VİRAL — büyük ekran (tahta). Oyun motoru burada çalışır. */
import { Motor, SORULAR, soruAl, KONULAR, CARK, BOLUM, BOY, sirala, binli } from "./oyun.js";
import { e, av, yol, LOGO, IK, sayDon, Tuval, Ses, uyanik } from "./ortak.js";
import qrcode from "./karekod.js";

const kare = m => { const q = qrcode(0, "M"); q.addData(m); q.make(); const n = q.getModuleCount(); let d = ""; for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (q.isDark(y, x)) d += `M${x} ${y}h1v1h-1z`; return `<svg class="kare" viewBox="-2 -2 ${n + 4} ${n + 4}" shape-rendering="crispEdges" role="img" aria-label="Karekod"><rect x="-2" y="-2" width="${n + 4}" height="${n + 4}" fill="#fff"/><path d="${d}" fill="#12110F"/></svg>`; };
export { kare };

export function carkSvg() {
  const n = CARK.length, a = 360 / n, P = (r, d) => { const t = (d - 90) * Math.PI / 180; return [(r * Math.cos(t)).toFixed(2), (r * Math.sin(t)).toFixed(2)]; };
  const rk = ["#FFC21A", "#12110F", "#FFF6E6", "#E32A1E", "#FFC21A", "#12110F", "#FFF6E6", "#E32A1E"];
  return `<svg class="cark" viewBox="-104 -104 208 208" aria-hidden="true"><circle r="103" fill="#12110F"/>${CARK.map((c, i) => {
    const [x1, y1] = P(98, i * a - a / 2), [x2, y2] = P(98, i * a + a / 2), ac = i % 4 === 1 || i % 4 === 3;
    return `<path d="M0 0L${x1} ${y1}A98 98 0 0 1 ${x2} ${y2}z" fill="${rk[i]}"/><text transform="rotate(${i * a}) translate(0 -66)" text-anchor="middle" fill="${ac ? "#FFF6E6" : "#12110F"}" class="cy ${c.ad.length > 4 ? "uz" : ""}">${c.ad}</text>`;
  }).join("")}${Array.from({ length: n * 2 }, (_, i) => { const [x, y] = P(100.5, i * a / 2); return `<circle cx="${x}" cy="${y}" r="1.7" fill="#FFF6E6"/>`; }).join("")}<circle r="15" fill="#12110F"/><path d="M-5 -8L9 0L-5 8z" fill="#FFF6E6"/></svg>`;
}

export function ekranKur(kok, arka, { adres = "kampuscepte.com.tr/viral", katil, hiz = 1, sesli = true, rastgele, ucb = true } = {}) {
  kok.classList.add("vr", "vr-ekran");
  kok.innerHTML = `<div class="sahne"></div><div class="sure" hidden><i></i><b></b></div><div class="arac"><button data-is="ses" aria-label="Sesi aç ya da kapat">${IK.ses}</button><button data-is="tam" aria-label="Tam ekran">${IK.tam}</button></div>`;
  const S = kok.querySelector(".sahne"), sure = kok.querySelector(".sure"), tuval = new Tuval(kok), ses = new Ses(), M = new Motor(arka, { hiz, rastgele });
  let son = -1, zs = [], sz, gorulen = new Set(), G = null;
  const sonra = (f, ms) => zs.push(setTimeout(f, ms / hiz)), $ = q => S.querySelector(q), kisi = u => M.oyuncular[u] || { ad: "Ayrıldı", av: "a01" };
  const ust = (b, sag = "") => `<header class="ust">${LOGO}<p>${b ? `${b === 5 ? "Final" : b + ". tur"} · ${e(BOLUM[b].ad)}` : ""}</p><p class="kod">${sag || `Kod <b>${e(M.d.kod)}</b>`}</p></header>`;
  const renk = r => { kok.dataset.renk = r; kok.classList.toggle("kalpli", r === "pembe"); G && G.renk(r); };
  /* 3B sahne ayrı dosyadadır; açılamazsa (eski bilgisayar) oyun düz çizimle sürer */
  if (ucb) import("./sahne3d.js").then(m => { if (bitti) return; G = new m.Sahne3D(kok); G.kapandi = () => { G = null; kok.classList.remove("uc"); }; kok.classList.add("uc"); if (son >= 0 && M.d) { G.renk(kok.dataset.renk); yeniden(); } }).catch(x => console.warn("3B açılamadı", x));
  const yeniden = () => { son = -1; ciz(M.d); };
  const gost = u => ({ ...kisi(u) });
  const sus = f => { const p = ses.pat; ses.pat = () => {}; f(); ses.pat = p; };
  const sayac = () => `<p class="sayac"><b class="gelen">0</b><span>/ ${M.aktif().length}</span></p>`;
  if (!sesli) ses.sus(true);
  const uyandir = () => { if (sesli) ses.hazirla(); };
  const tus = ev => { if (ev.target.closest && ev.target.closest("input,textarea")) return; uyandir(); if (ev.code === "Space" || ev.code === "ArrowRight" || ev.code === "PageDown" || ev.code === "Enter") { ev.preventDefault(); M.ilerle(); } };
  kok.addEventListener("pointerdown", uyandir);
  if (sesli) addEventListener("keydown", tus);
  kok.addEventListener("click", ev => {
    const b = ev.target.closest("[data-is]"); if (!b) return;
    if (b.dataset.is === "ses") { ses.sus(ses.acik); b.innerHTML = ses.acik ? IK.ses : IK.sessiz; }
    if (b.dataset.is === "tam") { document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen && document.documentElement.requestFullscreen().catch(() => {}); }
  });

  function saat(d) {
    clearInterval(sz); ses.ritim(false); sure.hidden = !(d.kabul && d.sure); if (sure.hidden) return;
    const bit = Date.now() + Math.max(3, d.sure - (d.acilisMs ? Math.max(0, (Date.now() - d.acilisMs) / 1000) : 0)) * 1000 / hiz, top = d.sure * 1000 / hiz;
    ses.ritim(d.asama !== "yaz"); let onceki;
    const f = () => { const k = Math.max(0, bit - Date.now()), sn = Math.ceil(k * hiz / 1000); sure.firstElementChild.style.transform = `scaleX(${k / top})`; if (sn !== onceki) { onceki = sn; sure.lastElementChild.textContent = sn; sure.classList.toggle("az", sn <= 5); if (sn <= 5 && sn > 0) ses.tik(sn === 1); } if (!k) { clearInterval(sz); ses.ritim(false); } };
    f(); sz = setInterval(f, 100);
  }
  function kalabalik(uids, kutu) {      // gelenlerin avatarları tek tek düşer
    if (!kutu) return; const n = M.aktif().length, sat = n <= 9 ? 1 : n <= 32 ? 2 : 3; kutu.style.setProperty("--n", Math.max(9, Math.ceil(n / sat))); kutu.classList.toggle("adsiz", sat > 2);
    kutu.querySelectorAll("[data-u]").forEach(x => { if (!uids.includes(x.dataset.u)) x.remove(); });
    uids.forEach(u => { if (gorulen.has(u) && kutu.querySelector(`[data-u="${CSS.escape(u)}"]`)) return; gorulen.add(u); const k = kisi(u); kutu.insertAdjacentHTML("beforeend", `<div class="kanal" data-u="${e(u)}">${av(k)}<span>${e(k.ad)}</span></div>`); ses.pat(); });
  }

  const harita = b => `<ol class="harita">${[1, 2, 3, 4, 5].map(i => `<li class="${i < b ? "bit" : i === b ? "su" : ""}"><b>${i === 5 ? "Final" : i}</b><span>${e(BOLUM[i].ad)}</span></li>`).join("")}</ol>`;
  const telefonlar = d => { const q = soruAl(d.veri.i); return G && G.telefonlar("s" + d.veri.i, q.secenek); };
  const goster = (d, yan) => { const x = 26, o = .5; if (d.bolum === 1) G.telefonlar("ornek", SORULAR[0].secenek, { olcek: o, x, hepsi: 1 }); if (d.bolum === 2) d.veri.adim === 1 ? G.yazma(x) : G.kaydirma(x); if (d.bolum === 3) G.cark("ornek", x, .82); if (d.bolum === 4) G.kartlar(.52, x); if (d.bolum === 5) G.yayin("ornek", d.veri.finalist.map(gost), .46, x); };
  const soruHtml = (d, hal) => { const i = d.veri.i, q = soruAl(i), n = (BOY[d.boy] || BOY.tam).soru; return `${ust(1, i < 0 ? "Deneme" : `Soru ${i + 1} / ${n}`)}<div class="soru ${hal}"><h2>${e(q.soru)}${q.yer ? ` <small>${e(q.yer)}</small>` : ""}</h2>${q.secenek.map((x, k) => `<div class="sec sec${k}">${x.g ? `<img src="${yol("gorsel/" + x.g + ".webp")}" alt="">` : `<div class="renkli" style="background:${x.renk}">${"ABC"[k]}</div>`}<p class="ad"><i>${"ABC"[k]}</i><span>${e(x.ad)}</span></p></div>`).join("")}${hal === "oku" ? `<p class="oku-not">${i < 0 ? "Deneme sorusu, puan yok." : "Cevaplar birazdan açılıyor."}</p>` : ""}</div>`; };

  const CIZ = {
    lobi(d) {
      renk("sari"); const a = adres + "/?k=" + d.kod; G && G.lobi();
      S.innerHTML = `<div class="lobi"><div class="l-sol"><h1>${LOGO}</h1><p class="l-ne">Telefonunun kamerasını aç, karekodu okut, kanalını kur.</p><p class="l-adr">Karekod açılmazsa: <b>${e(adres)}</b></p><p class="l-kod" aria-label="Oyun kodu">${[...d.kod].map(x => `<b>${x}</b>`).join("")}</p></div><button class="l-kare" ${katil ? "" : "disabled"} aria-label="Katıl">${kare("https://" + a)}</button><p class="l-say"><b>0</b> kanal yayında</p><div class="kalabalik"></div></div>`;
      if (katil) $(".l-kare").onclick = katil;
    },
    /* Tur anlatımı: önce adı ve yol haritası, sonra adımlar tek tek */
    tanitim(d) {
      const b = BOLUM[d.bolum], n = d.veri.adim, ilk = n === 0; renk(b.renk);
      if (G) ilk ? G.sayi(d.bolum) : goster(d, true);
      S.innerHTML = `<div class="tanit ${ilk ? "" : "adimli"}">${harita(d.bolum)}<h1>${e(b.ad)}</h1>${ilk ? `<p class="t-kural">${d.bolum === 5 ? "Son tur. Şampiyon burada belli oluyor." : `${d.bolum}. tur. Önce nasıl oynanacağına bakalım.`}</p>` : `<ol class="adimlar">${b.adim.map((x, i) => `<li class="${i + 1 < n ? "eski" : i + 1 === n ? "yeni" : "bekle"}"><b>${i + 1}</b><span>${e(x)}</span></li>`).join("")}</ol>`}${d.bolum === 5 && n === 1 && !G ? `<div class="t-final">${d.veri.finalist.map(u => `<div>${av(kisi(u))}<b>${e(kisi(u).ad)}</b></div>`).join("")}</div>` : ""}</div>`;
      ilk ? ses.gir() : ses.vur();
    },
    hazir(d) {
      const b = BOLUM[d.bolum]; renk(b.renk); G && G.bos("hazir" + d.bolum);
      S.innerHTML = `<div class="hazir">${harita(d.bolum)}<h1>Herkes anladı mı?</h1><p>Anladıysan telefonunda <b>Hazırım</b> düğmesine bas. Anlamadıysan elini kaldır, tekrar anlatalım.</p>${sayac()}<div class="kalabalik yoklama"></div></div>`;
      const k = $(".kalabalik"); sus(() => kalabalik(M.aktif(), k));
    },
    sayim() { G ? G.geriSay() : 0; S.innerHTML = `<div class="orta say">${G ? "" : `<h1>3</h1>`}</div>`; [0, 1, 2].forEach(i => sonra(() => { ses.ton(440, 0, .3, { tip: "square", v: .16 }); ses.vur(); const h = $(".say h1"); if (h) h.textContent = 3 - i; }, i * 1000)); sonra(() => ses.ton(880, 0, .5, { tip: "square", v: .16 }), 3000); },
    "soru-oku"(d) {
      const q = soruAl(d.veri.i); renk("mavi"); const T3 = telefonlar(d);
      S.innerHTML = soruHtml(d, "oku"); if (T3) q.secenek.forEach((_, i) => sonra(() => { T3.ac(i); }, 900 + i * 900));
      q.secenek.forEach((_, i) => sonra(() => { $(".sec" + i).classList.add("gel"); ses.vur(); }, 1100 + i * 900));
      sonra(() => { const p = $(".oku-not"); p && p.classList.add("gel"); }, 4300);
    },
    soru(d) { renk("mavi"); const T3 = telefonlar(d); T3 && soruAl(d.veri.i).secenek.forEach((_, i) => T3.ac(i)); S.innerHTML = soruHtml(d, "ac"); S.insertAdjacentHTML("beforeend", `<div class="kose">${sayac()}<span>cevap verdi</span></div>`); },
    "soru-sonuc"(d) {
      const v = d.veri, q = soruAl(v.i), sr = q.secenek.map((x, i) => i).sort((a, b) => (q.secenek[a].n || 0) - (q.secenek[b].n || 0)), enb = Math.max(...q.secenek.map(x => x.n || 0)), T3 = telefonlar(d); renk("mavi");
      T3 && q.secenek.forEach((_, i) => T3.ac(i)); S.innerHTML = soruHtml(d, "bitti"); const topl = Math.max(1, v.say.reduce((a, b) => a + b, 0));
      if (v.adim === 0) {
        $("h2").innerHTML = v.i < 0 ? "Sınıf kararını verdi" : "Sınıf ne dedi?"; q.secenek.forEach((_, i) => { $(".sec" + i).insertAdjacentHTML("beforeend", `<p class="oy"><b>0</b> kişi</p>`); sayDon($(".sec" + i + " .oy b"), 0, v.say[i], 900 / hiz, 300); T3 && T3.yukselt(i, 1.6 + 6 * v.say[i] / topl); }); ses.trampet(.8);
        S.insertAdjacentHTML("beforeend", `<p class="alt-not">${v.i < 0 ? "Bu bir denemeydi, puan yok. Telefonunu öğrendin, şimdi gerçek sorulara geçiyoruz." : "Doğru cevap birazdan."}</p>`);
      } else {
        const hemen = v.adim === 2; $("h2").innerHTML = q.yer ? `Gerçek ${e(q.yer)} izlenmesi` : "Gerçek izlenmeler";
        const ac = i => { const n = q.secenek[i].n, x = $(".sec" + i); x.insertAdjacentHTML("beforeend", `<p class="izl"><b>0</b></p>`); sayDon(x.querySelector(".izl b"), hemen ? n : 0, n, hemen ? 10 : 1200 / hiz); T3 && T3.yukselt(i, 1.6 + 5.4 * Math.sqrt(n / enb)); };
        const son1 = () => { $(".soru").classList.add("acik"); $(".sec" + v.dogru).classList.add("dogru"); T3 && T3.kazan(v.dogru); };
        if (hemen) { sr.forEach(ac); son1(); const b = v.bilen; S.insertAdjacentHTML("beforeend", `<div class="neden"><p><b>Bizce neden?</b> ${e(q.neden)}</p><p class="ilk">${b.length ? `${b.length} kanal bildi. En hızlısı ${av(kisi(b[0]))}<b>${e(kisi(b[0]).ad)}</b>` : "Bu soruyu kimse bilemedi."}</p></div>`); }
        else { sr.forEach((i, k) => sonra(() => { ac(i); k < 2 ? ses.vur() : ses.trampet(1.1); }, 300 + k * 1700)); sonra(() => { son1(); ses.vur(); ses.iyi(); tuval.konfeti(110); }, 300 + 2 * 1700 + 1300); }
      }
    },
    tablo(d) {
      renk("krem"); G && G.bos("tablo"); const yeni = sirala(d.puan), eski = sirala(Object.keys(d.onceki || {}).length ? d.onceki : d.puan), n = Math.min(8, yeni.length), enb = Math.max(1, d.puan[yeni[0]]);
      const goster = [...new Set([...eski.slice(0, n), ...yeni.slice(0, n)])].filter(u => u in d.puan);
      S.innerHTML = `${ust(0)}<div class="tablo"><h2>Yarış</h2><div class="yaris" style="--n:${n}">${goster.map(u => `<div class="yr" data-u="${e(u)}" style="--s:${eski.indexOf(u) < 0 ? n : eski.indexOf(u)};--o:${((d.onceki || {})[u] || 0) / enb}"><em>${eski.indexOf(u) + 1}</em>${av(kisi(u))}<span class="bar"><i></i><b>${e(kisi(u).ad)}</b></span><strong>${binli((d.onceki || {})[u])}</strong></div>`).join("")}</div></div>`;
      goster.forEach(u => { const x = $(`.yr[data-u="${CSS.escape(u)}"]`); sonra(() => { const s = yeni.indexOf(u); x.style.setProperty("--s", s < n ? s : n + 1); x.style.setProperty("--o", d.puan[u] / enb); x.classList.toggle("bir", s === 0); x.classList.toggle("cik", s < (eski.indexOf(u) < 0 ? 99 : eski.indexOf(u))); sayDon(x.querySelector("strong"), (d.onceki || {})[u] || 0, d.puan[u], 1800 / hiz); sonra(() => x.querySelector("em").textContent = s + 1, 900); }, 700); });
      ses.trampet(.7); sonra(() => { ses.hisir(0, 1.4, { f: 500, f2: 5000, v: .25 }); }, 700); sonra(() => ses.vur(), 2300);
      let sic = null, fark = 2; yeni.forEach((u, i) => { const o = eski.indexOf(u); if (o - i > fark) { fark = o - i; sic = u; } });
      if (sic) sonra(() => { const t = $(".tablo"); t && t.insertAdjacentHTML("beforeend", `<p class="sicrama">${av(kisi(sic))}<span><b>${e(kisi(sic).ad)}</b> ${fark} sıra birden atladı</span></p>`); }, 2600);
    },
    ders(d) { const b = BOLUM[d.bolum]; renk(b.renk); G && G.bos("ders" + d.bolum); S.innerHTML = `<div class="ders">${harita(d.bolum + 1)}<p>Bu turdan aklında kalsın</p><h1>${e(b.ders)}</h1></div>`; ses.iyi(); },
    yaz(d) { renk("kirmizi"); G && G.yazma(29); S.innerHTML = `${ust(2)}<div class="yaz"><p class="y-ne">Videonun konusu</p><h2 class="y-konu">${e(KONULAR[d.veri.konu])}</h2><p class="y-ip">İlk cümleyi sen yaz. İzleyen 3 saniye içinde kalacak mı?</p>${sayac()}<div class="kalabalik kucuk"></div></div>`; },
    onay(d) { renk("kirmizi"); G && G.bos("onay"); S.innerHTML = `${ust(2)}<div class="orta"><h1>${d.veri.adet} cümle geldi</h1><p>Cümleler birazdan telefonlarına düşecek. Beğendiğini sağa kaydır: izle. Sıkıldığını sola kaydır: geç.</p><div class="kaydirma"><span>${IK.gec}</span><i></i><span>${IK.izle}</span></div></div>`; },
    kaydir(d) { renk("kirmizi"); G && G.kaydirma(29); S.innerHTML = `${ust(2)}<div class="orta solda"><h1>İzle ya da geç</h1><p>Karar senin parmağında. Cümleler isimsiz.</p><div class="kaydirma hizli"><span>${IK.gec}</span><i></i><span>${IK.izle}</span></div>${sayac()}<div class="kalabalik kucuk"></div></div>`; },
    "kaydir-sonuc"(d) {
      renk("kirmizi"); G && G.bos("cumle"); const i = d.veri.ilk;
      S.innerHTML = `${ust(2)}<div class="cumleler"><h2>Kimse geçemedi</h2>${i.map((c, s) => `<div class="cumle c${s}"><em>${s + 1}</em><blockquote>${e(c.metin)}</blockquote><p>${av(kisi(c.uid))}<b>${e(kisi(c.uid).ad)}</b></p><strong>%${Math.round(c.oran * 100)}<small>izledi</small></strong></div>`).join("")}${d.veri.son ? `<p class="son">En hızlı geçilen: <q>${e(d.veri.son)}</q></p>` : ""}</div>`;
      [2, 1, 0].forEach((s, k) => i[s] && sonra(() => { if (s === 0) ses.trampet(1); sonra(() => { $(".c" + s).classList.add("gel"); s ? ses.vur() : (ses.iyi(), ses.vur(), tuval.konfeti(120)); }, s ? 0 : 1000); }, 500 + k * 1700));
      sonra(() => { const x = $(".son"); x && x.classList.add("gel"); }, 6600);
    },
    cark(d) { renk("yesil"); C3 = G && G.cark("oyun"); S.innerHTML = `${ust(3, `Çark ${d.veri.i + 1} / ${(BOY[d.boy] || BOY.tam).cark}`)}<div class="carkli"><div class="c-kutu"><span class="igne"></span>${carkSvg()}</div><div class="c-yan"><h1>Girecek misin?</h1><p>Telefonundan seç. Girersen çark sana uygulanır, beklersen izlenmen sende kalır.</p>${sayac()}</div></div>`; },
    "cark-don"(d) {
      CIZ.cark(d); const v = d.veri, c = CARK[v.dilim], w = $(".cark"), a = 360 / CARK.length, y = $(".c-yan");
      y.innerHTML = `<h1>${v.gir.length} kanal girdi</h1><div class="kalabalik kucuk girenler"></div>`; gorulen.clear(); sus(() => kalabalik(v.gir, y.querySelector(".kalabalik")));
      const sap = (((d.no * 37) % 30) - 15) * Math.PI / 180; if (C3) sonra(() => C3 && C3.cevir(v.dilim, -sap, 5.6 / hiz, () => ses.tik()), 900);
      if (!C3) sonra(() => { w.style.transition = `transform ${5.6 / hiz}s cubic-bezier(.12,.72,.08,1)`; w.style.transform = `rotate(${360 * 6 - v.dilim * a + (((d.no * 37) % 30) - 15)}deg)`; }, 900);
      if (!C3) for (let k = 0, t = 900; k < 34; k++) { t += 45 + Math.pow(k / 34, 3) * 420; if (t < 6300) sonra(() => ses.tik(), t); }
      sonra(() => { renk(c.iyi ? "sari" : "kirmizi"); y.innerHTML = `<p class="c-son">${c.ad}</p><h1>${e(c.alt)}</h1><p>${v.gir.length ? `${v.gir.length} kanal ${c.iyi ? "uçtu" : "çakıldı"}.` : "Kimse girmedi. Çark boşa döndü."}</p>`; $(".carkli").classList.add("sars"); ses.vur(); if (c.iyi) { ses.iyi(); v.gir.length && tuval.konfeti(120); } else ses.kotu(); }, 6700);
    },
    sabotaj() { renk("siyah"); G && G.kartlar(); S.innerHTML = `${ust(4)}<div class="sabo"><h1>Kartını oyna</h1><div class="s-kart"><div>${IK.ban}<b>Gölge ban</b><span>Hedef izlenmesinin dörtte birini kaybeder</span></div><div>${IK.cal}<b>İzlenme çal</b><span>Hedefin izlenmesinden bir parça sana geçer</span></div><div>${IK.kalkan}<b>Kalkan</b><span>Sana saldıran kendisi zarar görür</span></div></div>${sayac()}</div>`; },
    "sabotaj-sonuc"(d) {
      renk("siyah"); G && G.bos("savas"); const A = d.veri.akis; S.innerHTML = `${ust(4)}<div class="savas"><h2>${d.veri.adet} saldırı</h2><div class="akis"></div></div>`; const k = $(".akis");
      if (!A.length) { k.innerHTML = "<p class='bos'>Kimse kimseye dokunmadı. Ne kadar kibar bir sınıf.</p>"; return; }
      const ar = Math.min(900, 13000 / A.length);
      A.forEach((x, i) => sonra(() => { k.insertAdjacentHTML("afterbegin", `<div class="ok ${x.geri ? "yansidi" : x.t}">${av(kisi(x.k))}<b>${e(kisi(x.k).ad)}</b><span class="ne">${x.geri ? IK.kalkan + "Kalkana çarptı" : x.t === "ban" ? IK.ban + "Gölge ban" : IK.cal + "Çaldı"}</span>${av(kisi(x.h))}<b>${e(kisi(x.h).ad)}</b><strong>${x.m ? (x.geri ? "kendisi " : "") + "-" + binli(x.m) : "boşa gitti"}</strong></div>`); while (k.children.length > 7) k.lastElementChild.remove(); x.geri ? ses.kotu() : ses.vur(); }, 500 + i * ar));
      const say = {}; A.forEach(x => { if (!x.geri) say[x.h] = (say[x.h] || 0) + 1; }); const enc = Object.entries(say).sort((a, b) => b[1] - a[1])[0];
      if (enc && enc[1] > 1) sonra(() => { const s = $(".savas"); s && s.insertAdjacentHTML("beforeend", `<p class="hedef">${av(kisi(enc[0]))}<span>Sınıfın hedefi: <b>${e(kisi(enc[0]).ad)}</b>, ${enc[1]} saldırı yedi</span></p>`); }, 900 + A.length * ar);
    },
    kalp(d) { renk("pembe"); Y3 = G && G.yayin("final", d.veri.finalist.map(gost)); S.innerHTML = `${ust(5)}<div class="canli">${d.veri.finalist.map((u, i) => `<div class="yayin y${i}" data-u="${e(u)}"><span class="cy-et">Canlı</span>${av(kisi(u))}<h2>${e(kisi(u).ad)}</h2><strong>0</strong><i></i></div>`).join("")}</div>`; onKalp = {}; },
    podyum(d) {
      renk("sari"); const f = d.veri.finalist, sira = [1, 0, 2], P3 = G && G.podyum(f.map(gost));
      S.innerHTML = `<div class="podyum"><h1>Sınıfın virali</h1><div class="p-sira">${sira.map(s => f[s] ? `<div class="p p${s}"><div class="p-kisi">${av(kisi(f[s]))}<h2>${e(kisi(f[s]).ad)}</h2><p>${binli(d.puan[f[s]])} izlenme</p></div><div class="blok"><b>${s + 1}</b></div></div>` : "").join("")}</div></div>`;
      const ac = s => { const x = $(".p" + s); x && x.classList.add("gel"); P3 && P3.gel(s); };
      sonra(() => { ac(2); ses.vur(); }, 700); sonra(() => { ac(1); ses.vur(); }, 2300); sonra(() => ses.trampet(2.4), 3700);
      sonra(() => { ac(0); $(".podyum").classList.add("bitti"); ses.vur(); ses.zafer(); tuval.konfeti(260); }, 6200); [7600, 9000, 10800].forEach(t => sonra(() => tuval.konfeti(160), t));
    }
  };
  let onKalp = {}, C3 = null, Y3 = null;
  const RK = ["#E32A1E", "#1A4DFF", "#FFF6E6"];
  M.degisti = () => {
    const d = M.d; if (!d) return;
    if (d.asama === "kalp") {
      const top = {}; Object.values(M.kalp).forEach(k => { top[k.hedef] = (top[k.hedef] || 0) + k.adet; }); const hep = Object.values(top).reduce((a, b) => a + b, 0) || 1;
      d.veri.finalist.forEach((u, i) => { const x = $(".y" + i); if (!x) return; const n = top[u] || 0, f = n - (onKalp[u] || 0); onKalp[u] = n; if (f > 0) { x.querySelector("strong").textContent = binli(n); x.style.setProperty("--p", n / hep); if (Y3) Y3.kalp(i, Math.min(9, Math.ceil(f / 3))); else tuval.kalp((i + .5) / d.veri.finalist.length, Math.min(14, Math.ceil(f / 2)), RK[i]); const v = x.querySelector(".av"); v.animate && v.animate([{ transform: "scale(1.08)" }, { transform: "none" }], 180); } });
      return;
    }
    const u = M.liste().map(c => c.uid), g = $(".gelen"); if (g) g.textContent = u.length;
    if (d.asama === "hazir") { const k = $(".kalabalik"); if (!k) return; sus(() => kalabalik(M.aktif(), k)); let y = 0; k.querySelectorAll("[data-u]").forEach(x => { const h = u.includes(x.dataset.u); if (h && !x.classList.contains("tamam")) y = 1; x.classList.toggle("tamam", h); }); if (y) ses.pat(); }
    else if (d.asama === "yaz" || d.asama === "kaydir") kalabalik(u, $(".kalabalik"));
    else if (u.length && d.kabul) ses.pat();
  };
  M.baslat();
  function ciz(d) {
    if (!d) { G && G.bos("yok"); S.innerHTML = `<div class="orta"><h1>Oyun kapandı</h1></div>`; return; }
    if (d.no === son) { if (d.asama === "lobi") lobiYenile(); return; }
    son = d.no; zs.forEach(clearTimeout); zs = []; gorulen.clear();
    setTimeout(() => { if (bitti || son !== d.no) return; if (!M.d || M.d.no < d.no) M.d = d; (CIZ[d.asama] || (() => {}))(d); saat(d); lobiYenile(); M.degisti(); }, 0);
  }
  let bitti = false;
  const birak = [arka.dinleOyun(ciz), arka.dinleOyuncular(() => setTimeout(() => { lobiYenile(); M.d && M.d.asama === "hazir" && M.degisti(); }, 0))];
  function lobiYenile() { if (!M.d || M.d.asama !== "lobi" || !$(".kalabalik")) return; const a = M.aktif().sort((x, y) => (kisi(x).zaman?.seconds || 0) - (kisi(y).zaman?.seconds || 0)); kalabalik(a, $(".kalabalik")); $(".l-say b").textContent = a.length; }
  uyanik();
  return { motor: M, ses, bitir() { bitti = true; G && G.kapat(); M.dur(); birak.forEach(f => f && f()); zs.forEach(clearTimeout); clearInterval(sz); ses.ritim(false); removeEventListener("keydown", tus); } };
}
