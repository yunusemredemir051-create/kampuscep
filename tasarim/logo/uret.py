"""KampüsCepte logosunun bütün boyutlarını tek usta dosyadan üretir.

Usta: tasarim/logo/amblem.png  (saydam zeminde 3 boyutlu amblem; kaynağı tasarim/logo/sahne.py, Blender ile)
Çalıştırma (depo kökünde):  python3 tasarim/logo/uret.py     (gerekenler: opencv-python-headless, numpy)

Kural: arka plan her zaman kenardan kenara dolu çizilir; amblem dairenin güvenli alanında kalır.
Böylece telefon ikonu daire, damla ya da yuvarlak kare kestiğinde kenarda siyah/beyaz boşluk çıkmaz.
"""
import base64
import glob
import cv2
import numpy as np

USTA = cv2.imread("tasarim/logo/amblem.png", -1).astype(np.float32)
N = 2048


def zemin(n):
    t = (np.arange(n) + .5) / n
    X, Y = np.meshgrid(t, t)
    k = ((X + Y) / 2)[..., None]
    a, b, c = (np.array(v, np.float32) for v in ((49, 102, 255), (100, 88, 252), (154, 84, 252)))
    r = np.where(k < .5, a + (b - a) * k * 2, b + (c - b) * (k * 2 - 1))
    isik = np.exp(-((X - .28) ** 2 + (Y - .16) ** 2) / .16)[..., None]
    r = r + (255 - r) * isik * .16
    r = r + np.random.default_rng(1).uniform(-.5, .5, r.shape)      # renk basamağı oluşmasın
    return np.clip(r[..., ::-1], 0, 255).astype(np.float32)


def boyutla(a, n):
    return cv2.resize(a, (n, n), interpolation=cv2.INTER_AREA if n < a.shape[0] else cv2.INTER_CUBIC)


def katman(oran, n=N):
    """Amblemi n×n saydam tuvale, tuvalin `oran` katı büyüklükte ortalar (ön çarpımlı BGRA)."""
    m = int(round(n * oran))
    u = USTA.copy()
    u[..., :3] *= u[..., 3:] / 255
    u = boyutla(u, m)
    o = np.zeros((n, n, 4), np.float32)
    d, s = max(0, (n - m) // 2), max(0, (m - n) // 2)
    w = min(n, m)
    o[d:d + w, d:d + w] = u[s:s + w, s:s + w]
    return o


ZEMIN = zemin(N)


def kare(oran):
    k = katman(oran)
    return k[..., :3] + ZEMIN * (1 - k[..., 3:] / 255)


def maske(n, yaricap):
    s = 4
    m = np.zeros((n * s, n * s), np.uint8)
    r = int(n * s * yaricap)
    e = n * s - 1
    cv2.rectangle(m, (r, 0), (e - r, e), 255, -1)
    cv2.rectangle(m, (0, r), (e, e - r), 255, -1)
    for x in (r, e - r):
        for y in (r, e - r):
            cv2.circle(m, (x, y), r, 255, -1)
    return cv2.resize(m, (n, n), interpolation=cv2.INTER_AREA)


def yaz(yol, a):
    a = np.clip(np.round(a), 0, 255).astype(np.uint8)
    assert cv2.imwrite(yol, a, [cv2.IMWRITE_PNG_COMPRESSION, 9])


def duz(yol, a, n):
    yaz(yol, boyutla(a, n))


def kesik(a, n, yaricap):
    return np.dstack([boyutla(a, n), maske(n, yaricap)])


def saydam(oran, n):
    k = boyutla(katman(oran), n)
    al = np.maximum(k[..., 3:], 1e-3)
    return np.dstack([np.where(k[..., 3:] > .5, k[..., :3] / al * 255, 0), k[..., 3]])


TAM = kare(.93)        # kare ve yuvarlak köşeli kullanım
KUCUK = kare(1.06)     # sekme ikonu: küçük boyda okunsun diye daha büyük
MASKE = kare(.70)      # PWA "maskable": %80'lik güvenli dairenin içinde
YUVARLAK = kare(.82)   # daireye hazır kesilen ikon
UYARLI = .60           # Android uyarlanır ikon ön katmanı (108 dp tuvalde)

# --- Site ---
duz("ikonlar/logo-128.png", TAM, 128)
duz("ikonlar/apple-touch-icon.png", TAM, 180)
duz("ikonlar/play-ikon-512.png", TAM, 512)
for n in (192, 512):
    yaz(f"ikonlar/ikon-{n}.png", kesik(TAM, n, .22))
    duz(f"ikonlar/ikon-maskable-{n}.png", MASKE, n)
for n in (32, 64):
    yaz(f"ikonlar/favicon-{n}.png", kesik(KUCUK, n, .22))
duz("ikonlar/android-arka.png", ZEMIN, 432)
yaz("ikonlar/android-on.png", saydam(UYARLI, 432))
png = cv2.imencode(".png", kesik(KUCUK, 112, .22).round().clip(0, 255).astype(np.uint8), [cv2.IMWRITE_PNG_COMPRESSION, 9])[1]
b64 = base64.b64encode(png.tobytes()).decode()
open("favicon.svg", "w").write('<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 64 64">'
                               f'<image width="64" height="64" href="data:image/png;base64,{b64}"/></svg>\n')

# --- Android ---
A = "_uygulama/assets/"
duz(A + "icon-only.png", TAM, 1024)
duz(A + "icon-background.png", ZEMIN, 1024)
yaz(A + "icon-foreground.png", saydam(UYARLI, 1024))
yaz("_uygulama/www/logo.png", kesik(TAM, 192, .22))
R = "_uygulama/android/app/src/main/res/"
eski = cv2.imread("tasarim/logo/eski/android-on.png", -1).astype(np.float32)
tek = np.dstack([np.full(eski.shape[:2] + (3,), 255, np.float32),
                 eski[..., 3] * np.clip((eski[..., 1] - 110) / 60, 0, 1)])    # temalı ikon: yalnızca beyaz/turuncu parçalar
for ad, k in dict(ldpi=.75, mdpi=1, hdpi=1.5, xhdpi=2, xxhdpi=3, xxxhdpi=4).items():
    d, b, y = R + f"mipmap-{ad}/", int(48 * k), int(108 * k)
    yaz(d + "ic_launcher.png", kesik(TAM, b, .22))
    yaz(d + "ic_launcher_round.png", kesik(YUVARLAK, b, .5))
    duz(d + "ic_launcher_background.png", ZEMIN, y)
    yaz(d + "ic_launcher_foreground.png", saydam(UYARLI, y))
    yaz(d + "ic_launcher_monochrome.png", boyutla(tek, y))

# --- Açılış ekranları: ortadaki logoyu yerinde ve aynı boyda değiştirir ---
for yol in sorted(glob.glob(R + "drawable*/splash.png")) + [A + "splash.png", A + "splash-dark.png"]:
    a = cv2.imread(yol).astype(np.float32)
    fark = np.abs(a - a[0, 0]).max(2) > 12
    ys, xs = np.where(fark)
    x0, y0, n = xs.min(), ys.min(), max(xs.max() - xs.min(), ys.max() - ys.min()) + 1
    a[:] = a[0, 0]
    l = kesik(TAM, n, .22)
    al = l[..., 3:] / 255
    h, w = a[y0:y0 + n, x0:x0 + n].shape[:2]
    a[y0:y0 + n, x0:x0 + n] = (l[..., :3] * al + a[0, 0] * (1 - al))[:h, :w]
    yaz(yol, a)
print("tamam")
