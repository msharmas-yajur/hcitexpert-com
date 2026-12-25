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

# Old addresses Google still asks for (Search Console, Pages, "Not found") that no original_url covers.
EXTRA = {
    "/category-digital-health/": "_pages/category-digitalhealth.html",
    "/category-healthcare-technology/": "_pages/category-healthcare-technology.html",
    "/category-innovation/": "_pages/category-innovation.html",
    "/category-others/": "_pages/category-others.html",
    "/category-policy/": "_pages/category-policy.html",
    "/category/topics/digitalhealth/": "_pages/category-digitalhealth.html",
    "/category/topics/digitalhealth/page/5/": "_pages/category-digitalhealth.html",
    "/category/topics/emr/": "_pages/category-emr-ehr-hims.html",
    "/category/topics/entrepreneurship/": "_pages/category-startup-showcase.html",
    "/category/topics/medtech/": "_pages/category-medtech.html",
    "/2016/07/social-media-technographics.html/": "_pages/social-media-technographics.md",
    "/list-of-digital-health-startups-and-companies-from-indiahealthcare-it-experts-blog/":
        "_pages/list-of-digital-health-startups-and-companies-from-india-healthcare-it-experts-b.md",
    "/2026/09/21/openai-gpt-live-1-anthropic-efs-ai-voice-triage-india/":
        "_posts/2026-09-22-gpt-live-1-telephony-voice-triage-india-104-helpline.md",
    "/2016/03/strategies-to-foray-into-digital-health.html/":
        "_posts/2016-03-24-strategies-to-foray-into-digital-health-by-jppattanaik.md",
    "/2016/10/what-2017-has-in-store-for-physicians.html/":
        "_posts/2016-10-28-what-2017-has-in-store-for-physicians-by-aiden-spencer-aidenspencer15.md",
    "/2018/10/pregbuddys-year-with-google-launchpad-by-sivareena-s-l.html/":
        "_posts/2018-10-11-pregbuddys-year-with-google-launchpad-by-sivareena-s-l-sarikasivareena.md",
}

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
    items += [(rel, "https://hcitexpert.com" + old) for old, rel in EXTRA.items()]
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
