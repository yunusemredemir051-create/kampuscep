/* KampüsCepte — yemek menüsü değerlendirme, puanlama ve yorumlar.
   Puanlama & Yıldızlar: Tüm KYK yurtları için tek ortak havuzda toplanır.
   Yorumlar: Her yurda özel olarak ayrılır.
   Sitede yönetici paneli yoktur; moderasyon Firebase konsolundan yapılır. */
import { initializeAppCheck, ReCaptchaEnterpriseProvider } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app-check.js";
import { initializeApp, getApps } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAuth, signInAnonymously, onAuthStateChanged, GoogleAuthProvider, signInWithPopup, signInWithCredential,
         linkWithPopup, linkWithCredential } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { getFirestore, collection, doc, setDoc, deleteDoc, addDoc, onSnapshot, query, where,
         getCountFromServer, getAggregateFromServer, sum, count, getDoc, getDocs, serverTimestamp, writeBatch } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const app = getApps().length ? getApps()[0] : initializeApp(window.FIREBASE_AYAR);
/* App Check: istekler yalnızca sitenin kendisinden (reCAPTCHA doğrulamalı gerçek tarayıcıdan) kabul edilir. */
if (!window.__kcAppCheck && window.KC_RECAPTCHA) { try { window.__kcAppCheck = initializeAppCheck(app, { provider: new ReCaptchaEnterpriseProvider(window.KC_RECAPTCHA), isTokenAutoRefreshEnabled: false }); } catch (e) { console.warn("App Check", e); } }
const auth = getAuth(app); auth.languageCode = "tr";
const db = getFirestore(app);
let ben = null;

/* Yönetici, yorumların altında "Sil" ve "Banla" düğmelerini görür. Yetki, hesabın kendisinin değiştiremediği yetki kaydından (custom claim) okunur;
   asıl denetimi Firestore kuralları (yonetici()) yapar, buradaki yalnızca görünüm içindir. */
let yonetici = false;
const yoneticiMi = () => yonetici;
async function yetkiOku(u) { yonetici = false; if (!u || u.isAnonymous) return; try { const t = await u.getIdTokenResult(); if (auth.currentUser === u) yonetici = t.claims.admin === true; } catch (e) {} }

const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const MENU_RE = /^[a-z0-9-]+_\d{4}-\d{2}-\d{2}(_(kahvalti|aksam))?$/;

/* 2 Kasım 2026 spam saldırısı sonrası: yorum yazmak için Google hesabı şart; sunucu her hesaba 30 saniyede 1, günde en çok 20 yorum izni verir.
   Saldırı aralığındaki ve bilinen spam kalıplı yorumlar gösterilmez. */
const YORUM_KAPALI = false;
const YORUM_ARA_SN = 30, YORUM_GUNLUK = 20;
const SPAM_BAS = Date.UTC(2026, 10, 2, 16, 0), SPAM_BIT = Date.UTC(2026, 10, 2, 18, 0);
/* Küfür/spam süzgeci. Kelime sınırları Türkçe harflere göre: "götür", "kapiçi" gibi masum kelimeler takılmaz.
   Kökü belirsiz olanlar (göt, piç) yalnızca tam kelime ya da belirli eklerle; diğerleri kelime başında yakalanır. */
const SPAM_RE = /(?:^|[^a-zçğıöşüâîû0-9])(?:(?:bubiryorum|amc[ıi]k|orospu|porno|yarrak|sik(?:ik|iş|tir))[a-zçğıöşüâîû]*|s+i+k+(?:(?:i+k|i+ş|t+i+r|e+r|i+m)[a-zçğıöşüâîû]*)?|y+a+r+a*k+[a-zçğıöşüâîû]*|a+m+c+[ıi]+k+[a-zçğıöşüâîû]*|ohhh|piç(?:ler|in|i|lik)?|göt(?:ü|ün|veren|lek)?)(?![a-zçğıöşüâîû0-9])/i;
function spamMi(y) {
  const ms = y && y.zaman && y.zaman.toMillis ? y.zaman.toMillis() : 0;
  if (ms >= SPAM_BAS && ms <= SPAM_BIT) return true;
  return SPAM_RE.test(String((y && y.ad) || "") + " " + String((y && y.metin) || ""));
}

// KYK yurtları için ortak oy/puanlama havuzu (tüm 7 yurt birleşik oy verir)
function oyHavuzId(menuId) {
  const m = String(menuId || "").match(/^([a-z0-9-]+)_(\d{4}-\d{2}-\d{2})(?:_(kahvalti|aksam))?$/);
  if (!m) return menuId;
  const [_, yer, tarih, ogun] = m;
  const kykYurtlari = [
    "ahmet-kabakli", "sare-ana", "harput", "izzetpasa",
    "omer-bilginoglu", "fethi-sekin", "firat", "kyk"
  ];
  if (kykYurtlari.includes(yer)) {
    return `kyk_${tarih}${ogun ? "_" + ogun : ""}`;
  }
  return menuId;
}

/* Aynı menü (aynı yemek listesi) başka günlerde de çıktıysa, o günlerin puan ve beğenileri de bu menüye eklenir.
   Oylar her zaman o günün kaydına yazılır; gösterilirken aynı menünün tüm günleri toplanır. */
function menuImza(liste) {
  return (Array.isArray(liste) ? liste : []).map(s => String(s).toLocaleLowerCase("tr-TR").replace(/\s+/g, " ").trim()).filter(Boolean).sort().join("|");
}
function menuListesi(oyId) {
  const m = String(oyId || "").match(/^(kyk|unievi)_(\d{4}-\d{2}-\d{2})(?:_(kahvalti|aksam))?$/);
  if (!m) return null;
  try {
    if (m[1] === "kyk" && typeof kykAnaMenu !== "undefined") { const g = kykAnaMenu[m[2]]; return g ? g[m[3] === "kahvalti" ? "kahvalti" : "aksam"] : null; }
    if (m[1] === "unievi" && typeof uniEviMenuleri !== "undefined") return uniEviMenuleri[m[2]] || null;
  } catch (e) {}
  return null;
}
function ayniMenuGunleri(oyId) {
  const m = String(oyId || "").match(/^(kyk|unievi)_(\d{4}-\d{2}-\d{2})(?:_(kahvalti|aksam))?$/);
  const imza = menuImza(menuListesi(oyId));
  if (!m || !imza) return [];
  let tarihler = [];
  try {
    if (m[1] === "kyk" && typeof kykAnaMenu !== "undefined") tarihler = Object.keys(kykAnaMenu);
    if (m[1] === "unievi" && typeof uniEviMenuleri !== "undefined") tarihler = Object.keys(uniEviMenuleri);
  } catch (e) {}
  const bugun = new Date().toISOString().slice(0, 10);
  return tarihler.filter(t => /^\d{4}-\d{2}-\d{2}$/.test(t) && t !== m[2] && t <= bugun)
    .map(t => m[1] + "_" + t + (m[3] ? "_" + m[3] : ""))
    .filter(id => menuImza(menuListesi(id)) === imza);
}

// Yorumlar ise her yurdun kendi özel menüsünde kalır (birbirine karışmaz)
function yorumHavuzId(menuId) {
  return menuId;
}

/* Bağlantı hatası: ilk denemede kopan istek kısa bir bekleme ile bir kez daha denenir; yine olmazsa "Tekrar dene" düğmeli bildirim çıkar.
   sessiz: kullanıcının başlatmadığı işlerde (görüntülenme sayımı) bildirim gösterilmez. */
async function kimlik(tekrar, sessiz) {
  /* Önce telefonda kayıtlı oturum beklenir. Beklenmezse misafir oturumu, daha önce yapılmış Google girişinin üstüne yazılır. */
  await auth.authStateReady();
  if (auth.currentUser) return true;
  for (let i = 0; i < 2; i++) {
    try { await signInAnonymously(auth); return true; }
    catch (e) { console.error(e); if (i === 0 && navigator.onLine !== false) await new Promise(r => setTimeout(r, 900)); else break; }
  }
  if (!sessiz) baglantiHata(tekrar);
  return false;
}
function baglantiHata(tekrar) {
  toast(navigator.onLine === false ? "İnternet bağlantın yok. Bağlanınca tekrar dene." : "Sunucuya ulaşılamadı, işlemin kaydedilmedi.", "hata", tekrar ? { dugme: "Tekrar dene", tikla: tekrar } : null);
}

/* Google girişi: anonim oturum varsa Google hesabına bağlanır (puan ve beğeniler korunur).
   Android uygulamasında telefonun kendi hesap seçicisi, tarayıcıda Google penceresi kullanılır. */
