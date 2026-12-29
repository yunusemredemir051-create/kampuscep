"""Yılan oyununun görselleri: site sahibinin çizimlerinden oyunun kullandığı kopyaları üretir.
   python tasarim/oyun/yilan.py <kaynak klasör>          (çıktı: gorseller/oyun/yilan/ ve oyunlar/elmas-yilan/yilan-olcu.json)
   y/<sıra>.webp   yılanın düz hâli, soldan sağa kuyruk-gövde-baş-dil; sahne.js gövdeyi yola sarar, orta kısmı aynalayarak uzatır
   k/<sıra>.webp   mağaza listesindeki küçük resim
   zemin/<harita>  dört haritanın zemini · parca.webp: 4×4 kareye dizilmiş engeller, elmas ve yemler (yemler gorseller/temsili'nden)
   Yılanların kuyruk, baş ve dil başlangıçları görselden ölçülür; çıkan sayılar cekirdek.js'e değil, sahne.js'in okuduğu tabloya yazılır."""
import glob, os, sys, json
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
KOK = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", ".."); CIK = os.path.join(KOK, "gorseller", "oyun", "yilan")
SIRA = [94, 95, 96, 98, 99, 103, 101, 102, 104, 105, 107, 108, 109, 110, 112, 113, 111, 114, 119, 116, 117, 118, 120, 115]
ZEMIN = {"orman": 72, "col": 73, "buz": 74, "tapinak": 75}
YEM = ["elma", "mandalina", "muz", "bezelye", "kofte", "ispanak", "borek", "pilav-beyaz", "tatli-serbetli"]
for a in ("y", "k", "zemin"): os.makedirs(os.path.join(CIK, a), exist_ok=True)
def ac(no): return Image.open(glob.glob(os.path.join(sys.argv[1], f"{no:03d}_*.png"))[0])
def yaz(im, ad, q): f = f"{CIK}/{ad}.webp"; im.save(f, quality=q, method=6, exact=False); print(f"{ad:14} {im.size} {os.path.getsize(f) // 1024} KB", flush=True)
olcu = []
for i, no in enumerate(SIRA):
    im = ac(no).convert("RGBA"); A = np.asarray(im)[..., 3].astype(float); m = A > 128
    x = np.where(m.any(0))[0]; x0, x1 = int(x[0]), int(x[-1]); kal = m.sum(0).astype(float); duz = np.convolve(kal, np.ones(41) / 41, "same")
    orta = np.median(duz[600:1300]); my = int(round(np.average(np.arange(A.shape[0]), weights=m[:, 700:1200].sum(1))))
    kuy = next(k for k in range(x0, 900) if duz[k] >= orta * .97); bas = next((k for k in range(1380, 1800) if duz[k] >= orta * 1.09), 1610) - 26
    burun = next(k for k in range(1700, x1) if kal[k] < 21)
    Y = 100; a = np.asarray(im).copy(); a[..., 3] = np.where(a[..., 3] < 90, a[..., 3] * .0, a[..., 3])      # kaynaktaki soluk hâle kenarda kir gibi durur
    p = Image.fromarray(a).crop((x0 - 6, my - Y, x1 + 7, my + Y)); W = p.width; yaz(p, f"y/{i}", 86)
    olcu.append([W, round(orta, 1), kuy - x0 + 6, bas - x0 + 6, burun - x0 + 6])
    k = p.resize((round(W * .36), 72), Image.LANCZOS); yaz(k, f"k/{i}", 82)
json.dump(olcu, open(os.path.join(KOK, "tasarim", "oyun", "yilan-olcu.json"), "w")); print(json.dumps(olcu))
for ad, no in ZEMIN.items(): yaz(ac(no).convert("RGB").resize((1024, 1024), Image.LANCZOS), "zemin/" + ad, 74)
at = Image.new("RGBA", (1024, 1024)); im = ac(77).convert("RGBA"); W, H = im.size
def koy(p, i, n=248):
    p = p.crop(p.getchannel("A").point(lambda v: 255 if v > 110 else 0).getbbox()); s = n / max(p.size); p = p.resize((round(p.width * s), round(p.height * s)), Image.LANCZOS)
    at.alpha_composite(p, (i % 4 * 256 + (256 - p.width) // 2, i // 4 * 256 + (256 - p.height) // 2))
def net(p): p.putalpha(p.getchannel("A").point(lambda v: max(0, min(255, round((v - 110) * 255 / 130))))); return p
for i in range(6): c, r = i % 3, i // 3; koy(net(im.crop((c * W // 3, r * H // 2, (c + 1) * W // 3, (r + 1) * H // 2))), i)
koy(net(ac(76).convert("RGBA")), 6)
for i, ad in enumerate(YEM):
    t = Image.open(os.path.join(KOK, "gorseller", "temsili", ad + ".webp")).convert("RGB"); n = t.width; b = np.asarray(t).astype(int)
    d = (255 - b).max(2) > 26; ust = np.where(d[: n // 2].sum(1) > n * .1)[0][0]; sol = np.where(d[int(n * .4):int(n * .6)].sum(0) > n * .04)[0]
    ms = Image.new("L", (n * 2, n * 2)); x0, x1 = sol[0] * 2 + 6, sol[-1] * 2 - 6; y0 = ust * 2 + 6; y1 = y0 + (x1 - x0) * .925
    ImageDraw.Draw(ms).ellipse((x0, y0, x1, y1), fill=255); t.putalpha(ms.resize((n, n), Image.LANCZOS)); koy(t, 7 + i, 240)
# kesimden kalan birkaç piksellik kırıntılar silinir: her gözde en büyük parça ve ona yakın olanlar kalır
def kirinti(a, goz=256):
    for gy in range(0, a.shape[0], goz):
        for gx in range(0, a.shape[1], goz):
            k = a[gy:gy + goz, gx:gx + goz]; acik = k[..., 3] > 0; gor = np.zeros(acik.shape, bool); P = []
            for y, x in zip(*np.nonzero(acik)):
                if gor[y, x]: continue
                q = [(y, x)]; gor[y, x] = True; p = []
                while q:
                    i, j = q.pop(); p.append((i, j))
                    for u, v in ((i + 1, j), (i - 1, j), (i, j + 1), (i, j - 1)):
                        if 0 <= u < goz and 0 <= v < goz and acik[u, v] and not gor[u, v]: gor[u, v] = True; q.append((u, v))
                P.append(p)
            m = max(map(len, P), default=0)
            for p in P:
                if len(p) < m * .02: k[tuple(zip(*p))] = 0
    return a
at = Image.fromarray(kirinti(np.array(at.convert("RGBA"))), "RGBA")
at.crop((512, 256, 768, 512)).resize((96, 96), Image.LANCZOS).save(os.path.join(KOK, "gorseller", "oyun", "yilan", "elmas.webp"), "WEBP", quality=90)  # mağaza ve sayaçtaki elmas
yaz(at, "parca", 88); at.convert("RGBA").save(os.path.join(sys.argv[2], "parca.png")) if len(sys.argv) > 2 else None
