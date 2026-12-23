/* Yalancılar Kahvesi arayüzü: menü, bekleme odası, masa ekranı. Oyun yalnızca yatay oynanır. Bota karşı oyunda motor sayfada çalışır; arkadaşlarla oyunda olaylar sunucudan gelir. */
import { Sahne, kartCiz } from "/oyunlar/yalancilar-kahvesi/sahne.js?v=1";
import * as ses from "/oyunlar/yalancilar-kahvesi/ses3.js?v=1";
import { SOZLER } from "/oyunlar/yalancilar-kahvesi/sozler.js?v=1";
const Y = window.KC_YALANCI, K = window.KC_OYUN, S = K.S, IK = K.IK, $ = x => document.getElementById(x), SUNUCU = window.KC_MASA_SUNUCU || "https://kc-oyun.yunusemredemir051.workers.dev", ID = "yalancilar-kahvesi";
const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])), oku = (a, v) => { try { return localStorage.getItem(a) || v; } catch (e) { return v; } }, yaz = (a, v) => { try { localStorage.setItem(a, v); } catch (e) { } }, bekle = ms => new Promise(r => setTimeout(r, ms));
const ADK = Y.AD, KABLO = [["Sarı", "#f2b81f", "#2a1a02"], ["Mavi", "#2f7fe0", "#fff"], ["Yeşil", "#2fa65a", "#fff"]], RENK = { G: "#c9601a", A: "#17508f", Y: "#13693f" };
const FIN = '<svg viewBox="0 0 18 18" aria-hidden="true"><circle cx="8" cy="11" r="6" fill="currentColor"/><path d="M11.8 6.500l1.700-1.700M13.500 4.800c1-1 2.200-.6 2.700.4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>'.replace(/(\.\d)00/g, "$1");
let kar = oku("kc-yalanci-kar", "aslan"); if (!Y.KAR.includes(kar)) kar = "aslan"; let ekran = "menu", sahne = null, hazir = false, ben = 0, kisi = [], masa = "", yerel = null, ws = null, oda = null, kuyruk = [], calisiyor = false, nesil = 0, siram = null, elendim = false, tuzak = false, tik = null, sonuc = null, kopuk = 0;

/* ---- yatay ekran: tam ekrana geçip yatay kilitler; telefon izin vermezse çevirme ekranı çıkar, o da olmazsa sahneyi kendimiz çeviririz ---- */
const dikey = () => innerHeight > innerWidth && innerWidth < 900, kok = $("yk"); let kendimiz = false;
function yatayBak() { const d = dikey(); if (!d) kendimiz = false; kok.classList.toggle("cevrik", d && kendimiz); $("yk-cevir").hidden = !d || kendimiz; if (sahne) { sahne.cevrik = d && kendimiz; } }
async function yatay(zorla) {
  const o = screen.orientation, D = document.documentElement; if (window.__test && !zorla) return; try { if (!document.fullscreenElement && D.requestFullscreen && matchMedia("(pointer: coarse)").matches) await D.requestFullscreen({ navigationUI: "hide" }); } catch (e) { } try { if (o && o.lock) await o.lock("landscape"); } catch (e) { } if (zorla) { await bekle(450); if (dikey()) kendimiz = true; } yatayBak();
}
const dikeyeDon = () => { try { screen.orientation.unlock(); } catch (e) { } try { if (document.fullscreenElement) document.exitFullscreen(); } catch (e) { } };
addEventListener("resize", yatayBak); addEventListener("pagehide", dikeyeDon); yatayBak(); try { screen.orientation.lock("landscape").catch(() => { }); } catch (e) { }

/* ---- sahne ---- */
const DORT = () => { const d = Y.KAR.filter(x => x !== kar); return [kar, ...d.sort((a, b) => ((Y.KAR.indexOf(a) - Y.KAR.indexOf(kar) + 6) % 6) - ((Y.KAR.indexOf(b) - Y.KAR.indexOf(kar) + 6) % 6)).slice(0, 3)]; };
const sahneSoz = (async () => {
  try { sahne = new Sahne($("yk-sahne"), a => ses.cal(a)); await sahne.yukle(p => { $("yk-yuk").style.setProperty("--p", p); }, DORT()); } catch (e) { console.error(e); $("yk-yuk").innerHTML = '<p>Sahne açılamadı. Bağlantını kontrol edip sayfayı yenile.</p>'; throw e; }
  hazir = true; await tanit(); yatayBak(); $("yk-yuk").classList.add("bitti"); setTimeout(() => $("yk-yuk").remove(), 500); sahne.hud = hud; sahne.kabloSec = n => { if (siram && siram.sec) hamle({ t: "kes", n }); }; sahne.secimDegisti = dugmeler; sahne.masaAdi = m => buyuk(Y.KART[m], "Bu turda oynadığın tüm kartlar " + Y.KART[m] + " sayılır.", RENK[m]); sahne.yalanAdi = y => { buyuk(y ? "Yalan!" : "Doğruymuş!", "", y ? "#c81e3f" : "#13693f"); ses.cal(y ? "yanlis" : "dogru"); }; sahne.patladiEkran = b => { kok.classList.remove("patladi"); void kok.offsetWidth; kok.classList.add("patladi"); K.titret(b ? [60, 40, 220] : [40, 30, 90]); };
  ses.konusYukle("/oyunlar/yalancilar-kahvesi/ses/");
})();
async function tanit() { const d = DORT(), n = nesil; await sahne.getir(d); if (n !== nesil || ekran === "oyun") return; sahne.otur([d[1], d[2], d[0], d[3]].map(k => ({ ad: ADK[k], kar: k, kablo: [0, 0, 0], var: true })), 0); sahne.kis[0].kr.kok.visible = sahne.kis[0].b.g.visible = sahne.kis[0].b.p.visible = false; sahne.kamera("tanitim", .01); const x = sahne.kis[2]; x.kr.ifade("gulum"); sahne.bakS(x, sahne.c.position.clone()); }
const kutu = $("yk-katman"), ac = (h, c) => { kutu.className = "yk-katman " + (c || ""); kutu.innerHTML = h; kutu.hidden = false; };

