"""Önizleme paketini tek klasöre toplar (site kökünden bağımsız çalışsın diye). python tasarim/yon/paket.py <çıktı klasörü>"""
import re, shutil, sys, pathlib
D = pathlib.Path(sys.argv[1]); Y = pathlib.Path("tasarim/yon"); D.mkdir(parents=True, exist_ok=True); al = set((Y / "gorsel-listesi.txt").read_text(encoding="utf-8").split()) | {"ikonlar/ikon-192.png"}
for f in ["index.html", "ana.html", "yurt.html", "2048.html", "yon.css", "yon.js", "veri-yon.js"]:
    t = (Y / f).read_text(encoding="utf-8"); al |= set(re.findall(r'\.\./\.\./([\w./-]+\.(?:webp|png|woff2))', t)); (D / f).write_text(t.replace("../../", ""), encoding="utf-8", newline="\n")
al |= {"tasarim/yon/g/" + g.name for g in (Y / "g").glob("*.webp")}; ad = {}
for i, a in enumerate(sorted(al)): ad[a] = "b%02d%s" % (i, pathlib.Path(a).suffix); shutil.copy(a, D / ad[a])
for f in D.glob("*.*"):
    if f.suffix in (".html", ".css", ".js"):
        t = f.read_text(encoding="utf-8")
        for a, b in sorted(ad.items(), key=lambda x: -len(x[0])): t = t.replace(a, b) if not a.startswith("tasarim") else t.replace(a[12:], b)
        # adı kodda birleştirilen görseller
        t = t.replace('"g/' + "'", '"g/' + "'"); f.write_text(t, encoding="utf-8", newline="\n")
m = {a[14:]: b for a, b in ad.items() if a.startswith("tasarim")}
for f in ("ana.html", "yurt.html", "2048.html", "yon.js"):
    t = (D / f).read_text(encoding="utf-8"); import json
    t = re.sub(r"url\(g/tas-'\+([^+]+)\+'\.webp\)", lambda k: "url('+YON.G['tas-'+(" + k[1] + ")+'.webp']+')", t)
    t = t.replace("""srcset="g/' + a + '-genis.webp">""", """srcset="' + G[a + '-genis.webp'] + '">""").replace("""src="g/' + a + '-dar.webp" """, """src="' + G[a + '-dar.webp'] + '" """).replace('"g/"+hv+"-dar.webp"', 'YON.G[hv+"-dar.webp"]')
    if f == "yon.js": t = t.replace('"use strict";', '"use strict"; var G = ' + json.dumps(m) + ";", 1).replace("window.YON = {", "window.YON = { G: G,", 1)
    assert "g/tas-'" not in t and "g/' + a" not in t, f
    (D / f).write_text(t, encoding="utf-8", newline="\n")
L = sorted(x.name for x in D.iterdir()); print(len(L), sum(x.stat().st_size for x in D.iterdir()) // 1024, "KB"); print(" ".join(L))
