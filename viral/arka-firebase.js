/* VİRAL — Firebase bağlantısı. Veri düzeni: oyunlar/{kod} (+ oyuncular, cevaplar, kalpler, kontrol) ve viralEkran/{esKod}.
   Kim neyi yazabilir: firebase/firestore.rules */
import { initializeAppCheck, ReCaptchaEnterpriseProvider } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app-check.js";
import { initializeApp, getApps } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAuth, signInAnonymously, GoogleAuthProvider, signInWithPopup, connectAuthEmulator } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { getFirestore, connectFirestoreEmulator, doc, collection, getDoc, getDocs, setDoc, updateDoc, onSnapshot, query, where, serverTimestamp, writeBatch } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

/* Yalnızca geliştirme: localhost'ta ?emu=1 ile Firebase Emulator'a bağlanır, canlı projeye dokunmaz */
const emu = /^(localhost|127\.0\.0\.1)$/.test(location.hostname) && new URLSearchParams(location.search).has("emu");
const ayar = emu ? { apiKey: "demo", projectId: "demo-kampuscepte" } : window.FIREBASE_AYAR;
const app = getApps().length ? getApps()[0] : initializeApp(ayar);
if (!emu && !window.__kcAppCheck && window.KC_RECAPTCHA) {
  try { window.__kcAppCheck = initializeAppCheck(app, { provider: new ReCaptchaEnterpriseProvider(window.KC_RECAPTCHA), isTokenAutoRefreshEnabled: true }); } catch (e) { console.warn("App Check", e); }
}
const auth = getAuth(app), db = getFirestore(app);
if (emu) { connectAuthEmulator(auth, "http://127.0.0.1:9099", { disableWarnings: true }); connectFirestoreEmulator(db, "127.0.0.1", 8080); }
const ms = t => t && t.toMillis ? t.toMillis() : Date.now();

export async function giris() {
  await auth.authStateReady();
  if (!auth.currentUser) await signInAnonymously(auth);
  return auth.currentUser.uid;
}
export async function googleGiris() {
  await auth.authStateReady();
  if (!auth.currentUser || auth.currentUser.isAnonymous) await signInWithPopup(auth, new GoogleAuthProvider());
  return auth.currentUser;
}
export async function googleVar() { await auth.authStateReady(); return auth.currentUser && !auth.currentUser.isAnonymous ? auth.currentUser : null; }
export const deneyGiris = emu ? auth : null;

/* ---- Büyük ekranı eşleştirme ---- */
const HARF = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
export const rastKod = n => Array.from(crypto.getRandomValues(new Uint32Array(n)), x => HARF[x % HARF.length]).join("");
export async function ekranAc(hazir) {
  const uid = await giris(), es = rastKod(6), r = doc(db, "viralEkran", es);
  await setDoc(r, { uid, zaman: serverTimestamp() });
  const birak = onSnapshot(r, s => { const d = s.data(); if (d && d.oyun) { birak(); hazir(d.oyun); } });
  return es;
}
export async function oyunKur(es, yeniOyun) {
  const e = await getDoc(doc(db, "viralEkran", es));
  if (!e.exists()) throw new Error("ekran-yok");
  let kod;
  for (let i = 0; ; i++) {
    kod = String(10000 + crypto.getRandomValues(new Uint32Array(1))[0] % 90000);
    if (!(await getDoc(doc(db, "oyunlar", kod))).exists()) break;
    if (i > 5) throw new Error("kod");
  }
  await setDoc(doc(db, "oyunlar", kod), { ...yeniOyun(kod, auth.currentUser.uid, e.data().uid), acilis: serverTimestamp() });
  await updateDoc(doc(db, "viralEkran", es), { oyun: kod });
  return kod;
}
export const oyunVar = async kod => (await getDoc(doc(db, "oyunlar", kod))).exists();

/* ---- Bir oyuna bağlı arka uç ---- */
export function arkaUc(kod, uid) {
  const o = doc(db, "oyunlar", kod), alt = (...p) => doc(db, "oyunlar", kod, ...p), kol = a => collection(db, "oyunlar", kod, a);
  const hata = e => console.warn("VİRAL", e.code || e);
  const topla = (s, f) => Object.fromEntries(s.docs.map(x => f(x.data({ serverTimestamps: "estimate" }), x.id)));
  return {
    kod, uid,
    dinleOyun: cb => onSnapshot(o, { includeMetadataChanges: true }, s => { if (!s.metadata.hasPendingWrites && !s.metadata.fromCache) { const d = s.data(); cb(d ? { ...d, acilisMs: ms(d.acilis) } : null); } }, hata),
    yazOyun: (y, acilis) => updateDoc(o, acilis ? { ...y, acilis: serverTimestamp() } : y),
    dinleOyuncular: cb => onSnapshot(kol("oyuncular"), s => cb(topla(s, (d, id) => [id, d])), hata),
    katil: ({ ad, av }) => setDoc(alt("oyuncular", uid), { ad, av, zaman: serverTimestamp() }),
    ben: async () => { const s = await getDoc(alt("oyuncular", uid)); return s.exists() ? s.data() : null; },
    cevapla: (tur, deger) => setDoc(alt("cevaplar", tur + "_" + uid), { uid, tur, deger, zaman: serverTimestamp() }),
    cevabim: async tur => { const s = await getDoc(alt("cevaplar", tur + "_" + uid)).catch(() => null); return s && s.exists() ? s.data().deger : undefined; },
    dinleCevaplar: (tur, cb) => onSnapshot(query(kol("cevaplar"), where("tur", "==", tur)), s => cb(topla(s, d => [d.uid, { deger: d.deger, ms: ms(d.zaman) }])), hata),
    cevaplariAl: async tur => topla(await getDocs(query(kol("cevaplar"), where("tur", "==", tur))), d => [d.uid, { deger: d.deger, ms: ms(d.zaman) }]),
    kalp: (hedef, adet) => setDoc(alt("kalpler", uid), { uid, hedef, adet, zaman: serverTimestamp() }),
    dinleKalpler: cb => onSnapshot(kol("kalpler"), s => cb(topla(s, d => [d.uid, d])), hata),
    komut: k => setDoc(alt("kontrol", "komut"), { ...k, zaman: serverTimestamp() }),
    dinleKomut: cb => { let ilk = true; return onSnapshot(alt("kontrol", "komut"), s => { if (ilk) { ilk = false; return; } if (s.exists() && !s.metadata.hasPendingWrites) cb(s.data()); }, hata); },
    /* Oyun bitince bütün izleri sil (yalnızca sunucu) */
    temizle: async () => {
      for (const a of ["cevaplar", "kalpler", "oyuncular", "kontrol"]) {
        const s = await getDocs(kol(a));
        for (let i = 0; i < s.docs.length; i += 400) { const b = writeBatch(db); s.docs.slice(i, i + 400).forEach(x => b.delete(x.ref)); await b.commit(); }
      }
      const b = writeBatch(db); b.delete(o); await b.commit();
    }
  };
}