/* ---- menü ---- */
function menu() {
  ekran = "menu"; nesil++; $("yk").classList.remove("oyunda"); $("yk-hud").hidden = true; siram = null; kapatWs(); if (yerel) { yerel.durdur(); yerel = null; } if (hazir) { sahne.elTemizle(); tanit(); } ses.gerilim(0); ses.sus(); clearInterval(tik); tik = null;
  ac('<div class="yk-kap"><p class="yk-slogan">Kartını kapalı at, blöfünü yap. Yakalanan bombadan bir kablo keser.</p><div class="yk-kar" role="radiogroup" aria-label="Karakterini seç">' + Y.KAR.map(k => '<button type="button" role="radio" data-kar="' + k + '" aria-checked="' + (k === kar) + '"><img src="/oyunlar/yalancilar-kahvesi/m/' + k + '.webp" alt="" width="200" height="200"><span data-ceviri-yok>' + ADK[k] + "</span></button>").join("") +
    '</div><button type="button" class="kd" data-y="bot">' + IK.oyna + '<span>Bota karşı oyna</span></button><div class="oy-iki"><button type="button" class="kd ikincil" data-y="arkadas"><span>Arkadaşlarınla</span></button><button type="button" class="kd ikincil" data-y="acik"><span>Rastgele eşleş</span></button></div><button type="button" class="yk-link" data-y="nasil">Nasıl oynanır?</button><section class="tb"></section></div>', "menu");
  window.KC_TABLO && KC_TABLO.tablo(kutu.querySelector(".tb"), { id: ID, yaz: K.sayi });
}
function nasil() {
  const m = (a, b) => "<li><b>" + a + "</b><span>" + b + "</span></li>"; ac('<div class="yk-kap"><h2>Nasıl oynanır?</h2><ol class="yk-kural">' + m("Turun kartı", "Desteden bir kart açılır: Güneş, Ay ya da Yıldız. Herkese 5 kart dağıtılır.") + m("Kartını at", "Sıran gelince 1–3 kartı kapalı atarsın. Hepsi turun kartı sayılır; blöf yapabilirsin.") + m("Yalancı!", "Önündeki oyuncuya inanmıyorsan kart atmak yerine itiraz et, kartlar açılır.") + m("Ceza", "Yalan çıkarsa kartı atan, doğruysa itiraz eden bombasını eline alır ve bir kablo keser.") + m("Bomba", "Üç kablodan biri patlatır. Patlayan elenir, masada son kalan kazanır.") + m("Joker", "Her kartın yerine geçer. Destede 6 Güneş, 6 Ay, 6 Yıldız, 2 Joker var.") + '</ol><button type="button" class="kd" data-y="menu"><span>Anladım</span></button></div>', "orta");
}
function arkadas(kod, h) { ekran = "arkadas"; ac('<div class="yk-kap"><h2>Arkadaşlarınla oyna</h2><button type="button" class="kd" data-y="kur"><span>Yeni masa kur</span></button><p class="yk-ya"><span>ya da kodla katıl</span></p><form id="yk-kod"><input class="ka-g" maxlength="5" autocapitalize="characters" autocomplete="off" spellcheck="false" aria-label="Masa kodu" placeholder="Masa kodu" value="' + esc(kod || "") + '"><button class="kd ikincil"><span>Katıl</span></button></form><p class="yk-hata" role="alert">' + (h || "") + '</p><button type="button" class="yk-link" data-y="menu">Geri dön</button></div>', "alt"); }

