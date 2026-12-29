// Gönderilen dosyanın denetimi. Uzantıya ve tarayıcının bildirdiği türe güvenilmez, dosyanın içine bakılır.
// Kabul: PDF, Word (.docx), PowerPoint (.pptx). Fotoğraflar telefonda PDF'e çevrilip gelir. Eski .doc/.ppt makro saklayabildiği için alınmaz.
const red = kod => { throw Object.assign(new Error(kod), { durum: 400 }); };
const metin = b => { let s = ""; for (let i = 0; i < b.length; i += 32768) s += String.fromCharCode.apply(null, b.subarray(i, i + 32768)); return s; };
async function ac(b, bicim, en) {                                  // sıkıştırılmış parçayı en çok "en" bayta kadar açar
  const o = new Blob([b]).stream().pipeThrough(new DecompressionStream(bicim)).getReader(), l = []; let n = 0;
  try { for (;;) { const { done, value } = await o.read(); if (done) break; n += value.length; if (n > en) { await o.cancel().catch(() => {}); red("zararli"); } l.push(value); } } catch (e) { if (e.durum) throw e; }   // sonu bozuk parça: açılan kadarına bakılır
  const c = new Uint8Array(n); let y = 0; for (const x of l) { c.set(x, y); y += x.length; } return c;
}

const PDF_KOTU = /\/(JavaScript|Launch|EmbeddedFiles?|RichMedia|XFA|ImportData|SubmitForm)(?![A-Za-z])/;
const adCoz = s => s.replace(/#([0-9a-fA-F]{2})/g, (_, h) => String.fromCharCode(parseInt(h, 16)));   // /J#61vaScript gibi gizlemeler
async function pdfBak(b) {
  const s = metin(b); if (!/%%EOF\s*$/.test(s.slice(-1100).trimEnd() + "\n") && !s.slice(-2048).includes("%%EOF")) red("bozuk");
  if (/\/Encrypt[\s\d<]/.test(s)) red("sifreli");
  if (PDF_KOTU.test(adCoz(s))) red("zararli");
  /* Nesneler sıkıştırılmış akışların içinde de saklanabilir */
  const r = /\/ObjStm\b/g; let m, n = 0, toplam = 0;
  while ((m = r.exec(s))) {
    if (++n > 3000) red("zararli"); const i = s.indexOf("stream", m.index), z = i < 0 ? -1 : s.indexOf("endstream", i); if (z < 0) continue;
    const bas = i + 6 + (s[i + 6] === "\r" ? 2 : 1), a = await ac(b.subarray(bas, z), "deflate", 8e6); toplam += a.length; if (toplam > 60e6) red("zararli");
    if (PDF_KOTU.test(adCoz(metin(a)))) red("zararli");
  }
}

const OFIS_KOTU = /vbaproject|vbadata|activex|oleobject|\.(exe|dll|js|jse|vbs|vbe|bat|cmd|ps1|scr|lnk|com|msi|hta|jar|docm|pptm|dotm|xlsm|bin)$/i;
async function ofisBak(b) {
  const v = new DataView(b.buffer, b.byteOffset, b.byteLength); let e = b.length - 22;
  while (e >= 0 && e > b.length - 66000 && v.getUint32(e, true) !== 0x06054b50) e--; if (e < 0 || v.getUint32(e, true) !== 0x06054b50) red("bozuk");
  const n = v.getUint16(e + 10, true); let y = v.getUint32(e + 16, true), top = 0; const l = new Map(); if (!n || n > 6000) red("bozuk");
  for (let i = 0; i < n; i++) {
    if (y + 46 > b.length || v.getUint32(y, true) !== 0x02014b50) red("bozuk");
    const ad = new TextDecoder().decode(b.subarray(y + 46, y + 46 + v.getUint16(y + 28, true))), boy = v.getUint32(y + 24, true); top += boy;
    if (v.getUint16(y + 8, true) & 1) red("sifreli"); if (top > 300e6 || ad.includes("..") || OFIS_KOTU.test(ad)) red("zararli");
    l.set(ad, { yer: v.getUint32(y + 42, true), sik: v.getUint32(y + 20, true), tur: v.getUint16(y + 10, true) }); y += 46 + v.getUint16(y + 28, true) + v.getUint16(y + 30, true) + v.getUint16(y + 32, true);
  }
  const oku = async ad => { const x = l.get(ad); if (x.yer + 30 > b.length || v.getUint32(x.yer, true) !== 0x04034b50) red("bozuk"); const bas = x.yer + 30 + v.getUint16(x.yer + 26, true) + v.getUint16(x.yer + 28, true), p = b.subarray(bas, bas + x.sik); return new TextDecoder().decode(x.tur ? await ac(p, "deflate-raw", 8e6) : p); };
  if (!l.has("[Content_Types].xml")) red("tur"); const tur = l.has("word/document.xml") ? "docx" : l.has("ppt/presentation.xml") ? "pptx" : red("tur");
  if (/macroEnabled|vbaProject/i.test(await oku("[Content_Types].xml"))) red("zararli");
  /* Açılınca başka adresten şablon ya da nesne indiren belgeler */
  for (const ad of l.keys()) if (/\.rels$/.test(ad)) for (const m of (await oku(ad)).matchAll(/<Relationship\b[^>]*>/g)) if (/TargetMode\s*=\s*["']External/i.test(m[0]) && !/\/(hyperlink|image|video|audio|media)["']/i.test(m[0])) red("zararli");
  return tur;
}
export async function dosyaBak(b) {
  if (b.length < 200) red("bozuk");
  if (metin(b.subarray(0, 5)) === "%PDF-") { await pdfBak(b); return "pdf"; }
  if (b[0] === 0x50 && b[1] === 0x4b && b[2] === 3 && b[3] === 4) return ofisBak(b);
  red("tur");
}
