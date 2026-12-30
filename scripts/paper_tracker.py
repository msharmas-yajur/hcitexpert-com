#!/usr/bin/env python3
"""Paper Tracker: collects the papers and headlines shown at /papers/.

Reads the topics in `_data/paper_topics.json` and writes `_data/paper_tracker.json`,
which `_pages/papers.html` renders. `.github/workflows/paper-tracker.yml` runs it daily.

For each topic
  1. Search arXiv with the topic's query, newest first, within its window of days.
     (arXiv matches plurals by itself; listing both forms only makes it time out.)
     Topics with "huggingface": true also take matching Hugging Face daily papers.
     Topics with "europepmc" also take journal articles from Europe PMC.
  2. Keep a paper only if its title or abstract matches at least one term from
     every list in "all_of" (arXiv's own matching is loose). "*" is a wildcard.
  3. Rank: Hugging Face upvotes, topic match and age combined (see `score`).

It also writes `_data/researchers.json` for /papers/researchers/: the people with the most
papers in each topic over its "people_days" (see `researchers`).

It also writes `_data/home_papers.json`: the paper shown for each topic under "Top papers
right now" on the home page. A paper leaves after HOME_DAYS days there and the topic's next
best takes its place (see `home_papers`). The ranking on /papers/ is not affected.

Paper text is never rewritten. The slides on the page are the authors' abstract,
split into parts by sentence. Journal abstracts are kept only when the article is open
access under a Creative Commons licence; otherwise the card has the title and link.

A source that fails keeps its papers or headlines from the previous run, so one bad
day does not empty the page. The script exits with an error only if every topic's
arXiv search failed.

Usage: python3 scripts/paper_tracker.py
Standard library only.
"""
import argparse
import datetime as dt
import email.utils
import html
import json
import math
import os
import re
import sys
import time
import urllib.error
import urllib.parse
import urllib.request
import xml.etree.ElementTree as ET
from concurrent.futures import ThreadPoolExecutor

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
CONFIG = os.path.join(ROOT, "_data/paper_topics.json")
OUT = os.path.join(ROOT, "_data/paper_tracker.json")
PEOPLE_OUT = os.path.join(ROOT, "_data/researchers.json")
HOME_OUT = os.path.join(ROOT, "_data/home_papers.json")

UA = "Mozilla/5.0 (compatible; HCITExpertPaperTracker/1.0; +https://hcitexpert.com/papers/)"
ARXIV = "https://export.arxiv.org/api/query"
HF = "https://huggingface.co/api"
EUROPEPMC = "https://www.ebi.ac.uk/europepmc/webservices/rest/search"

PER_TOPIC = 30       # papers kept per topic
NEWEST = 12          # of those, how many are guaranteed to be the newest matches
SLIDE_CHARS = 430    # longest text on one slide
PEOPLE_MIN = 2       # papers in one topic needed to be listed
PEOPLE_PER_TOPIC = 20
HOME_DAYS = 3        # days a paper may lead its topic on the home page
HOME_MEMORY = 200    # days to remember that a paper was shown there (longer than any topic's window)
ARXIV_PAUSE = 3.2    # arXiv asks for at least 3 seconds between calls

ATOM = "{http://www.w3.org/2005/Atom}"


def warn(msg):
    print(f"warn: {msg}", file=sys.stderr)


def get(url, retries=4, pause=5.0, timeout=60):
    for attempt in range(retries):
        try:
            req = urllib.request.Request(url, headers={"User-Agent": UA})
            with urllib.request.urlopen(req, timeout=timeout) as r:
                return r.read()
        except urllib.error.HTTPError as e:
            if e.code in (401, 403, 404) or attempt == retries - 1:
                raise
            if e.code == 429:
                time.sleep(20)
        except (urllib.error.URLError, TimeoutError, ConnectionError):
            if attempt == retries - 1:
                raise
        time.sleep(pause * (attempt + 1))


# ── Text ──────────────────────────────────────────────────────────────────────

