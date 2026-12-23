"""Builds the project covers and lens photographs. Same input in, same covers out.

    python scripts/compose-covers.py <capture-dir> <nova-shots-dir> <photo-dir>

<capture-dir> comes from scripts/capture-work.mjs. Every pixel of interface is a crop of a real
capture; the only thing added is a flat field in the product's own colour. Re-encoding drops EXIF.
"""
import sys
from pathlib import Path
from PIL import Image, ImageDraw, ImageOps

cap, nova, photos = map(Path, sys.argv[1:4])
pub = Path(__file__).resolve().parent.parent / "public"
L = Image.Resampling.LANCZOS


def save(im, name, q=84):
    p = pub / name
    p.parent.mkdir(parents=True, exist_ok=True)
    im.convert("RGB").save(p, "WEBP", quality=q, method=6)
    print(name, im.size, p.stat().st_size // 1024, "KB")


def crop(path, box, width=None):
    im = Image.open(path).convert("RGB").crop(box)
    return im if width is None else im.resize((width, round(im.height * width / im.width)), L)


def panel(field, im, xy, radius):
    mask = Image.new("L", (im.width * 2, im.height * 2))
    ImageDraw.Draw(mask).rounded_rectangle((0, 0, *mask.size), radius * 2, fill=255)
    field.paste(im, xy, mask.resize(im.size, L))


# Live sites: their own desktop and phone layouts, minus the navigation bar.
save(crop(cap / "amr.png", (0, 240, 2880, 1800)), "cover/amr-drug-repurposing.webp")
save(crop(cap / "amr-m.png", (0, 1640, 1170, 2532)), "cover/amr-drug-repurposing-m.webp")
save(crop(cap / "stc.png", (0, 140, 2880, 1800)), "cover/stc-academy.webp")
save(crop(cap / "stc-m.png", (0, 200, 1170, 1110)), "cover/stc-academy-m.webp")

# NOVA: five frames from its own player captures, in timeline order.
for i, n in enumerate(["playing", "more", "details", "queue", "release"]):
    save(crop(nova / f"player-{n}.webp", (0, 0, 1440, 900)), f"cover/nova-{i + 1}.webp", 82)

# Atelier: the till's summary column over its invoice, on the shop's own green.
till = pub / "work/atelier.webp"
f = Image.new("RGB", (1360, 1700), "#0f4a47")
panel(f, crop(till, (300, 130, 1180, 850), 1440), (-520, 150), 30)
panel(f, crop(till, (1412, 92, 1900, 1010), 820), (440, 330), 36)
save(f, "cover/vinnys-atelier.webp", 86)

# Accounic: the balances, close enough to read, running off the edge.
f = Image.new("RGB", (1640, 1230), "#0b5a41")
panel(f, crop(pub / "work/accounic-dash.webp", (286, 76, 1160, 780), 1720), (150, 150), 34)
save(f, "cover/accounic.webp", 86)

save(crop(cap / "snowbros.png", (0, 0, 2880, 1800), 1440), "work/snowbros-home.webp")
save(crop(cap / "amr-method.png", (0, 130, 2880, 1800), 2000), "work/amr-method.webp")
save(crop(cap / "amr-dashboard.png", (0, 230, 2880, 1800), 2000), "work/amr-dashboard.webp")
save(crop(cap / "stc.png", (0, 0, 2880, 1800), 2000), "work/stc-home.webp")
save(crop(cap / "swiftdrop.png", (0, 0, 2880, 1800), 2000), "work/swiftdrop-site.webp")
save(crop(nova / "home-daylight.webp", (0, 0, 1440, 900)), "work/nova-home.webp")
save(crop(nova / "player-details.webp", (0, 0, 1440, 900)), "work/nova-details.webp")
save(crop(nova / "player-error.webp", (0, 0, 1264, 761)), "work/nova-error.webp")

# The four photographs behind the lens, square, framed around their subject; and the dunes, wide.
# file, centre x, centre y, side: all as fractions of the photograph (side of its width)
LENS = {
    "portrait": ("IMG_3128.JPG.jpeg", 0.60, 0.55, 0.80),
    "dubai": ("IMG_0654.JPG.jpeg", 0.56, 0.53, 0.70),
    "dunes": ("IMG_0989.JPG.jpeg", 0.46, 0.66, 0.92),
    "window": ("IMG_0564.JPG.jpeg", 0.47, 0.50, 0.75),
}
for name, (file, cx, cy, side) in LENS.items():
    im = ImageOps.exif_transpose(Image.open(photos / file)).convert("RGB")
    w, h = im.size
    s = min(round(w * side), h)
    x, y = (min(max(0, round(c * d - s / 2)), d - s) for c, d in ((cx, w), (cy, h)))
    save(im.crop((x, y, x + s, y + s)).resize((1120, 1120), L), f"lens/{name}.webp", 80)
im = ImageOps.exif_transpose(Image.open(photos / LENS["dunes"][0])).convert("RGB")
w, h = im.size
save(im.crop((0, round(h * 0.40), w, round(h * 0.40) + round(w * 0.56))).resize((2400, 1344), L), "me/ved-dunes-wide.webp", 78)

# Recognition: the trophy, the certificates, each turned the right way up and on its own.
conclave = Image.open(pub / "awards/research-conclave-2026-2.webp").convert("RGB")
save(conclave.crop((605, 234, 1381, 816)).rotate(-90, expand=True), "awards/conclave-trophy.webp", 90)
save(conclave.crop((20, 126, 559, 924)).rotate(90, expand=True), "awards/conclave-certificate.webp", 90)
save(Image.open(pub / "awards/arduino-edge-ai-bootcamp-2.webp").rotate(180).crop((62, 0, 652, 478)), "awards/arduino-certificate.webp", 90)
