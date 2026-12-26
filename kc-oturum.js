/* KampüsCepte: sitenin tek hesap oturumu (yorumlar, çıkmış sorular, haberler, Yol Arkadaşı, oyunlar).
   Firebase, sayfa açılırken kayıtlı hesabı sunucuya sorar ve ağ kopması dışında HANGİ hata gelirse gelsin oturumu telefondan siler. App Check anahtarı alınamayınca
   (günlük sınır, zayıf internet) gelen "yetkisiz" cevabı da böyleydi. Aşağıdaki süzgeç yalnızca bu iki sorguda çalışır: hesabın gerçekten kapandığını söyleyen cevaplar
   aynen geçer, ötekiler kitaplığa "ağ hatası" olarak bildirilir. Böylece oturum yalnızca "Çıkış yap" ile ya da hesap geçersizse kapanır. Yetkiyi yine sunucu denetler. */
import { app } from "./kc-firebase.js?v=12138";
import { getAuth, signOut } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

const SORGU = /^https:\/\/(?:identitytoolkit\.googleapis\.com\/v1\/accounts:(lookup)|securetoken\.googleapis\.com\/v1\/(token))\b/;
/* lookup: süresi geçmiş ya da saati kaymış jeton oturumu bitirmez, kararı yenileme sorgusu verir */
const BITTI = { lookup: /^(USER_DISABLED|USER_NOT_FOUND)\b/, token: /^(USER_DISABLED|USER_NOT_FOUND|TOKEN_EXPIRED|INVALID_REFRESH_TOKEN)\b/ };
if (!window.__kcOturumAg) {
  window.__kcOturumAg = true; const asil = window.fetch;
  window.fetch = async function (u, a) {
    const m = SORGU.exec(typeof u === "string" ? u : u && u.url || ""); if (!m) return asil.apply(this, arguments);
    const c = await asil.apply(this, arguments); if (c.ok) return c;
    let ne = ""; try { ne = String((await c.clone().json()).error.message || ""); } catch (e) { }
    if (BITTI[m[1] || m[2]].test(ne)) return c;
    console.warn("Hesap şu an doğrulanamadı, oturum korunuyor:", c.status); throw new TypeError("Failed to fetch");
  };
}
export { app };
export const auth = getAuth(app); auth.languageCode = "tr";

const OYUN = "https://kc-oyun.yunusemredemir051.workers.dev";
/* Oyunun kendi oturumu da kapanır: telefondan hemen, sunucudan ilk fırsatta silinir */
export function oyunOturumuSil() {
  try { const o = JSON.parse(localStorage.getItem("kc-oyun-oturum") || "null"); localStorage.removeItem("kc-oyun-oturum"); localStorage.removeItem("kc-oyun-giris"); if (o && o.j) fetch((window.KC_MASA_SUNUCU || OYUN) + "/cikis", { method: "POST", keepalive: true, headers: { "Content-Type": "application/json", Authorization: "Bearer " + o.j }, body: "{}" }).catch(() => { }); } catch (e) { }
}
/* "Çıkış yap": sitenin her yerinden çıkılır */
export async function cikis() {
  oyunOturumuSil(); const C = window.Capacitor;
  try { if (C && C.isNativePlatform && C.isNativePlatform() && C.Plugins && C.Plugins.FirebaseAuthentication) await C.Plugins.FirebaseAuthentication.signOut(); } catch (e) { console.warn(e); }
  await signOut(auth);
}
