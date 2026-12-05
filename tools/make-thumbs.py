#!/usr/bin/env python3
"""Small WebP copies of every card and photo image, for the grids.

Cards render at most ~217 px wide, photo tiles ~331 px and the detail view's
gallery previews ~300 px, even on a 2560 px screen, so they load
thumbs/<path>.webp at about twice that (sharp on retina) instead of the
full-size file. The detail view's main image starts from the card's thumb and
sharpens when the original arrives; the lightbox and enlarged photos use the
originals. js/panel.js falls back to the original if a thumb is missing.

Run after adding or changing an image in js/content.js:
    python3 tools/make-thumbs.py
Needs Pillow (pip install pillow). Writes only files that are missing or older
than their source.
"""
import os
import re
import sys

from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CARD_W, PHOTO_W, GALLERY_W, QUALITY = 480, 720, 640, 80


def thumb_path(src):
    return os.path.join("thumbs", os.path.splitext(src)[0] + ".webp")


def main():
    content = open(os.path.join(ROOT, "js", "content.js"), encoding="utf-8").read()
    sources = sorted(set(re.findall(r'\bimage:\s*"([^"]+\.(?:jpe?g|png|webp))"', content, re.I)))
    gallery = set(re.findall(r'\bsrc:\s*"([^"]+\.(?:jpe?g|png|webp))"', content, re.I)) - set(sources)
    sources = sorted(set(sources) | gallery)
    made = skipped = 0
    for src in sources:
        full = os.path.join(ROOT, src)
        if not os.path.exists(full):
            print(f"missing: {src}", file=sys.stderr)
            continue
        out = os.path.join(ROOT, thumb_path(src))
        if os.path.exists(out) and os.path.getmtime(out) >= os.path.getmtime(full):
            skipped += 1
            continue
        width = PHOTO_W if src.startswith("photos/") else GALLERY_W if src in gallery else CARD_W
        img = Image.open(full)
        img = img.convert("RGBA" if img.mode in ("RGBA", "LA", "P") else "RGB")
        if img.width > width:
            img = img.resize((width, round(img.height * width / img.width)), Image.LANCZOS)
        os.makedirs(os.path.dirname(out), exist_ok=True)
        img.save(out, "WEBP", quality=QUALITY, method=6)
        made += 1
    print(f"{made} thumbs written, {skipped} up to date")


if __name__ == "__main__":
    main()