const googleMu = () => !!(auth.currentUser && !auth.currentUser.isAnonymous);
const yerelUygulama = () => !!(window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform() && window.Capacitor.Plugins && window.Capacitor.Plugins.FirebaseAuthentication);
async function googleGiris() {
  if (googleMu()) return true;
  try {
    let kimlikBelgesi = null;
    if (yerelUygulama()) {
      const r = await window.Capacitor.Plugins.FirebaseAuthentication.signInWithGoogle({ skipNativeAuth: true });
      const t = r && r.credential && r.credential.idToken;
      if (!t) throw { code: "auth/no-token" };
      kimlikBelgesi = GoogleAuthProvider.credential(t);
    }
    const u = auth.currentUser;
    try {
      if (u && u.isAnonymous) { kimlikBelgesi ? await linkWithCredential(u, kimlikBelgesi) : await linkWithPopup(u, new GoogleAuthProvider()); }
      else { kimlikBelgesi ? await signInWithCredential(auth, kimlikBelgesi) : await signInWithPopup(auth, new GoogleAuthProvider()); }
    } catch (e) {
      // Bu Google hesabı daha önce kullanıldıysa doğrudan o hesapla giriş yapılır
      const c = (e && e.code === "auth/credential-already-in-use") ? (kimlikBelgesi || GoogleAuthProvider.credentialFromError(e)) : null;
      if (!c) throw e;
      await signInWithCredential(auth, c);
    }
    return googleMu();
  } catch (e) {
    const kod = (e && (e.code || e.message)) || "";
    if (/popup-closed-by-user|cancelled-popup-request|cancel/i.test(kod)) return false;
    if (/Instagram|FBAN|FBAV/i.test(navigator.userAgent || "") || /popup-blocked|operation-not-supported/.test(kod))
      toast("Bu tarayıcı Google girişine izin vermiyor. Sayfayı Chrome veya Safari'de açıp tekrar dene.");
    else { console.error(e); toast("Google ile giriş yapılamadı, tekrar dener misin?"); }
    return false;
  }
}
/* Sunucudaki sınır kaydı: { son: zaman, adet: o günkü yorum sayısı } */
async function sinirOku(uid) {
  try { const s = await getDoc(doc(db, "yorumSinir", uid)); return s.exists() ? s.data() : null; } catch (e) { return null; }
}
/* Takma ad: her Google hesabının tek, benzersiz ve sabit bir adı var (yorumcular/{uid} + takmaAdlar/{küçük harf ad}).
   Sunucu, yorumdaki adın hesabın kayıtlı adıyla aynı olmasını zorunlu tutar; ad 7 günde bir değiştirilebilir. */
let takmaAd = null, takmaAdZaman = null, takmaAdUid = null;
const AD_RE = /^[\p{L}0-9][\p{L}0-9 ._-]{0,22}[\p{L}0-9.]$/u;
const AD_YASAK = ["anonim", "admin", "yönetici", "yonetici", "kampuscepte", "kampüscepte", "moderatör", "moderator"];
const AD_DEGISIM_GUN = 7;
const adAnahtar = a => a.toLowerCase();   // sunucudaki lower() ile aynı sonucu vermeli
async function takmaAdYukle() {
  const u = auth.currentUser;
  if (!u || u.isAnonymous) { takmaAd = null; takmaAdZaman = null; takmaAdUid = null; return; }
  if (takmaAdUid === u.uid) return;
  try {
    const s = await getDoc(doc(db, "yorumcular", u.uid));
    takmaAd = s.exists() ? s.data().ad : null;
    takmaAdZaman = s.exists() && s.data().zaman && s.data().zaman.toDate ? s.data().zaman.toDate() : null;
    takmaAdUid = u.uid;
  } catch (e) { console.error(e); }
}
const adDegisebilir = () => !takmaAdZaman || Date.now() - takmaAdZaman.getTime() > AD_DEGISIM_GUN * 864e5;
function adHata(a) {
  if (a.length < 2) return "Ad en az 2 karakter olmalı.";
  if (a.length > 24) return "Ad en fazla 24 karakter olabilir.";
  if (!AD_RE.test(a)) return "Adda yalnızca harf, rakam, boşluk, nokta, - ve _ olabilir.";
  if (AD_YASAK.includes(adAnahtar(a)) || SPAM_RE.test(a)) return "Bu adı kullanamazsın, başka bir ad seç.";
  return "";
}
async function takmaAdKaydet(yeni) {
  const uid = auth.currentUser.uid, an = adAnahtar(yeni);
  const var_ = await getDoc(doc(db, "takmaAdlar", an));
  if (var_.exists() && var_.data().uid !== uid) throw { kod: "alinmis" };
  const b = writeBatch(db);
  if (!var_.exists()) b.set(doc(db, "takmaAdlar", an), { uid });
  b.set(doc(db, "yorumcular", uid), { ad: yeni, zaman: serverTimestamp() });
  if (takmaAd && adAnahtar(takmaAd) !== an) b.delete(doc(db, "takmaAdlar", adAnahtar(takmaAd)));
  await b.commit();
  takmaAd = yeni; takmaAdZaman = new Date(); takmaAdUid = uid;
  adYaz(yeni);
}

const ayniGun = (a, b) => a.getUTCFullYear() === b.getUTCFullYear() && a.getUTCMonth() === b.getUTCMonth() && a.getUTCDate() === b.getUTCDate();

const adOku = () => { try { return localStorage.getItem("kc-ad") || ""; } catch (e) { return ""; } };
const adYaz = a => { try { localStorage.setItem("kc-ad", a); } catch (e) {} };
function toast(m, tur, sec) {
  if (window.kcBildirim) return window.kcBildirim(m, tur, sec);
  let t = document.getElementById("dg-toast");
  if (!t) { t = document.createElement("div"); t.id = "dg-toast"; document.body.appendChild(t); }
  t.textContent = m; t.classList.add("goster"); clearTimeout(toast.z); toast.z = setTimeout(() => t.classList.remove("goster"), 3200);
}

