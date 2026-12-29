"""Oyunlar bölümünün görselleri: site sahibinin çizimlerinden sayfada kullanılan kopyaları üretir.
   python tasarim/oyun/uret.py <kaynak klasör> [kapak|zemin|nesne|doku …]      (çıktı: gorseller/oyun/)
   <oyun>.webp       kapak (oyunun başlangıç ekranı) · k/<oyun>.webp küçük kapak (vitrin ve liste)
   zemin/<oyun>.webp oyun oynanırken arkadaki masa, telefon · -g bilgisayar · zemin/sahne: vitrinin arkasındaki tiyatro sahnesi
   nesne/*.webp      Hafıza Kartları'nın nesneleri · doku/*: 2048 taşları ve hafıza kartının arkası
   Kelime Avı'nın çizilmiş kapağı henüz yok: baskı atölyesindeki boş kâğıda harf dizilerek yapılır. Yalancılar Kahvesi'nin kapağı oyunun kendi görüntüsüdür.
   Sade Yılan'ın kapağı da çizimi gelene kadar geçicidir: python tasarim/oyun/uret.py . sade
   Kaynaklar büyük olduğu için depoya konmaz. Görsel değişince ?v= artırılır (ortak.js, vitrin.js, oyunlar.css, hafiza/oyun.js, sw.js)."""
import glob, os, sys
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont, ImageEnhance
KOK = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", ".."); CIK = os.path.join(KOK, "gorseller", "oyun")
def ac(no): return Image.open(glob.glob(os.path.join(sys.argv[1], f"{no:03d}_*.png"))[0])
def yaz(im, ad, q): im.save(f"{CIK}/{ad}.webp", quality=q, method=6); print(f"{ad:22} {im.size} {os.path.getsize(f'{CIK}/{ad}.webp') // 1024} KB", flush=True)
def kare(im, w, h, y=.5, x=.5):
    W, H = im.size; o = w / h; cw = min(W, H * o); ch = cw / o; l, u = (W - cw) * x, (H - ch) * y
    return im.crop((round(l), round(u), round(l + cw), round(u + ch))).resize((w, h), Image.LANCZOS)
def dortgen(im, k, n=240): return im.transform((n, n), Image.Transform.QUAD, [v for p in (k[0], k[1], k[2], k[3]) for v in p], Image.Resampling.BICUBIC)   # sol üst, sol alt, sağ alt, sağ üst

def kelime():
    im = ac(84).convert("RGB"); W, H = im.size; N, B = 8, 150; im = im.copy()
    satir = ["KAMPÜSYE", "RÇTİOLAN", "NOTDEFİK", "ASINAVRU", "KÜTÜPHAN", "YOLDAŞEM", "BİLGİTÜS", "ZEKALÇIN"]
    y = Image.new("RGBA", (N * B, N * B), (0, 0, 0, 0)); d = ImageDraw.Draw(y); f = ImageFont.truetype("C:/Windows/Fonts/georgiab.ttf", 92)
    d.rounded_rectangle((B * .12, B * .14, B * 5.9, B * .88), B * .37, fill=(214, 120, 40, 120)); d.rounded_rectangle((B * 1.12, B * 3.14, B * 5.9, B * 3.88), B * .37, fill=(46, 122, 88, 120))
    for r, s in enumerate(satir):
        for c, h in enumerate(s): d.text(((c + .5) * B, (r + .5) * B), h, font=f, fill=(44, 28, 18, 235), anchor="mm")
    # kâğıdın dört köşesi (çizimdeki eğimiyle); harfler ona yatırılır
    ks = [(.135, .335), (.035, .795), (.965, .795), (.865, .335)]; hed = np.array([(a * W, b * H) for a, b in ks]); kay = np.array([(0, 0), (0, N * B), (N * B, N * B), (N * B, 0)], float); M = []
    for (X, Y), (u, v) in zip(hed, kay): M += [[X, Y, 1, 0, 0, 0, -u * X, -u * Y], [0, 0, 0, X, Y, 1, -v * X, -v * Y]]
    c = np.linalg.solve(np.array(M), kay.reshape(-1)); y = y.transform((W, H), Image.Transform.PERSPECTIVE, c, Image.Resampling.BICUBIC).filter(ImageFilter.GaussianBlur(.6))
    a = np.asarray(im, float) / 255; b = np.asarray(y, float) / 255; al = b[..., 3:] * .93
    return Image.fromarray(((a * (1 - al) + a * b[..., :3] * 1.05 * al).clip(0, 1) * 255).astype("uint8"))   # mürekkep: kâğıdın dokusu altından görünür

