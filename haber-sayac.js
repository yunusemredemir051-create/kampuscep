/* KampüsCepte Haberler — haber tıklanma sayacı (Firestore: haberOkunma).
   Sayaç kurulmadan önceki görüntülemeler (Google Analytics'ten) haberler.json'daki onceki_okunma alanıyla eklenir.
   Sayfa her açıldığında +1 sayılır (aynı kişi 5 kez açarsa 5). Sunucu kişi başına 10 saniyede en fazla 1 sayıma izin verir. */

const kutu = document.getElementById("hb-okunma");
const slug = kutu && kutu.dataset.haber;
if (slug && window.FIREBASE_AYAR) {
  const onceki = parseInt(kutu.dataset.onceki, 10) || 0;
  const goster = n => { n += onceki; if (n > 0) { kutu.querySelector("b").textContent = n.toLocaleString("tr-TR"); kutu.hidden = false; } };
  (async () => {
    /* Kitaplık yalnızca burada iner: Google cevap vermezse haber sayfası beklemez */
    let app, auth, signInAnonymously, getFirestore, doc, getDoc, increment, serverTimestamp, writeBatch;
    try { [{ app, auth }, { signInAnonymously }, { getFirestore, doc, getDoc, increment, serverTimestamp, writeBatch }] = await Promise.all([import("./kc-oturum.js?v=12138"), import("https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js"), import("https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js")]); } catch (e) { return; }
    const db = getFirestore(app), ref = doc(db, "haberOkunma", slug);
    let n = 0;
    try { const s = await getDoc(ref); n = (s.exists() && s.data().okunma) || 0; } catch (e) {}
    try {
      await auth.authStateReady(); // kayıtlı oturum beklenmezse misafir oturumu Google girişinin üstüne yazılır
      if (!auth.currentUser) await signInAnonymously(auth);
      const b = writeBatch(db);
      b.set(ref, { okunma: increment(1) }, { merge: true });
      b.set(doc(db, "haberOkunma", slug, "okuyanlar", auth.currentUser.uid), { son: serverTimestamp() });
      await b.commit();
      n += 1;
    } catch (e) {}
    goster(n);
  })();
}
