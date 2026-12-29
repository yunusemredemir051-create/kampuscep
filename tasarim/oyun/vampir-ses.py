"""Vampir Köylü'nün müzik ve doğa sesleri: tasarim/oyun/vampir-ses/*.mp3 (ElevenLabs, 28 Aralık 2026, her biri bir kez üretildi) -> oyunlar/vampir-koylu/ses/*.ses (8 baytlık işaret + mp3)
Ses üretmez, kredi harcamaz. Döngünün iki ucunu ölçüye göre eşler, birleşme yerini yumuşatır, düzeyleri eşitler; sonunda ses.js'deki DONGU satırını yazar.
Kullanım (depo kökünde): python tasarim/oyun/vampir-ses.py [ad]   Gerekenler: ffmpeg, numpy. Dosya değişince ses.js'deki V artırılır."""
import os, re, subprocess, sys
import numpy as np
K, C, SR = "tasarim/oyun/vampir-ses/", "oyunlar/vampir-koylu/ses/", 44100
PAY = .12  # döngü noktasının iki yanında aynı kalan pay (mp3 kaymasına karşı)
# ad: (düzey LUFS, bit, başı kırp, sonu kırp, döngü başı aralığı, döngü sonu aralığı, geçiş süresi)
SES = {
    "gece": (-20, 128, 1.1, 0, (6, 26), (92, 108), 1.6), "sabah": (-20, 128, 0, 0, (3, 24), (74, 89), .5), "oylama": (-18, 128, 9.95, 0, (29, 35.7), (42, 45.7), .12, 2.5),
    "ruzgar": (-32, 96, 0, 0, (2, 4), (27, 29.5), 1.5), "kuslar": (-32, 96, 0, 0, (2, 4), (27, 29.5), 1.5),
    "koy-kazandi": (-16, 128, 0, 0, None, None, 0), "vampir-kazandi": (-16, 128, 0, 0, None, None, 0), "baykus": (-22, 96, .9, 3.3, None, None, 0), "kurt": (-22, 96, 0, 4.6, None, None, 0),
}

def oku(y): return np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", y, "-ar", str(SR), "-ac", "2", "-f", "f32le", "-"], capture_output=True, check=True).stdout, "<f4").reshape(-1, 2).astype("f8")

def esle(x, a, b, olcu=0):
    """x içinde, çevresi birbirine en çok benzeyen (başı a, sonu b aralığında) iki anı bulur."""
    H, N = 512, 4096; m = x.mean(1); n = (len(m) - N) // H; w = np.hanning(N)
    S = np.abs(np.fft.rfft(np.stack([m[i * H:i * H + N] * w for i in range(n)]))); f = np.fft.rfftfreq(N, 1 / SR)
    k = np.geomspace(50, 9000, 73); B = np.stack([np.log(S[:, (f >= k[i]) & (f < max(k[i + 1], k[i] + 12))].sum(1) + 1e-2) for i in range(72)], 1); B -= B.mean(0)
    B = np.hstack([B, 1.5 * np.maximum(np.diff(B, axis=0, prepend=B[:1]), 0)]); B /= np.linalg.norm(B, axis=1, keepdims=True) + 1e-9
    g = int(1.6 * SR / H); fr = lambda s: int(s * SR / H); ia, ib = np.arange(max(g, fr(a[0])), fr(a[1])), np.arange(fr(b[0]), min(n - g, fr(b[1])))
    D = B[ia[0] - g:ia[-1] + g + 1] @ B[ib[0] - g:ib[-1] + g + 1].T; T = sum(D[j:j + len(ia), j:j + len(ib)] for j in range(2 * g + 1)) / (2 * g + 1)
    if olcu: U = (ib[None] - ia[:, None]) * H / SR; T = np.where((U > 9.5) & (abs(U / olcu - np.round(U / olcu)) * olcu < .02), T, -1)     # tam ölçü sayısı, en az 9,5 sn
    i, j = np.unravel_index(T.argmax(), T.shape); s, e = ia[i] * H, ib[j] * H
    w = int(.35 * SR); p = m[s - w:s + w]; q = m[e - w - 700:e + w + 700]; L = 2 ** 18; c = np.fft.irfft(np.fft.rfft(q, L) * np.conj(np.fft.rfft(p, L)), L)[:1401]   # dalga dalgaya otursun
    return s, e + int(c.argmax()) - 700, float(T.max()), float(np.median(T[T > -1]))

