"""Vyřízne obrázky (schémata, screenshoty, fotky) ze seminárních PDF i s popisky kolem nich.
Použití:  uv run --no-project --python 3.13 --with pymupdf --with pillow python -I scripts/seminar_images.py <výstup> <soubor.pdf> [...]
Výstup:   <výstup>/<pdf>_p<strana>_<n>.png   (náhled ke kontrole)
          <výstup>/<pdf>_p<strana>_<n>.webp  (do aplikace: max. 1400 px na šířku)
          <výstup>/index.txt                 (rozměry a kus okolního textu, ať jde poznat, co je co)
Hlavička a patička stránky (logo, čáry přes celou šířku) se vynechají. Výběr a pojmenování dělá člověk/Claude
podle náhledů; do aplikace se kopírují jen použité soubory (src/seminare/<předmět>/).
"""
import os
import sys

import fitz  # PyMuPDF
from PIL import Image

ZOOM = 2.5
MAX_W = 1400


def inflate(r, d):
    return fitz.Rect(r.x0 - d, r.y0 - d, r.x1 + d, r.y1 + d)


def clusters(page):
    W, H = page.rect.width, page.rect.height
    rects = []
    for info in page.get_image_info():
        r = fitz.Rect(info["bbox"])
        if r.y1 < 135 and r.width < W * 0.45:          # logo v hlavičce
            continue
        if r.width < 12 or r.height < 12:
            continue
        rects.append(r)
    for d in page.get_drawings():
        r = fitz.Rect(d["rect"])
        if r.width > W * 0.8 and r.height < 4:          # vodorovné čáry hlavičky a patičky
            continue
        if r.y0 > H - 70 or r.y1 < 120 and r.width > W * 0.4:
            continue
        if r.width < 3 and r.height < 3:
            continue
        rects.append(r)
    # slučování překrývajících se / blízkých obdélníků
    merged = True
    while merged:
        merged = False
        out = []
        for r in rects:
            for i, o in enumerate(out):
                if inflate(o, 14).intersects(r):
                    out[i] = o | r
                    merged = True
                    break
            else:
                out.append(fitz.Rect(r))
        rects = out
    rects = [r for r in rects if r.width > 70 and r.height > 45]
    # krátké texty (popisky) uvnitř nebo těsně u shluku přidat
    words = page.get_text("blocks")
    res = []
    for r in rects:
        for _ in range(2):
            for b in words:
                br = fitz.Rect(b[:4])
                txt = b[4].strip()
                if txt and len(txt) < 70 and inflate(r, 10).intersects(br):
                    r = r | br
        res.append(r & page.rect)
    res.sort(key=lambda r: (round(r.y0 / 20), r.x0))
    return res


def near_text(page, r):
    above = fitz.Rect(page.rect.x0, max(0, r.y0 - 60), page.rect.x1, r.y0)
    return " ".join(page.get_text("text", clip=above).split())[-120:]


def main():
    sys.stdout.reconfigure(encoding="utf-8")       # -I ignoruje PYTHONIOENCODING
    if len(sys.argv) < 3:
        print(__doc__)
        sys.exit(1)
    out = sys.argv[1]
    os.makedirs(out, exist_ok=True)
    idx = []
    for pdf in sys.argv[2:]:
        name = os.path.splitext(os.path.basename(pdf))[0]
        doc = fitz.open(pdf)
        for pno, page in enumerate(doc, 1):
            for n, r in enumerate(clusters(page), 1):
                pix = page.get_pixmap(matrix=fitz.Matrix(ZOOM, ZOOM), clip=inflate(r, 4) & page.rect, alpha=False)
                img = Image.frombytes("RGB", (pix.width, pix.height), pix.samples)
                if img.width > MAX_W:
                    img = img.resize((MAX_W, round(img.height * MAX_W / img.width)), Image.LANCZOS)
                base = os.path.join(out, f"{name}_p{pno}_{n}")
                img.save(base + ".png")
                img.save(base + ".webp", "WEBP", quality=80, method=6)
                kb = os.path.getsize(base + ".webp") // 1024
                idx.append(f"{name}_p{pno}_{n}: {img.width}x{img.height}, {kb} KB | nad tím: {near_text(page, r)}")
    with open(os.path.join(out, "index.txt"), "w", encoding="utf-8") as f:
        f.write("\n".join(idx))
    print("\n".join(idx))


if __name__ == "__main__":
    main()
