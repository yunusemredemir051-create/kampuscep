"""Takım temalarının şehir sahneleri: site sahibinin çizimlerinden sayfada kullanılan kopyaları üretir.
   python tasarim/tema/sehir.py <kaynak klasör> [takım …]      (çıktı: gorseller/tema/sahne/)
   <id>-h / -hg     karşılama kartı, telefon / bilgisayar (-ht, -hgt: sağdan sola diller için aynası)
   <id>-k / -a      sayfa arkası, telefon: koyu / açık · -kg / -ag bilgisayar
   <id>-s           tema seçme düğmesi
   Yazının geldiği köşe takımın koyu rengine karışır (beyaz yazı en az 5). Sayfa arkası, soluk yazı üstünde en az 4,6
   karşıtlıkla okunacak kadar soldurulur. Kumaş dokuları (<id>.webp, -t) uret.py'dendir, küçük kartlarda kullanılır.
   Kaynaklar büyük olduğu için depoya konmaz. Görsel değişince tema.js'deki SV sayısı artırılır."""
import glob, os, re, sys
import numpy as np
from PIL import Image, ImageFilter

KOK = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..")
CIK = os.path.join(KOK, "gorseller", "tema", "sahne")
# takım: (dikey çizimin sırası; yatay olan bir sonrakidir, yapının yatay çizimdeki dikey yeri, dikey çizimde yatay yeri)
TAKIM = {"gs": (121, .52, .3), "fb": (123, .55, .4), "bjk": (125, .5, .35), "ts": (127, .5, .3), "amed": (129, .58, .4), "erzincan": (131, .55, .5),
         "elazig": (133, .58, .35), "antep": (135, .6, .4), "bursa": (137, .6, .6), "malatya": (139, .6, .35), "erzurum": (141, .58, .5),
         "urfa": (143, .58, .6), "aydin": (145, .55, .5), "afyon": (147, .62, .55)}

def rgb(h): return np.array([int(h[i:i + 2], 16) for i in (1, 3, 5)], float) / 255
def isik(a): return np.where(a <= .04045, a / 12.92, ((a + .055) / 1.055) ** 2.4) @ np.array([.2126, .7152, .0722])
def kars(a, b): a, b = np.maximum(a, b), np.minimum(a, b); return (a + .05) / (b + .05)
def yum(a, b, x): t = np.clip((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t)
def yaz(a, ad, q): im = Image.fromarray((np.clip(a, 0, 1) * 255 + .5).astype("uint8")); im.save(f"{CIK}/{ad}.webp", quality=q, method=6); return im
def ac(kay, no): return Image.open(glob.glob(os.path.join(kay, f"{no:03d}_*.png"))[0]).convert("RGB")
def dizi(im): return np.asarray(im, float) / 255

def renkler(ad):
    s = open(os.path.join(KOK, "tema.js"), encoding="utf-8").read(); b = s[s.index(f'id: "{ad}"'):]
    al = lambda k: re.findall(r'"([^"]+)"', re.search(r"\b" + k + r": \[([^\]]*)\]", b)[1])
    zem = re.findall(r'\{ z: \[([^\]]*)\]', b)[:2]
    return re.search(ad + r': "(#\w+)"', s[s.index("var SOL"):])[1], (al("z")[5], al("a")[0]), (al("zk")[5], al("a")[1]), [re.findall(r'"([^"]+)"', z)[1] for z in zem]

def arka(im, w, h, cx, zemin, yazi, guc):
    W, H = im.size; o = w / h; cw = min(W, H * o); ch = cw / o; x = min(max(0, W * cx - cw / 2), W - cw)
    a = dizi(im.crop((round(x), round(H - ch), round(x + cw), H)).resize((w, h), Image.LANCZOS).filter(ImageFilter.GaussianBlur(1.1)))
    z = rgb(zemin); y = [isik(rgb(c)) for c in yazi]   # soluk yazı ve vurgu rengi
    while guc > .04:
        s = z * (1 - guc) + a * guc
        if min(np.percentile(kars(isik(s), c), 1) for c in y) >= 4.6: break
        guc -= .02
    return s, guc

if __name__ == "__main__":
    kay = sys.argv[1]
    for ad in sys.argv[2:] or list(TAKIM):
        no, cy, cx = TAKIM[ad]; dik, yat = ac(kay, no), ac(kay, no + 1); W, H = yat.size
        sol, ya, yk, (za, zk) = renkler(ad); koyu = rgb(sol) * .8
        # telefon kartı: çizimin neredeyse tamamı, sol üst köşe koyu
        a = dizi(yat.crop((W - round(H * 1.42), 0, W, H)).resize((1074, 756), Image.LANCZOS)); y, x = np.mgrid[0:756, 0:1074]; x, y = x / 1074, y / 756
        for ge in np.arange(0, .7, .05):   # açık renkli göklerde koyuluk, yazı okunana kadar genişler
            m = (.94 * (1 - yum(.36 + ge, .92 + ge, x * .9 + y * .52)))[..., None]; t = a * (1 - m) + koyu * m
            k1 = np.percentile(kars(isik(t[50:430, 60:690]), 1.0), 2)
            if k1 >= 5.2: break
        im = yaz(t, ad + "-h", 82); im.transpose(Image.Transpose.FLIP_LEFT_RIGHT).save(f"{CIK}/{ad}-ht.webp", quality=82, method=6)
        # bilgisayar kartı: çizim sağda, solu takımın koyu rengine erir
        GW, GH, iw = 1840, 540, 1400; b = yat.resize((iw, round(iw * H / W)), Image.LANCZOS); ust = min(max(0, round(b.height * cy - GH * .52)), b.height - GH)
        g = np.ones((GH, GW, 3)) * koyu; m = yum(.0, .52, np.arange(iw) / iw)[None, :, None]; g[:, GW - iw:] = dizi(b.crop((0, ust, iw, ust + GH))) * m + koyu * (1 - m)
        im = yaz(g, ad + "-hg", 82); im.transpose(Image.Transpose.FLIP_LEFT_RIGHT).save(f"{CIK}/{ad}-hgt.webp", quality=82, method=6)
        k2 = np.percentile(kars(isik(g[60:420, 60:720]), 1.0), 2)
        gu = []
        for son, z, yz, guc in (("k", zk, yk, .5), ("a", za, ya, .42)):
            for ek, kim, w, h, c in (("", dik, 640, 1386, cx), ("g", yat, 1600, 1000, .5)):
                s, q = arka(kim, w, h, c, z, yz, guc); yaz(s, ad + "-" + son + ek, 72); gu.append(round(q, 2))
        r = round(H * .42); yat.crop((W - r * 2, max(0, round(H * cy - r / 2)), W, max(0, round(H * cy - r / 2)) + r)).resize((240, 120), Image.LANCZOS).save(f"{CIK}/{ad}-s.webp", quality=80, method=6)
        print(f"{ad:9} yazı {k1:.1f} {k2:.1f} arka {gu}", *(os.path.getsize(f"{CIK}/{ad}-{e}.webp") // 1024 for e in ("h", "hg", "k", "a", "kg", "ag")), "KB", "" if min(k1, k2) >= 5 else "<<<")
