"""Obrázky do sekce Semináře: z PDF od vyučujícího vyrobí hotové WebP v src/seminare/<předmět>/.

Použití (PDF dej do jedné složky, názvy seminar_6.pdf, seminar_7.pdf, …):
  uv run --no-project --python 3.13 --with pymupdf --with pillow python -I scripts/seminar_assets.py <složka s PDF> [--preview <složka>]

Co dělá:
- "raw"    = obrázek vložený v PDF v plném rozlišení (screenshoty, fotky), volitelně ořez v pixelech,
- "render" = vykreslí oblast stránky (schémata složená z víc obrázků a textů), oblast v bodech PDF,
- "mask"   = zakryje citlivé údaje (hesla k Wi-Fi učebny, veřejná IP školy) a napíše místo nich náhradu.
  Web na GitHub Pages je veřejný, proto se hesla z podkladů nikdy nepublikují.
Seznam obrázků je níže v ASSETS; nový seminář = přidat řádky a skript spustit znovu.
Pomůcky k hledání: scripts/seminar_images.py (automatické výřezy s popisky) a seznam vložených obrázků přes PyMuPDF.
"""
import os
import sys

import pymupdf as fitz
from PIL import Image, ImageDraw, ImageFont

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "src", "seminare", "upcs")
MAX_W = 1200
ZOOM = 3.0

# (výstupní název, pdf, strana, druh, parametr, masky)
#   raw:    parametr = (pořadí obrázku na straně od 1, ořez (x0,y0,x1,y1) v px nebo None)
#   render: parametr = oblast (x0,y0,x1,y1) v bodech PDF
#   maska:  (x0,y0,x1,y1, náhradní text, velikost písma, tučně, barva pozadí nebo None = vzorek z okolí)
#           u raw v px zdroje, u render v bodech PDF
ASSETS = [
    # --- seminář 6: režimy AP, konfigurace TP-Link ---
    ("s6-rezim-ap", 6, 1, "raw", (2, None), []),
    ("s6-rezim-repeater", 6, 2, "raw", (1, None), []),
    ("s6-rezim-client", 6, 3, "raw", (1, None), []),
    ("s6-rezim-bridge", 6, 4, "raw", (1, None), []),
    ("s6-schema-ap", 6, 5, "raw", (1, None), []),
    ("s6-ip-rucne", 6, 6, "raw", (1, None), []),
    ("s6-operation-ap", 6, 7, "raw", (1, None), []),
    ("s6-dhcp-vypnout", 6, 7, "raw", (2, None), []),
    ("s6-wifi", 6, 8, "raw", (1, None), []),
    ("s6-zabezpeceni", 6, 8, "raw", (2, None), [(330, 195, 420, 212, "••••••••••", 12, False, "#FFFFFF")]),
    ("s6-schema-client", 6, 9, "raw", (1, None), [(352, 138, 474, 168, "heslo: ••••••", 17, True, "#FFFFFF")]),
    ("s6-operation-client", 6, 11, "raw", (2, None), []),
    ("s6-client-ap", 6, 12, "raw", (3, None), []),
    ("s6-client-heslo", 6, 13, "raw", (1, None), [(236, 137, 330, 153, "•••••••••", 12, False, None)]),
    ("s6-client-lan", 6, 13, "raw", (2, None), []),
    # --- seminář 7 (a 9): Mikrotik, WinBox ---
    ("s7-quickset", 7, 3, "raw", (2, None), []),
    ("s7-quickset-lan", 7, 3, "raw", (3, (742, 66, 1372, 482)), []),
    ("s7-menu-ip", 7, 4, "raw", (2, None), []),
    ("s7-dhcp-networks", 7, 4, "raw", (3, None), []),
    ("s7-dhcp-dns", 7, 5, "raw", (2, None), []),
    # --- seminář 8: řetěz lavic, kamera / Arduino ---
    ("s8-schema", 8, 1, "render", (50, 464, 590, 666), [(55, 558, 120, 576, "veřejná IP", 8.5, False, "#FFFFFF")]),
    ("s8-arduino", 8, 2, "raw", (1, None), []),
    ("s8-arduino-web", 8, 3, "raw", (1, None), []),
    # --- seminář 9: Mikrotik samostatně (statický lease, port mapping) ---
    ("s9-schema", 9, 1, "render", (34, 501, 580, 812), []),
    ("s9-leases", 9, 4, "raw", (2, None), []),
    ("s9-make-static", 9, 4, "raw", (3, None), []),
    ("s9-lease-adresa", 9, 5, "raw", (1, None), []),
    ("s9-ipconfig", 9, 5, "raw", (2, None), []),
    ("s9-port-mapping", 9, 5, "raw", (3, (474, 190, 880, 502)), []),
    ("s9-nove-pravidlo", 9, 6, "raw", (1, None), []),
]


