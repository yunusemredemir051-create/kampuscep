"""Notların içinde arama için kelime dizini üretir: notlar/arama.json
Çalıştır (depo kökünde):  python notlar/arama_uret.py     (pdftotext gerekir; Git for Windows ile gelir)
Not eklenince ya da değişince yeniden çalıştırılır. PDF'leri ve ders.json dosyalarını yalnızca okur.
Biçim: { "<ders>": { "<ünite no>": ["ünite adı", "kelime kelime …"] } }. Kelimeler küçük harfli, Türkçe karaktersiz ve tekrarsızdır; notun metni geri okunamaz."""
import json, pathlib, re, subprocess, unicodedata
from concurrent.futures import ThreadPoolExecutor
from urllib.parse import unquote

kok = pathlib.Path(__file__).resolve().parent
ATLA = set("ama ancak bir biri bu bunlar bunu cok daha de da den dir en gibi gore hem her icin ile ise iki ki kadar mi mu nasil ne neden olan olarak oldugu olur o sonra su tum ve veya ya yani the and for with are is to of in unite sayfa kampuscepte".split())

def sade(s):
    s = s.replace("I", "ı").replace("İ", "i").lower().replace("ı", "i")
    return "".join(c for c in unicodedata.normalize("NFD", s) if not unicodedata.combining(c))

def kelimeler(pdf):
    m = subprocess.run(["pdftotext", "-enc", "UTF-8", str(pdf), "-"], capture_output=True).stdout.decode("utf-8", "replace")
    m = re.sub(r"(\w)-\s*\n\s*(\w)", r"\1\2", m)                      # satır sonunda bölünen kelime
    return " ".join(sorted({k for k in re.findall(r"[a-z]{3,24}", sade(m)) if k not in ATLA}))

is_ = []
for p in sorted(kok.rglob("ders.json")):
    d, yol = json.loads(p.read_text(encoding="utf-8")), p.parent.relative_to(kok).as_posix()
    is_ += [(yol, str(u["no"]), u["ad"], p.parent / unquote(u["pdf"].split("?")[0])) for u in d["uniteler"] if u.get("pdf")]
with ThreadPoolExecutor(6) as h: sonuc = list(h.map(lambda x: kelimeler(x[3]), is_))
dizin, bos = {}, []
for (yol, no, ad, _), k in zip(is_, sonuc):
    if len(k) > 60: dizin.setdefault(yol, {})[no] = [ad, k]
    else: bos.append(f"{yol} {no}")
(kok / "arama.json").write_text(json.dumps(dizin, ensure_ascii=False, separators=(",", ":")) + "\n", encoding="utf-8", newline="\n")
print(len(is_), "not,", len(is_) - len(bos), "dizinde. Metni okunamayan:", ", ".join(bos) or "yok")