/* ---- çevrim içi masa ---- */
const kimim = kod => { const a = "kc-masa-" + kod; let k = ""; try { k = sessionStorage.getItem(a) || ""; } catch (e) { } if (!k) { k = (crypto.randomUUID ? crypto.randomUUID() : Date.now() + "-" + Math.random() + Math.random()); try { sessionStorage.setItem(a, k); } catch (e) { } } return k; };
async function masaAc(tur) {
  ekran = "bagla"; ac('<div class="yk-kap yk-don"><i class="yk-halka"></i><p>' + (tur === "acik" ? "Rakip aranıyor" : "Masa hazırlanıyor") + '</p><button type="button" class="yk-link" data-y="menu">Vazgeç</button></div>', "alt"); const n = nesil;
  try { const r = await fetch(SUNUCU + "/masa", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ tur }) }), v = await r.json(); if (!r.ok) throw v; if (n === nesil && ekran === "bagla") katil(v.kod); } catch (e) { if (n === nesil && ekran === "bagla") arkadas("", "Oyun sunucusuna ulaşılamıyor. Bota karşı oynayabilirsin."); }
}
async function katil(kod) {
  kod = String(kod || "").toUpperCase().replace(/[^A-Z0-9]/g, ""); if (kod.length !== 5) return arkadas(kod, "Kod 5 karakter olmalı."); kapatWs(); oda = { kod }; kopuk = 0; const j = await jeton(); baglan(j);
}
const jeton = () => window.KC_TABLO && KC_TABLO.jeton ? Promise.race([KC_TABLO.jeton(), bekle(4000).then(() => "")]).catch(() => "") : Promise.resolve("");
function baglan(j) {
  const kod = oda.kod; let w; try { w = ws = new WebSocket(SUNUCU.replace(/^http/, "ws") + "/masa/" + kod); } catch (e) { return koptu(); } let vur;
  w.onopen = () => { w.send(JSON.stringify({ t: "gir", kim: kimim(kod), kar, jeton: j })); vur = setInterval(() => { if (w.readyState === 1) w.send('{"t":"yasa"}'); }, 20000); }; w.onmessage = e => { if (ws !== w) return; let m; try { m = JSON.parse(e.data); } catch (x) { return; } if (m.t === "yasa") return; kopuk = 0; $("yk-kopuk").hidden = true; olay(m); };
  w.onclose = () => { clearInterval(vur); if (ws === w) koptu(); };
}
function koptu() {
  ws = null; if (!oda || oda.bitti) return; if (ekran !== "oyun") { const k = oda.kod; oda = null; if (ekran === "oda" || ekran === "bagla" || ekran === "arkadas") arkadas(k, oku.h || "Masa bulunamadı ya da bağlantı koptu."); return; }
  if (++kopuk > 9) { oda = null; ac('<div class="yk-kap"><h2>Bağlantı koptu</h2><p>Yerine bot oynamaya devam ediyor.</p><button type="button" class="kd" data-y="menu"><span>Menüye dön</span></button></div>', "orta perde"); return; } $("yk-kopuk").hidden = false; const o = oda; setTimeout(async () => { if (oda === o && !ws) { const j = await jeton(); if (oda === o && !ws) baglan(j); } }, 700 + kopuk * 600);
}
function kapatWs() { try { sessionStorage.removeItem("kc-masa-son"); } catch (e) { } if (ws) { const w = ws; ws = null; try { w.send('{"t":"cik"}'); } catch (e) { } try { w.close(); } catch (e) { } } oda = null; $("yk-kopuk").hidden = true; }
function odaCiz(m) {
  ekran = "oda"; oda.sn = m.sn; const oz = m.tur === "ozel", bos = 4 - m.kisi.length, li = m.kisi.map((x, i) => '<li' + (i === m.ben ? ' class="ben"' : "") + '><img src="/oyunlar/yalancilar-kahvesi/m/' + x.kar + '.webp" alt="" width="200" height="200"><b data-ceviri-yok>' + esc(x.ad) + "</b>" + (i === 0 && oz ? "<small>Masayı kuran</small>" : "") + "</li>").join("") + Array(bos).fill('<li class="bos"><i>?</i><b>Boş</b></li>').join("");
  ac('<div class="yk-kap"><h2>' + (oz ? "Masan hazır" : "Masa doluyor") + "</h2>" + (oz ? '<button type="button" class="yk-kodu" data-y="paylas" aria-label="Masa kodunu paylaş"><small>Masa kodu</small><b data-ceviri-yok>' + m.kod + "</b>" + IK.paylas + "</button>" : '<p class="yk-sayac"><span>Oyun birazdan başlıyor</span> <b data-ceviri-yok id="yk-sn">' + (m.sn || "") + "</b></p>") + '<ul class="yk-oda">' + li + "</ul>" +
    (oz ? m.kuran ? '<button type="button" class="kd" data-y="baslat">' + IK.oyna + "<span>" + (bos ? "Boş yerlere bot koyup başlat" : "Başlat") + "</span></button>" : '<p class="yk-bek">Masayı kuran oyunu başlatınca oyun açılır.</p>' : "") + '<button type="button" class="yk-link" data-y="menu">Masadan kalk</button></div>', "alt"); clearInterval(tik); if (!oz && m.sn) { let s = m.sn; tik = setInterval(() => { const e = $("yk-sn"); if (e) e.textContent = Math.max(0, --s) || ""; }, 1000); }
}

