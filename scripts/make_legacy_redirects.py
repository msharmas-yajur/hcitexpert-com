#!/usr/bin/env python3
"""Write redirect stubs for old WordPress and Blogger addresses.

GitHub Pages builds with the github-pages gem in safe mode, so custom plugins
do not run. Instead, this script writes one small file per old address into the
`_legacy_redirects` collection. Each file's permalink is the old path and its
layout (`_layouts/legacy-redirect.html`) sends the reader to the post's current
URL. Re-run it after adding posts or pages that carry `original_url:`.

Usage: python3 scripts/make_legacy_redirects.py
"""
import os, re, sys, glob
from urllib.parse import urlparse

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "_legacy_redirects")

def front_matter(path):
    with open(path, encoding="utf-8") as f:
        text = f.read()
    m = re.match(r"---\n(.*?)\n---", text, re.S)
    fm = {}
    if m:
        for line in m.group(1).splitlines():
            k, sep, v = line.partition(":")
            if sep and not line.startswith(" "):
                fm[k.strip()] = v.strip().strip('"').strip("'")
    return fm

def norm(p):
    p = re.sub(r"/index\.html$", "/", p)
    if not p.startswith("/"):
        p = "/" + p
    return p if p.endswith("/") else p + "/"

def main():
    current, items = {}, []
    for path in sorted(glob.glob(os.path.join(ROOT, "_posts", "*.md"))):
        name = os.path.basename(path)
        m = re.match(r"(\d{4})-(\d{2})-(\d{2})-(.+)\.(md|markdown|html)$", name)
        if not m:
            continue
        url = f"/{m.group(1)}/{m.group(2)}/{m.group(3)}/{m.group(4)}/"
        fm = front_matter(path)
        current[norm(url)] = True
        items.append((os.path.relpath(path, ROOT), fm.get("original_url", "")))
    for path in sorted(glob.glob(os.path.join(ROOT, "_pages", "*"))):
        fm = front_matter(path)
        if fm.get("permalink"):
            current[norm(fm["permalink"])] = True
        items.append((os.path.relpath(path, ROOT), fm.get("original_url", "")))

    os.makedirs(OUT, exist_ok=True)
    for old in glob.glob(os.path.join(OUT, "*.html")):
        os.remove(old)
    made, seen = 0, set()
    for rel, orig in items:
        if not orig:
            continue
        old = urlparse(orig).path
        if not old or old == "/":
            continue
        key = norm(old)
        if key in current or key in seen:
            continue
        seen.add(key)
        made += 1
        with open(os.path.join(OUT, f"{made:04d}.html"), "w", encoding="utf-8") as f:
            f.write(f"---\npermalink: {key}\ntarget_path: {rel}\n---\n")
    print(f"{made} redirect stubs written to _legacy_redirects/")

if __name__ == "__main__":
    sys.exit(main())