def lufs(x):
    r = subprocess.run(["ffmpeg", "-hide_banner", "-nostats", "-f", "f32le", "-ar", str(SR), "-ac", "2", "-i", "-", "-af", "ebur128=framelog=quiet", "-f", "null", "-"], input=x.astype("<f4").tobytes(), capture_output=True).stderr.decode("utf8", "replace")
    return float(re.findall(r"I:\s+(-?[\d.]+) LUFS", r)[-1])

def hazirla(K, C, ad, hedef, bit, bas, son, a, b, F, *olcu, x=None):
    """Bir sesi işler, C klasörüne .ses olarak yazar; döngüsü varsa [başı, sonu] döner."""
    dongu = None
    x = oku(K + ad + ".mp3") if x is None else x; x = x[int(bas * SR):int(son * SR) if son else None].copy()
    if a:
        s, e, puan, orta = esle(x, a, b, *olcu); p, f = int(PAY * SR), int(F * SR); s0, e0 = s - p - f, e - p - f
        t = np.linspace(0, 1, f)[:, None]; u, v = x[e0:e0 + f], x[s0:s0 + f]; r = max(0, float((u * v).sum() / np.sqrt((u ** 2).sum() * (v ** 2).sum() + 1e-12)))
        g, h = np.cos(t * np.pi / 2), np.sin(t * np.pi / 2); nm = np.sqrt(g * g + h * h + 2 * r * g * h)     # benzer sesler toplanınca yükselmesin
        x = np.vstack([x[:e0], (u * g + v * h) / nm, x[s - p:s + p]]); dongu = [round(s / SR, 5), round(e / SR, 5)]
        print(f"{ad}: döngü {s/SR:.2f}–{e/SR:.2f} sn, benzerlik {puan:.2f} (ortalama {orta:.2f}), dalga uyumu {r:.2f}")
    else: n = int(.35 * SR); x[-n:] *= np.linspace(1, 0, n)[:, None]; x[:400] *= np.linspace(0, 1, 400)[:, None]
    x *= 10 ** ((hedef - lufs(x)) / 20); tp = abs(x).max(); T = .8
    if tp > T: y = abs(x); x = np.where(y > .6, np.sign(x) * (.6 + (T - .6) * np.tanh((y - .6) / (T - .6))), x)     # yalnızca tepeler yumuşatılır; iki uçta aynı işlem
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "2", "-i", "-", "-map_metadata", "-1", "-b:a", f"{bit}k", "-f", "mp3", C + ad + ".ses"], input=x.astype("<f4").tobytes(), check=True)
    b = open(C + ad + ".ses", "rb").read(); open(C + ad + ".ses", "wb").write(b"KCSES1\0\0" + b)     # indirme yöneticileri mp3 sanıp yakalamasın; ses.js bu 8 baytı atlar
    print(f"  {ad}: {len(x)/SR:.1f} sn, {os.path.getsize(C+ad+'.ses')//1024} KB, tepe {tp:.2f}, yumuşatılan {100*np.mean(abs(x)>.6):.2f}%")
    return dongu

def satir(js, ad, dongu):
    """Bulunan döngü noktalarını sayfanın kodundaki tek satıra yazar."""
    s = "  var " + ad + " = {" + ", ".join(f'"{k}": [{v[0]}, {v[1]}]' if not k.isidentifier() or k[0].isdigit() else f"{k}: [{v[0]}, {v[1]}]" for k, v in dongu.items()) + "};"
    y = open(js, encoding="utf8", newline="").read(); y2, n = re.subn(r"  var " + ad + r" = \{.*?\};", lambda m: s, y)
    if n: open(js, "w", encoding="utf8", newline="").write(y2)
    print(s, f"({js} içine yazıldı)" if n else f"({js} içinde {ad} satırı yok!)")

if __name__ == "__main__":
    dongu = {}
    for ad, v in SES.items():
        if len(sys.argv) > 1 and ad not in sys.argv[1:]: continue
        d = hazirla(K, C, ad, *v)
        if d: dongu[ad] = d
    if len(sys.argv) > 1: print(dongu)      # tek dosya denemesi: ses.js elle yazılır
    else: satir("oyunlar/vampir-koylu/ses.js", "DONGU", dongu)
