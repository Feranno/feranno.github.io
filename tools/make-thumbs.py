#!/usr/bin/env python3
"""Small WebP copies of every card and photo image, for the grids.

Cards render at most ~217 px wide, photo tiles ~331 px and the detail view's
gallery previews ~300 px, even on a 2560 px screen, so they load
thumbs/<path>.webp at about twice that (sharp on retina) instead of the
full-size file. The detail view's main image starts from the card's thumb and
sharpens when medium/<path>.webp arrives: at most 1600 x 1000 px, twice the
largest the detail view ever shows it, so a few hundred KB instead of the
original's megabytes. The lightbox and enlarged photos (photos/) use the
originals. js/panel.js falls back to the original if a copy is missing.

Run after adding or changing an image in js/content.js:
    python3 tools/make-thumbs.py
    python3 tools/make-thumbs.py --check    # only report missing or stale copies; exit 1 if any
Needs Pillow (pip install pillow). Writes only files that are missing or older
than their source.
"""
import os
import re
import sys

from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CARD_W, PHOTO_W, GALLERY_W, QUALITY = 480, 720, 640, 80
MEDIUM_W, MEDIUM_H = 1600, 1000     # the detail view: at most ~620 x 500 px on screen, x2 for retina


def thumb_path(src):
    return os.path.join("thumbs", os.path.splitext(src)[0] + ".webp")


def medium_path(src):
    return os.path.join("medium", os.path.splitext(src)[0] + ".webp")


def stale(out, full):
    return not os.path.exists(out) or os.path.getmtime(out) < os.path.getmtime(full)


def write(img, out, box):
    """Shrink img to fit box (width, height or None), keep its shape, save as WebP."""
    w, h = box
    scale = min(1, w / img.width, (h / img.height) if h else 1)
    if scale < 1:
        img = img.resize((round(img.width * scale), round(img.height * scale)), Image.LANCZOS)
    os.makedirs(os.path.dirname(out), exist_ok=True)
    img.save(out, "WEBP", quality=QUALITY, method=6)


def main():
    content = open(os.path.join(ROOT, "js", "content.js"), encoding="utf-8").read()
    sources = sorted(set(re.findall(r'\bimage:\s*"([^"]+\.(?:jpe?g|png|webp))"', content, re.I)))
    gallery = set(re.findall(r'\bsrc:\s*"([^"]+\.(?:jpe?g|png|webp))"', content, re.I)) - set(sources)
    sources = sorted(set(sources) | gallery)
    check = "--check" in sys.argv
    made = skipped = 0
    todo = []
    for src in sources:
        full = os.path.join(ROOT, src)
        if not os.path.exists(full):
            print(f"missing: {src}", file=sys.stderr)
            continue
        width = PHOTO_W if src.startswith("photos/") else GALLERY_W if src in gallery else CARD_W
        outs = [(os.path.join(ROOT, thumb_path(src)), (width, None))]
        if not src.startswith("photos/"):            # enlarged photos keep their originals
            outs.append((os.path.join(ROOT, medium_path(src)), (MEDIUM_W, MEDIUM_H)))
        for out, box in outs:
            if not stale(out, full):
                skipped += 1
            elif check:
                todo.append(os.path.relpath(out, ROOT))
            else:
                img = Image.open(full)
                write(img.convert("RGBA" if img.mode in ("RGBA", "LA", "P") else "RGB"), out, box)
                made += 1
    if check:
        for out in todo:
            print(f"missing or stale: {out}", file=sys.stderr)
        print(f"{len(todo)} copies to make, {skipped} up to date")
        sys.exit(1 if todo else 0)
    print(f"{made} copies written, {skipped} up to date")


if __name__ == "__main__":
    main()
