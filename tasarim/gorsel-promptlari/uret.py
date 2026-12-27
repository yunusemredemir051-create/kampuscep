"""liste.txt'ten bütün görsel promptlarını üretir: promptlar.md (depo) ve istenirse promptlar.json.
Kullanım: python tasarim/gorsel-promptlari/uret.py [json-cikis-yolu]"""
import json, pathlib, sys
K = pathlib.Path(__file__).parent
BOY = {"T": "1024 × 1536 (dikey)", "Y": "1536 × 1024 (yatay)", "K": "1024 × 1024 (kare)"}
ORAN = {"T": "Vertical 2:3 image, 1024x1536.", "Y": "Horizontal 3:2 image, 1536x1024.", "K": "Square image, 1024x1024."}
YASAK = "No text, letters, numbers, logos, watermarks or interface elements anywhere."
STIL = ("Series art direction, identical in every image: premium cinematic 3D render with physically based materials and rich tactile texture, "
        "real depth, one warm key light from the upper left with a cool soft fill, soft contact shadows, restrained natural colours, "
        "fine detail and believable scale. Not flat vector, not a sticker, no outlines, no toy-like plastic, no neon or purple-blue gradients. " + YASAK)
SEFFAF = "Isolated on a fully transparent background (PNG with alpha), nothing cropped, small margin on all sides, must look right on both light and dark pages."
KATMAN = "Clear foreground, midground and background layers with light atmospheric haze."
TABAK = {"yurt": {"d": "a plain white deep plate with a softly scalloped rim", "b": "a plain white round bowl", "c": "a small plain white round plate"},
         "unievi": {"b": "a plain white round bowl", "c": "a plain white round plate with a smooth rim"}}
ORNEK = {"yurt": {"d": "yemek/yurt-sulu-patates", "b": "yemek/yurt-mercimek-corbasi", "c": "yemek/yurt-sekerpare"},
         "unievi": {"b": "yemek/unievi-yayla-corbasi", "c": "yemek/unievi-tas-kebabi"}}
def yemek(tur, kap, ne):
    return (f"Photorealistic food photograph that looks like a real camera photo. {ne}. A modest student canteen portion in {TABAK[tur][kap]}. "
            "Camera about 65 degrees above the table, whole dish centred and filling about 90 percent of the frame. Pure white background, soft even daylight "
            "from the upper left, faint natural shadow under the dish. Natural home-style colours, slightly uneven serving, real texture and oil sheen. "
            "Match the angle, light, plate and framing of the attached reference photo, but not its food. No cutlery, napkin, hands or extra garnish. "
            f"Not an illustration, not a 3D render. {YASAK} {ORAN['K']}")
liste, grup = [], None
def koy(dosya, yer, istem, boy, arka, ek=""):
    liste.append(dict(no=len(liste) + 1, grup=grup["ad"], onc=grup["onc"], dosya=dosya + ".png", yer=yer, boyut=BOY[boy], arka=arka, ek=ek, istem=" ".join(istem.split())))
for s in (K / "liste.txt").read_text(encoding="utf-8").splitlines():
    if not s.strip() or s.startswith("#"): continue
    p = [x.strip() for x in s.lstrip("@").split("|")]
    if s[0] == "@":
        grup = dict(ad=p[0], boy=p[1], arka=p[2], tur=p[3], onc=int(p[4])); continue
    t = grup["tur"]; p += [""] * (6 - len(p))
    boy = p[3] if p[3] in BOY else grup["boy"]
    if t in TABAK: koy(p[0], p[1], yemek(t, p[2], p[3]), "K", "dolu (düz beyaz)", ORNEK[t][p[2]])
    elif t == "tema":
        for ek, b, d in (("telefon", "T", "Landmark in the lower third, large calm area above and in the middle for cards."),
                         ("bilgisayar", "Y", "Landmark on the right third, calm darker area on the left and centre for content.")):
            koy(f"tema-{p[0]}-{ek}", f"{p[1]} temasının arka planı, {ek}", f"Atmospheric background scene: {p[3]}. Whole palette built only from {p[2]}, natural materials, "
                f"low contrast so interface text stays readable on top. {d} No club badge, football player, jersey, stadium sign or crowd. {KATMAN} {STIL} {ORAN[b]}", b, "dolu")
    elif t == "yilan":
        koy(p[0], f"{p[1]}: oyun içi ve mağaza", f"One complete snake lying perfectly straight and horizontal, seen from directly above (orthographic top view), head on the right with a "
            f"short forked tongue, tail tapering to the left, body the same thickness from neck to the last fifth. Design: {p[2]}. The pattern repeats evenly along the body so the middle can be tiled. "
            f"Even soft light, no cast shadow. {SEFFAF} {STIL} {ORAN['Y']}", "Y", "şeffaf")
    elif t == "harita" and p[3] != "nesne":
        koy(p[0], p[1], f"Seamless tileable ground texture seen from directly above (orthographic top view): {p[2]}. Even light, no strong focal point, all four edges must repeat without a visible seam. {STIL} {ORAN['K']}", "K", "dolu (kenarları birleşen)")
    elif t == "bina":
        koy(p[0], p[1], f"Architectural 3D render of a real building, based closely on the attached reference: {p[2]} Keep its proportions, colours and floor count. Sign boards stay blank. "
            f"Three-quarter view from street level, neutral daylight, no sky, ground ends in a clean soft edge. {SEFFAF} {STIL} {ORAN['Y']}", "Y", "şeffaf", p[4])
    else:
        sef = grup["arka"] == "şeffaf" or p[3] == "nesne" or "seffaf" in p
        ekle = SEFFAF if sef else "" if t == "nesne2" else KATMAN
        if t == "zemin": ekle += " Used behind a game board: centre and middle 70 percent must stay calm, darker and low contrast, details only near the edges."
        if t == "ozel": ekle += " Main subject right of centre and inside the middle square so it can also be cropped for phones, calm space on the left for a heading."
        koy(p[0], p[1], f"{p[2]} {ekle} {STIL} {ORAN[boy]}", boy, "şeffaf" if sef else "dolu")
adlar = [x["dosya"] for x in liste]
assert len(adlar) == len(set(adlar)), "aynı dosya adı iki kez"
md = ["# Görsel promptları", "", "`liste.txt`'ten `uret.py` ile üretilir, elle düzenlenmez. Gelen görsellerin asılları `tasarim/gorseller/` altına konur.", ""]
son = None
for x in liste:
    if x["grup"] != son: son = x["grup"]; md += [f"## {son} (öncelik {x['onc']})", ""]
    md += [f"**{x['no']}. `{x['dosya']}`** · {x['yer']} · {x['boyut']} · arka plan: {x['arka']}" + (f" · eklenecek görsel: `gorseller/{x['ek']}.webp`" if x["ek"] else ""), "", "```text", x["istem"], "```", ""]
(K / "promptlar.md").write_text("\n".join(md), encoding="utf-8", newline="\n")
if len(sys.argv) > 1: pathlib.Path(sys.argv[1]).write_text(json.dumps(liste, ensure_ascii=False, indent=0), encoding="utf-8")
from collections import Counter
print(len(liste), Counter(x["onc"] for x in liste), Counter(x["grup"] for x in liste))