def clean(s):
    """Plain text from arXiv/JATS markup: tags, LaTeX commands and spacing removed."""
    s = html.unescape(s or "")
    s = re.sub(r"</?[a-zA-Z][^>]*>", " ", s)
    for tex, char in ((r"\times", "×"), (r"\pm", "±"), (r"\sim", "~"), (r"\approx", "≈"), (r"\leq", "≤"),
                      (r"\geq", "≥"), (r"\le", "≤"), (r"\ge", "≥"), (r"\rightarrow", "→"), (r"\to", "→"),
                      (r"\alpha", "α"), (r"\beta", "β"), (r"\kappa", "κ"), (r"\tau", "τ"), (r"\lambda", "λ"),
                      (r"\Delta", "Δ"), (r"\mid", " | "), (r"\,", " "), (r"\;", " ")):
        s = re.sub(re.escape(tex) + (r"(?![a-zA-Z])" if tex[-1].isalpha() else ""), char, s)
    s = re.sub(r"\\(?:textbf|textit|emph|texttt|textsc|underline|mathrm|mathbf|text|url)\s*\{([^{}]*)\}", r"\1", s)
    s = re.sub(r"\\href\s*\{[^{}]*\}\s*\{([^{}]*)\}", r"\1", s)
    s = re.sub(r"\\([%$&#_{}])", "\\1", s) if "$" not in s else re.sub(r"\\([%&#_])", r"\1", s)
    s = re.sub(r"(?<!\\)\$([^$]{1,80})\$", lambda m: re.sub(r"[{}]", "", m.group(1)), s)
    s = re.sub(r"\{([^{}]*)\}", r"\1", s)
    s = re.sub(r"\\([a-zA-Z]+|\$)", r"\1", s).replace("---", ", ").replace("--", "-")
    s = s.replace("``", '"').replace("''", '"').replace("~", " ") if "\\" in s or "``" in s else s
    return re.sub(r"\s+", " ", s).strip()


ABBREV = re.compile(r"(?:\b(?:e\.g|i\.e|et al|vs|cf|etc|Fig|Dr|approx|resp|No|St|U\.S|U\.K)\.|\b[A-Z]\.)$")


def sentences(text):
    out, start = [], 0
    for m in re.finditer(r"[.!?][\"')\]]?\s+(?=[\"'(\[]?[A-Z0-9])", text):
        chunk = text[start:m.end()].strip()
        if ABBREV.search(chunk):
            continue
        out.append(chunk)
        start = m.end()
    tail = text[start:].strip()
    return out + ([tail] if tail else [])


APPROACH = re.compile(
    r"\b(?:we|this (?:paper|study|work|article|review|survey|perspective)|here,? we|our (?:study|work|framework|approach|method))\b"
    r".{0,60}?\b(?:propos|introduc|present|develop|stud(?:y|ied)|evaluat|build|built|design|describ|investigat|examin|"
    r"benchmark|compar|analy[sz]|audit|formali[sz]|argu|review|assess|conduct|test|address|explor|creat|releas|train|"
    r"implement|survey|collect|construct|ask)", re.I)
FINDING = re.compile(
    r"\b(?:we (?:find|found|show|observe|demonstrate that)|results?\b.{0,40}\b(?:show|indicate|suggest|demonstrate|reveal)|"
    r"experiments?\b.{0,60}\b(?:show|demonstrate|reveal|indicate)|outperform\w*|achiev(?:es|ed)|reach(?:es|ed)|"
    r"yield(?:s|ed)|attain(?:s|ed)|surpass\w*|findings|improv(?:es|ed) \w+|reduc(?:es|ed) \w+)"
    r"|\d ?%|percentage points", re.I)


def slides(abstract):
    """Split an abstract into Background / Approach / Findings slides, word for word."""
    sents = sentences(abstract)
    if not sents:
        return []
    start = next((i for i, s in enumerate(sents) if APPROACH.search(s)), None)
    if start is None:
        parts = [("Abstract", sents)]
    else:
        found = next((i for i in range(start + 1, len(sents)) if FINDING.search(sents[i])), len(sents))
        parts = [("Background", sents[:start]), ("Approach", sents[start:found]), ("Findings", sents[found:])]
    out = []
    for label, part in parts:
        text = ""
        for s in part:
            if text and len(text) + len(s) + 1 > SLIDE_CHARS:
                out.append({"label": label, "text": text})
                text = s
            else:
                text = f"{text} {s}".strip()
        if text:
            out.append({"label": label, "text": text})
    return out


