/* KampüsCepte — ders sayfasının çalışma parçaları (ders.html ile birlikte; oradaki ders, oku, yaz, html… adlarını kullanır).
   Test sekmesi · #kart bilgi kartları · #yanlis yanlış yapılan sorular · "İnternetsiz oku".
   Kartlar ve yanlışlar yeni soru üretmez, ünite testlerindeki soruları kullanır.
   Kayıt: kc-kart:<ders> { "<ünite>:<sıra>": [basamak, gün] }. İndirilen notlar tarayıcının kc-indir-1 kutusunda durur (sw.js silmez). */
const KUTU = "kc-indir-1", KART_ARA = [0, 1, 3, 7, 14], KART_TUR = 20;
const dcOk = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>';
const dcGun = () => { const t = new Date(); return Math.floor(Date.UTC(t.getFullYear(), t.getMonth(), t.getDate()) / 864e5); };

/* Yanlış cevaplanan sorular: [{ u, k, j, sec }] */
function yanlisListe() {
  return ders.uniteler.flatMap(u => {
    if (!u.test) return []; const d = (oku(anahtar(u.no)) || {}).durum || {};
    return TURLER.flatMap(([k]) => (u.test[k] || []).map((q, j) => ({ u, k, j, q, sec: d["_" + k + j], y: d[k + j] === false })).filter(x => x.y));
  });
}
const kartListe = () => ders.uniteler.flatMap(u => ((u.test && u.test.test) || []).map((q, j) => ({ id: u.no + ":" + j, u, q })));
const kartBekleyen = () => { const s = oku("kc-kart:" + dersYolu) || {}, g = dcGun(); return kartListe().filter(x => !s[x.id] || s[x.id][1] <= g); };

/* ---- Test sekmesi ---- */
function testSekme() {
  const y = yanlisListe().length, k = kartListe().length, b = k ? kartBekleyen().length : 0;
  const s = (h, ad, alt, em) => `<a class="kl-s" href="${h}"><span class="kl-or"><b>${ad}</b><small>${alt}</small></span><em>${em}</em>${dcOk}</a>`;
  /* Doğru oranı: çözülen bütün soruların içinde */
  const oz = ders.uniteler.filter(soruSayisi).map(uniteOzet), cz = oz.reduce((t, o) => t + o.cevap, 0), dg = oz.reduce((t, o) => t + o.dogru, 0), tp = oz.reduce((t, o) => t + o.t, 0);
  return `${cz ? `<div class="dc-oran"><p><b>${cz} / ${tp} soru</b><span>%${Math.round(dg / cz * 100)} doğru</span></p><i><u style="width:${Math.round(cz / tp * 100)}%"></u></i></div>` : ""}${k ? `<div class="kl dc-ust">${s("#kart", "Bilgi kartları", "Soruyu gör, cevabı düşün, kartı çevir", b ? b + " kart" : "Bugünlük bitti")}${y ? s("#yanlis", "Yanlış yaptığın sorular", "Doğru cevabı ve nedenini gör", y + " soru") : ""}</div>` : ""}
    <h2 class="ic-bas">Ünite testleri</h2><div class="kl">${ders.uniteler.filter(soruSayisi).map(u => { const o = uniteOzet(u);
      return `<a class="kl-s" href="#test-${u.no}"><span class="kl-or"><b data-ceviri-yok>${u.ad}</b><small><span>${ozetMi(u) ? "Özet" : "Ünite " + u.no}</span> · <span>${o.t} soru</span></small></span><em class="dc-${o.kod}">${o.kod === "yok" ? "" : o.kod === "devam" ? o.cevap + "/" + o.t : "%" + o.basari}</em>${dcOk}</a>`; }).join("")}</div>`;
}

