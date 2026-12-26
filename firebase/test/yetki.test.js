// Yönetici yetkisi, ban, oy, takma ad ve ilan kurallarının emulator testleri (rapor: O-1 … O-4, D-2). Çalıştırma: npm test
import { test, before, after, beforeEach } from "node:test";
import { readFileSync, readdirSync } from "node:fs";
import { initializeTestEnvironment, assertSucceeds, assertFails } from "@firebase/rules-unit-testing";
import { doc, getDoc, setDoc, updateDoc, deleteDoc, writeBatch, serverTimestamp, increment, Timestamp, collection, getDocs } from "firebase/firestore";

let env;
const GUN = 864e5, once = ms => Timestamp.fromMillis(Date.now() - ms), sonra = ms => Timestamp.fromMillis(Date.now() + ms);
const kim = (uid, ek = {}, saglayan = "google.com", kimlikler = { "google.com": ["1"] }) => env.authenticatedContext(uid, { firebase: { sign_in_provider: saglayan, identities: kimlikler }, ...ek }).firestore();
const google = uid => kim(uid), anonim = uid => kim(uid, {}, "anonymous", {});
const yonetici = () => kim("patron", { admin: true, email: "baska@ornek.test", email_verified: true });
const yaz = fn => env.withSecurityRulesDisabled(c => fn(c.firestore()));
const bugun = new Date().toISOString().slice(0, 10), MENU = "firat_" + bugun, HAVUZ = "kyk_" + bugun + "_aksam", CK = "mat1-2025-guz-final";
const YORUM = "ayse_1_1", L = "BBBBBBBBBBBBBBBBBBB1";

before(async () => { env = await initializeTestEnvironment({ projectId: "demo-kampuscepte", firestore: { rules: readFileSync(new URL("../firestore.rules", import.meta.url), "utf8"), host: "127.0.0.1", port: 8080 } }); });
after(async () => { await env.cleanup(); });
beforeEach(async () => {
  await env.clearFirestore();
  await yaz(async db => {
    await setDoc(doc(db, "menuler", MENU, "yorumlar", YORUM), { uid: "ayse", ad: "Ayşe", metin: "Güzeldi", ust: "", zaman: once(GUN), begeniler: [] });
    await setDoc(doc(db, "engelliler", "banli"), { neden: "deneme" });
    await setDoc(doc(db, "engelliTel", "905550000000"), { uid: "banli" });
    for (const [u, t, y] of [["ayse", "kiz", "harput"], ["ali", "erkek", "firat"], ["banli", "erkek", "firat"]]) { await setDoc(doc(db, "turKilidi", u), { tur: t, zaman: once(40 * GUN) }); await setDoc(doc(db, "kullanicilar", u), { yurt: y, tur: t }); }
  });
});

/* ---------------- O-1: yönetici yetki kaydı ---------------- */
test("yetki kaydı olan hesap yönetici işlerini yapar", async () => {
  const db = yonetici();
  await assertSucceeds(setDoc(doc(db, "engelliler", "x"), { neden: "spam" }));
  await assertSucceeds(getDocs(collection(db, "sikayetler")));
  await assertSucceeds(deleteDoc(doc(db, "menuler", MENU, "yorumlar", YORUM)));
  await assertSucceeds(setDoc(doc(db, "oyunlar", "12345"), { sahip: "patron", kod: "12345" }));
});
test("doğrulanmış e-posta tek başına yetki vermez", async () => {
  const db = kim("biri", { email: "yonetici@ornek.test", email_verified: true });
  await assertFails(setDoc(doc(db, "engelliler", "x"), { neden: "spam" }));
  await assertFails(getDocs(collection(db, "sikayetler")));
  await assertFails(deleteDoc(doc(db, "menuler", MENU, "yorumlar", YORUM)));
});
test("yetki kaydının uydurma değerleri ve profil alanı yetki vermez", async () => {
  for (const a of ["true", 1, false, null]) await assertFails(setDoc(doc(kim("biri", { admin: a }), "engelliler", "x"), { neden: "spam" }));
  await assertFails(setDoc(doc(google("ayse"), "kullanicilar", "ayse"), { yurt: "harput", tur: "kiz", admin: true }));
});
test("yetki kaydı anonim oturumda ya da Google dışı girişte geçmez", async () => {
  await assertFails(setDoc(doc(kim("x", { admin: true }, "anonymous", {}), "engelliler", "x"), { neden: "a" }));
  await assertFails(setDoc(doc(kim("x", { admin: true }, "password", { email: ["a@ornek.test"] }), "engelliler", "x"), { neden: "a" }));
});
test("Google dışı giriş (e-posta/şifre) Google hesabı sayılmaz; Google'a bağlanan eski misafir sayılır", async () => {
  await assertFails(getDoc(doc(kim("ayse", {}, "password", { email: ["a@ornek.test"] }), "kullanicilar", "ayse")));
  await assertSucceeds(getDoc(doc(kim("ayse", {}, "custom", { "google.com": ["1"] }), "kullanicilar", "ayse")));
  await assertSucceeds(getDoc(doc(env.authenticatedContext("ayse", { firebase: { sign_in_provider: "google.com" } }).firestore(), "kullanicilar", "ayse")));
});

