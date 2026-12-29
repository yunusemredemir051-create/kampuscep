/* Oyunlar için Google girişi. Yalnızca gerektiğinde yüklenir; girişin kendisi yorum.js'deki googleGiris ile aynı yolu izler. App Check ve oturum kc-oturum.js'te başlar. */
import { auth, cikis } from "../kc-oturum.js?v=11756";
import { GoogleAuthProvider, signInWithPopup, signInWithCredential, linkWithPopup, linkWithCredential } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

const yerel = () => { const C = window.Capacitor; return !!(C && C.isNativePlatform && C.isNativePlatform() && C.Plugins && C.Plugins.FirebaseAuthentication); };
await auth.authStateReady();
export const girisli = () => !!(auth.currentUser && !auth.currentUser.isAnonymous);
export const kim = () => girisli() ? auth.currentUser.uid : "";
export const jeton = () => girisli() ? auth.currentUser.getIdToken() : Promise.resolve("");
/* true: girildi · false: kullanıcı vazgeçti · "tarayici" / "hata" */
export async function giris() {
  if (girisli()) return true;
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
export { cikis };