/* ---------- görünüm ---------- */
const css = document.createElement("style");
css.textContent = `
.degerlendir{--dg-yuzey:var(--kart);--dg-yuzey2:var(--kart-2);--dg-cizgi:var(--cam-kenar);--dg-yazi:var(--yazi);--dg-soluk:var(--soluk);--dg-vurgu:var(--mavi);--dg-vurgu-acik:color-mix(in srgb,var(--mavi) 10%,transparent);
  margin-top:10px}
html[data-tema="koyu"] .degerlendir{--dg-vurgu-acik:rgba(120,140,255,.16)}
.degerlendir{min-width:0;max-width:100%;overflow-x:clip}
.degerlendir *{min-width:0;box-sizing:border-box}
.degerlendir[data-menu=""]{display:none}
.dg-bar{padding:15px 16px 14px;border-radius:19px;background:var(--dg-yuzey2)}
.dg-puan-alani{display:flex;align-items:center;justify-content:space-between;gap:10px}
.dg-puan-bilgi{display:flex;align-items:baseline;gap:6px;font:600 13.5px/1.2 var(--font);color:var(--dg-soluk)} .dg-puan-bilgi b{font:700 15px/1.2 var(--font);color:var(--dg-yazi)} .dg-puan-bilgi b.ort{font:800 25px/1 var(--font-b);letter-spacing:-.04em;font-variant-numeric:tabular-nums} .dg-puan-bilgi small{font-size:13.5px}
.dg-yildizlar{display:flex;margin-inline-end:-5px}
.dg-star{all:unset;box-sizing:border-box;display:grid;place-items:center;width:39px;height:42px;cursor:pointer;-webkit-tap-highlight-color:transparent}
.dg-star svg{width:29px;height:29px;fill:none;stroke:color-mix(in srgb,var(--dg-soluk) 75%,transparent);stroke-width:1.7;stroke-linejoin:round;transition:transform .15s,fill .15s}
html .dg-star.secili svg,html .dg-star.aktif svg{fill:#f7a91b;stroke:#f7a91b}
.dg-star:active svg{transform:scale(.86)}.dg-star:focus-visible{outline:3px solid var(--dg-vurgu);border-radius:10px}
.dg-reaksiyonlar{display:grid;grid-template-columns:1fr 1fr 1.9fr;gap:8px;margin-top:12px}
html body .dg-btn{all:unset;box-sizing:border-box;display:flex;align-items:center;justify-content:center;gap:7px;min-width:0;min-height:46px;padding:0 10px;border:1.5px solid var(--dg-cizgi);border-radius:14px;background:var(--dg-yuzey);color:var(--dg-soluk);font:700 14.5px/1 var(--font);font-variant-numeric:tabular-nums;cursor:pointer;transition:transform .15s,background .15s;-webkit-tap-highlight-color:transparent}
.dg-btn svg{flex:none;width:18px;height:18px}.dg-btn em{font-style:normal;color:var(--dg-yazi)}
.dg-btn:active{transform:scale(.96)}html body .dg-btn:focus-visible{outline:3px solid var(--dg-vurgu);outline-offset:1px}
html body .dg-btn.secili.iyi{background:#0c8a56;border-color:#0c8a56;color:#fff}html body .dg-btn.secili.kotu{background:#cf2f57;border-color:#cf2f57;color:#fff}
html body .dg-btn.yorum.acik{background:var(--dg-vurgu-acik);border-color:var(--dg-vurgu);color:var(--dg-vurgu)}.dg-btn.yorum.acik em{color:inherit}
.dg-gor{margin-top:11px;font:500 13.5px/1.35 var(--font);color:var(--dg-soluk)}.dg-gor[hidden]{display:none}.dg-gor b{font-weight:700;color:var(--dg-yazi)}

.dg-panel{margin-top:14px;padding:14px;border-radius:var(--r-3);background:var(--dg-yuzey);border:1px solid var(--dg-cizgi);
  box-shadow:var(--golge);animation:dg-ac .28s ease both}
@keyframes dg-ac{from{opacity:0;transform:translateY(-6px)}to{opacity:1;transform:none}}
.dg-baslik{display:flex;align-items:center;gap:8px;margin:0 0 12px;font-size:15px;font-weight:700;color:var(--dg-yazi);letter-spacing:-.2px}
.dg-say{font-size:11.5px;font-weight:700;padding:2px 9px;border-radius:var(--r-hap);background:var(--dg-vurgu-acik);color:var(--dg-vurgu)}
.dg-av{box-shadow:0 0 0 2px var(--dg-yuzey), var(--golge)}
.dg-av-img{background:var(--dg-yuzey2,#f5f7fd)!important;overflow:hidden}.dg-av-img img{width:100%;height:100%;object-fit:cover;display:block;border-radius:50%}
.dg-y{box-shadow:var(--golge)}
.dg-yazar{display:flex;align-items:center;gap:8px;margin:0 0 10px}
.dg-ad-sabit{flex:1;min-width:0;font:700 13.5px var(--font);color:var(--dg-yazi);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.dg-ad-degistir,.dg-ad-vazgec{flex:none;border:0;background:none;padding:4px 6px;font:600 12px var(--font);color:var(--dg-vurgu);cursor:pointer;border-radius:var(--r-1)}
.dg-ad-vazgec{color:var(--dg-soluk)}
.dg-ad-sec{margin:0 0 12px;padding:12px;border-radius:var(--r-2);background:var(--dg-yuzey2);border:1px solid var(--dg-cizgi)}
.dg-ad-sec label{display:block;font:700 13px var(--font);color:var(--dg-yazi);margin:0 0 8px}
.dg-ad-satir{display:flex;gap:8px;align-items:center}
.dg-ad-satir .dg-ad{flex:1;min-width:0;border:1.5px solid var(--dg-cizgi);border-radius:var(--r-2);padding:9px 12px;background:var(--dg-yuzey);font:600 14px var(--font);color:var(--dg-yazi);outline:none}
.dg-ad-satir .dg-ad:focus{border-color:var(--dg-vurgu);box-shadow:0 0 0 4px var(--dg-vurgu-acik)}
.dg-ad-kaydet{flex:none;border:0;border-radius:var(--r-2);padding:10px 16px;cursor:pointer;color:#fff;font:700 13.5px var(--font);background:var(--dg-vurgu)}
.dg-ad-kaydet:disabled{opacity:.6}
.dg-ad-sec small{display:block;margin-top:8px;font:500 11.5px/1.4 var(--font);color:var(--dg-soluk)}
.dg-yazar .dg-av{width:30px;height:30px;font-size:13px}
.dg-ad{flex:1;min-width:0;display:block;border:0;border-bottom:1.5px solid var(--dg-cizgi);border-radius:0;padding:6px 2px;font:600 13.5px var(--font);
  color:var(--dg-yazi);background:transparent;box-sizing:border-box;outline:none;transition:border-color .15s}
.dg-ad::placeholder{color:var(--dg-soluk);font-weight:500}
.dg-ad:focus{border-color:var(--dg-vurgu)}
.dg-form button{transition:transform .15s,opacity .2s,background .2s}
.dg-form:not(.dg-hazir):not(.dg-bekle) button{opacity:.55}
.dg-form.dg-gonderiliyor button svg{animation:dgDon .8s linear infinite}
@keyframes dgDon{to{transform:rotate(360deg)}}
.dg-form.dg-bekle button{background:var(--dg-yuzey2)!important;color:var(--dg-vurgu);box-shadow:none!important;position:relative;opacity:1}
.dg-form.dg-bekle button b{position:relative;font:700 12px/1 var(--font);font-variant-numeric:tabular-nums}
.dg-halka{position:absolute;inset:2px;width:34px!important;height:34px!important;transform:rotate(-90deg)}
.dg-halka circle{fill:none;stroke:var(--dg-cizgi);stroke-width:3}
.dg-halka .dg-halka-dolu{stroke:var(--dg-vurgu);stroke-linecap:round;transition:stroke-dashoffset .2s linear}
.dg-salla{animation:dgSalla .38s cubic-bezier(.36,.07,.19,.97)}
@keyframes dgSalla{20%,60%{transform:translateX(-5px)}40%,80%{transform:translateX(5px)}}
.dg-ipucu{display:flex;align-items:center;gap:7px;max-height:0;opacity:0;overflow:hidden;margin:0 6px;font:600 12.5px/1.35 var(--font);color:var(--dg-soluk);
  transform:translateY(-4px);transition:max-height .25s ease,opacity .2s ease,transform .25s ease,margin .25s ease}
.dg-ipucu.acik{max-height:60px;opacity:1;transform:none;margin:8px 6px 2px}
.dg-ipucu svg{flex:none;width:15px;height:15px;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}
.dg-ipucu.uyari{color:#e11d48}.dg-ipucu.ok{color:#059669}.dg-ipucu.saat{color:var(--dg-vurgu)}
.dg-ipucu.saat span{font-variant-numeric:tabular-nums}
html[data-tema="koyu"] .dg-ipucu.uyari{color:#fb7185}html[data-tema="koyu"] .dg-ipucu.ok{color:#34d399}
@media (prefers-reduced-motion:reduce){.dg-salla{animation:none}.dg-ipucu{transition:none}}
.dg-google{margin-top:8px;width:100%;display:flex;align-items:center;justify-content:center;gap:10px;padding:11px 14px;border-radius:var(--r-2);cursor:pointer;
  border:1.5px solid var(--dg-cizgi);background:var(--dg-yuzey);color:var(--dg-yazi);font:700 13.5px var(--font);transition:transform .15s,border-color .15s,box-shadow .15s}
.dg-google:hover{border-color:var(--dg-vurgu);box-shadow:0 0 0 4px var(--dg-vurgu-acik)}.dg-google:active{transform:scale(.98)}.dg-google:disabled{opacity:.6}
.dg-google svg{width:18px;height:18px;flex:none}
.dg-form{display:flex;gap:8px;align-items:flex-end;background:var(--dg-yuzey);border:1.5px solid var(--dg-cizgi);border-radius:var(--r-3);padding:6px 6px 6px 14px;transition:border-color .15s,box-shadow .15s}
.dg-form:focus-within{border-color:var(--dg-vurgu);box-shadow:0 0 0 4px var(--dg-vurgu-acik)}
.dg-form textarea{overflow-y:hidden;scrollbar-width:thin;flex:1;min-width:0;min-height:36px;max-height:140px;resize:none;border:0;outline:none;background:transparent;padding:8px 0;
  font:500 14.5px/1.4 var(--font);color:var(--dg-yazi)}
.dg-form textarea::placeholder{color:var(--dg-soluk)}
.dg-form button{flex:none;width:38px;height:38px;border:0;border-radius:50%;padding:0;display:grid;place-items:center;cursor:pointer;color:#fff;
  background:var(--dg-vurgu);box-shadow:var(--golge);transition:transform .15s,opacity .15s}
.dg-form button svg{width:18px;height:18px}
.dg-form button:active{transform:scale(.92)}
.dg-form button:disabled{opacity:.5}
.dg-liste{list-style:none;margin:14px 0 0;padding:0;display:grid;gap:10px}
.dg-y{background:var(--dg-yuzey);border:1px solid var(--dg-cizgi);border-radius:var(--r-3);padding:12px 14px;display:grid;grid-template-columns:34px 1fr;column-gap:10px}
.dg-av{width:34px;height:34px;border-radius:50%;display:grid;place-items:center;color:#fff;font:700 14px var(--font);flex:none;}
.dg-y-govde{min-width:0}
.dg-y-ust{display:flex;justify-content:space-between;align-items:baseline;gap:8px}
.dg-y b{font-size:13.5px;color:var(--dg-yazi);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.dg-y time{font-size:11.5px;color:var(--dg-soluk);font-weight:600;flex:none}
.dg-y p{overflow-wrap:anywhere;margin:3px 0 8px;font-size:14px;line-height:1.5;color:var(--dg-yazi);white-space:pre-wrap;word-break:break-word}
.dg-y .eylem{display:flex;gap:4px 10px;align-items:center;flex-wrap:wrap}
.dg-y .eylem button{border:0;background:none;padding:2px 0;font:700 12px var(--font);color:var(--dg-soluk);cursor:pointer}
.dg-y .eylem button.yanitla{color:var(--dg-vurgu)}
.dg-y-begen{display:inline-flex;align-items:center;gap:4px;background:var(--dg-yuzey2)!important;color:var(--dg-soluk);
  border:0;border-radius:var(--r-hap)!important;padding:4px 10px!important;font:700 11.5px var(--font);cursor:pointer;transition:all .15s}
.dg-y-begen.secili{background:#ffebee!important;color:#e11d48}
.dg-yanitlar{list-style:none;margin:10px 0 0;padding:0;display:grid;gap:8px;grid-column:1/-1}
.dg-yanitlar .dg-y{background:var(--dg-yuzey2);border-radius:var(--r-2);padding:10px 12px;grid-template-columns:28px minmax(0,1fr)}
.dg-yanitlar .dg-av{width:28px;height:28px;font-size:12px}
.dg-yanit-form-alani{margin-top:8px}
.dg-yanit-form{margin-top:4px}
.dg-bos{display:flex;flex-direction:column;align-items:center;gap:6px;text-align:center;font-size:13.5px;color:var(--dg-soluk);font-weight:600;padding:18px 8px 8px}
.dg-bos svg{width:30px;height:30px;opacity:.55}
.dg-y-govde,.dg-y>.dg-y-ust{grid-column:2}
.dg-y>.dg-yanit-form-alani{grid-column:1/-1}

/* Admin Stilleri */
.dg-giris-link{border:0;background:none;color:var(--soluk);font:600 11.5px var(--font);cursor:pointer;text-decoration:underline}
.dg-giris-link:hover{color:var(--mavi)}
.dg-tum-btn{border:0;background:var(--dolgu,var(--mavi));color:var(--vurgu-yazi);border-radius:var(--r-1);padding:4px 10px;font:700 11.5px var(--font);cursor:pointer;margin-right:6px}
.dg-tum-btn:hover{background:#2546e5}
.dg-cikis-btn{border:0;background:rgba(0,0,0,.08);color:#78350f;border-radius:var(--r-1);padding:4px 8px;font:700 11.5px var(--font);cursor:pointer}
.dg-cikis-btn:hover{background:rgba(0,0,0,.15)}
.dg-sil-btn{border:0;background:rgba(220,38,38,.08);color:#dc2626;border-radius:var(--r-hap);padding:3px 8px;font:700 11px var(--font);cursor:pointer;transition:background .15s}
.dg-sil-btn:hover{background:#dc2626;color:#fff}
.dg-ban-btn{border:0;background:rgba(124,58,237,.08);color:#7c3aed;border-radius:var(--r-hap);padding:3px 8px;font:700 11px var(--font);cursor:pointer;transition:background .15s}
.dg-ban-btn:hover{background:#7c3aed;color:#fff}
.dg-y.dg-gizli{opacity:.72;border-style:dashed}
.dg-gizli-etiket{font-size:10.5px;font-weight:800;color:#b91c1c;background:#fee2e2;border-radius:var(--r-hap);padding:2px 7px;margin:0 auto 0 8px}
.dg-cezali-kutu{background:#fee2e2;border:1px solid #fecaca;border-radius:var(--r-2);padding:12px;color:#991b1b;font-size:13px;font-weight:700;text-align:center;margin-top:8px}

#dg-toast{position:fixed;bottom:24px;left:50%;transform:translateX(-50%) translateY(20px);opacity:0;pointer-events:none;
  background:#1b2543;color:#fff;font:700 13px var(--font);padding:9px 18px;border-radius:var(--r-hap);
  box-shadow:var(--golge);transition:opacity .2s,transform .2s;z-index:9999}
#dg-toast.goster{opacity:1;transform:translateX(-50%) translateY(0)}
`;
document.head.appendChild(css);

