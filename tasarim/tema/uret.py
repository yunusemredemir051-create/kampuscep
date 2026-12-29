"""Tema sahneleri: her temanın karşılama kartında ve sayfa arkasında duran görseller (numpy ile çizilir, dış görsel yok).
   Çalıştırma (depo kökünde):  python tasarim/tema/uret.py [tema-id …]      gerekenler: numpy, pillow
   Çıktı: gorseller/tema/sahne/<id>.webp (kart)  ve  <id>-k.webp / <id>-a.webp (sayfa arkası, koyu / açık)
   Takım temaları: takımın renklerinde kumaş. Klasik dışındaki dört tema: kendi sahnesi."""
import sys, os
import numpy as np
from PIL import Image, ImageDraw

CIKTI = "gorseller/tema/sahne"
def renk(h): h = h.lstrip("#"); return (np.array([int(h[i:i+2], 16) for i in (0, 2, 4)]) / 255.0) ** 2.2
def yum(a, b, x): t = np.clip((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t)
def bulanik(a, r):
    """hızlı yaklaşık Gauss (üç kutu geçişi)"""
    r = max(1, int(r)); k = 2 * r + 1
    for eks in (0, 1):
        for _ in range(3):
            p = np.pad(a, [(r + 1, r) if e == eks else (0, 0) for e in range(a.ndim)], mode="edge"); c = np.cumsum(p, axis=eks, dtype=np.float64)
            a = ((c[k:] - c[:-k]) if eks == 0 else (c[:, k:] - c[:, :-k])) / k
    return a
def gurultu(rs, H, W, olcek, kat=4):
    """yumuşak değer gürültüsü, -1..1"""
    top, g, t = np.zeros((H, W)), 1.0, 0
    for _ in range(kat):
        gh, gw = int(H / olcek) + 4, int(W / olcek) + 4; z = rs.uniform(-1, 1, (gh, gw))
        y, x = np.arange(H) / olcek, np.arange(W) / olcek; yi, xi = y.astype(int), x.astype(int); fy, fx = y - yi, x - xi
        fy = (fy ** 3 * (fy * (fy * 6 - 15) + 10))[:, None]; fx = (fx ** 3 * (fx * (fx * 6 - 15) + 10))[None]
        a, b, c, d = z[np.ix_(yi, xi)], z[np.ix_(yi, xi + 1)], z[np.ix_(yi + 1, xi)], z[np.ix_(yi + 1, xi + 1)]
        top += g * ((a * (1 - fx) + b * fx) * (1 - fy) + (c * (1 - fx) + d * fx) * fy); t += g; g *= .5; olcek = max(2, olcek / 2)
    return top / t
def kaydet(I, ad, kalite):
    I = np.clip(I, 0, None); I = I / (1 + .18 * I)                       # parlak yerler yumuşak kapanır
    I = np.clip(I * 1.18, 0, 1) ** (1 / 2.2); I = I + (np.random.default_rng(3).random(I.shape[:2])[..., None] - .5) / 170
    sol = np.median(I[:, :40].reshape(-1, 3), axis=0); g = yum(.30, .02, np.arange(I.shape[1]) / I.shape[1])[None, :, None]; I = I * (1 - g) + sol * g      # sol kenar tek renk: geniş kartta kartın zeminiyle birleşir
    print("sol", ad, "#%02x%02x%02x" % tuple(int(round(c * 255)) for c in sol)); os.makedirs(CIKTI, exist_ok=True); im = Image.fromarray((np.clip(I, 0, 1) * 255).astype("uint8")); im.save(f"{CIKTI}/{ad}.webp", quality=kalite, method=6); return im

def nokta(rs, u, v, ou, ov):
    """yumuşak gürültü, istenen koordinatlarda; ou ve ov iki yöndeki ölçek (kıvrım boyunca uzun, enine kısa)"""
    z = rs.uniform(-1, 1, (64, 64)); a, b = u / ou + 31, v / ov + 31; ai, bi = np.floor(a).astype(int), np.floor(b).astype(int); fa, fb = a - ai, b - bi
    k = lambda f: f ** 3 * (f * (f * 6 - 15) + 10); fa, fb = k(fa), k(fb); g = lambda i, j: z[np.mod(i, 64), np.mod(j, 64)]
    return (g(ai, bi) * (1 - fa) + g(ai + 1, bi) * fa) * (1 - fb) + (g(ai, bi + 1) * (1 - fa) + g(ai + 1, bi + 1) * fa) * fb

def kumas(W, H, k, tohum, olcek=1.0, odak=(.70, .45)):
    """Işıklı saten. k: { aci, sik (kıvrım eni), dug (salınım), renkler: [[sınır, renk]…] (kumaş boyunca sırayla), parla }"""
    rs = np.random.default_rng(tohum); s = H / 560 * olcek
    y, x = np.mgrid[0:H, 0:W].astype(float); a = np.deg2rad(k["aci"]); cx, cy = (x - W * odak[0]) / s, (y - H * odak[1]) / s
    v = cx * np.cos(a) + cy * np.sin(a); u = -cx * np.sin(a) + cy * np.cos(a); d = k.get("dug", 1); f = k["sik"]
    v1 = v + d * (46 * np.sin(u / 235 + tohum) + 58 * nokta(rs, u, v, 420, 380))
    f1, f2, f3 = (nokta(rs, u, v1, 640, 210), nokta(rs, u, v1, 460, 150), nokta(rs, u, v1, 380, 120)); g1 = .72 + .5 * nokta(rs, u, v1, 520, 260)
    h = f * (.46 * g1 * np.sin(v1 / f * 1.9 + 2.6 * f1) + .22 * np.sin(v1 / f * 3.7 + 3.2 * f2 + 1) * (.6 + .6 * f3) + .085 * np.sin(v1 / f * 7.6 + 4 * f3) * np.clip(.4 + f1, 0, 1))
    h = bulanik(h, 3.2 * s); gy, gx = np.gradient(h * s); e = 1.25
    N = np.dstack([-gx * e, -gy * e, np.ones_like(h)]); N /= np.linalg.norm(N, axis=2, keepdims=True); bir = lambda q: np.array(q) / np.linalg.norm(q)
    L, L2, V = bir([-.62, -.5, .62]), bir([.85, .15, .4]), np.array([0, 0, 1.]); dif, dif2 = np.clip(N @ L, 0, 1), np.clip(N @ L2, 0, 1); sp = np.clip(N @ bir(L + V), 0, 1)
    ao = np.clip(1 + (h - bulanik(h, 30 * s)) / (f * .8), .3, 1.2); kn = k["renkler"]; t = v1 + h * .42; C = np.zeros((H, W, 3)); C[:] = renk(kn[0][1])
    for i in range(1, len(kn)): m = yum(kn[i - 1][0] - 1.2, kn[i - 1][0] + 1.2, t)[..., None]; C = C * (1 - m) + renk(kn[i][1]) * m
    if k.get("ay"):                                                     # Türk teması: kumaşa ton farkıyla işlenmiş ay yıldız
        # ölçüler bayrak kanunundaki orana göre: dış daire G/4, iç daire G/5 (G/16 kaymış), yıldız dairesi G/8
        G = 316 * s; ax, ay = x - W * .755 + gx * 8, y - H * .27 + gy * 8; r = G / 4; m = yum(1.2, -1.2, np.hypot(ax, ay) - r) * yum(-1.2, 1.2, np.hypot(ax - G / 16, ay) - G / 5)
        w = np.pi + np.arange(10) * np.pi / 5; R = np.where(np.arange(10) % 2 == 0, 1, .381966) * G / 8 * 8; im = Image.new("L", (int(G * 2) + 40,) * 2, 0); o = im.size[0] / 2
        ImageDraw.Draw(im).polygon([(o + q * np.cos(z), o + q * np.sin(z)) for q, z in zip(R, w)], fill=255); yil = np.asarray(im) / 255.0; mer = G / 16 - G / 5 + G / 3 + G / 8
        iy, ix = np.clip(((ay * 8) + o).astype(int), 0, im.size[1] - 1), np.clip((((ax - mer) * 8) + o).astype(int), 0, im.size[0] - 1); m = np.maximum(m, bulanik(yil[iy, ix], 1)); C = C + (renk("#ffffff") - C) * (m * .86)[..., None]
    p = k.get("parla", 1); lum = C.mean(axis=2, keepdims=True)
    I = C * (.05 + 1.35 * dif[..., None] ** 1.7 + .22 * dif2[..., None] ** 2) * ao[..., None] ** 1.4 + (C * .95 + .035 + .03 * lum) * p * (.42 * sp[..., None] ** 9 + .38 * sp[..., None] ** 40)
    return I, x / W, y / H

def isikla(I, X, Y, taban, sag=(.80, .22), guc=1.0):
    """Sağ üstten gelen sıcak sahne ışığı; sol taraf (yazının durduğu yer) temanın koyusuna iner."""
    r = np.hypot((X - sag[0]) * 1.25, (Y - sag[1])); I = I * (.34 + 1.05 * guc * np.exp(-(r / .62) ** 2))[..., None]
    m = (.93 * (1 - yum(.20, .68, X + .10 * (Y - .5))))[..., None]; I = I * (1 - m) + renk(taban) * m
    q = (.94 * yum(.90, .62, X) * yum(.80, .34, Y))[..., None]; return I * (1 - q) + renk(taban) * q      # karşılama yazısının arkası: parlak yer kalmaz (en az 4,5 karşıtlık)

SON = 9e9
TAKIM = {   # taban: yazının arkasındaki koyu renk · renkler: kumaş boyunca renk ve bittiği yer
    "gs":       dict(taban="#4a0418", aci=22, sik=92, renkler=[[60, "#a30b30"], [230, "#fdb912"], [SON, "#a30b30"]], tohum=11),
    "fb":       dict(taban="#081a48", aci=6, sik=84, renkler=[[-40, "#12388f"], [70, "#ffd900"], [190, "#12388f"], [300, "#ffd900"], [SON, "#12388f"]], tohum=5),
    "bjk":      dict(taban="#0a0a0b", aci=-12, sik=98, renkler=[[20, "#1b1c20"], [165, "#f1f1f3"], [SON, "#1b1c20"]], tohum=23, parla=1.5),
    "ts":       dict(taban="#3a0618", aci=30, sik=88, renkler=[[-30, "#7d0f35"], [95, "#2a9fe0"], [230, "#7d0f35"], [SON, "#2a9fe0"]], tohum=31),
    "amed":     dict(taban="#062a13", aci=-24, sik=104, renkler=[[20, "#0c7d38"], [88, "#f4f4ee"], [SON, "#cf1c28"]], tohum=43),
    "erzincan": dict(taban="#0d0707", aci=48, sik=82, renkler=[[0, "#1a1312"], [150, "#b90d16"], [SON, "#1a1312"]], tohum=58, parla=.9),
    "elazig":   dict(taban="#3b0813", aci=34, sik=96, renkler=[[70, "#861a30"], [170, "#f6efec"], [SON, "#861a30"]], tohum=61),
    "antep":    dict(taban="#4a0009", aci=-34, sik=80, renkler=[[60, "#d8061d"], [SON, "#1b191b"]], tohum=72, parla=1.2),
    "bursa":    dict(taban="#043018", aci=10, sik=112, renkler=[[84, "#0c8641"], [205, "#f3f7f2"], [SON, "#0c8641"]], dug=1.3, tohum=84),
    "malatya":  dict(taban="#171203", aci=-20, sik=90, renkler=[[-20, "#1c1810"], [160, "#f5c000"], [SON, "#1c1810"]], tohum=95, parla=1.2),
    "erzurum":  dict(taban="#0a2263", aci=44, sik=116, renkler=[[40, "#1c50d4"], [SON, "#f2f6fd"]], dug=1.3, tohum=103),
    "urfa":     dict(taban="#12380f", aci=26, sik=94, renkler=[[10, "#1e8a35"], [170, "#f6d000"], [SON, "#1e8a35"]], tohum=117),
    "aydin":    dict(taban="#120d05", aci=-30, sik=78, renkler=[[-10, "#1a1612"], [60, "#dda11c"], [190, "#efe9df"], [SON, "#1a1612"]], tohum=126, parla=1.2),
    "afyon":    dict(taban="#25084a", aci=14, sik=100, renkler=[[70, "#6424ab"], [SON, "#f5f1fa"]], tohum=139),
}
TAKIM["turk"] = dict(taban="#7d060e", aci=18, sik=104, renkler=[[SON, "#d80f1c"]], tohum=7, ay=1)

def takim(ad):
    k = TAKIM[ad]; I, X, Y = kumas(960, 600, k, k["tohum"]); return kaydet(isikla(I, X, Y, k["taban"]), ad, 80)

def izgara(W, H): y, x = np.mgrid[0:H, 0:W].astype(float); return x / W, y / H
def gecis(t, d):
    """dikey renk geçişi: d = [[konum, renk]…]"""
    C = np.zeros(t.shape + (3,)); C[:] = renk(d[0][1])
    for (a, _), (b, r) in zip(d, d[1:]): m = yum(a, b, t)[..., None]; C = C * (1 - m) + renk(r) * m
    return C
def sirt(rs, X, taban, boy, ou): return taban - boy * (.55 * nokta(rs, X * 1000, X * 0, ou, 9) + .3 * nokta(rs, X * 1000, X * 0 + 3, ou * .42, 9) + .12 * nokta(rs, X * 1000, X * 0 + 7, ou * .13, 9) + .04 * nokta(rs, X * 1000, X * 0 + 12, ou * .05, 9))

def gunbatimi(W=960, H=600):
    rs = np.random.default_rng(14); X, Y = izgara(W, H); gx, gy = .74, .50; r = np.hypot((X - gx) * 1.6, Y - gy)
    I = gecis(Y, [[0, "#2c1348"], [.26, "#8d2a62"], [.46, "#ee6a4a"], [.62, "#ffc070"]]); I += np.exp(-(r / .30) ** 2)[..., None] * renk("#ffb46a") * .9 + np.exp(-(r / .075) ** 2)[..., None] * renk("#fff0c8") * 2.4
    b = nokta(rs, X * 1000, Y * 1000, 330, 34) + .5 * nokta(rs, X * 1000, Y * 1000, 150, 15); I += (yum(.25, 1, b) * yum(.56, .2, Y) * yum(0, .12, Y))[..., None] * (renk("#ff9a7c") * .55)
    for i in range(6):
        q = i / 5; yy = sirt(rs, X + i * 3, .55 + .07 * i, .13 + .02 * i, 420 - 40 * i); m = yum(-.0016, .0016, Y - yy)[..., None]; pus = np.exp(-np.clip(Y - yy, 0, 1) / .10)[..., None]
        C = renk("#f0805a") * (1 - q) ** 1.6 + renk("#2a0d33") * q ** .7; C = C * (.62 + .55 * pus * (1 - .6 * q)) + renk("#ff9a5c") * (.30 * pus[..., 0] * np.exp(-((X - gx) / .28) ** 2) * (1 - q))[..., None]; I = I * (1 - m) + C * m
    return isikla(I * 1.15, X, Y, "#3c1147", (.74, .45), 1.05)

def okyanus(W=960, H=600):
    rs = np.random.default_rng(8); X, Y = izgara(W, H); I = gecis(Y, [[-.1, "#5fe3ee"], [.25, "#1291b8"], [.62, "#0a4a78"], [1.05, "#05203f"]])
    ax, ay = X - .80, Y + .45; w = np.arctan2(ax, ay) * 1000; isn = .5 + .5 * nokta(rs, w, Y * 0, 34, 9); isn = isn * (.55 + .45 * nokta(rs, w, Y * 0 + 3, 13, 9)) ; I += (np.clip(isn, 0, 1) ** 1.6 * np.exp(-Y / .5) * np.exp(-((X - .74) / .34) ** 2))[..., None] * renk("#a5fbf4") * 1.25
    z = 1 / (Y + .16); u, v = (X - .7) * z * 420, z * 260; k = np.zeros_like(X)
    for o, g in ((90, 1), (46, .7)): n = nokta(rs, u + 40 * nokta(rs, u, v, 120, 120), v, o, o); k += g * np.clip(1 - np.abs(n) * 5.5, 0, 1) ** 2.4
    I += (k * yum(.36, 0, Y))[..., None] * renk("#d8fffb") * .75
    for _ in range(70):
        px, py, pr = rs.uniform(.42, 1), rs.uniform(.12, 1), rs.uniform(.0012, .0055); q = np.hypot((X - px) * 1.6, Y - py) / pr; I += (np.exp(-q ** 2 / 3) * rs.uniform(.12, .6))[..., None] * renk("#c8fff8")
    return isikla(I, X, Y, "#052a49", (.76, .15), 1.0)

def lavanta(W=960, H=600):
    rs = np.random.default_rng(21); X, Y = izgara(W, H); uf = .47; I = gecis(Y, [[0, "#4a3596"], [.24, "#9a7be0"], [.42, "#f3b6d6"], [.5, "#ffdcc4"]]); r = np.hypot((X - .78) * 1.6, Y - .40)
    I += np.exp(-(r / .24) ** 2)[..., None] * renk("#ffc6a8") * .8 + np.exp(-(r / .045) ** 2)[..., None] * renk("#fff6e6") * 2
    for i, c in enumerate(("#a98ad8", "#7a5cba", "#523a92")): m = yum(-.0016, .0016, Y - sirt(rs, X + i * 2, uf - .035 + .02 * i, .075, 380))[..., None]; I = I * (1 - m) + renk(c) * 1.05 * m
    d = np.clip(Y - uf, 1e-3, 1); z = .10 / d; u = (X - .70) * z * 10; n = nokta(rs, u * 260, z * 900, 26, 20) + .6 * nokta(rs, u * 260, z * 900, 9, 7); sr = .5 + .5 * np.cos(2 * np.pi * (u * 1.25 + .05 * n)); sik = np.clip(d * 16, 0, 1)
    C = renk("#33215f") * (1 - sr[..., None]) + (renk("#8d63dc") * (.75 + .5 * n[..., None])) * sr[..., None]; ben = np.clip(nokta(rs, u * 900, z * 3200, 9, 9) - .35, 0, 1) * sr * 2.2; C += ben[..., None] * renk("#e3c2ff") + (np.clip(sr - .55, 0, 1) * np.exp(-((X - .76) / .2) ** 2) * np.exp(-d / .22))[..., None] * renk("#ffc0b0") * 1.3
    C = C * sik[..., None] + renk("#8f6fd0") * (1 - sik[..., None]); m = yum(-.002, .002, Y - uf)[..., None]; I = I * (1 - m) + C * m
    return isikla(I * 1.1, X, Y, "#3a2574", (.76, .4), 1.05)

def zumrut(W=960, H=600):
    """kış gecesi: karlı dağların üstünde yeşil kuzey ışığı"""
    rs = np.random.default_rng(36); X, Y = izgara(W, H); I = gecis(Y, [[0, "#01120f"], [.45, "#043a30"], [.72, "#0c6b56"]])
    for _ in range(170):
        q = np.hypot((X - rs.uniform(.3, 1)) * 1.6, Y - rs.uniform(0, .6)) / rs.uniform(.0009, .0022); I += (np.exp(-q ** 2) * rs.uniform(.15, .9))[..., None] * renk("#dcfff4")
    for i, (yo, g, c) in enumerate(((.50, .8, "#12c48f"), (.40, 1.25, "#3dffb4"), (.56, .6, "#1fd0c0"))):
        alt = yo + .10 * np.sin(X * 7.2 + i * 2.1) + .07 * nokta(rs, X * 1000, X * 0 + i, 170, 9); d = alt - Y; tel = .62 + .38 * nokta(rs, X * 1000 + 60 * d, X * 0 + 5 * i, 15, 9) + .3 * nokta(rs, X * 1000 + 60 * d, X * 0 + 5 * i, 60, 9)
        I += (g * np.clip(tel, 0, 2) * yum(-.012, .03, d) * np.exp(-np.clip(d, 0, 1) / .17) * yum(.30, .62, X))[..., None] * renk(c)
    for i in range(4):
        q = i / 3; yy = sirt(rs, X + i * 3, .72 + .07 * i, .19 - .02 * i, 330 - 30 * i); m = yum(-.0018, .0018, Y - yy)[..., None]; d = np.clip(Y - yy, 0, 1)
        C = renk("#0d5e4e") * (1 - q) + renk("#021a15") * q + (np.exp(-d / .05) * (.8 - .5 * q) * (.4 + .6 * yum(.4, .8, X)))[..., None] * renk("#4fe0b4") * .55; I = I * (1 - m) + C * m
    return isikla(I * 1.1, X, Y, "#03251e", (.76, .38), 1.1)

SAHNE = {"gunbatimi": gunbatimi, "okyanus": okyanus, "lavanta": lavanta, "zumrut": zumrut}

def arka(ad, W=300, H=650):
    """Sayfa arkası: rengi yok, yalnızca kumaşın ışığı ve gölgesi (beyaz / siyah saydamlık); rengi tema.js'teki zemin verir."""
    k = dict(TAKIM.get(ad) or dict(aci={"gunbatimi": 78, "okyanus": 62, "lavanta": -50, "zumrut": 36}[ad], sik=100, tohum=len(ad) * 7)); k["renkler"] = [[SON, "#8a8a8a"]]; k["parla"] = 1; k["sik"] = k["sik"] * 1.25
    I, X, Y = kumas(W, H, k, k["tohum"] + 1, .72, (.5, .3)); g = np.clip(I.mean(axis=2), 0, 1) ** (1 / 2.2); g = bulanik(g, 2); g = (g - np.median(g)) / max(1e-6, np.percentile(g, 98) - np.median(g)); sol = .30 + .70 * yum(.95, .05, Y)
    for son, isi, gol in (("k", .17, .34), ("a", .62, .055)):
        a = np.where(g > 0, np.clip(g, 0, 1) * isi, np.clip(-g * 1.2, 0, 1) * gol) * sol; a = np.clip(a * 255, 0, 255)
        r = np.where(g > 0, 255, 0); Image.fromarray(np.dstack([r, r, r, a]).astype("uint8"), "RGBA").save(f"{CIKTI}/{ad}-{son}.webp", quality=50, alpha_quality=45, method=6)

if __name__ == "__main__":
    for ad in (sys.argv[1:] or [*TAKIM, *SAHNE]):
        if ad in SAHNE: kaydet(SAHNE[ad](), ad, 80)
        else: takim(ad)
        arka(ad); print(ad, *[f"{os.path.getsize(f'{CIKTI}/{ad}{e}.webp') / 1024:.0f}" for e in ("", "-k", "-a")], "KB")
        im = Image.open(f"{CIKTI}/{ad}.webp").convert("RGB"); im.transpose(Image.Transpose.FLIP_LEFT_RIGHT).save(f"{CIKTI}/{ad}-t.webp", quality=80, method=6)   # sağdan sola diller
        if ad in TAKIM and ad != "turk": os.remove(f"{CIKTI}/{ad}-k.webp"); os.remove(f"{CIKTI}/{ad}-a.webp"); print("  sayfa arkası ve düğme için sehir.py çalıştırılmalı"); continue   # takımlarda bu üçü sehir.py'den gelir
        im.crop((300, 0, 960, 330)).resize((240, 120), Image.LANCZOS).save(f"{CIKTI}/{ad}-s.webp", quality=78, method=6)                                       # tema seçme düğmesi
