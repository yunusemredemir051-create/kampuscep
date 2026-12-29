"""Yılan'ın yeni nesneleri: site sahibinin 10 çiziminden gorseller/oyun/yilan/ek.webp'yi üretir (4×4 göz, 1024×1024).
   python tasarim/oyun/yilan-nesne.py <kaynak klasör>
   gözler: 0 mantar · 1 kapan kapalı · 2 kapan uyarı (delikler kızarır) · 3 kapan açık · 4 yuva · 5 hız taşı · 6 kalkan · 7 mıknatıs · 8 saat · 9 iki kat
           10, 11, 14, 15 birlikte: ışıklı kapının taş halkası (512×512)
   Değişince sahne.js içindeki V sayısı artırılır."""
import glob, os, sys
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
CIK = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "gorseller", "oyun", "yilan", "ek.webp"); at = Image.new("RGBA", (1024, 1024))
def ac(no): p = Image.open(glob.glob(os.path.join(sys.argv[1], f"{no:02d}_*.png"))[0]).convert("RGBA"); a = np.asarray(p).copy(); a[..., 3] = np.clip((a[..., 3].astype(int) - 40) * 255 // 200, 0, 255); return Image.fromarray(a)   # soluk hâle kenarda kir gibi durur
def kutu(p): return p.getchannel("A").point(lambda v: 255 if v > 110 else 0).getbbox()
def koy(p, i, mx, my, olcek, goz=256):                       # (mx, my) kaynakta nesnenin merkezi; gözün ortasına oturur
    n = round(goz / olcek); k = Image.new("RGBA", (n, n)); k.paste(p, (round(n / 2 - mx), round(n / 2 - my))); at.paste(k.convert("RGBa").resize((goz, goz), Image.LANCZOS).convert("RGBA"), (i % 4 * 256, i // 4 * 256))
def orta(p, i, dolu=248, goz=256): b = kutu(p); koy(p, i, (b[0] + b[2]) / 2, (b[1] + b[3]) / 2, dolu / max(b[2] - b[0], b[3] - b[1]), goz)
# mantar: çizimde yandan görünen sap, oyunun tepeden bakışına uymaz; yalnızca şapka kullanılır
m = ac(1); A = np.asarray(m)[..., 3] > 110; en = A.sum(1); ust = int(np.nonzero(en)[0][0]); R = en.max() / 2; my = ust + R; satir = int(en.argmax()); mx = np.nonzero(A[satir])[0].mean()
ms = Image.new("L", (2048, 2048)); ImageDraw.Draw(ms).ellipse([(mx - R - 1) * 2, ust * 2, (mx + R + 1) * 2, (ust + R * 2) * 2 - 62], fill=255); ms = ms.resize((1024, 1024), Image.LANCZOS)
m.putalpha(Image.fromarray(np.minimum(np.asarray(m.getchannel("A")), np.asarray(ms)))); orta(m, 0)
# kapan: iki çizimin demir plakası aynı boya ve yere getirilir (dişler plakanın dışına taşar), yoksa açılırken zıplar
k, a = ac(2), ac(3); b = kutu(k); G = b[2] - b[0]; ok = 206 / G; kx, ky = (b[0] + b[2]) / 2, (b[1] + b[3]) / 2; koy(k, 1, kx, ky, ok)
A = np.asarray(a)[..., 3] > 110; alt = max(y for y in range(1024) if A[y].sum() > 200); ust = min(y for y in range(1024) if A[y].sum() > 200); ay = (alt + ust) / 2; oa = 206 / ((alt - ust) * G / (b[3] - b[1])); x2 = np.nonzero(A[alt - 8])[0]; ax = (x2[0] + x2[-1]) / 2; koy(a, 3, ax, ay, oa)
u = at.crop((256, 0, 512, 256)); r = np.asarray(u).astype(float); L = r[..., :3].mean(2); h = Image.new("L", (256, 256)); d = ImageDraw.Draw(h)
for q in range(7): t = np.radians(-90 + q * 360 / 7); cx, cy = 128 + np.cos(t) * 64, 128 + np.sin(t) * 64; d.ellipse([cx - 17, cy - 17, cx + 17, cy + 17], fill=255)
h = np.asarray(h.filter(ImageFilter.GaussianBlur(5))).astype(float)[..., None] / 255; r[..., :3] = np.clip(r[..., :3] * (1 - .35 * h) + np.array([255, 92, 30]) * h * .75, 0, 255); at.paste(Image.fromarray(r.astype("uint8")), (512, 0))
orta(ac(4), 4)
for i, no in enumerate((5, 6, 7, 8, 9)): orta(ac(no), 5 + i)
orta(ac(10), 10, 500, 512)
at.save(CIK, "WEBP", quality=92, method=6); print(os.path.getsize(CIK) // 1024, "KB")
