/* Oyunlar için Google girişi. Yalnızca gerektiğinde (giriş düğmesi göründüğünde ya da daha önce giriş yapılmışsa) yüklenir;
   girişin kendisi yorum.js'deki googleGiris ile aynı yolu izler. App Check yalnızca giriş anında başlatılır (günlük doğrulama sınırı harcanmasın). */
import { initializeAppCheck, ReCaptchaEnterpriseProvider } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app-check.js";
import { initializeApp, getApps } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAuth, GoogleAuthProvider, signInWithPopup, signInWithCredential, signOut, linkWithPopup, linkWithCredential } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

const app = getApps().length ? getApps()[0] : initializeApp(window.FIREBASE_AYAR), auth = getAuth(app); auth.languageCode = "tr";
const yerel = () => { const C = window.Capacitor; return !!(C && C.isNativePlatform && C.isNativePlatform() && C.Plugins && C.Plugins.FirebaseAuthentication); };
await auth.authStateReady();
export const girisli = () => !!(auth.currentUser && !auth.currentUser.isAnonymous);
export const jeton = () => girisli() ? auth.currentUser.getIdToken() : Promise.resolve("");
/* true: girildi · false: kullanıcı vazgeçti · "tarayici" / "hata" */
export async function giris() {
  if (girisli()) return true;
  if (!window.__kcAppCheck && window.KC_RECAPTCHA) { try { window.__kcAppCheck = initializeAppCheck(app, { provider: new ReCaptchaEnterpriseProvider(window.KC_RECAPTCHA), isTokenAutoRefreshEnabled: false }); } catch (e) { console.warn("App Check", e); } }
  try {
    let b = null; const u = auth.currentUser;
    if (yerel()) { const r = await window.Capacitor.Plugins.FirebaseAuthentication.signInWithGoogle({ skipNativeAuth: true }), t = r && r.credential && r.credential.idToken; if (!t) throw { code: "auth/no-token" }; b = GoogleAuthProvider.credential(t); }
    try {
      if (u && u.isAnonymous) { b ? await linkWithCredential(u, b) : await linkWithPopup(u, new GoogleAuthProvider()); if (auth.currentUser) await auth.currentUser.getIdToken(true); }
      else b ? await signInWithCredential(auth, b) : await signInWithPopup(auth, new GoogleAuthProvider());
    } catch (e) { const c = e && e.code === "auth/credential-already-in-use" ? b || GoogleAuthProvider.credentialFromError(e) : null; if (!c) throw e; await signInWithCredential(auth, c); }
    return girisli();
  } catch (e) {
    const kod = (e && (e.code || e.message)) || ""; if (/popup-closed-by-user|cancelled-popup-request|cancel/i.test(kod)) return false;
    if (/Instagram|FBAN|FBAV/i.test(navigator.userAgent || "") || /popup-blocked|operation-not-supported/.test(kod)) return "tarayici"; console.error(e); return "hata";
  }
}
/* sitenin her yerinden çıkılır: oturum ortaktır */
export async function cikis() { try { if (yerel()) await window.Capacitor.Plugins.FirebaseAuthentication.signOut(); } catch (e) { console.warn(e); } await signOut(auth); }
