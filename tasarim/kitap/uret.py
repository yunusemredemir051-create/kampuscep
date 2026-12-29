"""Notlar bölümündeki kitapların kumaş ve rafın ahşap dokusu (kenarları birleşen gri kareler; rengi notlar.css verir).
Çalıştır: python tasarim/kitap/uret.py   → gorseller/kitap/bez.webp, ahsap.webp"""
import pathlib
import numpy as np
from PIL import Image
KOK = pathlib.Path(__file__).resolve().parents[2] / "gorseller" / "kitap"
r = np.random.default_rng(7)

def yumusat(a, n, eksen):
    """Döngüsel ortalama: karo yan yana dizilince ek yeri görünmez"""
    return sum(np.roll(a, i, eksen) for i in range(n)) / n

def yaz(a, ad, guc):
    a = (a - a.mean()) / a.std() * guc + 128
    Image.fromarray(a.clip(0, 255).astype("uint8")).convert("RGB").save(KOK / ad, quality=80, method=6)

KOK.mkdir(parents=True, exist_ok=True)
yatay = yumusat(r.normal(size=(240, 240)), 14, 1); dikey = yumusat(r.normal(size=(240, 240)), 14, 0)
yaz(yatay + dikey, "bez.webp", 34)
damar = yumusat(yumusat(r.normal(size=(40, 720)), 90, 1), 2, 0)
yaz(damar, "ahsap.webp", 40)
