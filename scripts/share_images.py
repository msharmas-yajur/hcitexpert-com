#!/usr/bin/env python3
"""Make a 1200x630 share image for every post that has no picture of its own.

LinkedIn, X and WhatsApp show this image when someone shares an article. The deploy
workflow runs this script just before the Jekyll build, so new posts get an image
without anyone doing anything. Nothing it writes is committed.

Writes  assets/share/<post file name>.png
        _data/share_images.yml   (post path -> image path, read by _layouts/default.html)

A post keeps its own picture if its front matter sets `image:` to anything other than
the site logo. Needs Pillow and PyYAML. Usage: python3 scripts/share_images.py [post.md ...]
"""
import html
import re
import sys
import unicodedata
from datetime import datetime
from pathlib import Path

import yaml
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
FONTS = Path(__file__).resolve().parent / "fonts"
OUT = ROOT / "assets" / "share"
DATA = ROOT / "_data" / "share_images.yml"
SITE_LOGO = "/assets/images/logo.png"

W, H, STRIP, PAD = 1200, 630, 112, 72
BLUE, YELLOW, INK, WHITE, MUTED = "#4500C8", "#EADF4A", "#1E0A5C", "#FFFFFF", "#5D5B73"
# edition: (background, title colour, label colour)
COLOURS = {
    "frontier": (BLUE, WHITE, YELLOW),
    "radar": (YELLOW, INK, INK),
    "other": (INK, WHITE, YELLOW),
}


def font(name, size):
    return ImageFont.truetype(str(FONTS / name), size)


def serif(size):
    return font("Newsreader-SemiBold.ttf", size)


def supported(text):
    """Drop emoji and odd spaces; replace letters the font lacks with their plain form."""
    out = []
    for ch in re.sub(r"\s+", " ", html.unescape(text)):
        if ord(ch) < 0x180 or ch in "‘’“”–—…₹":
            base = ch if ord(ch) < 0x100 or ord(ch) > 0x17F else unicodedata.normalize("NFKD", ch)[0]
            out.append(base)
        elif unicodedata.category(ch) == "Zs":
            out.append(" ")
    return re.sub(r" +", " ", "".join(out)).strip()


def front_matter(path):
    match = re.match(r"---\s*\n(.*?)\n---", path.read_text(encoding="utf-8"), re.S)
    return yaml.safe_load(match[1]) if match else {}


def edition(post):
    """Same rules as _includes/edition.html: (kind, label, title without the edition name)."""
    title, desc = supported(str(post.get("title", ""))), str(post.get("description") or "")
    if post.get("series"):
        return "other", "Building the Caladrius PHR", title
    for kind, name in (("frontier", "The Clinical Frontier"), ("radar", "The Research Radar")):
        found = re.search(rf"{name}, Issue (\w+)\.", desc)
        if found:
            title = re.sub(rf"^{name}, Issue \w+: ", "", title)
            return kind, f"{name}, Issue {found[1]}", title
    categories = post.get("categories") or ["Healthcare IT"]
    first = categories if isinstance(categories, str) else categories[0]
    label = supported(str(first))
    return "other", "Healthcare IT" if label.lower() == "others" else label, title


def wrap(text, face, width):
    lines, line = [], ""
    for word in text.split():
        trial = f"{line} {word}".strip()
        if line and face.getlength(trial) > width:
            lines.append(line)
            line = word
        else:
            line = trial
    return lines + [line]


def fit(text, width, height):
    """Largest size at which the title fits; a very long title ends in an ellipsis."""
    for size in range(84, 47, -4):
        face, leading = serif(size), round(size * 1.12)
        lines = wrap(text, face, width)
        if len(lines) * leading <= height and max(map(face.getlength, lines)) <= width:
            return face, leading, lines
    lines = lines[: height // leading]
    while face.getlength(lines[-1] + "…") > width:
        lines[-1] = lines[-1].rsplit(" ", 1)[0] if " " in lines[-1] else lines[-1][:-1]
    lines[-1] = lines[-1].rstrip(" ,;:") + "…"
    return face, leading, lines


def draw(post, date, logo):
    kind, label, title = edition(post)
    background, colour, accent = COLOURS[kind]
    card = Image.new("RGB", (W, H), background)
    pen, mono = ImageDraw.Draw(card), font("JetBrainsMono-Medium.ttf", 27)
    pen.text((PAD, 60), label, font=mono, fill=accent)

    top, bottom = 124, H - STRIP - 36
    face, leading, lines = fit(title, W - 2 * PAD, bottom - top)
    y = top + (bottom - top - leading * len(lines)) // 2
    for line in lines:
        pen.text((PAD, y), line, font=face, fill=colour)
        y += leading

    pen.rectangle((0, H - STRIP, W, H), fill=WHITE)
    middle = H - STRIP // 2
    card.paste(logo, (PAD, middle - logo.height // 2), logo)
    pen.text((W - PAD, middle), f"{date.day} {date:%B %Y}", font=mono, fill=MUTED, anchor="rm")
    return card


def main(paths):
    OUT.mkdir(parents=True, exist_ok=True)
    logo = Image.open(ROOT / "assets/images/logo-wordmark.png").convert("RGBA")
    logo = logo.resize((round(logo.width * 48 / logo.height), 48), Image.LANCZOS)
    images = {}
    for path in paths:
        try:
            post = front_matter(path)
            if post.get("image") not in (None, "", SITE_LOGO):
                continue
            date = datetime.strptime(path.name[:10], "%Y-%m-%d")
            # The file name goes into a web address, so keep it to plain characters.
            name = re.sub(r"[^a-z0-9-]+", "-", path.stem.lower()) + ".png"
            draw(post, date, logo).quantize(64).save(OUT / name)
            images[f"_posts/{path.name}"] = f"/assets/share/{name}"
        except Exception as error:  # one bad post must not cost the others their image
            print(f"share_images: skipped {path.name}: {error}", file=sys.stderr)
    DATA.write_text(yaml.safe_dump(images, allow_unicode=True, width=1000), encoding="utf-8")
    print(f"share_images: {len(images)} images for {len(paths)} posts")


if __name__ == "__main__":
    main([Path(p).resolve() for p in sys.argv[1:]] or sorted((ROOT / "_posts").glob("*.md")))
