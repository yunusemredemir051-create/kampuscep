"""Ders kartlarındaki sayfa sayısı ve güncelleme tarihini üretir: notlar/dizin.json
Çalıştır (depo kökünde):  python notlar/dizin_uret.py
Not eklenince ya da değişince, değişiklik commit edildikten sonra yeniden çalıştırılır. ders.json dosyalarını yalnızca okur."""
import datetime, json, pathlib, subprocess
from urllib.parse import unquote

kok = pathlib.Path(__file__).resolve().parent
tarih, gun = {}, ""
# Dosya başına son değişiklik günü (git geçmişinden, en yeni önce). Kayıpsız küçültme not güncellemesi sayılmaz
cikti = subprocess.run(["git", "-c", "core.quotepath=false", "log", "--no-merges", "--invert-grep", "--grep=kayıpsız", "--format=@%cs", "--name-only", "--", "notlar"],
                       cwd=kok.parent, capture_output=True, encoding="utf-8", check=True).stdout
for s in cikti.splitlines():
    if s.startswith("@"): gun = s[1:]
    elif s: tarih.setdefault(s, gun)

bugun = datetime.date.today().isoformat()
dizin = {}
for p in sorted(kok.rglob("ders.json")):
    d, yol = json.loads(p.read_text(encoding="utf-8")), p.parent.relative_to(kok).as_posix()
    dosya = lambda x: unquote(x.split("?")[0])
    gunu = lambda x: tarih.get(f"notlar/{yol}/{dosya(x)}", bugun)
    notlar = [u["pdf"] for u in d["uniteler"] if u.get("pdf")] + ([d["tam"]["pdf"]] if d.get("tam") else [])
    pdf = {x: gunu(x) for x in notlar + [c.get("pdf") or c["gorsel"] for c in d.get("cikmis", [])]}
    son = max(pdf.values(), default=gunu("ders.json"))
    k = {"s": d["tam"]["sayfa"] if d.get("tam") else sum(u.get("sayfa") or 0 for u in d["uniteler"]), "g": son}
    if (p.parent / "kapak.webp").exists(): k["k"] = 1
    fark = {dosya(x): g for x, g in pdf.items() if g != son}
    if fark: k["d"] = fark
    # Derste ne var: u ünite numaraları, z sınav özeti, t soru, c çıkmış sınav, p prova ve deneme (Notlar listesi ve final planı kullanır)
    ozet = [u["no"] for u in d["uniteler"] if u["ad"].startswith("Tek sayfada sınav özeti")]
    ek = {"u": [u["no"] for u in d["uniteler"] if u["no"] not in ozet and u.get("sinav") != "ek"], "z": ozet[0] if ozet else 0, "t": sum(len(l) for u in d["uniteler"] for l in (u.get("test") or {}).values()),
          "c": len(d.get("cikmis", [])), "p": len(d.get("provalar", [])) + len(d.get("denemeler", []))}
    # m: internetsiz okumak için inen dosyaların boyu (MB)
    inen = {dosya(x) for x in notlar + [u["ozet"] for u in d["uniteler"] if u.get("ozet")] + [y for c in d.get("cikmis", []) for y in (c.get("pdf"), c["gorsel"]) if y] + [x["pdf"] for x in d.get("provalar", []) if x.get("pdf")]}
    ek["m"] = round(sum((p.parent / x).stat().st_size for x in inen) / 1e6, 1)
    k |= {a: v for a, v in ek.items() if v}
    dizin[yol] = k
(kok / "dizin.json").write_text(json.dumps(dizin, ensure_ascii=False, separators=(",", ":")) + "\n", encoding="utf-8", newline="\n")
print(len(dizin), "ders")
