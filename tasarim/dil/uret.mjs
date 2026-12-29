/* dil-ek.js'teki dört dilli sözlükten her dil için ayrı dosya üretir: dil/en.js, dil/ku.js, dil/ar.js.
   Çalıştır:  node tasarim/dil/uret.mjs        Yalnızca denetle (dosyalar güncel mi):  node tasarim/dil/uret.mjs denetle */
import fs from "node:fs"; import path from "node:path"; import { fileURLToPath, pathToFileURL } from "node:url";
const kok = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
export function uret() {
  const w = {}; new Function("window", fs.readFileSync(path.join(kok, "dil-ek.js"), "utf8"))(w);
  const S = w.KC_DIL_EK.satirlar.split("\n").map(l => l.split("|")).filter(r => r.length === 4), K = w.KC_DIL_EK.kaliplar;
  return ["en", "ku", "ar"].map((d, i) => [path.join(kok, "dil", d + ".js"),
    `/* tasarim/dil/uret.mjs üretir, elle değiştirilmez; kaynağı dil-ek.js */\n(window.KC_DIL_EK=window.KC_DIL_EK||{}).${d}={satirlar:${JSON.stringify(S.map(r => r[0] + "|" + r[i + 1]).join("\n"))},kaliplar:${JSON.stringify(K.map(r => [r[0], r[i + 1]]))}};\n`]);
}
/* güncel olmayan dosyaların adları */
export const eskiler = () => uret().filter(([y, m]) => !fs.existsSync(y) || fs.readFileSync(y, "utf8").replace(/\r\n/g, "\n") !== m).map(x => path.basename(x[0]));
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  if (process.argv[2] === "denetle") { const e = eskiler(); console.log(e.length ? "Güncel değil: " + e.join(", ") : "dil dosyaları güncel"); process.exitCode = e.length ? 1 : 0; }
  else uret().forEach(([y, m]) => { fs.mkdirSync(path.dirname(y), { recursive: true }); fs.writeFileSync(y, m); console.log(path.basename(y), Buffer.byteLength(m) >> 10, "KB"); });
}
