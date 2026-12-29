"""Oyunlar bölümünün görselleri: site sahibinin çizimlerinden sayfada kullanılan kopyaları üretir.
   python tasarim/oyun/uret.py <kaynak klasör> [kapak|zemin|nesne|doku …]      (çıktı: gorseller/oyun/)
   <oyun>.webp       kapak (oyunun başlangıç ekranı) · k/<oyun>.webp küçük kapak (vitrin ve liste)
   zemin/<oyun>.webp oyun oynanırken arkadaki masa, telefon · -g bilgisayar · zemin/sahne: vitrinin arkasındaki tiyatro sahnesi
   nesne/*.webp      Hafıza Kartları'nın nesneleri · doku/*: 2048 taşları ve hafıza kartının arkası
   Kelime Avı ile sade Yılan'ın kapağı sonradan geldi (06_, 07_): python tasarim/oyun/uret.py <klasör> kapak yilan kelime-avi. Kaynağı klasörde olmayan kapağa dokunulmaz.
   Yalancılar Kahvesi'nin kapağı oyunun kendi görüntüsüdür.
   Kaynaklar büyük olduğu için depoya konmaz. Görsel değişince ?v= artırılır (ortak.js, vitrin.js, oyunlar.css, hafiza/oyun.js, sw.js)."""
import glob, os, sys
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont, ImageEnhance
KOK = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", ".."); CIK = os.path.join(KOK, "gorseller", "oyun")
def ac(no): return Image.open(glob.glob(os.path.join(sys.argv[1], f"{no:03d}_*.png" if isinstance(no, int) else f"{no}_*.png"))[0])   # "06", "07": 29 Aralık 2026'da gelen yedi çizim
def yaz(im, ad, q): im.save(f"{CIK}/{ad}.webp", quality=q, method=6); print(f"{ad:22} {im.size} {os.path.getsize(f'{CIK}/{ad}.webp') // 1024} KB", flush=True)
def kare(im, w, h, y=.5, x=.5):
    W, H = im.size; o = w / h; cw = min(W, H * o); ch = cw / o; l, u = (W - cw) * x, (H - ch) * y
    return im.crop((round(l), round(u), round(l + cw), round(u + ch))).resize((w, h), Image.LANCZOS)
def dortgen(im, k, n=240): return im.transform((n, n), Image.Transform.QUAD, [v for p in (k[0], k[1], k[2], k[3]) for v in p], Image.Resampling.BICUBIC)   # sol üst, sol alt, sağ alt, sağ üst

KAPAK = {"elmas-yilan": 19, "yilan": "06", "2048": 20, "sudoku": 21, "hafiza": 22, "refleks": 23, "bilgi": 24, "kelime-avi": "07", "vampir-koylu": 25, "yalancilar-kahvesi": -1}
ZEMIN = {"2048": 78, "sudoku": 80, "hafiza": 82, "kelime-avi": 84, "refleks": 86, "bilgi": 88, "sahne": 39}
NESNE = {91: "anahtar kabuk saat kus cay topac cezve elma pusula eldiven mum gemi", 92: "kamera at keman fener kozalak gozluk seker tuy araba nar can mercek"}
is_ = sys.argv[2:] or ["kapak", "zemin", "nesne", "doku"]
sec = [x for x in is_ if x in KAPAK]   # yalnızca bazı kapaklar: python tasarim/oyun/uret.py <klasör> kapak yilan kelime-avi
if "kapak" in is_:
    for ad, no in KAPAK.items():
        if sec and ad not in sec or no != -1 and not glob.glob(os.path.join(sys.argv[1], f"{no:03d}_*.png" if isinstance(no, int) else no + "_*.png")): continue
        im = ac(no).convert("RGB") if no != -1 else Image.open(os.path.join(KOK, "oyunlar", "yalancilar-kahvesi", "m", "kapak.webp")).convert("RGB")
        if no != -1: yaz(kare(im, 960, 1440), ad, 80)
        yaz(kare(im, 520, 780, x=.47 if no == -1 else .5), "k/" + ad, 82)
        yaz(kare(im, 180, 270, x=.47 if no == -1 else .5), "mini/" + ad, 80)   # ana sayfadaki üç küçük kapak
if "zemin" in is_:
    for ad, no in ZEMIN.items():
        a, b = ac(no).convert("RGB"), ac(no + 1).convert("RGB")
        yaz(kare(a, 900, 1350), "zemin/" + ad, 74); yaz(kare(b, 1800, 1100, .4), "zemin/" + ad + "-g", 76)
    t = ac(72).convert("RGB").resize((1200, 1200), Image.LANCZOS); yaz(ImageEnhance.Brightness(t).enhance(.55), "zemin/elmas-yilan", 66)
if "nesne" in is_:
    for no, adlar in NESNE.items():
        im = ac(no).convert("RGBA"); W, H = im.size
        for i, ad in enumerate(adlar.split()):
            c, r = i % 4, i // 4; al = np.asarray(im.getchannel("A")) > 60
            # hücre sınırları nesnelerin arasındaki en boş çizgiden geçer
            def bol(v, k, n): return 0 if k == 0 else n if k == (4 if n == W else 3) else (lambda m, s: m - s + int(np.argmin(v[m - s:m + s])))(round(n * k / (4 if n == W else 3)), 60)
            sr = al.sum(1); y0, y1 = bol(sr, r, H), bol(sr, r + 1, H); sc = al[y0:y1].sum(0); x0, x1 = bol(sc, c, W), bol(sc, c + 1, W)
            p = im.crop((x0, y0, x1, y1)); p = p.crop(p.getchannel("A").point(lambda v: 255 if v > 60 else 0).getbbox()); p.thumbnail((236, 236), Image.LANCZOS)
            p.putalpha(p.getchannel("A").point(lambda v: max(0, min(255, round((v - 70) * 255 / 170)))))
            k = Image.new("RGBA", (260, 260)); k.alpha_composite(p, ((260 - p.width) // 2, (260 - p.height) // 2)); yaz(k, "nesne/" + ad, 84)
if "doku" in is_:
    im = ac(20).convert("RGB"); g = lambda *k: [(x * 1.4337 + 60, y * 1.4337 + 480) for x, y in k]
    for ad, k in (("mermer", g((41, 216), (45, 428), (138, 458), (138, 240))), ("mese", g((152, 330), (153, 508), (264, 549), (266, 368))), ("bakir", g((671, 270), (666, 478), (775, 424), (780, 234))), ("kehribar", g((414, 152), (414, 318), (520, 262), (522, 114)))):
        yaz(dortgen(im, k), "doku/" + ad, 82)
    yaz(ac(90).convert("RGB").crop((18, 18, 1902, 1902)).resize((420, 420), Image.LANCZOS), "doku/kart", 82)