/* ---- oyun ---- */
function yerelBasla() {
  const o = Y.KAR.filter(k => k !== kar), kr = [kar]; while (kr.length < 4) kr.push(o.splice(Math.floor(Math.random() * o.length), 1)[0]); oyunEkrani(0); const n = nesil; const takma = oku("kc-ad", "") || "Sen";
  yerel = new Y.Oyun({ koltuk: kr.map((k, i) => ({ ad: i ? ADK[k] : takma, kar: k, bot: i > 0 })), gonder: (i, e) => { if (i === 0 && n === nesil) olay(JSON.parse(JSON.stringify(e))); }, sonra: (ms, f) => { let t0 = performance.now(), kal = ms; (function don() { setTimeout(() => { if (n !== nesil) return; const z = performance.now(); if (!durdu) kal -= z - t0; t0 = z; kal > 0 ? don() : calisiyor && kal > -9000 && ms < 9000 ? don() : f(); }, Math.min(Math.max(kal, 40), 200)); })(); } }); yerel.basla();
}
let durdu = false;
function oyunEkrani(b) { nesil++; ben = b; ekran = "oyun"; durdu = false; elendim = false; sonuc = null; kuyruk = []; calisiyor = false; kutu.hidden = true; kutu.innerHTML = ""; $("yk").classList.add("oyunda"); $("yk-hud").hidden = false; $("yk-masa").innerHTML = ""; $("yk-soz").hidden = false; if (hazir) { sahne.kamera(null, .5); } dugmeler(); if (!tuzak) { tuzak = true; try { history.pushState({ yk: 1 }, ""); } catch (e) { } } }
const hamle = m => { if (!siram) return; siram = null; dugmeler(); if (yerel) yerel.hamle(0, m); else if (ws && ws.readyState === 1) ws.send(JSON.stringify(m)); };
function olay(m) {
  if (m.t === "hata") { oku.h = { dolu: "Bu masa dolu.", basladi: "Bu masada oyun başlamış.", sure: "Bağlantı kurulamadı." }[m.m] || ""; return; } if (m.t === "liste") { oku.h = ""; if (ekran !== "oyun") odaCiz(m); return; }
  if (m.t === "masa") { if (ekran !== "oyun") oyunEkrani(m.yer); ben = m.yer; try { sessionStorage.setItem("kc-masa-son", m.kod); } catch (e) { } return; } if (m.t === "soz") { balon(m.kim, Y.SOZ[m.n]); if (sahne.kis[m.kim]) sahne.soz(m.kim); return; } if (m.t === "bot") { if (kisi[m.kim]) { kisi[m.kim].bot = m.bot; bilgi(m.bot ? "{ad} ayrıldı, yerine bot geçti" : "{ad} geri döndü", m.kim); etiketler(); } return; } if (m.t === "puan") { sonuc = m; if ($("yk-puan")) puanYaz(); return; }
  if (m.t === "durum") kuyruk = []; m.z = performance.now(); kuyruk.push(m); if (!calisiyor) isle();
}
async function isle() { calisiyor = true; const n = nesil; await sahneSoz.catch(() => { }); while (kuyruk.length && n === nesil) { const m = kuyruk.shift(); try { await oynat(m, n); } catch (e) { console.error(e); } } if (n === nesil) calisiyor = false; }
/* söz: hangi replik olduğu olayın ortak sayısından (r) çıkar, herkes aynısını duyar; aynı söz arka arkaya gelmez */
const sonSoz = {}; let sozBit = 0;
function soyle(i, d, r, gec) {
  const x = kisi[i]; if (!x || (!x.var && d !== "patla")) return; const l = SOZLER[x.kar][d], a = x.kar + d; let n = (r == null ? Math.floor(Math.random() * 1e6) : r) % l.length; if (l.length > 1 && sonSoz[a] === n) n = (n + 1) % l.length; sonSoz[a] = n;
  const sn = ses.konus(x.kar, d, n), s = Math.max(1.5, sn || l[n].length / 15); balon(i, l[n], s * 1000 + 700); if (!sn && sahne.kis[i]) sahne.kis[i].kr.konus = s; sozBit = performance.now() + s * 1000; if (gec) sahne.soz(i);
}
const sonra = (ms, f) => { const n = nesil; setTimeout(() => { if (n === nesil) f(); }, ms); }, baska = (r, ...h) => { const l = kisi.map((_, i) => i).filter(i => i !== ben && kisi[i].var && !h.includes(i)); return l.length ? l[r % l.length] : -1; };
let laf = null; const lafDur = () => { clearInterval(laf); laf = null; };
async function oynat(m, n) {
  const canli = () => n === nesil, r = m.r || 0; lafDur();
  if (m.t === "basla" || m.t === "durum") { await sahne.getir(m.kisi.map(x => x.kar)); if (!canli()) return; ses.hazirla(m.kisi.map(x => x.kar)); }
  if (m.t === "basla") { kisi = m.kisi; sahne.otur(kisi.map(x => ({ ...x, kablo: x.kablo.slice() })), ben); sahne.kamera(null, .5); etiketler(); buyuk("Masaya hoş geldin", "", "#5a2a17"); sonra(500, () => soyle(baska(r), "laf", r, true)); await bekle(1300); }
  if (m.t === "durum") {
    kisi = m.kisi; masa = m.masa || ""; elendim = !kisi[ben].var; sahne.otur(kisi.map(x => ({ ...x, kablo: x.kablo.slice() })), ben); sahne.kamera(null, .3); etiketler(); if (masa && m.el && m.evre !== "sec" && m.evre !== "kes") { sahne.elKur(m.el, true); kisi.forEach((x, i) => { if (i !== ben && x.var && x.adet) { sahne.kis[i].kr.kartTut(true); sahne.elde(sahne.kis[i], x.adet); } }); masaYaz(); }
    if (m.evre === "oyna") await oynat({ t: "sira", kim: m.kim, zorunlu: m.zorunlu, itiraz: !!m.son, sn: m.sn, z: performance.now() }, n); else if (m.evre === "sec") await oynat({ t: "sec", kim: m.kim, sn: m.sn, kablo: kisi[m.kim].kablo, z: performance.now() }, n);
  }
  if (m.t === "dagit") { siram = null; masa = m.masa; m.kisi.forEach((x, i) => { kisi[i] = x; }); $("yk-masa").innerHTML = ""; $("yk-bilgi").innerHTML = ""; dugmeler(); sureDur(); etiketler(-1); if (m.no > 1 && r % 3) sonra(700, () => soyle(baska(r), "laf", r, true)); await sahne.dagit(m.masa, m.el, m.kisi); if (canli()) { masaYaz(); etiketler(); } }
  if (m.t === "sira") {
    const b = m.kim === ben; sahne.sira(m.kim, b); sure(m.kim, m.sn - (performance.now() - m.z) / 1000); if (b) { siram = { oyna: !m.zorunlu, itiraz: m.itiraz }; ses.cal("sira"); K.titret(25); bilgi(m.zorunlu ? "Kartı kalan tek kişisin, itiraz etmelisin" : m.itiraz ? "Kart at ya da itiraz et" : "Sıra sende, 1–3 kart seç"); } else { siram = null; bilgi("{ad} düşünüyor", m.kim); if (m.itiraz && r % 5 < 2) sonra(700, () => { if (performance.now() > sozBit) soyle(m.kim, "suphe", r); }); }
    etiketler(m.kim); dugmeler(); let kac = 0; laf = setInterval(() => { if (!canli() || kac++ > 1 || !kutu.hidden) return; const i = baska(Math.floor(Math.random() * 9), m.kim); if (i >= 0) soyle(i, "bekle", null, true); }, 11000);
  }
  if (m.t === "at") { siram = null; dugmeler(); sureDur(); kisi[m.kim].adet = m.kalan; bilgi(m.adet + " " + Y.KART[m.masa] + " attı", null, m.kim); if (r % 10 < 8) sonra(250, () => soyle(m.kim, r % 7 < 3 ? { G: "gunes", A: "ay", Y: "yildiz" }[m.masa] : r % 7 < 5 ? "at" : "blof", r)); await sahne.at(m.kim, m.adet, m.idx, m.el); etiketler(); }
  if (m.t === "itiraz") { siram = null; dugmeler(); sureDur(); bilgi("{ad} itiraz etti", m.kim); sonra(330, () => { K.titret(45); ses.sus(); soyle(m.kim, "yalanci", r); }); await sahne.itiraz(m.kim, m.kime); }
  if (m.t === "ac") { const z = 1500 + m.kart.length * 420; sonra(z, () => soyle(m.yalan ? m.kim : m.eden, m.yalan ? "yakalan" : "tepki", r)); sonra(z + 1500, () => soyle(m.yalan ? m.eden : m.kim, "hakli", r)); await sahne.acKart(m.kart, m.masa, m.yalan, m.kim, m.eden); }
  if (m.t === "sec") { const b = m.kim === ben; $("yk-masa").innerHTML = ""; sahne.sec(m.kim, b, m.kablo); sure(m.kim, m.sn - (performance.now() - m.z) / 1000); if (b) { siram = { sec: true, kablo: m.kablo }; bilgi("Bir kablo seç, biri patlatır"); K.titret(30); } else bilgi("{ad} kablo seçiyor", m.kim); etiketler(m.kim); dugmeler(); sonra(1300, () => soyle(m.kim, "kablo", r)); }
  if (m.t === "kesti") {
    siram = null; dugmeler(); sureDur(); bilgi("{ad} kabloyu kesiyor", m.kim); sahne.sonuc = (i, t) => { if (!canli()) return; kisi[i].kablo = kisi[i].kablo.slice(); kisi[i].kablo[m.kablo] = 1; if (t) { kisi[i].var = false; bilgi("Bomba patladı! {ad} elendi", i); sonra(1500, () => soyle(i, "patla", r)); sonra(4600, () => soyle(baska(r, i), "laf", r, true)); } else { bilgi("{ad} kurtuldu", i); sonra(250, () => soyle(i, "kurtul", r)); } etiketler(-1); };
    await sahne.kes(m.kim, m.kablo, m.patladi); if (canli() && m.patladi && m.kim === ben) { elendim = true; if (!kuyruk.some(x => x.t === "bitti")) elendimEkrani(); }
  }
  if (m.t === "bitti") { sureDur(); if (oda) oda.bitti = true; try { sessionStorage.removeItem("kc-masa-son"); } catch (e) { } kutu.hidden = true; sahne.bitis(m.kazanan); etiketler(-1); sonra(500, () => soyle(m.kazanan, "kazan", r)); ses.cal(m.kazanan === ben ? "kazan" : "alkis"); await bekle(m.kazanan === ben ? 2200 : 3400); if (canli()) bitisEkrani(m); }
}

