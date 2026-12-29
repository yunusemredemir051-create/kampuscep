// kc-oyun sunucu testleri. Canlıya bağlanmaz: yerelde "wrangler dev" ile çalışan sunucuyu, burada üretilen sahte kimliklerle dener.
//   1) node test.mjs anahtar        → sahte Google anahtarlarını 8788'de sunar (açık kalır)
//   2) npx wrangler dev --port 8787 --var JWK_ADRES:http://127.0.0.1:8788/ --var EK_IZIN:http://localhost:8900
//   3) node test.mjs
import { createServer } from "node:http";
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { tmpdir } from "node:os";
import { webcrypto as c } from "node:crypto";
import assert from "node:assert/strict";
import "../../oyunlar/kurallar.js"; import "../../oyunlar/elmas-yilan/cekirdek.js";
const D = tmpdir() + "/kc-oyun-test-anahtar.json", ALG = { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" }, u = x => Buffer.from(x).toString("base64url");
if (!existsSync(D)) { const k = await c.subtle.generateKey({ ...ALG, modulusLength: 2048, publicExponent: new Uint8Array([1, 0, 1]) }, true, ["sign", "verify"]); writeFileSync(D, JSON.stringify({ o: await c.subtle.exportKey("jwk", k.privateKey), a: { ...(await c.subtle.exportKey("jwk", k.publicKey)), kid: "t1" } })); }
const K = JSON.parse(readFileSync(D)), ozel = await c.subtle.importKey("jwk", K.o, ALG, false, ["sign"]);
export async function jeton(uid, ek = {}, fb = "google.com") {
  const z = Math.floor(Date.now() / 1000), g = u(JSON.stringify({ alg: "RS256", kid: "t1" })) + "." + u(JSON.stringify({ sub: uid, aud: "kampuscepte-2b0a1", iss: "https://securetoken.google.com/kampuscepte-2b0a1", iat: z, exp: z + 3600, email: uid + "@ornek.test", email_verified: true, firebase: { sign_in_provider: fb }, ...ek }));
  return g + "." + u(Buffer.from(await c.subtle.sign(ALG, ozel, Buffer.from(g))));
}
if (process.argv[2] === "anahtar") createServer((q, r) => r.setHeader("Content-Type", "application/json").end(JSON.stringify({ keys: [K.a] }))).listen(8788);
else if (process.argv[2] === "jeton") console.log(await jeton(process.argv[3]));
else {
  const S = "http://127.0.0.1:8787", O = "http://localhost:8900", R = KC_KURAL, V = { kelimeler: JSON.parse(readFileSync(new URL("../../oyunlar/veri/kelimeler.json", import.meta.url))), sorular: JSON.parse(readFileSync(new URL("../../oyunlar/veri/sorular.json", import.meta.url))) };
  let ip = 1; const iste = async (yol, g, j, o = O) => { const r = await fetch(S + yol, { method: g ? "POST" : "GET", headers: { Origin: o, "CF-Connecting-IP": "10.0.0." + (ip++ % 200), ...(j ? { Authorization: "Bearer " + j } : {}) }, body: g && JSON.stringify(g) }); return { d: r.status, v: await r.json() }; };
  const bekle = ms => new Promise(r => setTimeout(r, ms)), ek = Date.now().toString(36);
  const bilet = async oyun => { const a = (await iste("/basla", { oyun })).v.bilet; await iste("/basla", { oyun, bilet: a.id }); return a; };
  const kisi = async (n, ad) => { const j = await jeton(n + ek); const r = await iste("/ad", { ad, av: "img:a01" }, j); assert.equal(r.d, 200, ad + JSON.stringify(r.v)); return j; };
  // yılan: pilot en çok "tabak" kadar yer, sonra düz gidip kenara çarpar
  const Y = globalThis.KC_YILAN, yilan = (t, sev, tabak) => { const s = Y.sonsuzKur(t, sev), p = new Y.Pilot(s, {}), k = Y.yazici(); let son = -1; while (!s.bitti) { let d = null; if (s.ye < tabak && s.n % 4 === 0) { d = p.sec(); if (d === son) d = null; if (d != null) { son = d; k.ekle(s.n, d); } } Y.adim(s, d); } return { k: { h: k.metin() }, puan: s.puan, ms: s.n / 60 * 1000 }; };
  const t = async (ad, f) => { try { await f(); console.log("✓", ad); } catch (e) { process.exitCode = 1; console.log("✗", ad, "\n  ", e.message.slice(0, 300)); } };
  const A = await kisi("a", "Ayla " + ek), B = await kisi("b", "Baran " + ek);

  await t("dürüst yılan oyunu yazılır, sıra döner", async () => { let b, y; for (let i = 0; i < 12; i++) { b = await bilet("elmas-yilan"); y = yilan(b.tohum, "orman", 1); if (y.ms < 20e3) break; }   /* pilot çok seyrek dakikalarca dolanır, kısa oyun seçilir */
    await bekle(Math.max(0, y.ms - 2000)); const r = await iste("/bitir", { oyun: "elmas-yilan", sev: "orman", bilet: b.id, kayit: y.k }, A); assert.equal(r.d, 200, JSON.stringify(r.v)); assert.equal(r.v.puan, y.puan); assert.ok(r.v.sira >= 1); assert.ok(r.v.ilk.length); });
  await t("yanıtta e-posta ve hesap kimliği yok", async () => { const m = JSON.stringify((await iste("/tablo?oyun=elmas-yilan", null, A)).v); assert.ok(!/@|ornek|uid/.test(m)); assert.ok(!m.includes("a" + ek)); });
  await t("aynı bilet ikinci kez kullanılamaz", async () => { let b, y; for (let i = 0; i < 12; i++) { b = await bilet("elmas-yilan"); y = yilan(b.tohum, "col", 0); if (y.ms < 20e3) break; } const g = { oyun: "elmas-yilan", sev: "col", bilet: b.id, kayit: y.k }; await bekle(y.ms); await iste("/bitir", g, B); assert.equal((await iste("/bitir", g, B)).v.hata, "bilet"); });
  await t("çok kısa sürede oynanmış uzun oyun reddedilir", async () => { const b = await bilet("elmas-yilan"), y = yilan(b.tohum, "orman", 25); assert.equal((await iste("/bitir", { oyun: "elmas-yilan", sev: "orman", bilet: b.id, kayit: y.k }, A)).v.hata, "gecersiz"); });
  await t("uydurma puan alanı işe yaramaz", async () => { const b = await bilet("2048"); assert.equal((await iste("/bitir", { oyun: "2048", sev: "tek", bilet: b.id, puan: 999999, kayit: { h: "", puan: 999999 } }, A)).v.hata, "gecersiz"); });
  await t("başka tohumla oynanmış oyun reddedilir", async () => { let b, y, dogru;   /* tek lokmalık iki oyun rastlantıyla aynı puanı verebilir: puanı farklı çıkan bir bilet seçilir, sunucu da kendi oynattığı puanı yazmalıdır */
    for (let i = 0; i < 12; i++) { b = await bilet("elmas-yilan"); y = yilan(b.tohum + 1, "orman", 1); try { dogru = Y.dogrula(b.tohum, "orman", y.k).puan; } catch (e) { dogru = null; } if (dogru !== y.puan && y.ms < 20e3) break; } assert.notEqual(dogru, y.puan); assert.ok(y.ms < 20e3);
    await bekle(Math.max(2500, y.ms)); const r = await iste("/bitir", { oyun: "elmas-yilan", sev: "orman", bilet: b.id, kayit: y.k }, A); assert.ok(r.v.hata === "gecersiz" || dogru !== null && r.v.puan === dogru, JSON.stringify([r.v.hata, r.v.puan, dogru, y.puan])); });
  await t("insan üstü refleks reddedilir", async () => { for (const s of [[20, 20, 20, 20, 21], [101, 102, 101, 103, 105], [200, 200, 200, 200, 200]]) { const b = await bilet("refleks"); assert.equal((await iste("/bitir", { oyun: "refleks", sev: "tek", bilet: b.id, kayit: { s } }, A)).v.hata, "gecersiz"); } });
  await t("bilgi yarışmasını 1 saniyede bitirmek reddedilir", async () => { const b = await bilet("bilgi"); assert.equal((await iste("/bitir", { oyun: "bilgi", sev: "Bilim", bilet: b.id, kayit: { s: [...Array(10)].map((_, i) => ["Bilim", i, 0, 20]) } }, A)).v.hata, "gecersiz"); });
  await t("misafir, sahte ve süresi geçmiş kimlik yazamaz", async () => { const b = await bilet("elmas-yilan"), g = { oyun: "elmas-yilan", sev: "orman", bilet: b.id, kayit: {} }, i = A.split("."); for (const j of ["", "a.b.c", await jeton("m", {}, "anonymous"), await jeton("m", { exp: 1 }), await jeton("m", { aud: "baska" }), i[0] + "." + u(JSON.stringify({ ...JSON.parse(Buffer.from(i[1], "base64url")), sub: "x" })) + "." + i[2]]) assert.equal((await iste("/bitir", g, j)).d, 401); });
  await t("başka siteden yazma isteği reddedilir", async () => assert.equal((await iste("/basla", { oyun: "elmas-yilan" }, "", "https://kotu.ornek")).d, 403));
  await t("ad kuralları: küfür, yasak ad, işaret, alınmış ad", async () => { const j = await jeton("c" + ek); for (const ad of ["Admin", "a", "<b>x</b>", "orospu", "x@y.com", "Kampüs Cepte"]) assert.equal((await iste("/ad", { ad }, j)).v.hata, "ad", ad); assert.equal((await iste("/ad", { ad: "AYLA " + ek.toUpperCase() }, j)).v.hata, "alinmis"); });
  await t("adsız hesap önce ad seçer, bileti yanmaz", async () => { const j = await jeton("d" + ek); let b, y; for (let i = 0; i < 12; i++) { b = await bilet("elmas-yilan"); y = yilan(b.tohum, "orman", 1); if (y.ms < 20e3) break; } const g = { oyun: "elmas-yilan", sev: "orman", bilet: b.id, kayit: y.k }; await bekle(y.ms); assert.equal((await iste("/bitir", g, j)).v.hata, "adYok"); await iste("/ad", { ad: "Deniz " + ek }, j); assert.equal((await iste("/bitir", g, j)).v.puan, y.puan); });
  await t("kişi tabloda bir kez, en iyi skoruyla", async () => { const l = (await iste("/tablo?oyun=elmas-yilan")).v.ilk.map(x => x.ad); assert.equal(new Set(l).size, l.length); });
  await t("oyun oturumu Firebase jetonunun yerine geçer, yetki taşımaz, çıkışta iptal olur", async () => {
    const y = await jeton("yo" + ek, { admin: true }), o = (await iste("/oturum", {}, y)).v.j, c = "c".repeat(50); assert.match(o, /^kco_/); assert.equal((await iste("/altin", { cihaz: c }, o)).v.misafir, false); assert.equal((await iste("/hatalar", {}, y)).d, 200); assert.equal((await iste("/hatalar", {}, o)).d, 403);
    assert.equal((await iste("/oturum", {}, o)).d, 401); assert.equal((await iste("/oturum", {}, await jeton("m", {}, "anonymous"))).d, 401); for (let i = 0; i < 3; i++) assert.equal((await iste("/ad", { ad: "Yo " + i + " " + ek }, o)).d, 200); assert.equal((await iste("/cikis", {}, o)).d, 200);
    for (const k of [o, "kco_" + "0".repeat(64), "kco_x"]) { const r = await iste("/altin", { cihaz: c }, k); assert.deepEqual([r.d, r.v.hata], [401, "oturumBitti"]); } });
  await t("silinen oyuncu tablodan çıkar", async () => { await iste("/sil", {}, B); assert.ok(!(await iste("/tablo?oyun=elmas-yilan")).v.ilk.some(x => x.ad === "Baran " + ek)); });
  await t("yalnızca yönetici oyuncu çıkarabilir", async () => { assert.equal((await iste("/cikar", { ad: "Deniz " + ek }, A)).d, 403); assert.equal((await iste("/cikar", { ad: "Deniz " + ek }, await jeton("yonetici", { email: "yonetici@ornek.test", email_verified: true }))).d, 403); assert.equal((await iste("/cikar", { ad: "Deniz " + ek }, await jeton("yonetici", { admin: true }))).d, 200); assert.equal((await iste("/bitir", { oyun: "elmas-yilan" }, await jeton("d" + ek))).v.hata, "yasak"); });
  await t("aynı bağlantıdan istek yağmuru kesilir", async () => { const kalan = 60e3 - Date.now() % 60e3; if (kalan < 20e3) await new Promise(r => setTimeout(r, kalan + 200));   /* sayaç dakika başında sıfırlanır: istekler iki dakikaya bölünmesin */
    let n = 0; for (let i = 0; i < 250; i++) { const r = await fetch(S + "/tablo?oyun=elmas-yilan", { headers: { "CF-Connecting-IP": "9.9.9.9" } }); if (r.status === 429) n++; } assert.ok(n >= 5); });
}