const IKON = {
  iyi: '<svg viewBox="0 0 20 20" fill="currentColor"><path d="M2 10.5a1.5 1.5 0 113 0v6a1.5 1.5 0 01-3 0v-6zM6 10.333V17a1 1 0 001 1h6.72a2 2 0 001.97-1.637l1.3-6.5A2 2 0 0015.03 7.5H12V4a2 2 0 00-2-2l-3.333 6.667A2 2 0 006 10.333z"/></svg>',
  kotu: '<svg viewBox="0 0 20 20" fill="currentColor"><path d="M18 9.5a1.5 1.5 0 11-3 0v-6a1.5 1.5 0 013 0v6zM14 9.667V3a1 1 0 00-1-1H6.28a2 2 0 00-1.97 1.637L3.01 10.137A2 2 0 005 12.5H8v3.5a2 2 0 002 2l3.333-6.667A2 2 0 0014 9.667z"/></svg>',
  yorum: '<svg viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M18 10c0 3.866-3.582 7-8 7a8.841 8.841 0 01-4.083-.98L2 17l1.338-3.123C2.493 12.767 2 11.434 2 10c0-3.866 3.582-7 8-7s8 3.134 8 7zM7 9H5v2h2V9zm8 0h-2v2h2V9zM9 9h2v2H9V9z" clip-rule="evenodd"/></svg>'
};

function benimAvatar() {
  try { const a = localStorage.getItem("kc-avatar") || ""; return /^img:[a-z0-9]+$/.test(a) ? a : ""; } catch (e) { return ""; }
}
function avatar(ad, av) {
  if (av && /^img:[a-z0-9]+$/.test(av)) return `<span class="dg-av dg-av-img"><img src="/gorseller/avatar/${av.slice(4)}.webp" alt="" loading="lazy"></span>`;
  const t = String(ad || "Anonim").trim() || "Anonim";
  let h = 0; for (const c of t) h = (h * 31 + c.codePointAt(0)) % 360;
  const bas = [...t][0] || "A";
  return `<span class="dg-av" style="background:hsl(${h},42%,44%)">${esc(bas)}</span>`;
}
const GOOGLE_IKON = '<svg viewBox="0 0 48 48" aria-hidden="true"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"/><path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"/></svg>';
const GONDER_IKON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M5 12l7-7 7 7"/></svg>';
const BOS_IKON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a8 8 0 0 1-11.6 7.1L3 21l1.9-5.4A8 8 0 1 1 21 12z"/><path d="M8.5 11h7M8.5 14h4"/></svg>';

function zamanFarki(ts) {
  if (!ts) return "şimdi";
  const d = ts.toDate(), s = (Date.now() - d) / 1000;
  if (s < 60) return "az önce";
  if (s < 3600) return Math.floor(s / 60) + " dk önce";
  if (s < 86400) return Math.floor(s / 3600) + " sa önce";
  return d.toLocaleDateString("tr-TR", { day: "numeric", month: "long" }) + " " + d.toLocaleTimeString("tr-TR", { hour: "2-digit", minute: "2-digit" });
}

/* ---------- ban kontrolü ---------- */
async function cezaKontrol(uid) {
  if (!uid) return { cezali: false };
  try {
    const s = await getDoc(doc(db, "yorumCezalari", uid));
    if (s.exists()) {
      const data = s.data();
      const bitis = data.bitisMs || 0;
      if (Date.now() < bitis) {
        const kalanGun = Math.ceil((bitis - Date.now()) / (86400000));
        const bitisStr = new Date(bitis).toLocaleDateString("tr-TR");
        return { cezali: true, kalanGun, bitisStr };
      }
    }
  } catch (e) {
    console.warn("Ceza kontrol hatası:", e);
  }
  return { cezali: false };
}

/* ---------- her menü kutusu ---------- */
const kutular = new Map();

function kur(el) {
  const id = el.dataset.menu || "";
  const eski = kutular.get(el);
  if (eski && eski.id === id) return;
  if (eski && eski.dinle) eski.dinle();
  if (eski && eski.gorGoz) eski.gorGoz.disconnect();
  if (!MENU_RE.test(id)) { el.innerHTML = ""; kutular.delete(el); return; }

  const oyId = oyHavuzId(id);
  const yorumId = yorumHavuzId(id);

  const d = {
    id,
    oyId,
    yorumId,
    benimPuan: 0,
    benimReaksiyon: 0,
    sayi: { starToplam: 0, starAdet: 0, starOrt: 0, iyi: 0, kotu: 0, yorum: 0 },
    goren: 0, gorGoz: null, gorZaman: 0,
    acik: false,
    yorumlar: [],
    yanit: null,
    dinle: null
  };
  kutular.set(el, d);

  const YILDIZ = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.800l2.800 5.900 6.400.800-4.700 4.500 1.200 6.400L12 17.200l-5.700 3.200 1.200-6.400L2.800 9.500l6.400-.800z"/></svg>';
  el.innerHTML = `<div class="dg-bar">
      <div class="dg-puan-alani">
        <span class="dg-puan-bilgi"><b>Puan ver</b></span>
        <div class="dg-yildizlar" role="group" aria-label="5 yıldız üzerinden puanla">${[1, 2, 3, 4, 5].map(n => `<button type="button" class="dg-star" data-puan="${n}" aria-label="${n} yıldız">${YILDIZ}</button>`).join("")}</div>
      </div>
      <div class="dg-reaksiyonlar">
        <button type="button" class="dg-btn iyi" data-reak="1" aria-label="Beğendim">${IKON.iyi}<span>0</span></button>
        <button type="button" class="dg-btn kotu" data-reak="-1" aria-label="Beğenmedim">${IKON.kotu}<span>0</span></button>
        <button type="button" class="dg-btn yorum" aria-expanded="false">${IKON.yorum}<em>Yorumlar</em> <span>0</span></button>
      </div>
      <div class="dg-gor" hidden></div>
    </div><div class="dg-panel" hidden></div>`;

  // Yıldız tıklamaları
  const stars = el.querySelectorAll(".dg-star");
  stars.forEach(btn => {
    btn.onclick = () => starPuanVer(el, +btn.dataset.puan);
    btn.onmouseenter = () => {
      const p = +btn.dataset.puan;
      stars.forEach(s => s.classList.toggle("aktif", +s.dataset.puan <= p));
    };
  });
  const yildizKutu = el.querySelector(".dg-yildizlar");
  if (yildizKutu) {
    yildizKutu.onmouseleave = () => {
      stars.forEach(s => s.classList.remove("aktif"));
    };
  }

  // Beğen / Beğenme
  el.querySelectorAll("[data-reak]").forEach(b => b.onclick = () => reaksiyonVer(el, +b.dataset.reak));

  // Yorumlar paneli
  el.querySelector(".dg-btn.yorum").onclick = () => panelAc(el, !d.acik);

  // Oyları ve yorum sayısını getir & gerçek zamanlı dinle
  oyDinleVeSay(el);
  gorunumBaslat(el);
}

/* ---------- günlük görüntüleyen kişi sayısı ----------
   Her cihaz (anonim Firebase kimliği) bir menüyü yalnızca bir kez sayılır: menuler/{menu}/gorenler/{uid}.
   KYK yurtlarının menüsü aynı olduğu için sayım oy havuzu gibi ortaktır (kyk_{tarih}_{öğün}); hangi yurttan bakılırsa bakılsın tek menü sayılır.
   Menü kutusu ekranda en az yarım görünüp 1,5 sn kalınca kayıt atılır; sayı Firestore'dan kesin sayılır. */
function gorYaz(el) {
  const d = kutular.get(el); if (!d) return;
  const k = el.querySelector(".dg-gor"); if (!k) return;
  if (d.goren > 0) {
    k.hidden = false;
    k.innerHTML = `<b>${d.goren}</b> kişi bu menüye baktı`;
    k.title = "Her cihaz bir menüyü bir kez sayılır";
  } else k.hidden = true;
}

function gorSay(el) {
  const d = kutular.get(el); if (!d) return;
  getCountFromServer(collection(db, "menuler", d.oyId, "gorenler")).then(c => {
    if (kutular.get(el) !== d) return;
    d.goren = c.data().count; gorYaz(el);
  }).catch(() => {});
}

