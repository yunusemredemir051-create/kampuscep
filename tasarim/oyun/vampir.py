"""Vampir Köylü'nün görselleri: site sahibinin çizimlerinden üretir.   python tasarim/oyun/vampir.py <kaynak klasör>
   → gorseller/oyun/vampir/: gece, sabah (aynı meydan, üst üste biner), koy ve vampir (sonuç ekranları), kart-* (rol kartları ve arkası), sis (yana döşenen sis dokusu)
   Kapak uret.py'dedir. Görsel değişince ?v= artırılır (oyunlar/vampir-koylu/koy.js ve vampir.css)."""
import glob, os, sys
import numpy as np
from PIL import Image
CIK = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "gorseller", "oyun", "vampir"); os.makedirs(CIK, exist_ok=True)
def ac(n): return Image.open(glob.glob(os.path.join(sys.argv[1], f"{n:03d}_*.png"))[0]).convert("RGB")
def yaz(im, ad, q): im.save(f"{CIK}/{ad}.webp", quality=q, method=6); print(f"{ad:14}{im.size} {os.path.getsize(f'{CIK}/{ad}.webp') // 1024} KB")
for ad, n in {"gece": 62, "sabah": 63, "koy": 65, "vampir": 66}.items():
    if glob.glob(os.path.join(sys.argv[1], f"{n:03d}_*.png")): yaz(ac(n), ad, 80)
for ad, n in {"gece-t": "04", "sabah-t": "05"}.items():   # dik telefon: 29 Aralık 2026'da gelen çizimler
    for k in glob.glob(os.path.join(sys.argv[1], n + "_*.png")): yaz(Image.open(k).convert("RGB"), ad, 80)
if not glob.glob(os.path.join(sys.argv[1], "067_*.png")): sys.exit()
for ad, n in {"vampir": 67, "koylu": 68, "doktor": 69, "buyucu": 70, "arka": 71}.items(): yaz(ac(n).resize((640, 960), Image.LANCZOS), "kart-" + ad, 82)
# sis: bulut biçimli gürültü (frekans uzayında üretilir, iki yandan dikişsiz kayar)
r = np.random.default_rng(11); W, H = 1024, 384; fy, fx = np.meshgrid(np.fft.fftfreq(H) * 2.4, np.fft.fftfreq(W), indexing="ij"); f = np.hypot(fx, fy); f[0, 0] = 1
t = np.fft.ifft2(np.exp(2j * np.pi * r.random((H, W))) * f ** -1.75 * np.exp(-(f / .09) ** 2) * (f > .0016)).real; t /= t.std(); t = np.clip(t * .34 + .42, 0, 1) ** 1.4; t *= np.sin(np.pi * np.linspace(0, 1, H))[:, None] ** 1.5
s = np.zeros((H, W, 4), "uint8"); s[..., :3] = (214, 224, 240); s[..., 3] = (t * 235).astype("uint8"); yaz(Image.fromarray(s, "RGBA"), "sis", 70)