/* ---- ekran üstü ---- */
function masaYaz() { $("yk-masa").innerHTML = '<div class="yk-mk"><canvas width="100" height="140"></canvas><span><small>Bu turda</small><b data-baglam="kart">' + Y.KART[masa] + "</b></span></div>"; kartCiz($("yk-masa").querySelector("canvas").getContext("2d"), masa, 100, 140); }
const BENCE = { "{ad} itiraz etti": "İtiraz ettin", "{ad} kabloyu kesiyor": "Kabloyu kesiyorsun", "{ad} kurtuldu": "Kurtuldun!", "Bomba patladı! {ad} elendi": "Bomba patladı, elendin" };
function bilgi(m, i, on) { if (i === ben && BENCE[m]) { m = BENCE[m]; i = null; } if (on === ben) { on = null; m += "n"; } const e = $("yk-bilgi"), p = m.split("{ad}"), ad = x => '<b data-ceviri-yok>' + (x === ben ? "Sen" : esc(kisi[x].ad)) + "</b> "; e.innerHTML = on != null ? ad(on) + "<span>" + esc(m) + "</span>" : p.length > 1 ? (p[0].trim() ? "<span>" + esc(p[0].trim()) + "</span> " : "") + ad(i) + "<span>" + esc(p[1].trim()) + "</span>" : "<span>" + esc(m) + "</span>"; e.classList.remove("yeni"); void e.offsetWidth; e.classList.add("yeni"); }
function buyuk(a, u, r) { const e = $("yk-buyuk"); e.innerHTML = "<b data-baglam=\"kart\">" + a + "</b>" + (u ? "<small>" + u + "</small>" : ""); e.style.setProperty("--r", r); e.classList.remove("ac"); void e.offsetWidth; e.classList.add("ac"); }
function dugmeler() {
  const d = $("yk-dug"), n = sahne ? sahne.secili.size : 0, o = siram && siram.oyna, i = siram && siram.itiraz; const c = siram && siram.sec, kb = $("yk-kablo"); kb.hidden = !c; if (c) kb.innerHTML = KABLO.map((k, j) => siram.kablo[j] ? "" : '<button type="button" data-kablo="' + j + '" style="--r:' + k[1] + ";--y:" + k[2] + '"><i></i><span>' + k[0] + "</span></button>").join(""); d.hidden = !(o || i); if (d.hidden) return; if (!d.firstChild) d.innerHTML = '<button type="button" class="kd yk-yal" data-y="itiraz"><span>Yalancı!</span></button><button type="button" class="kd" data-y="at"><span></span></button>';
  const [a, b] = d.children; a.hidden = !i; b.hidden = !o; b.disabled = !n; const m = n ? n + " kartı at" : "Kart seç", s = b.firstChild; if (s.textContent !== m) s.textContent = m;
}
let et = [], sr = null;
function etiketler(sirada) { const k = $("yk-et"); if (et.length !== kisi.length) { k.innerHTML = kisi.map((_, i) => '<div class="yk-e"><p class="yk-b" hidden></p><span><b data-ceviri-yok></b><small></small></span></div>').join(""); et = [...k.children]; } kisi.forEach((x, i) => { const e = et[i], f = x.kablo.filter(a => !a).length; e.classList.toggle("elen", !x.var); e.classList.toggle("ben", i === ben); if (sirada != null) e.classList.toggle("sirada", i === sirada); e.querySelector("b").textContent = i === ben ? "Sen" : x.ad; e.querySelector("small").innerHTML = x.var ? FIN + "<i data-ceviri-yok>" + f + "</i>" + (x.bot && oda ? "<u>bot</u>" : "") : "Elendi"; }); }
function balon(i, m, ms) { const e = et[i] && et[i].querySelector(".yk-b"); if (!e) return; e.textContent = m; e.hidden = false; clearTimeout(e.z); e.z = setTimeout(() => { e.hidden = true; }, ms || 2600); }
function sure(i, sn) { sr = { i, bit: performance.now() + sn * 1000, sn }; $("yk-sure").hidden = false; } function sureDur() { sr = null; $("yk-sure").hidden = true; }
let sonSn = 0;
let gerS = -1;
function hud() {
  if (sahne.gerilim !== gerS) { gerS = sahne.gerilim; ses.gerilim(gerS); } if (!sahne.kis.length) return; sahne.kis.forEach((x, i) => { x.kr.sesG = kisi[i] ? ses.agiz(x.kr.ad) : 0; }); if (ekran !== "oyun") return; const W = sahne.w, H = sahne.h, od = sahne.kam.h, tek = typeof od === "number" && sahne.kam.yk;
  sahne.kis.forEach((x, i) => { const e = et[i]; if (!e || i === ben) return; e.classList.toggle("sakla", od === "orta" || od === "bomba" || !!tek && od !== i); const w = x.kr.basYeri(), p = sahne.ekran(w.clone().add({ x: 0, y: .30, z: 0 })), bl = !e.firstElementChild.hidden, ke = bl ? 118 : 70; const X = Math.max(ke, Math.min(W - ke, p.x)), y = Math.max(bl ? 104 : 74, Math.min(H * .62, p.y)); e.x = e.x == null ? X : e.x + (X - e.x) * .25; e.y = e.y == null ? y : e.y + (y - e.y) * .25; e.style.transform = "translate(" + e.x.toFixed(1) + "px," + e.y.toFixed(1) + "px) translate(-50%,-100%)"; });
  if (sr) { const k = Math.max(0, (sr.bit - performance.now()) / 1000), s = Math.ceil(k), e = $("yk-sure"); e.style.setProperty("--p", k / 30); if (s !== sonSn) { sonSn = s; e.firstElementChild.textContent = s; e.classList.toggle("az", s <= 7); if (s <= 5 && s > 0 && sr.i === ben) { ses.cal("saat"); K.titret(8); } } }
}
function elendimEkrani() { ac('<div class="yk-kap"><h2>Bomba sende patladı</h2><p>Elendin. Masanın sonunu izleyebilirsin.</p><button type="button" class="kd" data-y="izle"><span>İzle</span></button>' + (yerel ? '<button type="button" class="kd ikincil" data-y="bot"><span>Yeni oyun</span></button>' : "") + '<button type="button" class="yk-link" data-y="menu">Masadan kalk</button></div>', "alt"); }
function bitisEkrani(m) {
  ekran = "son"; const kz = m.kazanan === ben, yr = m.sira.indexOf(ben) + 1; ac('<div class="yk-kap"><p class="oy-son-u">' + (kz ? "Masada son kalan sensin!" : "Oyun bitti") + "</p><h2 class=\"yk-kz\">" + (kz ? "Kazandın" : yr + ". oldun") + '</h2><ol class="yk-sira">' + m.sira.map((i, n) => '<li class="' + (i === ben ? "ben" : "") + '"><i data-ceviri-yok>' + (n + 1) + '</i><img src="/oyunlar/yalancilar-kahvesi/m/' + kisi[i].kar + '.webp" alt="" width="200" height="200"><b' + (i === ben ? ">Sen" : " data-ceviri-yok>" + esc(kisi[i].ad)) + "</b></li>").join("") + '</ol><div id="yk-puan"></div><button type="button" class="kd" data-y="' + (yerel ? "bot" : "tekrar") + '">' + IK.bastan + '<span>Tekrar oyna</span></button><div class="oy-iki"><button type="button" class="kd ikincil" data-y="menu"><span>Menü</span></button><button type="button" class="kd ikincil" data-y="paylasson">' + IK.paylas + "<span>Paylaş</span></button></div></div>", "alt son"); puanYaz(); if (kz) K.titret([30, 40, 80]);
}
function puanYaz() {
  const e = $("yk-puan"); if (!e) return; if (yerel) { e.innerHTML = '<p class="ts-not"><span>Bota karşı maçlar tabloya yazılmaz.</span></p>'; return; } if (!sonuc) { e.innerHTML = '<p class="ts-not"><span>Tabloya puan yazılması için en az iki oyuncunun giriş yapmış olması gerekir.</span></p>'; return; }
  e.innerHTML = sonuc.yazildi ? '<div class="ts"><div class="ts-u"><span class="tb-sira"><small>Sıran</small><b data-ceviri-yok>' + sonuc.sira + '</b></span><div><b data-ceviri-yok>+' + sonuc.puan + "</b><span>Toplam puanın: " + K.sayi(sonuc.toplam) + "</span></div></div></div>" : '<p class="ts-not"><span>' + (sonuc.sinir ? "Bugünkü puan sınırına ulaştın, bu maç tabloya yazılmadı." : "Bu maçtan puan çıkmadı.") + "</span></p>";
}

