"""Özel gün görselleri: site sahibinin gönderdiği 1920×1280 çizimlerden sayfada kullanılan iki kopyayı üretir.
   python tasarim/ozel/uret.py <kaynak klasör> [gün …]
   gorseller/ozel/<gün>.webp    bilgisayar (en çok 1680 × 1120, kaynak küçükse büyütülmez)
   gorseller/ozel/<gün>-t.webp  telefon (1080 × 900, konu ortada)
   Kaynaklar büyük olduğu için depoya konmaz. Görsel değişince ozelgun.js içindeki GV sayısı artırılır.
   Betik kenar renklerini de yazar: ozelgun.js'de kartın rengi (h) buna göre seçilir."""
import glob, os, sys
from PIL import Image

# gün: (kaynak dosyanın başındaki sıra, telefonda konunun yatay yeri 0–1)
GUN = {"yilbasi": ("041", .66), "mirac": ("042", .74), "sinav": ("043", .66), "berat": ("044", .62), "deprem": ("01", .62),
       "ramazan-giris": ("046", .74), "ramazan": ("047", .66), "kadir": ("048", .72), "ramazan-bayrami": ("049", .70),
       "23-nisan": ("050", .66), "anneler": ("051", .70), "kurban": ("052", .66), "babalar": ("053", .66), "15-temmuz": ("02", .72),
       "mevlid": ("055", .74), "30-agustos": ("056", .74), "cumhuriyet": ("057", .70), "10-kasim": ("058", .74),
       "regaip": ("059", .66), "ogretmenler": ("060", .66), "19-mayis": ("03", .72)}   # 01–03: site sahibinin 29 Aralık 2026'da gönderdiği yeni çizimler (1536×1024)
CIK = os.path.join(os.path.dirname(__file__), "..", "..", "gorseller", "ozel")

def renk(im, kutu):
    return "#%02x%02x%02x" % im.crop(kutu).resize((1, 1), Image.BOX).getpixel((0, 0))

if __name__ == "__main__":
    kay, sec = sys.argv[1], sys.argv[2:] or list(GUN)
    for g in sec:
        no, x = GUN[g]
        im = Image.open(glob.glob(os.path.join(kay, no + "_*.png"))[0]).convert("RGB")
        W, H = im.size
        (im if W <= 1680 else im.resize((1680, round(1680 * H / W)), Image.LANCZOS)).save(os.path.join(CIK, g + ".webp"), "WEBP", quality=84, method=6)
        w = round(H * 1.2); s = min(W - w, max(0, round(W * x - w / 2)))
        t = im.crop((s, 0, s + w, H)).resize((1080, 900), Image.LANCZOS)
        t.save(os.path.join(CIK, g + "-t.webp"), "WEBP", quality=82, method=6)
        print(f"{g:16} üst {renk(t,(0,0,1080,40))} alt {renk(t,(0,860,1080,900))} sol {renk(im,(0,0,60,H))}",
              *(os.path.getsize(os.path.join(CIK, g + e)) // 1024 for e in (".webp", "-t.webp")), "KB")