def term_regex(term):
    body = r"\w*".join(re.escape(p) for p in term.split("*"))
    return re.compile(rf"(?<!\w){body}(?!\w)", re.I)


def topic_match(topic, title, abstract):
    """Number of distinct topic terms matched (title counts double); 0 if out of topic.

    "first_min" asks for more than one hit in the first list, so that a paper that only
    mentions a term in passing stays out. "boost" terms are optional and lift a paper."""
    total = 0
    for i, group in enumerate(topic["_re"]):
        hits = sum(2 if rx.search(title) else 1 if rx.search(abstract) else 0 for rx in group)
        if hits < (topic.get("first_min", 1) if i == 0 else 1):
            return 0
        total += hits
    if any(rx.search(title) for rx in topic["_boost"]):
        total += 8
    elif any(rx.search(abstract) for rx in topic["_boost"]):
        total += 4
    return total


# ── Sources ───────────────────────────────────────────────────────────────────

def bare_id(aid):
    return re.sub(r"v\d+$", "", aid.strip())


def arxiv_search(query, start, end, limit=500):
    q = f"({query}) AND submittedDate:[{start:%Y%m%d}0000 TO {end:%Y%m%d}2359]"
    url = ARXIV + "?" + urllib.parse.urlencode({
        "search_query": q, "max_results": limit, "sortBy": "submittedDate", "sortOrder": "descending"})
    root = ET.fromstring(get(url))
    out = []
    for e in root.iter(ATOM + "entry"):
        aid = bare_id(e.findtext(ATOM + "id", "").rsplit("/abs/", 1)[-1])
        if not re.match(r"[\w.-]+(/\d+)?$", aid):
            continue
        out.append({
            "id": aid,
            "title": clean(e.findtext(ATOM + "title")),
            "abstract": clean(e.findtext(ATOM + "summary")),
            "authors": [clean(a.findtext(ATOM + "name")) for a in e.iter(ATOM + "author")],
            "date": e.findtext(ATOM + "published", "")[:10],
            "source": "arXiv",
            "url": f"https://arxiv.org/abs/{aid}",
        })
    return out


def hf_daily(start, end):
    """Hugging Face daily papers in the window: {arXiv id: paper with upvotes, code, organisation}."""
    def day(d):
        try:
            return json.loads(get(f"{HF}/daily_papers?date={d:%Y-%m-%d}&limit=100", retries=2, pause=2))
        except Exception as e:  # noqa: BLE001 - one missing day is not fatal
            warn(f"Hugging Face {d}: {e}")
            return []
    days = [start + dt.timedelta(days=i) for i in range((end - start).days + 1)]
    with ThreadPoolExecutor(4) as threads:
        feeds = list(threads.map(day, days))
    out = {}
    for item in (i for feed in feeds for i in feed):
        p = item.get("paper") or {}
        aid = bare_id(p.get("id") or "")
        if not aid:
            continue
        out[aid] = {
            "id": aid,
            "title": clean(p.get("title")),
            "abstract": clean(p.get("summary")),
            "authors": [clean(a.get("name")) for a in p.get("authors") or []],
            "date": (p.get("publishedAt") or "")[:10],
            "source": "arXiv",
            "url": f"https://arxiv.org/abs/{aid}",
            **hf_fields(p),
        }
    return out


def hf_fields(p):
    code = p.get("githubRepo") or ""
    return {
        "upvotes": p.get("upvotes") or 0,
        "code": code if code.startswith("https://github.com/") else None,
        "stars": p.get("githubStars"),
        "org": clean((p.get("organization") or {}).get("fullname")) or None,
    }


def hf_lookup(paper):
    """Upvotes and code link for a paper that was not in the daily feed (most are not on HF)."""
    try:
        paper.update(hf_fields(json.loads(get(f"{HF}/papers/{paper['id']}", retries=2, pause=2, timeout=20))))
    except urllib.error.HTTPError as e:
        if e.code != 404:
            warn(f"Hugging Face paper {paper['id']}: {e}")
    except Exception as e:  # noqa: BLE001 - upvotes are optional
        warn(f"Hugging Face paper {paper['id']}: {e}")