/* ---- duraklatma, çıkış ---- */
function menuAc(cikis) {
  if (ekran !== "oyun") return; if (yerel) durdu = true; const a = ses.sesAyar(), d = (k, m) => '<button type="button" class="yk-anahtar" role="switch" aria-checked="' + !!a[k] + '" data-ses="' + k + '"><span>' + m + "</span><i></i></button>";
  ac('<div class="yk-kap"><h2>' + (cikis ? "Çıkmak istiyor musun?" : "Ayarlar") + "</h2>" + (oda ? "<p>Oyun sürüyor. Çıkarsan yerine bot oynar.</p>" : "") + d("konus", "Konuşmalar") + d("efekt", "Efektler") + d("muzik", "Müzik") + '<button type="button" class="kd" data-y="surdur">' + IK.oyna + '<span>Devam et</span></button><button type="button" class="kd ikincil" data-y="menu"><span>Masadan kalk</span></button></div>', "orta perde");
}
function surdur() { durdu = false; kutu.hidden = true; }
function cik() { dikeyeDon(); if (/\/oyunlar\/(index\.html)?([?#].*)?$/.test(document.referrer)) history.go(tuzak ? -2 : -1); else location.replace("../"); }
function geri() { if (ekran === "oyun") return kutu.hidden || kutu.className.indexOf("perde") < 0 ? menuAc(true) : surdur(); if (ekran === "menu") return cik(); menu(); }
addEventListener("popstate", () => { if (!tuzak) return; if (ekran === "menu") { tuzak = false; return cik(); } try { history.pushState({ yk: 1 }, ""); } catch (e) { } geri(); }); try { const P = window.Capacitor && Capacitor.Plugins && Capacitor.Plugins.App; if (P && P.addListener) P.addListener("backButton", geri); } catch (e) { }
document.addEventListener("visibilitychange", () => { if (document.hidden && ekran === "oyun" && yerel && kutu.hidden) menuAc(); }); addEventListener("pagehide", () => { if (!ws) return; if (ekran === "oyun") { const w = ws; ws = null; try { w.close(); } catch (e) { } } else kapatWs(); });   // sayfa yenilenirse koltuğu durur, bot geçici oynar
function sozAc() { const e = $("yk-sozler"); if (!e.hidden) { e.hidden = true; return; } e.innerHTML = Y.SOZ.map((s, i) => '<button type="button" data-soz="' + i + '">' + s + "</button>").join(""); e.hidden = false; }
async function paylas(m, u) { if (navigator.share) return navigator.share({ text: m, url: u }).catch(() => { }); try { await navigator.clipboard.writeText(m + " " + u); kcBildirim("Kopyalandı", "ok"); } catch (e) { kcBildirim("Kopyalanamadı", "uyari"); } }
$("yk").addEventListener("click", e => {
  ses.sesAc(); const b = e.target.closest("[data-y],[data-kar],[data-ses],[data-soz],[data-kablo]"); if (!b || b.dataset.y !== "geri") yatay(); if (!b) { if (!e.target.closest("#yk-sozler,#yk-soz")) $("yk-sozler").hidden = true; return; } if (b.dataset.kar) { kar = b.dataset.kar; yaz("kc-yalanci-kar", kar); ses.cal("tik"); kutu.querySelectorAll("[data-kar]").forEach(x => x.setAttribute("aria-checked", x === b)); if (hazir) tanit(); return; }
  if (b.dataset.kablo) { hamle({ t: "kes", n: +b.dataset.kablo }); return; } if (b.dataset.ses) { b.setAttribute("aria-checked", !!ses.sesDegis(b.dataset.ses)); ses.cal("tik"); return; } if (b.dataset.soz) { const n = +b.dataset.soz; $("yk-sozler").hidden = true; if (yerel) { balon(ben, Y.SOZ[n]); const c = kisi.map((_, i) => i).filter(i => i !== ben && kisi[i].var); if (c.length && Math.random() < .6) { const i = c[Math.floor(Math.random() * c.length)], nn = nesil; setTimeout(() => { if (nn === nesil && ekran === "oyun") { balon(i, Y.SOZ[Math.floor(Math.random() * Y.SOZ.length)]); sahne.soz(i); } }, 1300); } } else if (ws) ws.send(JSON.stringify({ t: "soz", n })); return; }
  const is = b.dataset.y; ses.cal("tik"); if (is === "bot") sahneSoz.then(() => { menu(); yerelBasla(); }); else if (is === "arkadas") arkadas(); else if (is === "acik") masaAc("acik"); else if (is === "kur") masaAc("ozel"); else if (is === "menu") menu(); else if (is === "nasil") { ekran = "nasil"; nasil(); } else if (is === "baslat") ws && ws.send('{"t":"basla"}'); else if (is === "surdur" || is === "izle") surdur(); else if (is === "dur") menuAc(); else if (is === "geri") geri(); else if (is === "soz") sozAc(); else if (is === "cevir") yatay(true);
  else if (is === "at") { const s = [...sahne.secili].sort((a, c) => a - c); if (s.length) hamle({ t: "at", k: s }); } else if (is === "itiraz") hamle({ t: "itiraz" }); else if (is === "tekrar") { const t = oda && oda.tur; menu(); masaAc(t || "acik"); } else if (is === "paylas") paylas("Yalancılar Kahvesi'nde masam hazır, gel oynayalım. Masa kodu: " + oda.kod, "https://kampuscepte.com.tr/oyunlar/yalancilar-kahvesi/?masa=" + oda.kod); else if (is === "paylasson") paylas("KampüsCepte’de Yalancılar Kahvesi oynadım. Sen blöf yapabilir misin?", "https://kampuscepte.com.tr/oyunlar/yalancilar-kahvesi/");
});
document.addEventListener("submit", e => { if (e.target.id === "yk-kod") { e.preventDefault(); ekran = "bagla"; katil(e.target.querySelector("input").value); } });
let eski = ""; try { eski = sessionStorage.getItem("kc-masa-son") || ""; } catch (e) { } menu(); const dv = new URLSearchParams(location.search).get("masa"); if (eski) { ekran = "bagla"; ac('<div class="yk-kap yk-don"><i class="yk-halka"></i><p>Masana dönüyorsun</p><button type="button" class="yk-link" data-y="menu">Vazgeç</button></div>', "alt"); katil(eski); } else if (dv) arkadas(dv.toUpperCase().slice(0, 5)); window.__yk = { sahne: () => sahne, siram: () => siram, hamle, durum: () => ({ ekran, kisi, masa, ben, calisiyor, n: kuyruk.length }) };