async function gorKaydet(el) {
  const d = kutular.get(el); if (!d) return;
  const anahtar = "kc-gor-" + d.oyId;
  try { if (localStorage.getItem(anahtar)) return; } catch (e) {}
  if (!(await kimlik(null, true))) return;
  const u = auth.currentUser; if (!u) return;
  try {
    await setDoc(doc(db, "menuler", d.oyId, "gorenler", u.uid), { zaman: serverTimestamp() });
  } catch (e) {
    // Bu kimlik bu menüyü zaten saymış olabilir (yerel kayıt silinmişse); yine de sayacı yenile
  }
  try { localStorage.setItem(anahtar, "1"); } catch (e) {}
  if (kutular.get(el) === d) gorSay(el);
}

function gorunumBaslat(el) {
  const d = kutular.get(el); if (!d) return;
  if (d.gorGoz) { d.gorGoz.disconnect(); d.gorGoz = null; }
  gorSay(el);
  if (!("IntersectionObserver" in window)) return;
  d.gorGoz = new IntersectionObserver(es => {
    es.forEach(e => {
      clearTimeout(d.gorZaman);
      if (e.isIntersecting && document.visibilityState === "visible") {
        d.gorZaman = setTimeout(() => {
          if (kutular.get(el) === d && document.visibilityState === "visible") {
            gorKaydet(el); if (d.gorGoz) { d.gorGoz.disconnect(); d.gorGoz = null; }
          }
        }, 1500);
      }
    });
  }, { threshold: 0.5 });
  d.gorGoz.observe(el);
}

/* Oy toplamları. Oylar tek tek indirilmez: toplama sunucuda yapılır (1000 oya 1 okuma) ve telefonda saklanır; günlük okuma hakkı kalabalıkta bitmesin.
   Bugünün toplamı 5 dakika, geçmiş günlerinki 7 gün saklanır. 9 Aralık 2026 öncesinin oyları eski biçimdedir (d alanı), onlar bir kez tek tek okunur. */
const OY_SURE = 5 * 60e3, GECMIS_SURE = 7 * 864e5, YENI_BICIM = "2026-12-09";
const kasa = {
  oku(k, sure) { try { const v = JSON.parse(localStorage.getItem(k) || "null"); return v && Date.now() - v.t < sure ? v.g : null; } catch (e) { return null; } },
  yaz(k, g) { try { localStorage.setItem(k, JSON.stringify({ t: Date.now(), g })); } catch (e) {} }
};
const gecmisBellek = new Map();
async function oyTopla(id) {
  const kol = collection(db, "menuler", id, "oylar"), g = { starTop: 0, starSay: 0, iyi: 0, kotu: 0 };
  if ((id.match(/\d{4}-\d{2}-\d{2}/) || [""])[0] >= YENI_BICIM) {
    const [p, r] = (await Promise.all([
      getAggregateFromServer(query(kol, where("puan", ">=", 1)), { top: sum("puan"), say: count() }),
      getAggregateFromServer(query(kol, where("reaksiyon", "in", [1, -1])), { top: sum("reaksiyon"), say: count() })
    ])).map(x => x.data());
    g.starTop = p.top || 0; g.starSay = p.say || 0; g.iyi = ((r.say || 0) + (r.top || 0)) / 2; g.kotu = ((r.say || 0) - (r.top || 0)) / 2;
    return g;
  }
  (await getDocs(kol)).forEach(x => {
    const v = x.data(), pu = typeof v.puan === "number" ? v.puan : 0;
    if (pu >= 1 && pu <= 5) { g.starTop += pu; g.starSay++; }
    const r = typeof v.reaksiyon === "number" ? v.reaksiyon : (v.d === 1 || v.d === -1 ? v.d : 0);
    if (r === 1) g.iyi++; else if (r === -1) g.kotu++;
  });
  return g;
}
function gecmisGunOy(id) {
  if (gecmisBellek.has(id)) return gecmisBellek.get(id);
  const k = kasa.oku("kc-gecmis-" + id, GECMIS_SURE);
  const p = k ? Promise.resolve(k) : oyTopla(id).then(g => { kasa.yaz("kc-gecmis-" + id, g); return g; }).catch(() => { gecmisBellek.delete(id); return null; });
  gecmisBellek.set(id, p);
  return p;
}

function oyDinleVeSay(el) {
  const d = kutular.get(el); if (!d) return;

  // Yorum sayısı: sayım sunucuda yapılır. Saldırı günlerinin menülerinde o aralıktaki spam yorumlar sayılmaz
  const yRef = collection(db, "menuler", d.yorumId, "yorumlar"), tarih = (d.yorumId.match(/\d{4}-\d{2}-\d{2}/) || [""])[0], yk = kasa.oku("kc-ys-" + d.yorumId, OY_SURE);
  if (yk !== null) { d.sayi.yorum = yk; } else {
    const spamGunu = tarih > "2026-10-20" && tarih < "2026-11-15";
    Promise.all(spamGunu ? [getCountFromServer(query(yRef, where("zaman", "<", new Date(SPAM_BAS)))), getCountFromServer(query(yRef, where("zaman", ">", new Date(SPAM_BIT))))] : [getCountFromServer(yRef)])
      .then(l => { const n = l.reduce((t, x) => t + x.data().count, 0); kasa.yaz("kc-ys-" + d.yorumId, n); if (kutular.get(el) === d && !d.acik) { d.sayi.yorum = n; barCiz(el); } }).catch(() => {});
  }

  // Yerel oy bilgilerini oku
  try {
    d.benimPuan = parseInt(localStorage.getItem("kc-puan-" + d.oyId)) || 0;
    d.benimReaksiyon = parseInt(localStorage.getItem("kc-reak-" + d.oyId)) || 0;
  } catch (e) {}

  // Ortak havuzun bugünkü toplamı; aynı menünün geçmiş günlerdeki oyları üstüne eklenir
  d.gecmis = { starTop: 0, starSay: 0, iyi: 0, kotu: 0 };
  const gecmisGunler = ayniMenuGunleri(d.oyId);
  if (gecmisGunler.length) Promise.all(gecmisGunler.map(gecmisGunOy)).then(liste => {
    if (kutular.get(el) !== d) return;
    const g = { starTop: 0, starSay: 0, iyi: 0, kotu: 0 };
    liste.forEach(t => { if (t) for (const k in g) g[k] += t[k] || 0; });
    d.gecmis = g; oyIsle(el);
  });
  const hazir = kasa.oku("kc-oy-" + d.oyId, OY_SURE);
  if (hazir) { d.oy = hazir; oyIsle(el); }
  else oyTopla(d.oyId).then(g => { kasa.yaz("kc-oy-" + d.oyId, g); if (kutular.get(el) === d) { d.oy = g; oyIsle(el); } }).catch(e => console.warn("Oylar okunamadı:", e && e.code));
  benimOyum(el);
}

/* Başka cihazda verilmiş oy: yalnızca Google hesabıyla girilmişse ve bu cihazda kayıt yoksa sorulur */
function benimOyum(el) {
  const d = kutular.get(el); if (!d || !googleMu() || d.benimPuan || d.benimReaksiyon || d.oySoruldu === ben) return;
  d.oySoruldu = ben;
  getDoc(doc(db, "menuler", d.oyId, "oylar", auth.currentUser.uid)).then(s => {
    if (!s.exists() || kutular.get(el) !== d || d.benimPuan || d.benimReaksiyon) return;
    const v = s.data(); if (typeof v.puan === "number") d.benimPuan = v.puan;
    d.benimReaksiyon = typeof v.reaksiyon === "number" ? v.reaksiyon : (v.d === 1 || v.d === -1 ? v.d : 0);
    try { localStorage.setItem("kc-puan-" + d.oyId, d.benimPuan); localStorage.setItem("kc-reak-" + d.oyId, d.benimReaksiyon); } catch (e) {}
    barCiz(el);
  }).catch(() => {});
}
function oyIsle(el) {
  const d = kutular.get(el); if (!d) return;
  const t = d.oy || {}, g = d.gecmis || {}, top = k => Math.max(0, (t[k] || 0) + (g[k] || 0));
  d.sayi.starToplam = top("starTop"); d.sayi.starAdet = top("starSay"); d.sayi.starOrt = d.sayi.starAdet > 0 ? (d.sayi.starToplam / d.sayi.starAdet).toFixed(1) : 0;
  d.sayi.iyi = top("iyi"); d.sayi.kotu = top("kotu"); barCiz(el);
}
/* Kendi oyun hemen görünsün: toplam yeniden okunmadan değişim eklenir (aynı menünün sayfadaki bütün kutularında) */
function oyEkle(id, fark) {
  let g = null;
  kutular.forEach((d, el) => { if (d.oyId !== id) return; g = g || Object.assign({ starTop: 0, starSay: 0, iyi: 0, kotu: 0 }, d.oy); if (fark) { for (const k in fark) g[k] += fark[k]; fark = null; } d.oy = g; oyIsle(el); });
  if (g) kasa.yaz("kc-oy-" + id, g);
}