/* ---- Bilgi kartları: bilinen kart 1, 3, 7, 14 gün sonra yeniden gelir; bilinmeyen aynı turda geri döner ---- */
let K = null;
function kartAc(hepsi) {
  const l = hepsi ? kartListe() : kartBekleyen(), s = oku("kc-kart:" + dersYolu) || {};
  /* Önce daha önce bilinemeyenler, sonra yeniler, en son tekrarlar */
  const sira = x => !s[x.id] ? 1 : s[x.id][0] === 0 ? 0 : 2;
  K = { l: karistir(l).sort((a, b) => sira(a) - sira(b)).slice(0, KART_TUR), bilinen: 0, arka: false }; K.toplam = K.l.length; kartCiz();
}
function kartCiz(odak) {
  const ust = `<a class="geri" href="#" onclick="event.preventDefault(); listeyeDon();">‹ ${ders.ad}</a>`;
  if (!K.l.length) {
    ICERIK.innerHTML = ust + `<div class="dc-son cam"><h2>${K.toplam ? "Bu turu bitirdin" : "Bugünlük kart kalmadı"}</h2><p>${kartBekleyen().length ? "Sırada bekleyen kartların var." : "Bildiğin kartlar birkaç gün sonra yeniden karşına çıkacak."}</p><button type="button" class="btn ana" data-dc="yeni">${kartBekleyen().length ? "Devam et" : "Hepsini yeniden çalış"}</button></div>`;
    ICERIK.querySelector("[data-dc]").onclick = () => kartAc(!kartBekleyen().length); return;
  }
  const x = K.l[0], q = x.q, sikli = /aşağıda|yukarıda|hangi|yanlıştır|söylenemez|değildir|kaç/i.test(duz(q.s));
  ICERIK.innerHTML = `${ust}<div class="dc-say"><span>Ünite ${x.u.no}</span><b>${K.bilinen} / ${K.toplam}</b></div><div class="u2-cubuk" aria-hidden="true"><i class="d" style="width:${K.bilinen / K.toplam * 100}%"></i></div>
    <article class="dc-kart cam${K.arka ? " arka" : ""}" data-ceviri-yok><div class="soru-metin">${html(q.s)}</div>${K.arka
      ? `<div class="dc-cevap" tabindex="-1"><b>${html(q.o[q.c])}</b>${q.a ? `<p>${html(q.a)}</p>` : ""}</div>`
      : sikli ? `<ul>${q.o.map(o => `<li>${html(o)}</li>`).join("")}</ul>` : ""}</article>
    <div class="dc-dug">${K.arka ? `<button type="button" class="btn" data-dc="0">Tekrar et</button><button type="button" class="btn ana" data-dc="1">Biliyorum</button>` : `<button type="button" class="btn ana" data-dc="cevir">Cevabı göster</button>`}</div>`;
  ICERIK.querySelectorAll("[data-dc]").forEach(b => b.onclick = () => {
    if (b.dataset.dc === "cevir") { K.arka = true; return kartCiz(1); }
    const s = oku("kc-kart:" + dersYolu) || {}, bil = b.dataset.dc === "1", n = bil ? Math.min(KART_ARA.length - 1, (s[x.id] ? s[x.id][0] : 0) + 1) : 0;
    s[x.id] = [n, dcGun() + KART_ARA[n]]; yaz("kc-kart:" + dersYolu, s);
    K.l.shift(); if (bil) K.bilinen++; else K.l.splice(Math.min(4, K.l.length), 0, x);
    K.arka = false; kartCiz(1);
  });
  if (odak) { const o = ICERIK.querySelector(K.arka ? ".dc-cevap" : "[data-dc]"); if (o) o.focus({ preventScroll: true }); }
}

/* ---- Yanlış yaptığın sorular ---- */
function yanlisAc() {
  const l = yanlisListe(), coz = l.filter(x => x.k === "test"), ust = `<a class="geri" href="#" onclick="event.preventDefault(); listeyeDon();">‹ ${ders.ad}</a><section class="ust-bilgi" style="margin-top:6px"><h1>Yanlış yaptığın sorular</h1></section>`;
  if (!l.length) { ICERIK.innerHTML = ust + `<div class="dc-son cam"><h2>Yanlışın yok</h2><p>Ünite testlerinde yanlış yaptığın sorular burada birikir.</p></div>`; return; }
  let son = 0;
  ICERIK.innerHTML = ust + (coz.length ? `<button type="button" class="btn ana dc-coz">Yeniden çöz (${coz.length})</button>` : "") + l.map(x => {
    const q = x.q, sik = x.k === "test", bas = x.u.no !== son ? `<div class="baslik"><div><span>Ünite ${x.u.no}</span> · <span data-ceviri-yok>${x.u.ad}</span></div></div>` : ""; son = x.u.no; let m = 0;
    return `${bas}<article class="pv-inc cam"><div class="soru-metin" data-ceviri-yok>${x.k === "bosluk" ? html(q.s).replace(/____/g, () => `<span class="tu-bosluk">${html(q.cs[m++] || "")}</span>`) : html(q.s)}</div>
      ${cozumKutusu(q, { sonuc: "y", dogru: sik ? "ABCDE"[q.c] + ") " + html(q.o[q.c]) : x.k === "dy" ? (q.c ? "Doğru" : "Yanlış") : q.cs.map(html).join(" · "),
        senin: x.sec === undefined ? "" : sik ? "ABCDE"[x.sec] + ") " + html(q.o[x.sec]) : x.k === "dy" ? (x.sec ? "Doğru" : "Yanlış") : Array.isArray(x.sec) ? x.sec.map(v => duz(v || "—").replace(/</g, "&lt;")).join(" · ") : "", sec: x.sec, havuz: x.u.test.test })}</article>`; }).join("");
  const b = ICERIK.querySelector(".dc-coz");
  if (b) b.onclick = () => {
    const s = karistir(coz).slice(0, 40).map(x => ({ ...x.q, _u: x.u.no, _j: x.j }));
    P = { id: "tekrar", ad: "Yanlış yaptığın sorular", tur: "tekrar", mod: "calisma", sorular: s, cevap: s.map(() => null), isaret: s.map(() => false), i: 0, puan: 100 / s.length, bitis: null, basla: Date.now(), bitti: false };
    pvFiltre = "hepsi"; pvCiz(); scrollTo({ top: 0 });
  };
}
/* Yeniden çözülüp doğru yapılan soru yanlış listesinden çıkar, ünite testinin sonucu da güncellenir */
function yanlisDuzelt(p) {
  p.sorular.forEach((q, i) => {
    if (q._u === undefined || p.cevap[i] !== q.c) return; const s = oku(anahtar(q._u)); if (!s || !s.durum) return;
    s.durum["test" + q._j] = true; s.durum["_test" + q._j] = q.c; s.dogru = Object.keys(s.durum).filter(k => /^(test|dy|bosluk)\d+$/.test(k) && s.durum[k] === true).length; yaz(anahtar(q._u), s);
  });
}

