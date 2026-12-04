"""Vytáhne text ze slidů PowerPointu (.pptx / .ppsx / .potx) do .txt – podklad pro tvorbu otázek a learningu.
Použití:  uv run --no-project python -I scripts/extract_slides.py <výstupní_složka> <soubor1.pptx> [soubor2.ppsx ...]
Výstup:   <výstupní_složka>/<název>.txt          – každý slide jako  [pořadí] odstavec | odstavec | ...
          <výstupní_složka>/<název>_media/       – obrázky ze slidů (název = s<pořadí>_<soubor>), ať jdou prohlédnout
Čte i text ze SmartArtu (ppt/diagrams), z grafů (ppt/charts) a tabulky po řádcích. Pořadí slidů bere z prezentace
(ne z čísla souboru), skryté slidy označí. Slidy bez textu s obrázkem jsou  (OBRÁZEK – zkontroluj vizuálně).
PDF se nečte tímto skriptem – Claude ho přečte přímo nástrojem Read (umí i obrázky/tabulky).
"""
import html
import os
import posixpath
import re
import sys
import zipfile

T = re.compile(r"<a:t>([^<]*)</a:t>")


def texts(xml):
    return [html.unescape(t) for t in T.findall(xml)]


def paragraphs(xml):
    out = []
    for p in re.findall(r"<a:p>.*?</a:p>|<a:p .*?</a:p>", xml, re.S):
        t = "".join(texts(p)).strip()
        if t:
            out.append(t)
    return out


def rels(z, part):
    """Vztahy části (id -> (typ, cesta v zipu))."""
    d, f = posixpath.split(part)
    rp = posixpath.join(d, "_rels", f + ".rels")
    if rp not in z.namelist():
        return {}
    out = {}
    for m in re.finditer(r"<Relationship [^>]*?/>", z.read(rp).decode("utf-8")):
        a = dict(re.findall(r'(\w+)="([^"]*)"', m.group(0)))
        if a.get("TargetMode") == "External":
            continue
        out[a["Id"]] = (a["Type"].rsplit("/", 1)[-1], posixpath.normpath(posixpath.join(d, a["Target"])))
    return out


def slide_order(z):
    pres = z.read("ppt/presentation.xml").decode("utf-8")
    r = rels(z, "ppt/presentation.xml")
    ids = re.findall(r'<p:sldId [^>]*r:id="([^"]+)"', pres)
    return [r[i][1] for i in ids if i in r]


def table_text(xml):
    rows = []
    for tr in re.findall(r"<a:tr .*?</a:tr>|<a:tr>.*?</a:tr>", xml, re.S):
        cells = ["".join(texts(tc)).strip() for tc in re.findall(r"<a:tc.*?</a:tc>", tr, re.S)]
        rows.append(" | ".join(cells))
    return rows


def slide_texts(path, media_dir):
    z = zipfile.ZipFile(path)
    names = set(z.namelist())
    for num, part in enumerate(slide_order(z), 1):
        x = z.read(part).decode("utf-8")
        hidden = ' show="0"' in x[:400]
        # tabulky zvlášť (po řádcích), zbytek po odstavcích
        tables = re.findall(r"<a:tbl>.*?</a:tbl>", x, re.S)
        body = re.sub(r"<a:tbl>.*?</a:tbl>", "", x, flags=re.S)
        paras = paragraphs(body)
        for tb in tables:
            paras.append("TABULKA: " + " ;; ".join(table_text(tb)))
        extra, pics = [], []
        for typ, target in rels(z, part).values():
            if target not in names:
                continue
            if typ == "diagramData":                       # SmartArt
                t = [s.strip() for s in texts(z.read(target).decode("utf-8")) if s.strip()]
                if t:
                    extra.append("SMARTART: " + " | ".join(t))
            elif typ == "chart":
                cx = z.read(target).decode("utf-8")
                t = [s.strip() for s in texts(cx) + re.findall(r"<c:v>([^<]*)</c:v>", cx) if s.strip()]
                if t:
                    extra.append("GRAF: " + " | ".join(t))
            elif typ == "image":
                pics.append(target)
        notes = ""
        for typ, target in rels(z, part).values():
            if typ == "notesSlide" and target in names:
                nt = " ".join(texts(z.read(target).decode("utf-8"))).strip()
                if nt and not nt.isdigit():
                    notes = f"  [POZNÁMKY: {nt}]"
        for p in pics:
            os.makedirs(media_dir, exist_ok=True)
            with open(os.path.join(media_dir, f"s{num:02d}_{posixpath.basename(p)}"), "wb") as f:
                f.write(z.read(p))
        flag = " (SKRYTÝ SLIDE)" if hidden else ""
        pic = f" (+{len(pics)} obrázek)" if pics else ""
        allp = paras + extra
        if allp:
            yield f"[{num}]{flag} " + " | ".join(allp) + pic + notes
        else:
            yield f"[{num}]{flag} (OBRÁZEK – zkontroluj vizuálně)" if pics else f"[{num}]{flag} (prázdný)"


def main():
    if len(sys.argv) < 3:
        print(__doc__)
        sys.exit(1)
    out = sys.argv[1]
    os.makedirs(out, exist_ok=True)
    for p in sys.argv[2:]:
        name = os.path.splitext(os.path.basename(p))[0]
        lines = list(slide_texts(p, os.path.join(out, name + "_media")))
        with open(os.path.join(out, name + ".txt"), "w", encoding="utf-8") as f:
            f.write("\n".join(lines))
        pics = sum("OBRÁZEK" in l for l in lines)
        smart = sum("SMARTART:" in l or "GRAF:" in l for l in lines)
        print(f"{name}: {len(lines)} slidů, {pics} jen s obrázkem, {smart} se SmartArtem/grafem -> {name}.txt")


if __name__ == "__main__":
    main()