def europepmc_search(query, start, end, limit=60):
    q = f"({query}) AND (FIRST_PDATE:[{start} TO {end}]) AND (LANG:eng)"
    url = EUROPEPMC + "?" + urllib.parse.urlencode({
        "query": q, "format": "json", "resultType": "core", "pageSize": limit, "sort": "P_PDATE_D desc"})
    out = []
    for r in json.loads(get(url)).get("resultList", {}).get("result", []):
        if not r.get("title") or not r.get("id"):
            continue
        open_text = r.get("isOpenAccess") == "Y" and (r.get("license") or "").lower().startswith("cc")
        journal = ((r.get("journalInfo") or {}).get("journal") or {}).get("title")
        publisher = (r.get("bookOrReportDetails") or {}).get("publisher")
        doi = r.get("doi") or ""
        out.append({
            "id": f"{r.get('source', 'MED')}-{r['id']}",
            "title": clean(r["title"]).rstrip("."),
            "abstract": clean(r.get("abstractText")),
            "show_abstract": open_text,
            "authors": [clean(a.get("fullName")) for a in (r.get("authorList") or {}).get("author", []) if a.get("fullName")],
            "date": r.get("firstPublicationDate") or "",
            "source": clean(journal or publisher or "Journal article").split(" : ")[0],
            "url": f"https://doi.org/{doi}" if re.match(r"10\.\d{4,}/\S+$", doi)
                   else f"https://europepmc.org/article/{r.get('source', 'MED')}/{r['id']}",
        })
    return out


# ── Ranking ───────────────────────────────────────────────────────────────────

def score(paper, match, window, today):
    """Upvotes count most (log scale), then how well the paper fits the topic, then how new it is."""
    age = max(0, (today - dt.date.fromisoformat(paper["date"])).days)
    return 2 * math.log2(1 + (paper.get("upvotes") or 0)) + min(match, 16) / 2 + 4 * (1 - age / max(window, 1))


def valid_date(p, start, end):
    try:
        return start <= dt.date.fromisoformat(p["date"]) <= end
    except (ValueError, KeyError):
        return False


def collect(config, previous, today):
    hf_days = max(t["people_days"] for t in config["topics"] if t.get("huggingface"))
    hf = hf_daily(today - dt.timedelta(days=hf_days), today)
    papers, ranked, failures = {}, {}, 0
    pool = {}  # every matching arXiv paper in its topic's "people_days", for the researchers page

    for topic in config["topics"]:
        topic["_re"] = [[term_regex(t) for t in group] for group in topic["all_of"]]
        topic["_boost"] = [term_regex(t) for t in topic.get("boost", [])]
        start = today - dt.timedelta(days=topic["days"])
        people_start = today - dt.timedelta(days=topic["people_days"])
        found = {}
        kept = [p for p in previous.get("papers", []) if topic["key"] in p.get("topics", {})]
        try:
            # The broad topic has thousands of papers, so it stops at its own window; its
            # researchers are counted from the Hugging Face daily papers instead.
            since = start if topic.get("huggingface") else min(start, people_start)
            found.update({p["id"]: p for p in arxiv_search(topic["arxiv"], since, today,
                                                           200 if topic.get("huggingface") else 500)})
        except Exception as e:  # noqa: BLE001 - keep the previous run's papers
            warn(f"arXiv, {topic['key']}: {e}")
            failures += 1
            found.update({p["id"]: restore(p) for p in kept if p["source"] == "arXiv"})
        time.sleep(ARXIV_PAUSE)
        if topic.get("huggingface"):
            found.update({k: p for k, p in hf.items() if k not in found})
        if topic.get("europepmc"):
            try:
                found.update({p["id"]: p for p in europepmc_search(topic["europepmc"], start, today)})
            except Exception as e:  # noqa: BLE001
                warn(f"Europe PMC, {topic['key']}: {e}")
                found.update({p["id"]: restore(p) for p in kept if p["source"] != "arXiv"})
        matches = {}
        for pid, p in found.items():
            m = topic_match(topic, p["title"], p["abstract"])
            if m and p["source"] == "arXiv" and valid_date(p, people_start, today) and (
                    pid in hf or not topic.get("huggingface")):
                pool.setdefault(pid, {**p, "in": set()})["in"].add(topic["key"])
            if m and valid_date(p, start, today):
                papers.setdefault(pid, {**p, **{k: hf[pid][k] for k in ("upvotes", "code", "stars", "org") if pid in hf}})
                matches[pid] = m
        ranked[topic["key"]] = matches

    # Upvotes for papers outside the daily feed; the broad topic is left to the feed itself.
    broad = {t["key"] for t in config["topics"] if t.get("huggingface")}
    need = {pid for key, m in ranked.items() if key not in broad for pid in m
            if "upvotes" not in papers[pid] and papers[pid]["source"] == "arXiv"}
    with ThreadPoolExecutor(4) as threads:
        list(threads.map(hf_lookup, (papers[pid] for pid in need)))

    chosen = {}
    for topic in config["topics"]:
        m = ranked[topic["key"]]
        best = sorted(m, key=lambda i: (-score(papers[i], m[i], topic["days"], today), i))
        newest = sorted(m, key=lambda i: (papers[i]["date"], m[i], i), reverse=True)[:NEWEST]
        keep = set(newest) | set([i for i in best if i not in newest][:PER_TOPIC - len(newest)])
        for rank, pid in enumerate((i for i in best if i in keep), 1):
            chosen.setdefault(pid, {})[topic["key"]] = rank
    return papers, chosen, failures, pool