function barCiz(el) {
  const d = kutular.get(el); if (!d) return;

  const stars = el.querySelectorAll(".dg-star");
  stars.forEach(s => {
    s.classList.toggle("secili", +s.dataset.puan <= d.benimPuan); s.setAttribute("aria-pressed", +s.dataset.puan === d.benimPuan);
  });
  const puanYazi = el.querySelector(".dg-puan-bilgi");
  if (puanYazi) {
    if (d.sayi.starAdet > 0) {
      puanYazi.innerHTML = `<b class="ort">${String(d.sayi.starOrt).replace(".", ",")}</b> <small>${d.sayi.starAdet} oy</small>`;
    } else if (d.benimPuan > 0) {
      puanYazi.innerHTML = `<b class="ort">${d.benimPuan}</b> <small>Senin puanın</small>`;
    } else {
      puanYazi.innerHTML = `<b>Puan ver</b>`;
    }
  }

  const btnIyi = el.querySelector(".dg-btn.iyi");
  const btnKotu = el.querySelector(".dg-btn.kotu");
  if (btnIyi && btnKotu) {
    btnIyi.querySelector("span").textContent = d.sayi.iyi;
    btnKotu.querySelector("span").textContent = d.sayi.kotu;
    btnIyi.classList.toggle("secili", d.benimReaksiyon === 1);
    btnKotu.classList.toggle("secili", d.benimReaksiyon === -1);
    btnIyi.setAttribute("aria-pressed", d.benimReaksiyon === 1);
    btnKotu.setAttribute("aria-pressed", d.benimReaksiyon === -1);
  }

  const yorum = el.querySelector(".dg-btn.yorum");
  if (yorum) {
    const span = yorum.querySelector("span");
    if (span) span.textContent = d.sayi.yorum;
    const sy = el.querySelector(".dg-say"); if (sy) sy.textContent = d.sayi.yorum;
    yorum.classList.toggle("acik", d.acik);
    yorum.setAttribute("aria-expanded", d.acik);
  }
}

async function starPuanVer(el, p) {
  const d = kutular.get(el); if (!d) return;
  const onceki = d.benimPuan;
  const yeni = onceki === p ? 0 : p;

  d.benimPuan = yeni;
  try { localStorage.setItem("kc-puan-" + d.oyId, yeni); } catch (e) {}
  barCiz(el);

  const geri = () => { if (kutular.get(el) !== d) return; d.benimPuan = onceki; try { localStorage.setItem("kc-puan-" + d.oyId, onceki); } catch (e) {} barCiz(el); };
  if (!(await kimlik(() => starPuanVer(el, p)))) return geri();
  const ref = doc(db, "menuler", d.oyId, "oylar", auth.currentUser.uid);
  try {
    await setDoc(ref, { puan: yeni, zaman: serverTimestamp() }, { merge: true });
    oyEkle(d.oyId, { starTop: yeni - onceki, starSay: (yeni > 0) - (onceki > 0) });
    if (yeni > 0) toast(`${yeni} yıldız verdin`, "ok");
  } catch (e) {
    console.error("Firestore puan hatası:", e); geri(); baglantiHata(() => starPuanVer(el, p));
  }
}

async function reaksiyonVer(el, r) {
  const d = kutular.get(el); if (!d) return;
  const onceki = d.benimReaksiyon;
  const yeni = onceki === r ? 0 : r;

  d.benimReaksiyon = yeni;
  try { localStorage.setItem("kc-reak-" + d.oyId, yeni); } catch (e) {}
  barCiz(el);

  const geri = () => { if (kutular.get(el) !== d) return; d.benimReaksiyon = onceki; try { localStorage.setItem("kc-reak-" + d.oyId, onceki); } catch (e) {} barCiz(el); };
  if (!(await kimlik(() => reaksiyonVer(el, r)))) return geri();
  const ref = doc(db, "menuler", d.oyId, "oylar", auth.currentUser.uid);
  try {
    await setDoc(ref, { reaksiyon: yeni, zaman: serverTimestamp() }, { merge: true });
    oyEkle(d.oyId, { iyi: (yeni === 1) - (onceki === 1), kotu: (yeni === -1) - (onceki === -1) });
  } catch (e) {
    console.error("Firestore reaksiyon hatası:", e); geri(); baglantiHata(() => reaksiyonVer(el, r));
  }
}

function panelAc(el, ac) {
  const d = kutular.get(el); if (!d) return;
  d.acik = ac;
  const p = el.querySelector(".dg-panel");
  p.hidden = !ac;
  barCiz(el);
  if (!ac) { if (d.dinle) { d.dinle(); d.dinle = null; } return; }
  panelCiz(el); panelDinle(el);
}
function panelDinle(el) {
  const d = kutular.get(el); if (!d) return; if (d.dinle) d.dinle();
  const p = el.querySelector(".dg-panel");
  // Yorumlar kapalıyken saldırı öncesi yorumlar okunur; spam belgeleri hiç indirilmez (okuma kotası korunur)
  const yKol = collection(db, "menuler", d.yorumId, "yorumlar");
  d.dinle = onSnapshot(YORUM_KAPALI ? query(yKol, where("zaman", "<", new Date(SPAM_BAS))) : yKol, s => {
    /* Uygunsuz yorumlar herkesten gizlenir; yönetici ise onları soluk ve "gizlendi" etiketiyle görür (silip banlayabilsin diye) */
    const yon = yoneticiMi();
    d.yorumlar = s.docs.map(x => ({ id: x.id, ...x.data() })).map(y => (spamMi(y) ? { ...y, _gizli: true } : y)).filter(y => yon || !y._gizli);
    d.sayi.yorum = d.yorumlar.filter(y => !y._gizli).length; barCiz(el);
    listeCiz(el);
  }, e => {
    console.error(e); d.dinle = null; const ul = p.querySelector(".dg-liste"); if (!ul) return;
    ul.innerHTML = `<li class="dg-bos">${BOS_IKON}<span>${navigator.onLine === false ? "İnternet bağlantın yok. Bağlanınca tekrar dene." : "Yorumlar şu an yüklenemiyor. Menü ve notlar çalışmaya devam ediyor."}</span><button type="button" class="dg-tum-btn">Tekrar dene</button></li>`;
    ul.querySelector("button").onclick = () => { ul.innerHTML = `<li class="dg-bos">Yükleniyor…</li>`; panelDinle(el); };
  });
}
/* Sayfadan çıkınca ya da telefon cebe girince canlı bağlantı kapanır, geri dönünce açık panel yeniden bağlanır */
let gizliZ = 0;
const dinleKapat = () => kutular.forEach(d => { if (d.dinle) { d.dinle(); d.dinle = null; } }), dinleAc = () => { clearTimeout(gizliZ); kutular.forEach((d, el) => { if (d.acik && !d.dinle) panelDinle(el); }); };
document.addEventListener("visibilitychange", () => { clearTimeout(gizliZ); if (document.visibilityState === "hidden") gizliZ = setTimeout(dinleKapat, 20000); else dinleAc(); });
addEventListener("pagehide", dinleKapat); addEventListener("pageshow", e => { if (e.persisted) dinleAc(); });

function formHtml(yanit) {
  return `<div class="dg-form${yanit ? " dg-yanit-form" : ""}"><textarea maxlength="500" rows="1" placeholder="${yanit ? "Yanıtını yaz…" : "Bu menü hakkında ne düşünüyorsun?"}"></textarea><button type="button" aria-label="Gönder" title="Gönder">${GONDER_IKON}</button></div><div class="dg-ipucu" role="status" aria-live="polite"></div>`;
}

function yazarHtml() {
  if (YORUM_KAPALI || !googleMu()) return "";
  if (takmaAd && !yazarHtml.duzenle)
    return `<div class="dg-yazar">${avatar(takmaAd, benimAvatar())}<b class="dg-ad-sabit">${esc(takmaAd)}</b>${adDegisebilir() ? '<button type="button" class="dg-ad-degistir">Adı değiştir</button>' : ""}</div>`;
  return `<div class="dg-ad-sec"><label>${takmaAd ? "Yeni adını yaz" : "Yorumlarda görünecek adını seç"}</label>
    <div class="dg-ad-satir"><input class="dg-ad" maxlength="24" placeholder="Örn. Elif K. veya kykli_ahmet" value="${esc(takmaAd || adOku())}" aria-label="Yorumlarda görünecek ad"><button type="button" class="dg-ad-kaydet">Kaydet</button>${takmaAd ? '<button type="button" class="dg-ad-vazgec">Vazgeç</button>' : ""}</div><div class="dg-ipucu" role="status" aria-live="polite"></div>
    <small>Her hesabın tek bir adı olur, başkası aynı adı alamaz. Adını ${AD_DEGISIM_GUN} günde bir değiştirebilirsin.</small></div>`;
}
function yazarBagla(el, p) {
  const dg = p.querySelector(".dg-ad-degistir");
  if (dg) dg.onclick = () => { yazarHtml.duzenle = true; panelCiz(el); const i = el.querySelector(".dg-ad"); if (i) i.focus(); };
  const vz = p.querySelector(".dg-ad-vazgec");
  if (vz) vz.onclick = () => { yazarHtml.duzenle = false; panelCiz(el); };
  const kb = p.querySelector(".dg-ad-kaydet"); if (!kb) return;
  const inp = p.querySelector(".dg-ad"), satir = p.querySelector(".dg-ad-satir");
  const kaydet = async () => {
    const yeni = inp.value.trim().replace(/\s+/g, " ");
    const h = adHata(yeni);
    if (h) { ipucu(satir, h, "uyari"); salla(satir); inp.focus(); return; }
    if (takmaAd === yeni) { yazarHtml.duzenle = false; panelCiz(el); return; }
    kb.disabled = true;
    try {
      await takmaAdKaydet(yeni);
      yazarHtml.duzenle = false;
      kutular.forEach((d2, el2) => { if (d2.acik) panelCiz(el2); });
      const nf = el.querySelector(".dg-panel .dg-form"); if (nf) { ipucu(nf, `Adın kaydedildi: ${yeni}`, "ok"); nf.querySelector("textarea").focus(); }
    } catch (e) {
      console.error(e);
      ipucu(satir, e && e.kod === "alinmis" ? "Bu ad başka biri tarafından alınmış, başka bir ad dene." : "Ad kaydedilemedi, biraz sonra tekrar dener misin?", "uyari");
      salla(satir); kb.disabled = false;
    }
  };
  kb.onclick = kaydet;
  inp.onkeydown = e => { if (e.key === "Enter") { e.preventDefault(); kaydet(); } };
}