/* ---- İnternetsiz oku ---- */
const OKUYUCU = ["/okuyucu.js?v=2", "/kitaplik/pdf-6.5.438/pdf.min.mjs", "/kitaplik/pdf-6.5.438/pdf.worker.min.mjs"];
function indirDosya() {
  const l = [...ders.uniteler.flatMap(u => [u.pdf, u.ozet]), ders.tam && ders.tam.pdf, dizin.k && "kapak.webp", ...(ders.cikmis || []).flatMap(c => [c.pdf, c.gorsel]), ...(ders.provalar || []).map(p => p.pdf)].filter(Boolean);
  return ["ders.json", ...new Set(l)].map(x => "/" + klasor + x).concat(OKUYUCU);
}
const mutlak = x => new URL(x, location.origin).href;
async function indirDurum() {
  const c = await caches.open(KUTU), var_ = new Set((await c.keys()).map(r => r.url)), l = indirDosya();
  return { c, eksik: l.filter(x => !var_.has(mutlak(x))), inmis: var_.has(mutlak("/" + klasor + "ders.json")) };
}
async function indirBagla() {
  const b = ICERIK.querySelector(".dc-indir"); if (!b || !window.caches || !navigator.serviceWorker) return;
  const y = b.querySelector("span"), yazi = (d, m) => { b.dataset.durum = d; y.textContent = m; };
  let d; try { d = await indirDurum(); } catch (e) { return; }
  const boy = dizin.m ? " (" + String(dizin.m).replace(".", ",") + " MB)" : "", bos = () => yazi("", "İnternetsiz oku" + boy);
  /* ders.json en son yazılır: varsa ders tam inmiş demektir. Not güncellenince eksik dosyalar kendiliğinden tamamlanır */
  const indir = async sessiz => {
    const e = [...d.eksik.filter(x => !/ders\.json$/.test(x)), "/" + klasor + "ders.json"], n = e.length; let i = 0;
    const al = async x => { const r = await fetch(x, { cache: x.endsWith("ders.json") ? "no-cache" : "default" }); if (r.status !== 200) throw new Error(x);   /* 204: indirme programı (IDM) dosyayı kapmış, boş dosya saklanmasın */
      await d.c.put(mutlak(x), r); i++; if (!sessiz) yazi("iniyor", "İndiriliyor %" + Math.round(i / n * 100)); };
    const q = e.slice(0, -1); await Promise.all([1, 2, 3].map(async () => { while (q.length) await al(q.shift()); })); await al(e[n - 1]);
  };
  const sil = async () => { for (const r of await d.c.keys()) if (new URL(r.url).pathname.startsWith("/" + klasor)) await d.c.delete(r); };
  b.hidden = false; if (d.inmis) { yazi("var", "Telefonunda, internetsiz açılır"); if (d.eksik.length && navigator.onLine) indir(true).catch(() => {}); } else bos();
  b.onclick = async () => {
    if (b.dataset.durum === "iniyor") return;
    if (b.dataset.durum === "var") { onayla("İndirilen not silinsin mi?", "Bu dersi internetsiz okuyamazsın, istediğinde yeniden indirirsin.", "Sil", "Vazgeç", async () => { await sil(); d = await indirDurum(); bos(); }); return; }
    yazi("iniyor", "İndiriliyor %0");
    try { await indir(); d = await indirDurum(); yazi("var", "Telefonunda, internetsiz açılır"); }
    catch (e) { yazi("", "İndirilemedi, tekrar dene"); d = await indirDurum().catch(() => d); }
  };
}
