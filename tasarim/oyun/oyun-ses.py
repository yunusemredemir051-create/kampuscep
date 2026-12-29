"""Yedi oyunun müziği ve kısa sesleri: tasarim/oyun/oyun-ses/*.mp3 (ElevenLabs, 28 Aralık 2026, her biri bir kez üretildi) -> oyunlar/ses/*.ses (8 baytlık işaret + mp3)
Ses üretmez, kredi harcamaz. İşlemler vampir-ses.py'dedir; bulunan döngü noktalarını oyunlar/muzik.js'deki DONGU satırına yazar.
Kullanım (depo kökünde): python tasarim/oyun/oyun-ses.py [ad]   Gerekenler: ffmpeg, numpy. Dosya değişince muzik.js'deki V artırılır."""
import importlib.util, subprocess, sys
import numpy as np
from concurrent.futures import ThreadPoolExecutor
_ = importlib.util.spec_from_file_location("vs", "tasarim/oyun/vampir-ses.py"); vs = importlib.util.module_from_spec(_); _.loader.exec_module(vs)
K, C, SR = "tasarim/oyun/oyun-ses/", "oyunlar/ses/", vs.SR
# ad: (düzey LUFS, bit, başı kırp, sonu kırp, döngü başı aralığı, döngü sonu aralığı, geçiş süresi, ölçü süresi)
MUZIK = {
    "yilan": (-18, 128, 0, 0, (2.5, 36), (94, 117), .12, 240 / 112), "2048": (-20, 128, 0, 0, (2.5, 24), (72, 88), .25, 240 / 80), "hafiza": (-20, 128, 0, 0, (2.5, 24), (70, 86), .25, 240 / 76),
    "kelime-avi": (-20, 128, .5, 0, (2, 14), (77, 85), .25, 240 / 100), "refleks": (-20, 128, 0, 0, (2.5, 24), (76, 88), .06, 240 / 128), "bilgi": (-19, 128, 0, 0, (10, 24), (70, 82), .1, 240 / 108), "sudoku": (-20.5, 128, 0, 0, (36, 50), (76, 88), .4, 240 / 64),
}
# ad: (başı, sonu sn, düzey): sesin kullanılan yeri; düzey, en gür 60 ms'nin gücüdür (dB)
KISA = {
    "yilan-ye": (.08, .4, -15), "yilan-kapi": (.12, 1.05, -17), "yilan-kapan": (.1, .5, -15), "yilan-guc": (0, 1.2, -16), "yilan-yuva": (.02, 1.1, -16), "2048-birles": (1.49, 1.62, -18), "2048-buyuk": (.01, .8, -16),
    "hafiza-cevir": (1.185, 1.33, -20), "hafiza-es": (0, 1.1, -17), "kelime-avi-bul": (.11, .8, -16), "kelime-avi-ipucu": (0, .8, -18), "refleks-isabet": (.13, .36, -15), "refleks-erken": (.065, .62, -20), "bilgi-dogru": (0, .75, -16), "bilgi-yanlis": (.055, .8, -19), "sudoku-yaz": (1.66, 1.8, -24), "sudoku-tamam": (0, 1.1, -18),
}

def muzik(ad):
    x = None
    if ad == "bilgi":                                    # ortasında (42–44,5 sn) müzik bir kez kesiliyor: iki yarı ölçüye oturan yerden birleştirilir
        x = vs.oku(K + ad + ".mp3"); s, e, p, o = vs.esle(x, (28, 41), (45, 58), 240 / 108); f = int(.1 * SR); t = np.linspace(0, 1, f)[:, None]
        print(f"bilgi: {s/SR:.2f} sn'den {e/SR:.2f} sn'ye atlandı, benzerlik {p:.2f} (ortalama {o:.2f})"); x = np.vstack([x[:s - f], x[s - f:s] * np.cos(t * np.pi / 2) + x[e - f:e] * np.sin(t * np.pi / 2), x[e:]])
        return vs.hazirla(K, C, ad, *MUZIK[ad][:5], (len(x) / SR - 16, len(x) / SR - 4), *MUZIK[ad][6:], x=x)
    return vs.hazirla(K, C, ad, *MUZIK[ad])

def kisa(ad):
    b, s, d = KISA[ad]; x = vs.oku(K + ad + ".mp3")[int(b * SR):int(s * SR)].copy(); n = int(.06 * SR); f = min(len(x) // 3, int(.12 * SR))
    x[:80] *= np.linspace(0, 1, 80)[:, None]; x[-f:] *= np.linspace(1, 0, f)[:, None] ** 1.5; g = np.sqrt(np.convolve((x ** 2).mean(1), np.ones(n) / n, "same").max())
    x *= 10 ** (d / 20) / g; y = abs(x); x = np.where(y > .6, np.sign(x) * (.6 + .25 * np.tanh((y - .6) / .25)), x)
    b = subprocess.run(["ffmpeg", "-v", "error", "-f", "f32le", "-ar", str(SR), "-ac", "2", "-i", "-", "-map_metadata", "-1", "-b:a", "96k", "-f", "mp3", "-"], input=x.astype("<f4").tobytes(), capture_output=True, check=True).stdout
    open(C + ad + ".ses", "wb").write(b"KCSES1\0\0" + b); return f"  {ad}: {len(x)/SR:.2f} sn, {len(b)//1024} KB, tepe {abs(x).max():.2f}"

if __name__ == "__main__":
    sec = sys.argv[1:]
    with ThreadPoolExecutor(4) as h:
        for z in h.map(kisa, [a for a in KISA if not sec or a in sec]): print(z)
        l = [a for a in MUZIK if not sec or a in sec]; dongu = dict(zip(l, h.map(muzik, l)))
    if sec: print(dongu)
    else: vs.satir("oyunlar/muzik.js", "DONGU", dongu)
