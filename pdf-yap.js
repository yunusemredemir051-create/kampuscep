/* KampüsCepte — resimden PDF (Not gönder ve Araçlar › PDF araçları ortak kullanır). Hiçbir şey cihazdan çıkmaz.
   KC_PDF.foto(dosya, uzunKenar?, kalite?) → { j: JPEG, w, h }   ·   KC_PDF.yap([{ j, w, h, en? }]) → PDF Blob (en: sayfa eni, punto) */
(function () {
  "use strict";
  /* Fotoğraf beyaz zemine yeniden çizilir; konum ve cihaz bilgisi silinir */
  function jpeg(t, k) { return new Promise(function (r, h) { t.toBlob(function (j) { j ? r({ j: j, w: t.width, h: t.height }) : h(new Error("jpeg")); }, "image/jpeg", k); }); }
  async function foto(d, uzun, k) {
    var b = await createImageBitmap(d), o = Math.min(1, (uzun || 1800) / Math.max(b.width, b.height)), t = document.createElement("canvas"); t.width = Math.round(b.width * o); t.height = Math.round(b.height * o);
    var c = t.getContext("2d"); c.fillStyle = "#fff"; c.fillRect(0, 0, t.width, t.height); c.drawImage(b, 0, 0, t.width, t.height); b.close(); return jpeg(t, k || .78);
  }
  /* Her sayfada bir JPEG olan en yalın PDF; en verilmezse dik sayfa A4 enindedir */
  async function yap(foto) {
    var y = [], boy = 0, yer = [], k = new TextEncoder(), yaz = function (s) { var b = typeof s === "string" ? k.encode(s) : s; y.push(b); boy += b.length; }, nes = function (n, s) { yer[n] = boy; yaz(n + " 0 obj\n" + s + "\nendobj\n"); };
    yaz("%PDF-1.4\n"); nes(1, "<</Type/Catalog/Pages 2 0 R>>"); nes(2, "<</Type/Pages/Count " + foto.length + "/Kids[" + foto.map(function (f, i) { return (3 + i * 3) + " 0 R"; }).join(" ") + "]>>");
    for (var i = 0; i < foto.length; i++) {
      var f = foto[i], n = 3 + i * 3, w = Math.round(f.en || (f.w > f.h ? 842 : 595)), h = Math.round(w * f.h / f.w), c = "q " + w + " 0 0 " + h + " 0 0 cm /G Do Q", b = new Uint8Array(await f.j.arrayBuffer());
      nes(n, "<</Type/Page/Parent 2 0 R/MediaBox[0 0 " + w + " " + h + "]/Resources<</XObject<</G " + (n + 1) + " 0 R>>>>/Contents " + (n + 2) + " 0 R>>");
      yer[n + 1] = boy; yaz((n + 1) + " 0 obj\n<</Type/XObject/Subtype/Image/Width " + f.w + "/Height " + f.h + "/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length " + b.length + ">>stream\n"); yaz(b); yaz("\nendstream\nendobj\n");
      nes(n + 2, "<</Length " + c.length + ">>stream\n" + c + "\nendstream");
    }
    var son = 3 + foto.length * 3, bas = boy; yaz("xref\n0 " + son + "\n0000000000 65535 f \n"); for (i = 1; i < son; i++) yaz(String(yer[i]).padStart(10, "0") + " 00000 n \n"); yaz("trailer\n<</Size " + son + "/Root 1 0 R>>\nstartxref\n" + bas + "\n%%EOF\n");
    return new Blob(y, { type: "application/pdf" });
  }
  window.KC_PDF = { foto: foto, jpeg: jpeg, yap: yap };
})();
