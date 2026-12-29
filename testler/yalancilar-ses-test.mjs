/* Yalancılar Kahvesi: her sözün ve salondaki her sohbetin ses dosyası var mı, listelerde adı geçiyor mu, ağız hareketi çıkarılmış mı?
   Çalıştır: node testler/yalancilar-ses-test.mjs */
import fs from "node:fs"; import path from "node:path";
const kok = path.resolve(path.dirname(new URL(import.meta.url).pathname), ".."), D = kok + "/oyunlar/yalancilar-kahvesi/", oku = a => fs.readFileSync(a, "utf8"), var_ = a => fs.existsSync(D + "ses/" + a + ".mp3") && fs.statSync(D + "ses/" + a + ".mp3").size > 1500;
const say = {}, L = []; for (const s of oku(kok + "/tasarim/3b/oyun/replikler.txt").split("\n")) { if (!s.includes("|") || s[0] === "#") continue; const [k, d] = s.split("|"), a = k + "-" + d; say[a] = (say[a] || 0) + 1; L.push(a + "-" + say[a]); }
const agiz = JSON.parse(oku(D + "ses/agiz.json")), S = oku(D + "ses3.js"), soh = [...S.slice(S.indexOf("const SOHBET"), S.indexOf("/* arkadaki sohbeti")).matchAll(/"([a-z]+)(\d+)"/g)].map(m => "salon-" + m[1] + "-" + m[2]);
let kotu = 0; const bak = (ad, e) => { if (e.length) kotu++; console.log((e.length ? "✗ " : "✓ ") + ad + (e.length ? ": " + e.length + " eksik, örnek " + e.slice(0, 5).join(", ") : "")); };
bak(L.length + " sözün ses dosyası", L.filter(a => !var_(a))); bak("ağız hareketi", L.filter(a => !agiz[a])); bak(new Set(soh).size + " salon sesi", [...new Set(soh)].filter(a => !var_(a))); if (soh.length < 30) { kotu++; console.log("✗ sohbet listesi okunamadı"); }
process.exit(kotu ? 1 : 0);