function panelCiz(el) {
  const d = kutular.get(el); if (!d) return;
  const p = el.querySelector(".dg-panel");
  p.innerHTML =
    `<div class="dg-baslik">Yorumlar <span class="dg-say">${d.sayi.yorum}</span></div>${yazarHtml()}
     <div id="dg-ana-form-kutu">${YORUM_KAPALI ? '<div class="dg-bos" style="padding:12px 4px;font-size:13px;opacity:.8">Yorum yazma geçici olarak kapalı.</div>' : formHtml(false) + (googleMu() ? "" : `<button type="button" class="dg-google">${GOOGLE_IKON}<span>Yorum yazmak için Google ile giriş yap</span></button>`)}</div>
     <ul class="dg-liste"></ul>`;

  const btnTum = p.querySelector("#dg-tum-yemekler-btn");
  if (btnTum) btnTum.onclick = () => window.KC_YEMEK_PANEL && window.KC_YEMEK_PANEL.ac();

  yazarBagla(el, p);
  if (!YORUM_KAPALI) formBagla(el, p.querySelector(".dg-form"), null);
  const gBtn = p.querySelector(".dg-google");
  if (gBtn) gBtn.onclick = async () => { gBtn.disabled = true; if (await googleGiris()) { await takmaAdYukle(); panelCiz(el); const nf = el.querySelector(".dg-panel .dg-form"); if (nf) { ipucu(nf, "Giriş yapıldı, artık yorum yazabilirsin", "ok"); nf.querySelector("textarea").focus(); } } else gBtn.disabled = false; };
  listeCiz(el);
}

/* ---------- yorum kutusu içi durum satırı (toast yerine, kutunun hemen altında) ---------- */
let beklemeBitis = 0;            // bu cihazda bir sonraki yorumun yazılabileceği an (ms)
const IP_IKON = {
  bilgi: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/></svg>',
  uyari: '<svg viewBox="0 0 24 24"><path d="M12 9v4M12 17h.01"/><path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z"/></svg>',
  ok: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="m8 12.5 2.8 2.8L16.5 9.5"/></svg>',
  saat: '<svg viewBox="0 0 24 24"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2M9.5 2.5h5"/></svg>'
};
function ipucu(f, metin, tur) {
  const k = f.nextElementSibling && f.nextElementSibling.classList.contains("dg-ipucu") ? f.nextElementSibling : null;
  if (!k) return;
  clearTimeout(k._z);
  if (!metin) { k.classList.remove("acik"); return; }
  k.className = "dg-ipucu " + (tur || "bilgi");
  k.innerHTML = IP_IKON[tur || "bilgi"] + "<span></span>";
  k.querySelector("span").textContent = metin;
  void k.offsetWidth; k.classList.add("acik");
  if (tur !== "saat") k._z = setTimeout(() => k.classList.remove("acik"), tur === "ok" ? 2600 : 4200);
}
function salla(f) { f.classList.remove("dg-salla"); void f.offsetWidth; f.classList.add("dg-salla"); }
const HALKA = 2 * Math.PI * 16;
/* Bekleme süresi: gönder düğmesi geri sayan bir halkaya dönüşür, altında kalan süre yazar */
function beklemeGoster(f) {
  const btn = f.querySelector("button");
  clearInterval(f._sayac);
  const tik = () => {
    const kalan = beklemeBitis - Date.now();
    if (kalan <= 0) {
      clearInterval(f._sayac); f.classList.remove("dg-bekle");
      btn.innerHTML = GONDER_IKON; btn.setAttribute("aria-label", "Gönder"); btn.disabled = false;
      ipucu(f, "");
      return;
    }
    const sn = Math.ceil(kalan / 1000);
    if (!f.classList.contains("dg-bekle")) {
      f.classList.add("dg-bekle"); btn.disabled = true;
      btn.innerHTML = `<svg class="dg-halka" viewBox="0 0 36 36"><circle cx="18" cy="18" r="16"/><circle class="dg-halka-dolu" cx="18" cy="18" r="16" stroke-dasharray="${HALKA}"/></svg><b></b>`;
    }
    btn.querySelector("b").textContent = sn;
    btn.querySelector(".dg-halka-dolu").style.strokeDashoffset = HALKA * (1 - kalan / (YORUM_ARA_SN * 1000));
    btn.setAttribute("aria-label", sn + " saniye bekle");
    const k = f.nextElementSibling;
    if (k && k.classList.contains("dg-ipucu") && k.classList.contains("saat") && k.classList.contains("acik")) k.querySelector("span").textContent = `Yeni yorum için ${sn} sn`;
    else ipucu(f, `Yeni yorum için ${sn} sn`, "saat");
  };
  tik(); f._sayac = setInterval(tik, 200);
}

function formBagla(el, f, ustId) {
  const d = kutular.get(el);
  const ta = f.querySelector("textarea"), btn = f.querySelector("button");
  ta.oninput = () => {
    ta.style.height = "auto"; ta.style.height = Math.min(ta.scrollHeight, 140) + "px";
    ta.style.overflowY = ta.scrollHeight > 140 ? "auto" : "hidden";
    f.classList.toggle("dg-hazir", ta.value.trim().length >= 3);
    const k = f.nextElementSibling;
    if (k && k.classList.contains("uyari") && ta.value.trim().length >= 3) ipucu(f, "");
  };
  if (beklemeBitis > Date.now()) beklemeGoster(f);
  btn.onclick = async () => {
    if (beklemeBitis > Date.now()) { beklemeGoster(f); salla(f); return; }
    const metin = ta.value.trim();
    if (!metin) { ta.focus(); return; }
    if (metin.length < 3) { ipucu(f, "Biraz daha yaz, en az 3 karakter.", "uyari"); salla(f); ta.focus(); return; }
    if (SPAM_RE.test(metin)) { ipucu(f, "Yorumunda uygunsuz bir ifade var, düzeltip tekrar dene.", "uyari"); salla(f); return; }
    if (!googleMu() && !(await googleGiris())) return;
    const uid = auth.currentUser.uid;

    const ceza = await cezaKontrol(uid);
    if (ceza.cezali) { ipucu(f, `Yorum yazma cezan var. Yaklaşık ${ceza.kalanGun} gün sonra (${ceza.bitisStr}) tekrar yazabilirsin.`, "uyari"); return; }

    await takmaAdYukle();
    if (!takmaAd || yazarHtml.duzenle) {
      yazarHtml.duzenle = !takmaAd ? false : yazarHtml.duzenle;
      if (!el.querySelector(".dg-ad-sec")) panelCiz(el);
      const satir = el.querySelector(".dg-ad-satir");
      if (satir) { ipucu(satir, "Önce yorumlarda görünecek adını seç.", "bilgi"); salla(satir); satir.querySelector("input").focus(); }
      return;
    }
    const ad = takmaAd;
    btn.disabled = true; f.classList.add("dg-gonderiliyor");
    try {
      // Hız sınırı: yorum ve sınır kaydı birlikte yazılır; sunucu 30 sn / günlük 20 sınırını denetler
      const sinir = await sinirOku(uid), simdi = new Date();
      const onceki = sinir && sinir.son && sinir.son.toDate ? sinir.son.toDate() : null;
      if (onceki && simdi - onceki < YORUM_ARA_SN * 1000) { beklemeBitis = onceki.getTime() + YORUM_ARA_SN * 1000; f.classList.remove("dg-gonderiliyor"); beklemeGoster(f); return; }
      const adet = onceki && ayniGun(onceki, simdi) ? (sinir.adet || 0) + 1 : 1;
      if (adet > YORUM_GUNLUK) { ipucu(f, `Bugünlük ${YORUM_GUNLUK} yorum hakkını kullandın. Yarın yine yazabilirsin.`, "bilgi"); return; }
      const b = writeBatch(db);
      const gunBasi = Date.UTC(simdi.getUTCFullYear(), simdi.getUTCMonth(), simdi.getUTCDate());
      b.set(doc(db, "menuler", d.yorumId, "yorumlar", `${uid}_${gunBasi}_${adet}`), {
        uid, ad, metin,
        ust: ustId || "",
        zaman: serverTimestamp(),
        begeniler: []
      });
      b.set(doc(db, "yorumSinir", uid), { son: serverTimestamp(), adet });
      await b.commit();
      ta.value = ""; ta.style.height = "auto"; f.classList.remove("dg-hazir");
      beklemeBitis = Date.now() + YORUM_ARA_SN * 1000;
      const kalanHak = YORUM_GUNLUK - adet;
      if (ustId) { d.yanit = null; listeCiz(el); }
      else {
        ipucu(f, kalanHak <= 3 ? `Yorumun paylaşıldı · bugün ${kalanHak} hakkın kaldı` : "Yorumun paylaşıldı", "ok");
        setTimeout(() => { if (f.isConnected) beklemeGoster(f); }, 2200);
      }
    } catch (e) {
      console.error(e);
      ipucu(f, e && e.code === "permission-denied" ? "Gönderilemedi. Biraz bekleyip tekrar dener misin?" : "Bağlantı sorunu oldu, tekrar dener misin?", "uyari");
    } finally { f.classList.remove("dg-gonderiliyor"); if (!(beklemeBitis > Date.now())) btn.disabled = false; }
  };
}