def researchers(pool, topics):
    """People with the most papers in each topic.

    A name can belong to several people, so papers under one name count together only if they
    are linked by another shared author; the largest linked set is used. When a whole team
    shares exactly the same papers, only its first and last authors are listed."""
    by_name = {}
    for pid, p in pool.items():
        for name in dict.fromkeys(p["authors"]):
            if len(name.split()) > 1 and not re.search(r"\b(?:team|group|lab|consortium|collaboration)\b", name, re.I):
                by_name.setdefault(name, []).append(pid)
    people = []
    for name, pids in by_name.items():
        sets = []  # (papers, co-authors) of each linked set
        for pid in pids:
            ids, others = {pid}, set(pool[pid]["authors"]) - {name}
            for old in [x for x in sets if x[1] & others]:
                sets.remove(old)
                ids, others = ids | old[0], others | old[1]
            sets.append((ids, others))
        ids = max((x[0] for x in sets), key=lambda x: (len(x), max(pool[i]["date"] for i in x)))
        counts = {k: sum(1 for i in ids if k in pool[i]["in"]) for k in topics}
        if max(counts.values()) >= PEOPLE_MIN:
            people.append({"name": name, "ids": ids, "counts": counts})

    teams = {}
    for x in people:
        teams.setdefault(frozenset(x["ids"]), []).append(x)
    kept = []
    for ids, members in teams.items():
        order = pool[max(ids, key=lambda i: pool[i]["date"])]["authors"]
        members.sort(key=lambda x: order.index(x["name"]))
        kept += members if len(members) <= 2 else [members[0], members[-1]]

    def rank(x, n):
        return (-n, -sum(pool[i].get("upvotes") or 0 for i in x["ids"]),
                -dt.date.fromisoformat(max(pool[i]["date"] for i in x["ids"])).toordinal(), x["name"])

    listed = {}
    for k in topics:
        best = sorted((x for x in kept if x["counts"][k] >= PEOPLE_MIN), key=lambda x: rank(x, x["counts"][k]))
        for place, x in enumerate(best[:PEOPLE_PER_TOPIC], 1):
            slug = re.sub(r"[^\w]+", "-", x["name"].lower()).strip("-")
            listed.setdefault(slug, {**x, "id": slug, "ranks": {}})["ranks"][k] = place
    out = []
    # Like the papers: each topic's first person, then each topic's second, and so on.
    def turn(x):
        return min((place, topics.index(k)) for k, place in x["ranks"].items())
    for x in sorted(listed.values(), key=turn):
        ids = sorted(x["ids"], key=lambda i: (pool[i]["date"], i), reverse=True)
        partners = {}
        for i in ids:
            for a in pool[i]["authors"]:
                if a != x["name"]:
                    partners[a] = partners.get(a, 0) + 1
        frequent = sorted((a for a in partners if partners[a] > 1), key=lambda a: (-partners[a], a))[:3]
        out.append({
            "id": x["id"], "name": x["name"], "count": len(ids),
            "topics": {k: {"rank": x["ranks"][k], "count": x["counts"][k]} for k in x["ranks"]},
            "with": frequent,
            "papers": [{"id": i, "title": pool[i]["title"], "url": pool[i]["url"], "date": pool[i]["date"]} for i in ids],
        })
    return out