def sade_yilan():
    """Sade Yılan'ın geçici kapağı: oyunun kendi alanı, büyük ve ışıklı çizilir (yemekler menüdeki fotoğraflar; asıllarına dokunulmaz)."""
    B, N, M = 480, 4, 6; W, H = B * N, B * M; im = Image.new("RGB", (W, H), "#1a4342"); d = ImageDraw.Draw(im)
    for y in range(M):
        for x in range(N):
            if (x + y) % 2: d.rectangle((x * B, y * B, x * B + B, y * B + B), fill="#215250")
    P = [(-.2, .62), (2.9, .62), (2.9, 1.42), (1.02, 1.42), (1.02, 2.22), (1.86, 2.22)]; P = [(x * B, y * B) for x, y in P]; R = B * .31; n = []
    for (x0, y0), (x1, y1) in zip(P, P[1:]):
        L = max(abs(x1 - x0), abs(y1 - y0)); n += [(x0 + (x1 - x0) * i / L, y0 + (y1 - y0) * i / L) for i in range(0, int(L), 6)]
    n = [(sum(p[0] for p in n[max(0, i - 22):i + 23]) / len(n[max(0, i - 22):i + 23]), sum(p[1] for p in n[max(0, i - 22):i + 23]) / len(n[max(0, i - 22):i + 23])) for i in range(len(n))]
    def boya(r, dx, dy, alfa=255):
        m = Image.new("L", (W, H)); q = ImageDraw.Draw(m)
        for x, y in n: q.ellipse((x + dx - r, y + dy - r, x + dx + r, y + dy + r), fill=alfa)
        return m
    def golge(m, g, dy, a): return m.transform((W, H), Image.Transform.AFFINE, (1, 0, 0, 0, 1, -dy)).filter(ImageFilter.GaussianBlur(g)).point(lambda v: int(v * a))
    gv = boya(R, 0, 0); im.paste("#041312", (0, 0), golge(gv, 46, 60, .75)); im.paste("#c26a12", (0, 0), gv)
    for r, k, c, g in ((.86, .07, "#ee9a2b", 26), (.6, .16, "#ffc258", 34), (.2, .34, "#fff0c4", 22)): im.paste(c, (0, 0), Image.composite(boya(R * r, -R * k, -R * k).filter(ImageFilter.GaussianBlur(g)), Image.new("L", (W, H)), gv))
    def yemek(ad, cx, cy, r):
        t = Image.open(os.path.join(KOK, "gorseller", "yemek", ad + ".webp")).convert("RGB"); r = int(r * B); t = kare(t, int(2.12 * r), int(2.12 * r)); t = t.crop((int(.06 * r), int(.06 * r), int(.06 * r) + 2 * r, int(.06 * r) + 2 * r)); m = Image.new("L", (2 * r, 2 * r)); ImageDraw.Draw(m).ellipse((0, 0, 2 * r - 1, 2 * r - 1), fill=255)
        b = Image.new("L", (W, H)); ImageDraw.Draw(b).ellipse((cx * B - r, cy * B - r, cx * B + r, cy * B + r), fill=255); im.paste("#041312", (0, 0), golge(b, 34, 44, .7)); im.paste(t, (int(cx * B - r), int(cy * B - r)), m)
    yemek("yurt-simit", 2.78, 2.22, .42); yemek("unievi-baklava", 1.5, 3.5, .52); yemek("unievi-elma", 2.62, 4.5, .42); yemek("yurt-cay", 3.3, 3.42, .4); yemek("yurt-tulumba", 1.0, 4.95, .46)
    d = ImageDraw.Draw(im); hx, hy = P[-1]
    for s in (-1, 1):
        ex, ey = hx + B * .06, hy + s * B * .16; r = B * .1; d.ellipse((ex - r, ey - r, ex + r, ey + r), fill="#ffffff"); r2 = B * .056; ex += B * .036; d.ellipse((ex - r2, ey - r2, ex + r2, ey + r2), fill="#0d1a1a"); r3 = B * .018; d.ellipse((ex - r2 * .4 - r3, ey - r2 * .4 - r3, ex - r2 * .4 + r3, ey - r2 * .4 + r3), fill="#ffffff")
    a = np.asarray(im, float); yy, xx = np.mgrid[0:H, 0:W]; k = 1.12 - .5 * np.clip(np.hypot((xx / W - .42) / 1.05, (yy / H - .4) / .95), 0, 1) ** 2; return Image.fromarray((a * k[..., None]).clip(0, 255).astype("uint8"))

KAPAK = {"elmas-yilan": 19, "yilan": -2, "2048": 20, "sudoku": 21, "hafiza": 22, "refleks": 23, "bilgi": 24, "kelime-avi": 0, "vampir-koylu": 25, "yalancilar-kahvesi": -1}
ZEMIN = {"2048": 78, "sudoku": 80, "hafiza": 82, "kelime-avi": 84, "refleks": 86, "bilgi": 88, "sahne": 39}
NESNE = {91: "anahtar kabuk saat kus cay topac cezve elma pusula eldiven mum gemi", 92: "kamera at keman fener kozalak gozluk seker tuy araba nar can mercek"}
is_ = sys.argv[2:] or ["kapak", "zemin", "nesne", "doku"]
if "sade" in is_: im = sade_yilan(); yaz(kare(im, 960, 1440), "yilan", 82); yaz(kare(im, 520, 780), "k/yilan", 84)
if "kapak" in is_:
    for ad, no in KAPAK.items():
        im = ac(no).convert("RGB") if no > 0 else kelime() if no == 0 else sade_yilan() if no == -2 else Image.open(os.path.join(KOK, "oyunlar", "yalancilar-kahvesi", "m", "kapak.webp")).convert("RGB")
        if no != -1: yaz(kare(im, 960, 1440), ad, 80)
        yaz(kare(im, 520, 780, x=.47 if no == -1 else .5), "k/" + ad, 82)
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