/* ---------------- O-2 / O-4: yorum beğenisi ---------------- */
const begen = (db, l) => updateDoc(doc(db, "menuler", MENU, "yorumlar", YORUM), { begeniler: l });
test("yorum beğenisi: Google hesabı beğenir ve geri alır", async () => { await assertSucceeds(begen(google("ali"), ["ali"])); await assertSucceeds(begen(google("ali"), [])); });
test("yorum beğenisi: misafir, banlı ve başkasının adına olmaz", async () => {
  await assertFails(begen(anonim("m1"), ["m1"])); await assertFails(begen(google("banli"), ["banli"])); await assertFails(begen(google("ali"), ["ali", "veli"]));
  await assertFails(updateDoc(doc(google("ali"), "menuler", MENU, "yorumlar", YORUM), { metin: "değişti" }));
});

/* ---------------- O-3: çıkmış soru puanı ve sayacı ---------------- */
const puan = (db, uid, p, zaman = serverTimestamp(), id = CK) => setDoc(doc(db, "cikmisSorular", id, "puanlar", uid), { puan: p, zaman });
const indir = (db, uid, id = CK) => { const b = writeBatch(db); b.set(doc(db, "cikmisSorular", id), { indirme: increment(1) }, { merge: true }); b.set(doc(db, "cikmisSorular", id, "indirenler", uid), { son: serverTimestamp() }); return b.commit(); };
test("puan: Google hesabı verir, değiştirebilir; misafir ve banlı veremez", async () => {
  await assertSucceeds(puan(google("ali"), "ali", 4)); await assertFails(puan(google("ali"), "ali", 5)); await new Promise(r => setTimeout(r, 1300)); await assertSucceeds(puan(google("ali"), "ali", 5));
  await assertFails(puan(anonim("m1"), "m1", 5)); await assertFails(puan(google("banli"), "banli", 1)); await assertFails(puan(google("ali"), "ayse", 1));
});
test("puan: zaman sunucu saati olmalı, değer 1-5 tam sayı olmalı", async () => {
  await assertFails(puan(google("ali"), "ali", 3, sonra(GUN))); await assertFails(puan(google("ali"), "ali", 3, "dün")); for (const p of [0, 6, 2.5, "5"]) await assertFails(puan(google("ali"), "ali", p));
});
test("puan: eski biçimli kaydın (zamansız) üstüne yazılabilir", async () => { await yaz(db => setDoc(doc(db, "cikmisSorular", CK, "puanlar", "ali"), { puan: 2 })); await assertSucceeds(puan(google("ali"), "ali", 3)); });
test("indirme: misafir sayılır, banlı ve uydurma kimlik sayılmaz", async () => {
  await assertSucceeds(indir(anonim("m1"), "m1")); await assertSucceeds(indir(google("ali"), "ali")); await assertFails(indir(anonim("m1"), "m1")); await assertFails(indir(google("banli"), "banli"));
  for (const id of ["uydurma", "abc-123", "not-baska-yer-1", "x".repeat(61)]) { await assertFails(indir(anonim("m2"), "m2", id)); await assertFails(puan(google("ali"), "ali", 5, serverTimestamp(), id)); }
});
test("depodaki bütün ders notu ve çıkmış soru kimlikleri kurala uyuyor", async () => {
  const kok = new URL("../../notlar/", import.meta.url), ids = new Set();
  for (const f of readdirSync(kok, { recursive: true }).filter(f => f.endsWith("ders.json"))) {
    const d = JSON.parse(readFileSync(new URL(f, kok))), y = f.slice(0, -"/ders.json".length).toLowerCase().replace(/[^a-z0-9]+/g, "-");
    (d.cikmis || []).forEach(c => ids.add(c.id)); (d.uniteler || []).forEach(u => ids.add(("not-" + y + "-" + u.no).slice(0, 60))); if (d.tam) ids.add(("not-" + y + "-tam").slice(0, 60));
  }
  const db = anonim("m3"), kotu = []; await Promise.all([...ids].map(id => indir(db, "m3", id).catch(() => kotu.push(id)))); if (kotu.length || ids.size < 300) throw new Error("kurala uymayan: " + kotu.join(", ") + " · toplam " + ids.size);
});

