/* KampüsCepte — Çıkmış sorular: indirme sayacı ve 5 yıldızlı puanlama (Firestore: cikmisSorular).
   Her indirme ayrı sayılır (aynı kişi 5 kez indirirse 5); sunucu kişi başına 10 saniyede en fazla 1 sayıma izin verir. Puan Google hesabıyla verilir; her kişinin tek oyu vardır, değiştirebilir. */
import { initializeAppCheck, ReCaptchaEnterpriseProvider } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app-check.js";
import { initializeApp, getApps } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAuth, signInAnonymously } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { getFirestore, doc, getDoc, setDoc, collection, query, where, getAggregateFromServer, sum, count, increment, serverTimestamp, writeBatch }
  from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import { giris as googleGiris, girisli as googleMu } from "./oyunlar/hesap.js?v=61145";

const app = getApps().length ? getApps()[0] : initializeApp(window.FIREBASE_AYAR);
/* App Check: istekler yalnızca sitenin kendisinden (reCAPTCHA doğrulamalı gerçek tarayıcıdan) kabul edilir. */
if (!window.__kcAppCheck && window.KC_RECAPTCHA) { try { window.__kcAppCheck = initializeAppCheck(app, { provider: new ReCaptchaEnterpriseProvider(window.KC_RECAPTCHA), isTokenAutoRefreshEnabled: false }); } catch (e) { console.warn("App Check", e); } }
const auth = getAuth(app), db = getFirestore(app);
/* kayıtlı oturum beklenmeden misafir oturumu açılmaz: Google girişinin üstüne yazılırdı */
const giris = async () => { await auth.authStateReady(); if (!auth.currentUser) await signInAnonymously(auth); return auth.currentUser.uid; };
/* Sayılar kart ekrana gelince okunur ve 10 dakika telefonda saklanır; oylar tek tek değil sunucuda toplanmış hâlde gelir (kart başına 2 okuma) */
const SURE = 10 * 60e3, kasa = { oku(id) { try { const v = JSON.parse(localStorage.getItem("kc-ck-" + id) || "null"); return v && Date.now() - v.t < SURE ? v : null; } catch (e) { return null; } }, yaz(id, v) { try { localStorage.setItem("kc-ck-" + id, JSON.stringify({ ...v, t: Date.now() })); } catch (e) {} } };
const benimOku = id => { try { return +localStorage.getItem("kc-ckp-" + id) || 0; } catch (e) { return 0; } }, benimYaz = (id, p) => { try { localStorage.setItem("kc-ckp-" + id, p); } catch (e) {} };
let goz = null;

async function puanOku(id) {
  const { t, n } = (await getAggregateFromServer(query(collection(db, "cikmisSorular", id, "puanlar"), where("puan", ">=", 1)), { t: sum("puan"), n: count() })).data();
  return { ort: n ? t / n : 0, n: n || 0, benim: benimOku(id) };
}
function yildizCiz(kart, r) {
  kart.querySelector(".ck-ort").textContent = r.n ? r.ort.toFixed(1).replace(".", ",") : "–";
  kart.querySelector(".ck-oy").textContent = r.n ? r.n + " oy" : "Henüz oy yok";
  kart.querySelectorAll(".ck-yildiz button").forEach((b, i) => {
    b.classList.toggle("dolu", i < (r.benim || Math.round(r.ort)));
    b.classList.toggle("benim", !!r.benim && i < r.benim);
  });
}

window.Cikmis = {
  bagla(kok) {
    if (goz) goz.disconnect();
    const oku = async kart => {
      const id = kart.dataset.ck, k = kasa.oku(id), ciz = v => { kart.querySelector(".ck-say").textContent = v.i === null ? "–" : (v.i || 0).toLocaleString("tr-TR"); if (v.r) yildizCiz(kart, { ...v.r, benim: benimOku(id) }); };
      if (k) return ciz(k);
      const [s, r] = await Promise.all([getDoc(doc(db, "cikmisSorular", id)).catch(() => null), puanOku(id).catch(() => null)]), v = { i: s ? (s.exists() && +s.data().indirme) || 0 : null, r };
      if (s && r) kasa.yaz(id, v); ciz(v);
    };
    goz = "IntersectionObserver" in window ? new IntersectionObserver(l => l.forEach(x => { if (x.isIntersecting) { goz.unobserve(x.target); oku(x.target); } }), { rootMargin: "150px 0px" }) : { observe: oku, disconnect() {} };
    kok.querySelectorAll("[data-ck]").forEach(kart => {
      const id = kart.dataset.ck, say = kart.querySelector(".ck-say"); goz.observe(kart);
      kart.querySelector(".ck-indir").addEventListener("click", () => {
        giris().then(uid => {
          const b = writeBatch(db);
          b.set(doc(db, "cikmisSorular", id), { indirme: increment(1) }, { merge: true });
          b.set(doc(db, "cikmisSorular", id, "indirenler", uid), { son: serverTimestamp() });
          return b.commit();
        }).then(() => { const k = kasa.oku(id); if (k) { k.i++; kasa.yaz(id, k); say.textContent = k.i.toLocaleString("tr-TR"); } }).catch(() => {});
      });
      kart.querySelectorAll(".ck-yildiz button").forEach((b, i) => b.addEventListener("click", async () => {
        try {
          if (!googleMu()) {
            const g = await googleGiris(), oy = kart.querySelector(".ck-oy");
            if (g !== true) { oy.textContent = g === "tarayici" ? "Giriş için sayfayı Chrome ya da Safari'de aç" : g === "hata" ? "Google ile giriş yapılamadı, tekrar dener misin?" : "Puan vermek için Google ile giriş yap"; return; }
          }
          const uid = auth.currentUser.uid;
          yildizCiz(kart, { ...(await puanOku(id)), benim: i + 1 });
          await setDoc(doc(db, "cikmisSorular", id, "puanlar", uid), { puan: i + 1, zaman: serverTimestamp() });
          benimYaz(id, i + 1); const r = await puanOku(id), k = kasa.oku(id); if (k) kasa.yaz(id, { ...k, r }); yildizCiz(kart, r);
          kart.querySelector(".ck-oy").textContent += " · teşekkürler";
        } catch (e) { kart.querySelector(".ck-oy").textContent = "Oy kaydedilemedi"; }
      }));
    });
  }
};
document.dispatchEvent(new Event("cikmis-hazir"));
