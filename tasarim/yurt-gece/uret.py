"""Yurt binalarının gece görselleri: gündüz görselini karartır, camların bir kısmını yakar.
Kaynak gorseller/yurtlar/<ad>.webp değişmez, sonuç gorseller/yurtlar/gece/<ad>.webp. Çalıştır: python tasarim/yurt-gece/uret.py
Kutular 720 piksel genişliğe göredir: camların aranacağı yer (x1, y1, x2, y2); lamba: ışık veren nokta (x, y, yarıçap)."""
import numpy as np
from PIL import Image, ImageFilter

def bulanik(d, s):                        # yumuşak yayılma (0-1 arası dizi)
    kat = [np.asarray(Image.fromarray((np.clip(d[..., i], 0, 1) * 255).astype("uint8")).filter(ImageFilter.GaussianBlur(s))) / 255 for i in range(d.shape[2])]
    return np.dstack(kat)

def parcala(cam):                         # bitişik noktaları tek cam say: her cama ayrı numara
    et = np.zeros(cam.shape, int); n = 0; h, w = cam.shape
    for y, x in zip(*np.nonzero(cam)):
        if et[y, x]: continue
        n += 1; et[y, x] = n; yol = [(y, x)]
        while yol:
            a, b = yol.pop()
            for q, v in ((a + 1, b), (a - 1, b), (a, b + 1), (a, b - 1)):
                if 0 <= q < h and 0 <= v < w and cam[q, v] and not et[q, v]: et[q, v] = n; yol.append((q, v))
    return et, n

def kapat(m):                             # bir noktalık boşlukları doldur
    b = Image.fromarray((m * 255).astype("uint8")); return np.asarray(b.filter(ImageFilter.MaxFilter(3)).filter(ImageFilter.MinFilter(3))) > 0

YURT = {
    "fethi-sekin": dict(tur="koyu", kutu=[(186, 20, 288, 215), (303, 64, 393, 212), (418, 64, 508, 212), (68, 264, 150, 286), (575, 256, 655, 276)], en_az=6, en_cok=110, oran=.62, lamba=[(335, 247, 26), (405, 247, 26), (300, 330, 0), (527, 345, 30)]),
    "firat": dict(tur="cam", kutu=[(30, 118, 690, 143), (270, 210, 450, 262)], en_az=40, en_cok=4000, oran=.75, lamba=[(269, 215, 34), (447, 215, 34), (360, 232, 70)]),
    "harput": dict(tur="mavi", kutu=[(40, 60, 240, 260), (440, 20, 700, 235), (290, 285, 360, 345)], en_az=30, en_cok=9000, oran=.8, lamba=[(43, 32, 44), (215, 236, 46), (328, 236, 46), (452, 236, 46), (322, 315, 40)], parca=(17, 21)),
    "izzetpasa": dict(tur="mavi", kutu=[(30, 128, 480, 345), (520, 30, 600, 250), (510, 290, 630, 380)], en_az=25, en_cok=3000, oran=.6, lamba=[(575, 300, 64)]),
    "omer-bilginoglu": dict(tur="mavi", kutu=[(150, 25, 560, 380)], en_az=20, en_cok=3000, oran=.62, lamba=[(344, 330, 60), (39, 338, 26), (129, 338, 26), (530, 348, 26), (683, 348, 26)]),
    "sare-ana": dict(tur="mavi", kutu=[(215, 20, 440, 250)], en_az=25, en_cok=3000, oran=.65, lamba=[(18, 18, 44), (235, 300, 70)]),
}

def uret(ad, a):
    r = np.asarray(Image.open(f"gorseller/yurtlar/{ad}.webp").convert("RGBA")).astype(float) / 255
    c, alfa = r[..., :3], r[..., 3:]
    h, w = c.shape[:2]
    R, G, B = c[..., 0], c[..., 1], c[..., 2]
    isik = c @ [.3, .59, .11]
    if a["tur"] == "mavi": cam = (B > R + .09) & (B > G * .98) & (isik > .1)
    elif a["tur"] == "koyu": cam = (isik < .46) & (B > R - .02) & (G < B + .06)
    else: cam = (B > R + .015) & (B >= G - .02) & (isik > .3)
    yer = np.zeros((h, w), bool)
    for x1, y1, x2, y2 in a["kutu"]: yer[y1:y2, x1:x2] = 1
    cam &= yer
    cam = kapat(cam) & yer
    if "parca" in a:                      # büyük cam cepheler kat kat, bölme bölme yanar
        gx, gy = a["parca"]; yy, xx = np.mgrid[:h, :w]; cam &= (xx % gx > 1) & (yy % gy > 1)
    et, n = parcala(cam)
    say = np.bincount(et.ravel(), minlength=n + 1)[1:]; z = np.random.default_rng(7); yan = np.zeros((h, w, 3)); adet = 0
    for i, s in enumerate(say, 1):
        if not a["en_az"] <= s <= a["en_cok"]: continue
        if z.random() > a["oran"]: continue
        adet += 1; yan[et == i] = np.array([1, .74, .36] if z.random() < .72 else [1, .86, .62]) * z.uniform(.72, 1)
    # gece: koyu, maviye çalan; yazı ve bayrak kırmızısı biraz daha görünür kalır
    gri = isik[..., None]; g = (c * .72 + gri * .28) * np.array([.27, .31, .46]) + np.array([.012, .018, .045])
    kirmizi = np.clip((R - np.maximum(G, B)) * 2.2 - .5, 0, 1)[..., None]; g = g * (1 - kirmizi) + c * np.array([.62, .5, .55]) * kirmizi
    var = yan.max(2, keepdims=True); doku = .72 + .5 * (isik[..., None] - .4)
    m = bulanik(var, .6); g = g * (1 - m) + bulanik(yan, .5) * np.clip(doku, .6, 1.05)
    g += bulanik(yan, 5) * .34 + bulanik(yan, 16) * .22
    yy, xx = np.mgrid[:h, :w]
    for x, y, rr in a["lamba"]:
        if rr: g += (np.exp(-((xx - x) ** 2 + (yy - y) ** 2) / (2 * (rr * .55) ** 2)))[..., None] * np.array([1, .68, .34]) * (.12 + .62 * c)
    g = np.clip(g, 0, 1)
    Image.fromarray((np.dstack([g, alfa]) * 255).round().astype("uint8"), "RGBA").save(f"gorseller/yurtlar/gece/{ad}.webp", "WEBP", quality=88, method=6)
    print(ad, w, h, "yanan cam", adet)

if __name__ == "__main__":
    for ad, a in YURT.items(): uret(ad, a)