def font(size, bold):
    for f in (("arialbd.ttf" if bold else "arial.ttf"), "DejaVuSans-Bold.ttf" if bold else "DejaVuSans.ttf"):
        for d in (os.path.join(os.environ.get("WINDIR", "C:/Windows"), "Fonts"), "/usr/share/fonts/truetype/dejavu"):
            p = os.path.join(d, f)
            if os.path.exists(p):
                return ImageFont.truetype(p, size)
    return ImageFont.load_default()


def mask(img, box, text, size, bold, bg):
    x0, y0, x1, y1 = (round(v) for v in box)
    draw = ImageDraw.Draw(img)
    fill = bg or img.getpixel((min(x1 + 60, img.width - 1), (y0 + y1) // 2))   # barva políčka kus vpravo
    draw.rectangle((x0, y0, x1, y1), fill=fill)
    f = font(round(size), bold)
    draw.text((x0 + 2, (y0 + y1) / 2), text, font=f, fill="#111111", anchor="lm")


def raw_image(doc, page, idx):
    imgs = page.get_images(full=True)
    xref = imgs[idx - 1][0]
    pix = fitz.Pixmap(doc, xref)
    if pix.n - pix.alpha >= 4:                          # CMYK → RGB
        pix = fitz.Pixmap(fitz.csRGB, pix)
    mode = "RGBA" if pix.alpha else "RGB"
    img = Image.frombytes(mode, (pix.width, pix.height), pix.samples)
    if img.mode == "RGBA":                              # průhlednost na bílé pozadí
        bg = Image.new("RGB", img.size, "white")
        bg.paste(img, mask=img.split()[3])
        img = bg
    return img


def main():
    sys.stdout.reconfigure(encoding="utf-8")       # -I ignoruje PYTHONIOENCODING
    if len(sys.argv) < 2:
        print(__doc__)
        sys.exit(1)
    src = sys.argv[1]
    preview = sys.argv[sys.argv.index("--preview") + 1] if "--preview" in sys.argv else None
    os.makedirs(OUT, exist_ok=True)
    docs = {}
    total = 0
    for name, sem, pno, kind, par, masks in ASSETS:
        doc = docs.setdefault(sem, fitz.open(os.path.join(src, f"seminar_{sem}.pdf")))
        page = doc[pno - 1]
        if kind == "raw":
            idx, crop = par
            img = raw_image(doc, page, idx)
            for m in masks:
                mask(img, m[:4], *m[4:])
            if crop:
                img = img.crop(crop)
        else:
            clip = fitz.Rect(par)
            pix = page.get_pixmap(matrix=fitz.Matrix(ZOOM, ZOOM), clip=clip, alpha=False)
            img = Image.frombytes("RGB", (pix.width, pix.height), pix.samples)
            for x0, y0, x1, y1, text, size, bold, bg in masks:
                box = ((x0 - clip.x0) * ZOOM, (y0 - clip.y0) * ZOOM, (x1 - clip.x0) * ZOOM, (y1 - clip.y0) * ZOOM)
                mask(img, box, text, size * ZOOM, bold, bg)
        if img.width > MAX_W:
            img = img.resize((MAX_W, round(img.height * MAX_W / img.width)), Image.LANCZOS)
        out = os.path.join(OUT, name + ".webp")
        img.save(out, "WEBP", quality=82, method=6)
        if preview:
            os.makedirs(preview, exist_ok=True)
            img.save(os.path.join(preview, name + ".png"))
        kb = os.path.getsize(out) / 1024
        total += kb
        print(f"{name}.webp  {img.width}×{img.height}  {kb:.0f} KB")
    print(f"celkem {len(ASSETS)} obrázků, {total:.0f} KB → {os.path.relpath(OUT, ROOT)}")


if __name__ == "__main__":
    main()