function listeCiz(el) {
  const d = kutular.get(el); if (!d) return;
  const ul = el.querySelector(".dg-liste"); if (!ul) return;
  if (!d.yorumlar.length) { ul.innerHTML = `<li class="dg-bos">${BOS_IKON}<span>Henüz yorum yok.<br>İlk yorumu sen yaz.</span></li>`; return; }

  const kokler = d.yorumlar.filter(y => !y.ust).sort((a, b) => (b.zaman?.seconds || 0) - (a.zaman?.seconds || 0));
  const yanitlar = new Map();
  d.yorumlar.filter(y => y.ust).sort((a, b) => (a.zaman?.seconds || 0) - (b.zaman?.seconds || 0))
    .forEach(y => { const l = yanitlar.get(y.ust) || []; l.push(y); yanitlar.set(y.ust, l); });

  const benUid = auth.currentUser ? auth.currentUser.uid : "";

  const kart = y => {
    const benim = y.uid && benUid && y.uid === benUid;
    const begeniListesi = Array.isArray(y.begeniler) ? y.begeniler : [];
    const benBegendim = benUid && begeniListesi.includes(benUid);
    const begeniSayi = begeniListesi.length;

    const yon = yoneticiMi();
    const silBtn = (benim || yon) ? `<button class="dg-sil-btn" data-sil="${esc(y.id)}">🗑️ Sil</button>` : "";
    const banBtn = (yon && !benim && y.uid) ? `<button class="dg-ban-btn" data-banla="${esc(y.id)}">🚫 Banla</button>` : "";
    return `<li class="dg-y${y._gizli ? " dg-gizli" : ""}" data-id="${esc(y.id)}">
      ${avatar(y.ad, benim ? benimAvatar() : "")}
      <div class="dg-y-govde">
      <div class="dg-y-ust"><b>${esc(y.ad)}</b>${y._gizli ? '<span class="dg-gizli-etiket">Herkesten gizlendi</span>' : ""}<time>${zamanFarki(y.zaman)}</time></div>
      <p>${esc(y.metin)}</p>
      <div class="eylem">
        <button class="dg-y-begen${benBegendim ? " secili" : ""}" data-yorum-begen="${esc(y.id)}" aria-label="Yorumu beğen">❤️ <span>${begeniSayi}</span></button>
        ${YORUM_KAPALI ? "" : `<button class="yanitla" data-yanit="${esc(y.id)}">Yanıtla</button>`}
        ${silBtn}${banBtn}
        <button data-bildir="${esc(y.id)}">Bildir</button>
      </div>
      </div>
      ${d.yanit === y.id ? `<div class="dg-yanit-form-alani">${formHtml(true)}</div>` : ""}
      ${(yanitlar.get(y.id) || []).length ? `<ul class="dg-yanitlar">${(yanitlar.get(y.id) || []).map(kart).join("")}</ul>` : ""}
    </li>`;
  };

  ul.innerHTML = kokler.map(kart).join("");

  // Yanıt butonu
  ul.querySelectorAll("[data-yanit]").forEach(b => b.onclick = () => {
    d.yanit = d.yanit === b.dataset.yanit ? null : b.dataset.yanit;
    listeCiz(el);
    if (d.yanit) {
      const f = ul.querySelector(`.dg-y[data-id="${d.yanit}"] .dg-yanit-form`);
      if (f) { formBagla(el, f, d.yanit); f.querySelector("textarea").focus(); }
    }
  });

  // Yorum Beğeni
  ul.querySelectorAll("[data-yorum-begen]").forEach(b => b.onclick = async () => {
    if (!googleMu() && !(await googleGiris())) return;   // yorum beğenisi Google hesabıyla (kural da denetler)
    const yorumId = b.dataset.yorumBegen;
    const hedef = d.yorumlar.find(x => x.id === yorumId);
    if (!hedef) return;

    const uId = auth.currentUser.uid;
    const onceki = Array.isArray(hedef.begeniler) ? hedef.begeniler : [];
    let liste = [...onceki];
    if (liste.includes(uId)) {
      liste = liste.filter(x => x !== uId);
    } else {
      liste.push(uId);
    }
    hedef.begeniler = liste;
    listeCiz(el);

    try {
      const ref = doc(db, "menuler", d.yorumId, "yorumlar", yorumId);
      await setDoc(ref, { begeniler: liste }, { merge: true });
    } catch (e) {
      console.error("Yorum beğenilemedi:", e); hedef.begeniler = onceki; listeCiz(el); baglantiHata();
    }
  });

  // Sil (Kullanıcının kendi yorumu veya Yönetici)
  ul.querySelectorAll("[data-sil]").forEach(b => b.onclick = async () => {
    if (!confirm("Bu yorumu silmek istediğine emin misin?")) return;
    try {
      await deleteDoc(doc(db, "menuler", d.yorumId, "yorumlar", b.dataset.sil));
      toast("Yorum silindi.");
    } catch (e) {
      console.error(e); toast("Yorum silinemedi, tekrar dener misin?");
    }
  });

  // Banla (yalnızca yönetici): kişiyi engelliler listesine ekler ve bu menüdeki tüm yorumlarını siler
  ul.querySelectorAll("[data-banla]").forEach(b => b.onclick = async () => {
    const hedef = d.yorumlar.find(x => x.id === b.dataset.banla);
    if (!hedef || !hedef.uid || !yoneticiMi()) return;
    if (!confirm(`"${hedef.ad}" kalıcı olarak banlansın mı? Siteyi ve uygulamayı artık kullanamaz, bu menüdeki tüm yorumları silinir.`)) return;
    try {
      await setDoc(doc(db, "engelliler", hedef.uid), { ad: hedef.ad || "", neden: "Uygunsuz yorum", menu: d.yorumId, zaman: serverTimestamp() });
      const bitis = Date.now() + 3650 * 86400000;
      await setDoc(doc(db, "yorumCezalari", hedef.uid), { bitisMs: bitis, neden: "Uygunsuz yorum", zaman: serverTimestamp() }).catch(() => {});
      const onun = d.yorumlar.filter(x => x.uid === hedef.uid);
      for (const y of onun) { try { await deleteDoc(doc(db, "menuler", d.yorumId, "yorumlar", y.id)); } catch (e) {} }
      toast(`${hedef.ad} banlandı, ${onun.length} yorumu silindi.`);
    } catch (e) {
      console.error(e); toast("Banlanamadı. Yönetici hesabıyla (Google) giriş yaptığından emin ol.");
    }
  });

  // Bildir
  ul.querySelectorAll("[data-bildir]").forEach(b => b.onclick = async () => {
    // Bildirim yalnızca Google hesabıyla; her kişi bir yorumu bir kez bildirebilir (sunucu denetler)
    if (!googleMu() && !(await googleGiris())) return;
    const neden = (prompt("Bu yorumu neden bildiriyorsun? (kısaca)") || "").trim();
    if (neden.length < 2) return;
    const ilan = "yorum:" + d.yorumId + "/" + b.dataset.bildir, uid = auth.currentUser.uid;
    try {
      await setDoc(doc(db, "sikayetler", uid + "_" + ilan.replace(/[:/]/g, "_")), { ilan, neden: neden.slice(0, 300), uid, zaman: serverTimestamp() });
      toast("Teşekkürler, inceleyeceğiz.");
    } catch (e) { console.error(e); toast(e && e.code === "permission-denied" ? "Bu yorumu zaten bildirmiştin, teşekkürler." : "Gönderilemedi, tekrar dener misin?"); }
  });
}

/* ---------- yemek fotoğrafları bulut senkronizasyonu ---------- */
/* Elle yüklenen bulut fotoğrafları kaldırıldı; fotoğraflar yalnızca sitenin kendi dosyalarından gelir. */

/* ---------- başlat ---------- */
/* Kutular ekrana yaklaşınca kurulur: açılmamış sekmelerdeki menüler için boşuna sorgu atılmaz */
const kurGoz = "IntersectionObserver" in window ? new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { kurGoz.unobserve(e.target); kur(e.target); }
}), { rootMargin: "300px 0px" }) : null;
function kurGec(el) {
  if (!kurGoz || kutular.has(el)) { kur(el); return; }
  kurGoz.unobserve(el); kurGoz.observe(el);
}
function tara() { document.querySelectorAll(".degerlendir").forEach(kurGec); }
new MutationObserver(ml => {
  for (const m of ml) {
    if (m.type === "attributes" && m.target.classList.contains("degerlendir")) kurGec(m.target);
    else if (m.type === "childList") m.addedNodes.forEach(n => { if (n.nodeType === 1) { if (n.classList.contains("degerlendir")) kurGec(n); else n.querySelectorAll && n.querySelectorAll(".degerlendir").forEach(kurGec); } });
  }
}).observe(document.body, { subtree: true, childList: true, attributes: true, attributeFilter: ["data-menu"] });

/* Banlı Google hesabı: site ve uygulama bu cihazda tamamen kapanır (tema.js · kcEngel). Yönetici hiçbir zaman engellenmez. */
async function engelDenetle(u) {
  if (!u || u.isAnonymous || !window.kcEngel) return "giris";
  if (yoneticiMi()) { window.kcEngel(false); return "acik"; }
  try { const s = await getDoc(doc(db, "engelliler", u.uid)); window.kcEngel(s.exists()); return s.exists() ? "engelli" : "acik"; } catch (e) { return "hata"; }
}
/* Engel ekranındaki "Yeniden kontrol et" (tema.js): çıkış yapmış kişi önce Google ile girer. Döner: acik | engelli | giris | hata */
window.kcEngelBak = async () => {
  await auth.authStateReady();
  if (!googleMu() && !(await googleGiris())) return "giris";
  await yetkiOku(auth.currentUser);
  return engelDenetle(auth.currentUser);
};

onAuthStateChanged(auth, async u => {
  ben = u;
  await Promise.all([takmaAdYukle(), yetkiOku(u)]);
  try { localStorage.removeItem("kc-eposta"); } catch (e) {}   /* eskiden burada e-posta saklanıyordu, kullanılmıyordu */
  engelDenetle(u);
  window.dispatchEvent(new CustomEvent("kc-auth-degisti", { detail: { user: u, admin: false } }));
  kutular.forEach((d, el) => {
    benimOyum(el);
    if (d.acik) { panelCiz(el); panelDinle(el); }
  });
});

tara();
