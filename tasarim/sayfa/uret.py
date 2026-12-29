"""Ana sayfa ve bölüm sayfalarının üst görselleri: site sahibinin çizimlerinden sayfada kullanılan kopyaları üretir.
   python tasarim/sayfa/uret.py <kaynak klasör>      (çıktı: gorseller/sayfa/)
   kampus-gunduz / kampus-gece   ana sayfa karşılama kartı, telefon (-g bilgisayar, -t / -gt sağdan sola diller için aynası)
   yurtlar                       Yurtlar listesinin üst kartı (aynı ekler)
   ötekiler                      zemini saydam nesneler (kenar boşluğu kırpılır); -d dikey, telefon için
   Yazının geldiği köşe koyulaştırılır (beyaz yazı en az 5); gündüz kampüsünde açılır, yazı laciverttir. Görsel değişince adresindeki ?v= artırılır."""
import glob, os, sys
import numpy as np
from PIL import Image
KOK = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..")
sys.path.insert(0, os.path.join(KOK, "tasarim", "tema"))
from sehir import rgb, isik, kars, yum, dizi
CIK = os.path.join(KOK, "gorseller", "sayfa")
def ac(no): return Image.open(glob.glob(os.path.join(sys.argv[1], f"{no:03d}_*.png"))[0])
def yaz(im, ad, q=82): im.save(f"{CIK}/{ad}.webp", quality=q, method=6); print(f"{ad:20} {im.size} {os.path.getsize(f'{CIK}/{ad}.webp') // 1024} KB")
def cift(a, ad, ek):
    im = Image.fromarray((np.clip(a, 0, 1) * 255 + .5).astype("uint8")); yaz(im, ad + ek); yaz(im.transpose(Image.Transpose.FLIP_LEFT_RIGHT), ad + (ek or "-") + "t")

# sahneler: (çizim, koyu renk, bilgisayar kartında dikey yer, telefon kesimi [sol, üst, sağ, alt])
for ad, no, renk, cy, k in (("kampus-gunduz", 2, "#d9e8fb", .6, (.17, .06, 1, .93)), ("kampus-gece", 4, "#070f22", .6, (.17, .06, 1, .93)), ("yurtlar", 38, "#17131c", .66, (.1, .12, 1, .97))):
    im = ac(no).convert("RGB"); W, H = im.size; koyu = rgb(renk); yazi = isik(rgb("#0b1c3f")) if ad == "kampus-gunduz" else 1.0; guc = .62 if ad == "kampus-gunduz" else .9; h = 1074 / (358 / (252 if no < 5 else 190)); h = round(h)
    x0, y0, x1, y1 = k[0] * W, k[1] * H, k[2] * W, k[3] * H; o = 1074 / h
    if (x1 - x0) / (y1 - y0) > o: x0 = x1 - (y1 - y0) * o
    else: y0 = y1 - (x1 - x0) / o
    a = dizi(im.crop(tuple(map(round, (x0, y0, x1, y1)))).resize((1074, h), Image.LANCZOS)); y, x = np.mgrid[0:h, 0:1074]; x, y = x / 1074, y / h
    for ge in np.arange(-.24, .7, .04):
        m = (guc * (1 - yum(.3 + ge, .86 + ge, x * .9 + y * .4)))[..., None]; t = a * (1 - m) + koyu * m
        k1 = np.percentile(kars(isik(t[50:430, 60:640]), yazi), 2)
        if k1 >= 5.2: break
    cift(t, ad, "")
    GW, GH, iw = 1840, 560, 1420; b = im.resize((iw, round(iw * H / W)), Image.LANCZOS); ust = min(max(0, round(b.height * cy - GH * .52)), b.height - GH)
    g = np.ones((GH, GW, 3)) * koyu; m = yum(0, .5, np.arange(iw) / iw)[None, :, None]; g[:, GW - iw:] = dizi(b.crop((0, ust, iw, ust + GH))) * m + koyu * (1 - m)
    print("   yazı", round(k1, 1), round(np.percentile(kars(isik(g[60:420, 60:720]), yazi), 2), 1)); cift(g, ad, "-g")

for ad, no, en in (("notlar-d", 26, 560), ("notlar", 27, 1000), ("araclar-d", 28, 560), ("araclar", 29, 1000), ("takvim", 30, 800), ("koc", 32, 800), ("yol", 36, 1000), ("rehber", 34, 800), ("bos", 35, 640)):
    im = ac(no).convert("RGBA"); im = im.crop(im.getchannel("A").point(lambda v: 255 if v > 24 else 0).getbbox()); yaz(im.resize((en, round(en * im.height / im.width)), Image.LANCZOS), ad, 84)