def restore(p):
    """A paper as saved by an earlier run, back in the shape the sources return."""
    names = p["authors"]
    return {**p, "abstract": " ".join(s["text"] for s in p["slides"]), "show_abstract": bool(p["slides"]),
            "authors": names, "author_count": p.get("author_count", len(names))}


def record(p, topics, people):
    shown = p.get("show_abstract", True)
    return {
        "id": p["id"],
        "title": p["title"],
        "authors": p["authors"][:3],
        "author_count": p.get("author_count", len(p["authors"])),
        "org": p.get("org"),
        "date": p["date"],
        "source": p["source"],
        "url": p["url"],
        "pdf": f"https://arxiv.org/pdf/{p['id']}" if p["source"] == "arXiv" else None,
        "code": p.get("code"),
        "stars": p.get("stars"),
        "upvotes": p.get("upvotes") or 0,
        "topics": topics,
        "best": min(topics.values()),
        "people": people.get(p["id"], []),
        "slides": slides(p["abstract"]) if shown else [],
    }


# ── Home page ─────────────────────────────────────────────────────────────────

def home_papers(rows, topic_keys, previous, today):
    """The paper to show for each topic on the home page, and the days each paper has been shown.

    Each topic shows its best ranked paper that has not had its turn. A turn lasts HOME_DAYS days,
    or less if a paper that has never been shown ranks higher; after it the paper does not come
    back, under any topic. Only when every paper of a topic has had its turn does the one shown
    longest ago get another. No paper is shown under two topics on the same day. Running twice on
    one day counts as one day.

    `previous` is the last saved result: {"shown": [{"topic", "id"}], "days": {id: [dates]}}."""
    days = {i: set(d) for i, d in previous.get("days", {}).items()}
    last = max((d for dates in days.values() for d in dates), default=None)
    if last:  # days without a run: the last papers stayed on the page
        d = dt.date.fromisoformat(last) + dt.timedelta(days=1)
        while d < today:
            for s in previous.get("shown", []):
                days.setdefault(s["id"], set()).add(f"{d}")
            d += dt.timedelta(days=1)
    for dates in days.values():
        dates.discard(f"{today}")
    current = {s["id"]: s["topic"] for s in previous.get("shown", [])}

    def has_turn(i, key):
        """Never shown, or in the middle of its days (it then stays under the same topic)."""
        return current.get(i, key) == key and (not days.get(i) or (i in current and len(days[i]) < HOME_DAYS))

    shown, used = [], set()
    for key in topic_keys:
        ranked = [r["id"] for r in sorted((r for r in rows if key in r["topics"]), key=lambda r: r["topics"][key])]
        ranked = [i for i in ranked if i not in used]
        pick = next((i for i in ranked if has_turn(i, key)), None)
        if pick is None and ranked:
            pick = min(ranked, key=lambda i: max(days.get(i) or [""]))
            if pick not in current or len(days.get(pick, ())) >= HOME_DAYS:
                days[pick] = set()  # a new turn
        if pick is not None:
            used.add(pick)
            shown.append({"topic": key, "id": pick})
    for s in shown:
        days.setdefault(s["id"], set()).add(f"{today}")
    oldest = f"{today - dt.timedelta(days=HOME_MEMORY)}"
    return {
        "updated": f"{today}",
        "shown": shown,
        "days": {i: sorted(d) for i, d in sorted(days.items(), key=lambda x: (max(x[1] or [""]), x[0]), reverse=True)
                 if d and max(d) >= oldest},
    }


# ── Headlines ─────────────────────────────────────────────────────────────────

def parse_date(s):
    s = (s or "").strip()
    try:
        return email.utils.parsedate_to_datetime(s).date()
    except (TypeError, ValueError):
        pass
    try:
        return dt.date.fromisoformat(s[:10])
    except ValueError:
        return None


