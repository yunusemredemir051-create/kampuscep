/* Kampüs Koşusu: denetim, sabit adımlı oyun döngüsü ve göstergeler. Kurallar kurallar.js'de, çizim sahne.js'dedir. */
import { Sahne } from "/yunusemredemir051-create/kampuscep/onizleme-113/oyunlar/kampus-kosusu/sahne.js?v=21231"; import * as ses from "/yunusemredemir051-create/kampuscep/onizleme-113/oyunlar/kampus-kosusu/ses3.js?v=21231";
const K = KC_OYUN, Y = KC_KURAL.kosu, $ = x => document.getElementById(x), kutu = $("kk-sahne"), sahne = new Sahne(kutu); let d = Y.kur(), o = { s: 0, x: 0, y: 0 }, h = [], sira = [], birik = 0, once = 0, durum = "menu", hazir = false, bitZ = 0, hud = {}, gec = 0; const bos = KC_KURAL.rastgele(5); d.en = []; d.v = 0;
const YIL = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.6l2.8 6 6.5.8-4.8 4.5 1.3 6.5L12 17.2l-5.800 3.200 1.300-6.500L2.700 9.400l6.500-.8z" fill="#ffc21a" stroke="#c98a00" stroke-width="1.2" stroke-linejoin="round"/></svg>';
const G = { mik: ["Mıknatıs", "#ff5a4a", '<path d="M6 4v8a6 6 0 0 0 12 0V4h-4v8a2 2 0 0 1-4 0V4zM6 8h4M14 8h4"/>'], iki: ["2 kat puan", "#a678ea", '<path d="M5 9.500a3 3 0 1 1 5 2.300L5 18h6M14 11l5.500 7M19.500 11L14 18"/>'], kal: ["Kalkan", "#4aa8ff", '<path d="M12 3.500l7 2.500v5.500c0 4.500-3 7.500-7 9-4-1.500-7-4.500-7-9V6z"/>'] };
const oyun = K.kur({
  id: "kampus-kosusu", ad: "Kampüs Koşusu", anlat: ["Kaydır: sola, sağa, yukarı zıpla, aşağı kay.", "Yıldızları topla, rampadan servisin üstüne çık.", "Yandan bir kez çarpabilirsin; ikincisinde koşu biter."],
  basla, giris() { if (durum === "menu") return; durum = "menu"; ses.muzik(false); d = Y.kur(); d.en = []; o = { s: 0, x: 0, y: 0 }; sahne.giris = 0; sahne.don = 0; sahne.kam.x = sahne.kam.y = 0; }, dur() { durum = "dur"; ses.muzik(false); }, surdur() { durum = "oyun"; birik = 0; gec = 1.0; say(); ses.muzik(true); }
});
function basla() {
  d = Y.kur(); o = { s: 0, x: 0, y: 0 }; h = []; sira = []; birik = 0; durum = "oyun"; sahne.giris = sahne.giris > .5 ? 1 : 0; sahne.kam.sars = 0; bitZ = 0; gec = 0; sahne.don = 0; ses.ac(); ses.cal("basla"); ses.muzik(true, 10);
  oyun.alan.innerHTML = '<div class="kk-hud" aria-live="off"><div class="kk-p"><b id="kk-puan" data-ceviri-yok>0</b><small id="kk-rek"></small></div><div class="kk-y" aria-label="Yıldız">' + YIL + '<b id="kk-yil" data-ceviri-yok>0</b></div></div><div class="kk-guc" id="kk-guc"></div><p class="kk-ip" id="kk-ip"></p><p class="kk-say" id="kk-say" data-ceviri-yok hidden></p>';
  hud = { r: oyun.rekor() || 0, ip: K.kayit("kampus-kosusu").n < 3 ? 1 : 0 }; goster(true);
}
function say() { const e = $("kk-say"); if (!e) return; e.hidden = !(gec > 0); }
const IP = [["Şerit değiştirmek için sola ya da sağa kaydır", 0], ["Alçak engelde yukarı kaydır", 0], ["Asılı pankartta aşağı kaydır", 0]];
function goster(ilk) {
  const p = K.sayi(d.puan || 0); if (hud.p !== p) { hud.p = p; $("kk-puan").textContent = p; } if (hud.y !== d.yildiz) { hud.y = d.yildiz; $("kk-yil").textContent = d.yildiz; if (!ilk) { const e = $("kk-yil").parentNode; e.classList.remove("at"); void e.offsetWidth; e.classList.add("at"); } }
  const r = !hud.r ? "" : d.puan > hud.r ? "yeni" : "var"; if (hud.rk !== r) { hud.rk = r; $("kk-rek").innerHTML = r === "yeni" ? "<span>Yeni rekor!</span>" : r ? "<span>Rekor</span> <i data-ceviri-yok>" + K.sayi(hud.r) + "</i>" : ""; if (r === "yeni") { ses.cal("guc"); K.titret(30); } }
  const g = ["mik", "iki", "kal"].filter(k => d[k]), a = g.join(); if (hud.g !== a) { hud.g = a; $("kk-guc").innerHTML = g.map(k => '<span style="--r:' + G[k][1] + '" data-g="' + k + '"><i>' + K.S(G[k][2]) + "</i><em>" + G[k][0] + "</em></span>").join(""); } g.forEach(k => { if (k !== "kal") $("kk-guc").querySelector('[data-g="' + k + '"]').style.setProperty("--p", d[k] / Y.S.GUC); });
  if (hud.ip) { let m = ""; if (d.s < 26) m = IP[0][0]; else { const e = d.en.find(e => !e.yok && e.l === d.l && e.a > d.s && e.a < d.s + 24); if (e && d.s < 260) m = e.alt ? IP[2][0] : e.h < 1 ? IP[1][0] : ""; } if (hud.m !== m) { hud.m = m; $("kk-ip").innerHTML = m ? "<span>" + m + "</span>" : ""; } }
}
const HAR = { ArrowLeft: 0, a: 0, ArrowRight: 1, d: 1, ArrowUp: 2, w: 2, " ": 2, ArrowDown: 3, s: 3 };
function hareket(k) { if (durum !== "oyun" || d.olu || gec > 0 || sahne.giris < .55) return; if (sira.length < 3) sira.push(k); }
addEventListener("keydown", e => { const k = HAR[e.key]; if (k == null || durum !== "oyun") return; e.preventDefault(); if (!e.repeat) hareket(k); });
/* dokunma: parmak kalkmadan, eşik aşılınca tepki verir; aynı dokunuşta ardışık kaydırma yapılabilir */
let p0 = null; oyun.alan.addEventListener("pointerdown", e => { p0 = { x: e.clientX, y: e.clientY, i: e.pointerId, t: performance.now() }; ses.ac(); }); addEventListener("pointermove", e => { if (!p0 || e.pointerId !== p0.i) return; const l = e.getCoalescedEvents ? e.getCoalescedEvents() : [e], s = l[l.length - 1] || e, x = s.clientX - p0.x, y = s.clientY - p0.y, E = Math.max(20, Math.min(34, innerWidth * .065)); if (Math.max(Math.abs(x), Math.abs(y)) < E) { if (performance.now() - p0.t > 260) { p0.x += x * .5; p0.y += y * .5; p0.t = performance.now(); } return; } hareket(Math.abs(x) > Math.abs(y) ? (x > 0 ? 1 : 0) : y > 0 ? 3 : 2); p0.x = s.clientX; p0.y = s.clientY; p0.t = performance.now(); }); for (const a of ["pointerup", "pointercancel"]) addEventListener(a, () => { p0 = null; });
function olaylar() {
  for (const a of d.olay) {
    if (a === "yildiz") { ses.cal("yildiz"); sahne.sac(4, d.x, d.y + .9, -.3, "#ffd84a", 2.6, .38, .20, 3); } else if (a === "zipla" || a === "kay" || a === "serit") ses.cal(a); else if (a === "in") { ses.cal("in"); sahne.sac(7, d.x, d.y + .08, 0, "#efe2c8", 2.2, .42, .34, 1); }
    else if (a === "guc") { ses.cal("guc"); K.titret(20); sahne.sac(14, d.x, d.y + 1, 0, "#ffffff", 4, .5, .22, 2); } else if (a === "sendele") { ses.cal("sendele"); K.titret(40); sahne.kam.sars = .35; sahne.sac(8, d.x + (d.l - d.x / Y.S.SERIT) * -.8, d.y + .9, -.2, "#fff3c4", 3, .35, .18, 5); }
    else if (a === "kalkan") { ses.cal("kalkan"); K.titret(60); sahne.kam.sars = .6; sahne.sac(24, d.x, d.y + 1, -.6, "#8fd0ff", 6, .6, .26, 4); } else if (a === "carpma") { ses.cal("carpma"); K.titret(120); sahne.kam.sars = 1.1; sahne.sac(22, d.x, d.y + 1, -.4, "#ffe08a", 5, .7, .26, 6); }
  }
}
function adim() { let k = null; if (sira.length) { k = sira.shift(); h.push(d.n, k); } o = { s: d.s, x: d.x, y: d.y }; Y.adim(d, oyun.rnd, k); if (d.olay.length) olaylar(); if (d.olu) bit(); }
function bit() { bitZ = performance.now(); durum = "son"; ses.muzik(false); o = { s: d.s, x: d.x, y: d.y }; goster(); oyun.bitir({ puan: d.puan, kayit: { n: d.n, h }, baslik: "Koşu bitti", satirlar: [["Mesafe", K.sayi(Math.floor(d.s)) + " m"], ["Yıldız", d.yildiz]], bekle: 1500 }); }
function mod() { if (durum === "menu") return "bek"; if (d.olu) return "dus"; if (d.kay) return "kay"; if (d.y > d.yer + .06 || d.vy > 0) return d.vy > -5 && d.vy !== 0 ? "hava" : "dusus"; return "kos"; }
function kare(z) {
  requestAnimationFrame(kare); const dt = Math.min(.1, (z - once) / 1000 || 0); once = z; if (!hazir || document.hidden) return; if (durum === "dur") return;
  if (durum === "oyun") {
    if (sahne.giris < 1) sahne.giris = Math.min(1, sahne.giris + dt / .75);
    if (gec > 0) { gec -= dt; const e = $("kk-say"); if (e) { const s = Math.ceil(gec * 3); if (e.textContent !== s + "") e.textContent = Math.max(1, s); if (gec <= 0) e.hidden = true; } sahne.ciz(d, o, 1, .0001, mod()); return; }
    birik += dt; let n = 0; while (birik >= Y.S.DT && !d.olu) { birik -= Y.S.DT; adim(); if (++n > 7) { birik = 0; break; } } if (!d.olu) { goster(); ses.muzik(true, d.v); if (d.y <= d.yer + .02 && !d.kay) ses.adimSes(d.v); if (d.kay && Math.random() < .5) sahne.sac(1, d.x, d.y + .06, .3, "#efe2c8", 1.4, .4, .3, 0); }
  } else if (durum === "menu") sahne.giris = Math.max(0, (sahne.giris || 0) - dt * 2);
  if (d.olu) { const u = (z - bitZ) / 1000; const g = Math.max(0, 1 - u / .55); d.y = Math.max(d.yer * 1, d.y - dt * 9); o.y = d.y; o.s = d.s = d.s - dt * 5.5 * g; }
  sahne.ciz(d, o, d.olu || durum === "menu" ? 1 : Math.min(1, birik / Y.S.DT), dt || .001, mod());
}
sahne.giris = 0; sahne.yukle(x => $("kk-yuk").style.setProperty("--p", x)).then(() => { hazir = true; sahne.ciz(d, o, 1, .016, "bek"); $("kk-yuk").classList.add("bitti"); setTimeout(() => $("kk-yuk").remove(), 500); }, e => { console.error(e); $("kk-yuk").querySelector("p").textContent = "3 boyutlu sahne açılamadı. Bağlantını kontrol edip yeniden dene."; }); requestAnimationFrame(kare);
window.__kk = { d: () => d, durum: () => durum, hareket, sahne, adimla(n, bot) { for (let i = 0; i < n && !d.olu; i++) { if (bot && d.n % 6 === 0) { const k = bot(d); if (k != null) sira.push(k); } adim(); } goster(); }, dondur() { hazir = false; }, ciz(dt) { sahne.ciz(d, o, 1, dt, mod()); } };
