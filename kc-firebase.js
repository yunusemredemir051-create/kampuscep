/* KampüsCepte: Firebase'in tek başlangıç noktası. App Check (reCAPTCHA) burada, hesap ve veritabanı istek göndermeden ÖNCE başlar.
   Hesaba ihtiyacı olan sayfalar kc-oturum.js'i, yalnızca veri okuyanlar bunu içe aktarır; hiçbir sayfa bunları kendisi başlatmaz.
   Anahtar süresi dolana kadar telefonda saklanır ve bütün sayfalar aynısını kullanır; süresi dolunca kendiliğinden yenilenmez, gerekince bir kez alınır (reCAPTCHA sınırı harcanmasın). */
import { initializeAppCheck, ReCaptchaEnterpriseProvider } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app-check.js";
import { initializeApp, getApps } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";

export const app = getApps().length ? getApps()[0] : initializeApp(window.FIREBASE_AYAR);
if (!window.__kcAppCheck && window.KC_RECAPTCHA) { try { window.__kcAppCheck = initializeAppCheck(app, { provider: new ReCaptchaEnterpriseProvider(window.KC_RECAPTCHA), isTokenAutoRefreshEnabled: false }); } catch (e) { console.warn("App Check", e); } }