/* ---------------- Oylar ve sayaçlar: olağan kullanım bozulmadı ---------------- */
test("menü puanı misafire açık, banlıya kapalı", async () => {
  await assertSucceeds(setDoc(doc(anonim("m1"), "menuler", HAVUZ, "oylar", "m1"), { puan: 5, zaman: serverTimestamp() }, { merge: true }));
  await assertFails(setDoc(doc(google("banli"), "menuler", HAVUZ, "oylar", "banli"), { puan: 1, zaman: serverTimestamp() }, { merge: true }));
  await assertSucceeds(setDoc(doc(anonim("m1"), "menuler", HAVUZ, "gorenler", "m1"), { zaman: serverTimestamp() }));
  await assertFails(setDoc(doc(google("banli"), "menuler", HAVUZ, "gorenler", "banli"), { zaman: serverTimestamp() }));
});

/* ---------------- D-2: takma ad ---------------- */
const adAl = (db, uid, yeni, eski) => { const b = writeBatch(db); b.set(doc(db, "takmaAdlar", yeni.toLowerCase()), { uid }); b.set(doc(db, "yorumcular", uid), { ad: yeni, zaman: serverTimestamp() }); if (eski) b.delete(doc(db, "takmaAdlar", eski.toLowerCase())); return b.commit(); };
test("takma ad: alınır; değişirken eskisi bırakılmak zorunda", async () => {
  await assertSucceeds(adAl(google("ali"), "ali", "Deniz")); await yaz(db => setDoc(doc(db, "yorumcular", "ali"), { ad: "Deniz", zaman: once(8 * GUN) }));
  await assertFails(adAl(google("ali"), "ali", "Kaya")); await assertSucceeds(adAl(google("ali"), "ali", "Kaya", "Deniz")); await assertSucceeds(adAl(google("ayse"), "ayse", "Deniz"));
});
test("takma ad: yalnızca harf büyüklüğü değişince de çalışır", async () => {
  await assertSucceeds(adAl(google("ali"), "ali", "Deniz")); await yaz(db => setDoc(doc(db, "yorumcular", "ali"), { ad: "Deniz", zaman: once(8 * GUN) }));
  await assertSucceeds(setDoc(doc(google("ali"), "yorumcular", "ali"), { ad: "DENIZ", zaman: serverTimestamp() }));
});

/* ---------------- O-4 / D-3: ilan ---------------- */
const ilanAc = (db, uid, tel, ek = {}) => { const b = writeBatch(db); b.set(doc(db, "yolculuklar", L), { sahipUid: uid, yurt: "firat", yurtTur: "erkek", yon: "gidis", yer: "otogar", zaman: sonra(36e5), aranan: 2, ucret: 300, not: "", katilanlar: [], olusturma: serverTimestamp(), ...ek }); if (tel) b.set(doc(db, "yolculuklar", L, "iletisim", uid), { ad: "Ali", tel }); return b.commit(); };
test("ilan numarayla birlikte açılır", async () => { await assertSucceeds(ilanAc(google("ali"), "ali", "905551112233")); await assertSucceeds(getDoc(doc(google("ali"), "yolculuklar", L, "iletisim", "ali"))); });
test("numarasız, yasaklı numarayla ya da banlı hesapla ilan açılamaz", async () => { await assertFails(ilanAc(google("ali"), "ali", null)); await assertFails(ilanAc(google("ali"), "ali", "905550000000")); await assertFails(ilanAc(google("banli"), "banli", "905551112233")); });
test("sahip, numaraları ve ilanı silebilir; dışarıdaki silemez", async () => {
  await ilanAc(google("ali"), "ali", "905551112233"); await assertFails(deleteDoc(doc(google("ayse"), "yolculuklar", L))); await assertFails(getDoc(doc(google("ayse"), "yolculuklar", L, "iletisim", "ali")));
  await assertSucceeds(deleteDoc(doc(google("ali"), "yolculuklar", L, "iletisim", "ali"))); await assertSucceeds(deleteDoc(doc(google("ali"), "yolculuklar", L)));
});
test("aranan kişi sayısı katılanların altına inemez; banlı kişi ilanını düzenleyemez", async () => {
  await yaz(async db => { for (const u of ["ali", "banli"]) await setDoc(doc(db, "yolculuklar", "CCCCCCCCCCCCCCCCCC" + (u === "ali" ? "01" : "02")), { sahipUid: u, yurt: "firat", yurtTur: "erkek", yon: "gidis", yer: "otogar", zaman: sonra(36e5), aranan: 3, ucret: 1, not: "", katilanlar: ["a", "b"], olusturma: Timestamp.now() }); });
  await assertFails(updateDoc(doc(google("ali"), "yolculuklar", "CCCCCCCCCCCCCCCCCC01"), { aranan: 1 })); await assertSucceeds(updateDoc(doc(google("ali"), "yolculuklar", "CCCCCCCCCCCCCCCCCC01"), { aranan: 2 })); await assertFails(updateDoc(doc(google("banli"), "yolculuklar", "CCCCCCCCCCCCCCCCCC02"), { not: "x" }));
});