def parse_feed(data):
    """(title, link, date) from an RSS, Atom or Google News sitemap document."""
    def local(el):
        return el.tag.rsplit("}", 1)[-1]
    for item in ET.fromstring(data.strip()).iter():
        if local(item) not in ("item", "entry", "url"):
            continue
        title = link = date = None
        for el in item.iter():
            name, text = local(el), (el.text or "").strip()
            if name == "title" and not title:
                title = clean(text)
            elif name in ("link", "loc") and not link:
                link = text or (el.get("href") if el.get("rel", "alternate") == "alternate" else None)
            elif name in ("pubDate", "published", "updated", "publication_date", "date") and not date:
                date = parse_date(text)
        if title and link and link.startswith("https://") and date:
            yield title, link, date


def headlines(group, previous, today, days=60):
    old = next((g for g in previous.get("news", []) if g["key"] == group["key"]), {}).get("items", [])

    def one(feed):
        match = [term_regex(t) for t in feed.get("match", [])]
        try:
            rows = [{"title": t, "url": u, "date": f"{d}", "source": feed["source"]}
                    for t, u, d in parse_feed(get(feed["url"], retries=2, pause=3, timeout=30))
                    if today - dt.timedelta(days=days) <= d <= today + dt.timedelta(days=1)
                    and (not match or any(rx.search(t) for rx in match))]
        except Exception as e:  # noqa: BLE001 - keep this feed's previous headlines
            warn(f"feed {feed['source']}: {e}")
            rows = [i for i in old if i["source"] == feed["source"]]
        return sorted(rows, key=lambda i: i["date"], reverse=True)[:group["per_feed"]]

    with ThreadPoolExecutor(4) as threads:
        rows = [i for feed in threads.map(one, group["feeds"]) for i in feed]
    rows = list({i["url"]: i for i in rows}.values())
    rows.sort(key=lambda i: i["date"], reverse=True)
    return {"key": group["key"], "name": group["name"], "items": rows[:group["items"]]}


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.parse_args()

    with open(CONFIG, encoding="utf-8") as f:
        config = json.load(f)
    previous = {}
    if os.path.exists(OUT):
        with open(OUT, encoding="utf-8") as f:
            previous = json.load(f)

    now = dt.datetime.now(dt.timezone.utc)
    papers, chosen, failures, pool = collect(config, previous, now.date())
    if failures == len(config["topics"]):
        sys.exit("error: every arXiv search failed; keeping the previous data")
    topic_keys = [t["key"] for t in config["topics"]]
    if failures and os.path.exists(PEOPLE_OUT):  # counts would be too low: keep the last full list
        with open(PEOPLE_OUT, encoding="utf-8") as f:
            people = json.load(f)
    else:
        people = {"min": PEOPLE_MIN, "updated": f"{now:%Y-%m-%d}", "people": researchers(pool, topic_keys)}
    listed_on = {}  # paper -> the listed researchers who wrote it
    for x in people["people"]:
        for p in x["papers"]:
            listed_on.setdefault(p["id"], []).append({"id": x["id"], "name": x["name"]})
    rows = [record(papers[pid], topics, listed_on) for pid, topics in chosen.items()]
    # Default order: each topic's best paper, then each topic's second best, and so on.
    order = topic_keys
    rows.sort(key=lambda r: (r["best"], min(order.index(k) for k, v in r["topics"].items() if v == r["best"])))
    result = {
        "updated": f"{now:%Y-%m-%dT%H:%M:%SZ}",
        "counts": {k: sum(1 for r in rows if k in r["topics"]) for k in order},
        "papers": rows,
        "news": [headlines(g, previous, now.date()) for g in config["news"]],
    }
    shown_before = {}
    if os.path.exists(HOME_OUT):
        with open(HOME_OUT, encoding="utf-8") as f:
            shown_before = json.load(f)
    home = home_papers(rows, topic_keys, shown_before, now.date())
    for path, data in ((OUT, result), (PEOPLE_OUT, people), (HOME_OUT, home)):
        with open(path, "w", encoding="utf-8") as f:
            json.dump(data, f, ensure_ascii=False, indent=1)
            f.write("\n")
    print(f"{len(rows)} papers, {len(people['people'])} researchers {result['counts']}; headlines "
          + ", ".join(f"{g['key']} {len(g['items'])}" for g in result["news"])
          + "; home page " + ", ".join(f"{s['topic']} {s['id']}" for s in home["shown"]))


if __name__ == "__main__":
    main()
