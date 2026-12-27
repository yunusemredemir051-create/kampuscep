"""Stüdyonun PNG'lerinden sitenin kopyalarını üretir: gorseller/temsili/<ad>.webp (640) ve gorseller/temsili/k/<ad>.webp (200).
Kullanım: python tasarim/temsili-yemek/kucult.py <png-klasörü>"""
import pathlib, sys
from PIL import Image, ImageFilter
for f in sorted(pathlib.Path(sys.argv[1]).glob("*.png")):
    im = Image.open(f).convert("RGB")
    # gölge resmin kenarında kesilmesin: kenarlar beyaza yumuşar
    m = Image.new("L", im.size, 0); m.paste(255, (30, 30, im.width - 30, im.height - 30))
    im = Image.composite(im, Image.new("RGB", im.size, "white"), m.filter(ImageFilter.GaussianBlur(12)))
    for yol, b in (("gorseller/temsili", 640), ("gorseller/temsili/k", 200)):
        pathlib.Path(yol).mkdir(parents=True, exist_ok=True)
        im.resize((b, b), Image.LANCZOS).save(f"{yol}/{f.stem}.webp", "WEBP", quality=84, method=6)
