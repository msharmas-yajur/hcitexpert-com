# HCITExperts Blog: Publisher Memory

This file is the working memory for any Claude session acting as the **publisher** of
the HCITExperts Blog (hcitexpert.com, Jekyll on GitHub Pages). It exists so that a new
session can pick up exactly where a previous one stopped, for example after a crash.
Read it fully before doing anything. When you finish a session's work, update the
"State" and "Change log" sections so the next session inherits your context.

Everything here is about process and state. It holds no secrets, and none should be added.

---

## 0. Editorial direction set by the owner (read first)

- **Geography focus (near term, from 2026-11-15): India, the Middle East and the US.**
  These are the three markets the owner tracks for their solutions (Caladrius, Yajur).
  Research and examples should draw from all three, and content should be publishable
  across them. In practice:
  - **Radar PHR spotlight:** exactly one PHR app each from India, the Middle East and the
    US, from primary sources, no repeats within three Radar issues.
  - **Frontier:** default framing is still an Indian health-IT audience, but add examples
    or regulation from the Middle East (GCC first) and the US where the scenario allows,
    each from a primary source, never forced. Record `regions: [..]` in the ledger entry
    and vary angles so all three appear over time.
  - **Radar papers:** `research_radar.py` tags each paper with the focus markets its title
    or abstract names (`geo`). In Issue 001 none of the ten Track 1 papers named a setting,
    so geography has to come mostly from the apps and the Frontier. Never re-rank or
    substitute papers for geography.
  - Never describe something as from a market unless its own source says so.
- **Biomedical research agents** (owner request, 2026-11-15) are now a Radar track (Track 3): a short separate section of three papers in every Radar edition from Issue 002 (Radar process v3). Never merged into the ten clinical papers.

## 1. Quick start: what do I do today?

1. `git checkout main && git pull --rebase origin main` (a sandbox session restricted to a
   feature branch: see section 8).
2. Read the two runbooks, which are the source of truth for each edition:
   - `scripts/clinical-frontier-runbook.md` (**The Clinical Frontier**)
   - `scripts/research-radar-runbook.md` (**The Research Radar**)
3. Decide which edition runs, using **Step 0** of either runbook. In short:
   - If a Frontier or Radar post for today (going by its `description` prefix; other posts do not
     count) or a ledger entry for today already exists, today
     is done unless the owner explicitly asks for a second edition.
   - Otherwise take the most recent entry across `_data/clinical_frontier_covered.yml` and
     `_data/research_radar_covered.yml`. If it is a **Frontier**, today is a **Radar**.
     If it is a **Radar**, today is a **Frontier**.
   - Tie-break: if both ledgers share the latest date (a double-edition day), the Radar
     counts as the later edition, so the next day is a Frontier.
4. Follow that edition's runbook end to end, including the maker-checker gate. **Nothing
   is published until an independent checker returns APPROVED, or clears it in the final
   pass** (owner's decision, 2026-12-30; Frontier runbook, "Final pass").

## 2. Repo map

| Path | What it is |
|---|---|
| `_posts/` | All posts. File name `YYYY-MM-DD-slug.md`. |
| `_data/clinical_frontier_covered.yml` | Frontier ledger: one entry per published Frontier (angle, models, sources). `held:` lists skipped days. |
| `_data/research_radar_covered.yml` | Radar ledger: window, pool counts, the ten papers with rank basis, skipped candidates. Separate issue numbers. |
| `scripts/clinical-frontier-runbook.md` | Frontier procedure, house style, checker procedure, publish steps. |
| `scripts/research-radar-runbook.md` | Radar procedure, article format, paper-level checker procedure. |
| `scripts/research_radar.py` | Deterministic Radar shortlist builder (stdlib only). `--track main` (default, the ten papers) and `--track phr` (personal health records and health apps), `--track agents` (biomedical research agents), `--exclude <json...>` (one or more files) to keep other tracks' papers out, `--allow <ids>` to bring back papers skipped on reading. |
| `.github/workflows/jekyll.yml` | Deploys on **push to `main`**. A merge to `main` publishes. |
| `DESIGN.md` | Visual design reference for the site (not editorial guidance). |

Other posts exist that are not part of either edition (for example the owner-written
"Building the Caladrius PHR with agents" series, front matter `series:`). Do not edit
earlier posts. See section 7 for that series.

## 3. The two editions

**The Clinical Frontier** (issue numbers = Frontier ledger count + 1): a newsletter on how a
fresh frontier-lab or AI-hardware update applies to one healthcare scenario, for an Indian
health-IT audience. Sources are primary lab announcements. One `angle` (scenario) per
issue, never repeated (it is the ledger key).
**Length and research standard (owner, 2026-11-19):** body about 2,000 words (1,800 to 2,200), built
from research across the world, not one lab post: at least three sources from outside the lab
announcement, from at least two countries, one of them not the vendor's. See the Frontier runbook,
"Look around the world".

**The Research Radar** (alternate days, its own issue numbers = Radar ledger count + 1):
a review of the ten highest-ranked recent arXiv preprints on digital health and clinical
AI, plus a **personal health records (PHR) spotlight in every edition**: three PHR and
health-app preprints and three live PHR apps researched from primary sources. The
shortlists are produced by a script, not hand-picked. The **methodology goes at the end
of the article** ("How this issue was made", opening with a process version line), so
readers can review how it was made; any new concept or process added to the Radar gets
its own entry there. Process version history lives in the Radar runbook. From **Issue 002** (process v3) there is also a short **biomedical research agents** section (Track 3), three papers, ranked separately.

Shared rules (full detail in the runbooks):
- **No em dashes or en dashes anywhere**, including title and front matter. Ranges are
  "30 to 40" or "5-10".
- Newsletter format: masthead blockquote with series, date, issue number; "In this issue"
  bullets; short bold-headed sections; consistent sign-off. Front matter fields as in the
  runbook (`description`, `keywords`, `reading_time`, `mentions`, `faq`, `image`).
- Set the front matter `date` to the **current IST time immediately before the push**
  (`TZ=Asia/Kolkata date '+%Y-%m-%d %H:%M:%S +0530'`). Jekyll skips future-dated posts.
- Append the ledger entry in the **same commit** as the post.
- Verify after deploy: the post URL returns 200 and appears in `https://hcitexpert.com/feed.xml`.

## 4. Research Radar: how the shortlist works

`python3 scripts/research_radar.py --days 14 --top 10 --reserve 10 --out <json> --md <md>`

1. **Pool:** arXiv API, last N days, 14 categories (cs.AI/CL/LG/CV/CY/HC/IR/MA, eess.IV/SP,
   stat.AP/ML, q-bio.QM, physics.med-ph) whose abstract matches a health term, plus any
   category for "digital health". Plus Hugging Face daily papers for the same days.
2. **Scope filter:** a paper needs a minimum **relevance score of 3** (distinct health
   terms; a title match counts double). This was added after the first dry run: a single
   generic word ("diagnostic", "triage", "clinical" mentioned once) let off-topic ML
   papers through and, ranked by upvotes, they took the top slots. Do not lower it
   without re-checking the top ten by eye.
3. **Rank:** primary = Hugging Face upvotes (descending). Papers **not featured on
   Hugging Face** rank after those, by keyword relevance, then recency. Each row records
   its `rank_basis`.
4. **Be honest about the criterion.** Hugging Face features few health papers (Issue 001:
   7 of 194 in scope; counts of 1 to 10 upvotes), so most of the ten are usually ranked by
   the fallback. The article must state the split and the `as_of` time, and must never
   call a fallback-ranked paper "popular" or "most upvoted".
5. **Reading step:** read every abstract (full text before saying anything the abstract
   does not). Substitute from the `reserve` if a paper is out of scope on reading; record
   it under `skipped` in the ledger and say so in the method note. Also read the arXiv
   `comment` field: it can show acceptance at a venue (Issue 001 had two such papers).

**Track 2 (PHR spotlight).** `--track phr --days 90 --top 3 --reserve 10 --exclude <track 1 json>`.
The window is 90 days because very few preprints a fortnight mention PHRs or health apps
(a 15-day window returned 0 or 1 per phrase). A paper needs a PHR/health-app anchor term
and a general health score of 2. In Issue 001 all nine in-scope papers were fallback-ranked
(none on Hugging Face), and the article says so. The runbook (Steps 1 and 3) also sets the
rules for **researching the three apps**: different health-system contexts, a recent update
or announcement on the operator's or government's **own pages**, described only from them,
shipped vs planned kept apart, figures attributed, **never a "top" or "trending" ranking
and never a claim to have tested an app**, no repeat of a featured app within three Radar
issues unless there is a new announcement.

**Track 3 (biomedical research agents).** `--track agents --days 14 --top 3 --reserve 12
--exclude <track 1 json> <track 2 json> [--allow <ids skipped on reading>]`. A paper must
match **both** an agent term and a biomedical-science term (track relevance 4 or more);
clinical terms do not count. It is a separate track because AI-for-science papers draw far
more Hugging Face upvotes than clinical ones (the Issue 001 skipped paper had 10 upvotes vs
4 for the next clinical one) and would crowd out the clinical ten. Framing is a hard rule:
**research tools for biomedical science, not clinical care**; state data provenance and
evaluation type (benchmark, simulation, in silico, wet lab) from the full text. A dry run on
1 to 15 Nov 2026 gave 314 candidates and 19 to 20 in scope, with on-topic papers (a protein
complex auto-research agent, an AI scientist for drug discovery, protein-ligand pose ranking
agents, agent memory for biomedical LLMs).

**Per-track exclusion (fixed 2026-11-15).** `covered_ids(track)` excludes every *featured*
paper for all tracks, but a *skipped* paper (ledger lines with `reason:`) only for the
track that skipped it (`track:` on the line, default main), so it can still be considered
elsewhere. `--exclude` takes whole shortlists, so a paper you skipped on reading must be
passed with `--allow` or it will be excluded again (this is how the Issue 001 agent-audit
paper, arXiv:2611.01527, returns as rank 1 in Track 3).

## 5. The maker-checker gate, and the lessons from Issue 001

The checker is a **fresh subagent** given only the draft path and the runbooks (never the
maker's notes or conclusions). It re-derives each claim from the primary source, marks it
VERIFIED / UNSUPPORTED / WRONG / NO PRIMARY SOURCE, and returns APPROVED or CHANGES
REQUIRED, with each point labelled FACT or WORDING. Up to 3 passes, a new checker each
time. If pass 3 leaves only WORDING and SMALL FACT points: correct the facts from their
primary sources, fix the wording, have one more new checker look at the whole draft, and
publish unless it finds a FACT point (the final pass, owner's decision of 2026-12-30).
Otherwise do not publish: use the one restart as that edition's runbook says, or record
the day in `held`.

What actually went wrong (use this as a pre-flight list *before* sending a draft to a checker):

1. **Paper and source content was almost never the problem.** Titles, authors, dates and
   numbers verified on every pass. **The maker's own synthesis sentences were the problem**:
   "In this issue" bullets, "Patterns" bullets, takeaways, FAQ answers, the description.
2. Each pass found a different sentence that turned one paper's result into a trend or a
   field-wide claim ("benchmarks keep finding...", "models are getting smaller, faster and
   more clinician-evaluated", "two papers focus on efficiency", "most have not been peer
   reviewed", "whole care pathways remain hard"). Fixing one word at a time did not
   converge. What worked: **rewrite synthesis lines as strictly attributable statements**
   ("NPCBench reports...", "the Mixed Signals authors say...") and drop counts and
   generalisations.
3. Before sending to a checker, check every synthesis sentence for: (a) a claim about more
   than one paper, is it true of *each* paper named? (b) words like "efficiency", "edge",
   "benchmark", "peer reviewed", "validated", "trend", "keep", "most" that the abstracts do
   not literally support; (c) timing words ("this week") against each source's real date;
   (d) a vendor claim stated as fact instead of attributed ("NVIDIA says...").
4. Absence claims ("the abstract gives no figures", "no accuracy figures") are accepted
   only if the checker confirms the abstract really omits it.
5. The Frontier gate caught real errors too: Claude answers in writing by default (not
   aloud); Google's note-taker notifies participants (it does not ask their permission);
   Anthropic's "not available to HIPAA-ready configurations" must not be rewritten as
   "not for patient data".
6. **Issue 001 exceeded the pass limit.** Three passes plus the one restart (six checkers)
   all returned CHANGES REQUIRED; the owner then explicitly authorised one further pass,
   which approved the text. The published text is exactly the approved text (optional
   checker notes were not applied afterwards, because any edit after approval means the
   shipped text is not the approved text). Never extend the pass limit on your own
   authority; ask the owner. (Since 2026-12-30 the owner allows one exception, the final
   pass in the Frontier runbook.)
7. **Abstracts omit data provenance (found while updating Issue 001 to v2).** A spotlight
   paper's abstract did not say its dataset was semi-synthetic (the full text's ethics
   section says no real patient or wearable data were used and findings should not be
   taken as validated on real-world data), and another study's full text limited its cohort
   to English-speaking US adults on Android with 42.3% of conversations ending before
   completion. Always read the methods and limitations or ethics sections of the full text
   for every spotlight paper, and say when a caveat comes from the full text. I also
   wrote "wearable" data into a summary of a paper from its abstract's framing; a checker
   caught it by reading the PDF.
8. **The Issue 001 v2 update also exceeded the pass limit.** Three passes, then the one
   permitted restart (three more), then one extra pass the owner authorised: seven checkers
   in all. Paper content, app facts, numbers, upvotes and links verified every time. What
   failed was marking: details taken from full texts and how the article described them
   (see item 7). The last pass flagged one unmarked "semi-synthetic" parenthetical in a
   synthesis line; I deleted it (a pure deletion, diff-verified) and the owner chose to merge
   without a further pass. So the shipped text differs from the last checked text by that one
   deletion. Lesson: when the full text supplies a detail, mark it where it first appears and
   keep every synthesis line free of unmarked full-text details, or leave the detail out.
9. Length: the Radar body ran about 2,300 words against the runbook's 1,200 to 1,800
   target. The checker treats length as advisory. Consider tightening the entry template.

## 6. State and backlog (as of 2026-11-15)

**Published today (both live, verified 200 and in the feed):**
- Clinical Frontier Issue 035, angle `chart-review-and-clinical-meeting-capture-india`
  (NVIDIA / Dyania Health Synapsis AI; Claude Meetings; Google Meet "Take notes for me";
  a proposed capture, draft, clinician attestation, EHR commit pattern using FHIR
  Composition and DocumentReference). Frontier ledger: 35 entries, none held.
- Research Radar Issue 001, window 1 to 15 Nov 2026, pool 665, in scope 194, six of ten
  ranked by upvotes and four by fallback, one candidate skipped on reading. Radar ledger:
  1 entry, none held.
- **Issue 001 was then updated to Radar process version 2** (at the owner's request): the
  method note moved to the end ("How this issue was made") and a PHR spotlight was added
  (papers 2610.41437, 2610.23851, 2610.31467; apps **Aarogya Setu 2.0 (India), Sehhaty
  (Saudi Arabia, Middle East), Google Health app (US)**, so those three apps are not repeated
  in Radar Issues 002 to 004 unless they have a new announcement). An NHS App entry was
  drafted and then replaced when the owner set the geography focus. **Merged and live via PR #8.**
  The live text equals the last text a checker saw, minus one deleted phrase (see section 5, item 8);
  the owner explicitly waived a re-check of that pure deletion.

**Radar process v3 is defined** (Track 3, biomedical research agents). It has not yet appeared
in a published issue; it first applies to Radar Issue 002.

**Next edition due:** a **Clinical Frontier, Issue 036** (the last entry is a double-edition
day, and the tie-break makes the Radar the latest). The next Radar will be Issue 002.

**Backlog (not yet done; owner has seen these):**
1. **Biomedical research agents track: done 2026-11-15** (owner approved). Implemented as
   Track 3 (see section 4 and the Radar runbook); first used in Radar Issue 002. The
   skipped-paper exclusion bug is fixed. Remaining: the first real edition will show whether
   three papers and the framing rules work well in practice.
2. **OpenAI sources for the Frontier.** The owner wants OpenAI's Meetings plugin, team
   features and any healthcare releases covered from primary sources. `openai.com/index/*`
   and `help.openai.com/*` return 403 to every fetch method available (see section 9).
   Leads that load: the OpenAI RSS feed and the OpenAI Developer Community DevDay thread
   (a community summary, not a primary page: it lists ChatGPT Space, Teams and Team Tasks,
   ChatGPT in Slack and Microsoft Teams, and a Meetings plugin in beta on macOS for Pro and
   Business). Use only with explicit attribution, or ask the owner to paste the OpenAI page
   text. Search results also mention "Health in ChatGPT" (July) and an Epic EHR integration
   for ChatGPT for Healthcare (September); unverified.
3. **Checker process improvements (LLM-as-judge):** deterministic checks (dashes, YAML,
   links, ledger, dates) as scripts, not model passes; a rubric with a required verbatim
   quote per claim and an explicit "unverifiable" verdict; extra rubric items for synthesis
   sentences, timing words, Indian regulatory claims needing a government primary source,
   and clinical or patient-data advice; use a judge from a different model family than the
   maker where possible (same-family judges tend to go easy); a small gold set of past
   drafts with seeded errors to measure catch rate (the real errors in section 5 are
   candidates); a periodic human spot check on clinical claims.
4. **Scheduled routine: done 2026-12-25.** The daily task (19:00 IST) follows Step 0 and
   publishes either edition by itself, including a full Radar (Radar runbook, "Unattended
   runs"). Its stored prompt can only be edited by the owner, and the text they were given
   points to the runbooks, so change the runbooks, not the prompt.
5. **Maker pre-flight** is now in the Radar runbook ("Maker pre-flight"). Add the same
   checklist to the Frontier runbook's maker step.
6. **Radar length.** Issue 001 v2 is about 5,000 words in total. A shorter per-entry
   template (or fewer lines per paper) is on the backlog.
7. **PHR apps for later editions** (candidates only; each needs a fetched primary page
   before it can be featured; one per market each time, different from Issue 001's):
   - India: the ABHA app itself, other ABDM-linked PHR apps.
   - Middle East: UAE (Abu Dhabi's Malaffi Health and Sahatna; Dubai's NABIDH is provider
     facing), Kuwait's Salem app, Qatar's HAKEEM (Qatar Red Crescent) and MyHealth portal,
     Oman's e-health portal. Search results were only leads; none has been fetched.
   - US: Apple Health, Epic MyChart, Microsoft's Copilot Health, Health in ChatGPT
     (OpenAI's own pages are blocked here). The owner asked for the spotlight "on a
   daily basis": the Radar runs on alternate days, so it appears in every Radar edition.
   If the owner wants a PHR item every day, that is a separate daily item and needs a
   decision.

## 7. Other content you may be asked about

- **"Building the Caladrius PHR with agents"** series (owner-written, front matter
  `series: building-the-caladrius-phr-with-agents`). Day 0 is published (2026-11-14) and
  ends "Next, Day 1 (29 October): the app stops talking to a mock and starts talking to
  ABDM." **No Day 1 source material exists in this repository or the sandbox.** Do not
  write Day 1 from imagination: ask the owner for the build log, plans or notes.
- **Upcoming owner article: Caladrius Healthcare's architecture for building AI solutions.**
  The owner said (2026-11-15) they will publish it soon. There is no source material for it
  in this repository or the sandbox, so do not write it from imagination: wait for the owner's
  text, or ask for their notes. The McKinsey gen AI reference architecture exhibit
  (`assets/images/mckinsey-gen-ai-reference-architecture.png`) was added to the PHR series Day 0
  post, section 3.4, as related background; the owner also said they edited that article
  themselves to refer to it. That edit was not in the repository when last checked, so before
  touching the Day 0 post again, look at its current text.
- Sister repository `yajur-ai` (yajur.ai) has its own `CLAUDE.md` and posts. It is a
  separate site; do not mix its ledgers or branches with this one.

## 8. Git and publishing rules

- The site deploys on **push to `main`** (`.github/workflows/jekyll.yml`); a merge publishes.
- The scheduled cloud routine publishes by pushing to `main` per the Frontier runbook.
- An interactive or sandbox session may be restricted to a feature branch (check the
  session's instructions). In that case: commit on that branch, push it, open a PR, and
  **merge only when the owner asks**. Merging is outward-facing and deploys.
- After a PR from that branch merges, restart the branch from the latest `main` before more
  work (a force-with-lease push is acceptable when the remote branch holds only merged
  history).
- Never force-push or rewrite history on `main`; never edit earlier posts; only add the
  day's post, its ledger entry and runbook or script changes.
- Never skip or weaken the checker gate to meet a deadline. A missing day is acceptable;
  a false claim is not. Record held days in the ledger `held:` list and push that alone.
- GitHub comments and PR bodies you author end with the attribution footer your session
  instructions require.

## 9. Environment notes: what a sandbox session can reach

Observed on 2026-11-15; these change, so re-test before relying on them.

| Works | Blocked or unreliable |
|---|---|
| arXiv API (`export.arxiv.org`, id_list and search) | `openai.com/index/*`, `help.openai.com/*` (403) |
| Hugging Face API (`/api/daily_papers?date=`, `/api/papers/<id>`) | `dyaniahealth.com` (403) |
| `blogs.nvidia.com`, `blog.google`, `research.google`, `claude.com/blog`, `anthropic.com/news` | `ctri.nic.in`, `cdsco.gov.in` (unreachable) |
| `pib.gov.in` press releases and `static.pib.gov.in` PDFs (GET works; HEAD returns 401) | `microsoft.com/en-us/research/blog` (403) |
| `nhs.uk` (NHS App release notes), `gov.uk` press releases, `moh.gov.sa` (Saudi Ministry of Health pages) | |
| `hl7.org/fhir`, `meity.gov.in` | `deepmind.google` blog index returned binary/unusable content |
| `openai.com/news/rss.xml`, `community.openai.com` | |
| `hcitexpert.com` and its `feed.xml` | |

Consequences: Indian regulatory claims must rest on a reachable government primary source
(PIB works; CTRI and CDSCO do not, so do not make trial-regulation claims); a checker that
cannot fetch a source must say "unverifiable", never pass it. Some servers refuse HEAD:
retry with GET before counting a link as broken.

## 10. Change log

| Date | What changed |
|---|---|
| 2026-11-15 | **Clinical Frontier Issue 035** published (PR #6). **Research Radar** built and Issue 001 published (PR #7): `scripts/research_radar.py`, `scripts/research-radar-runbook.md`, `_data/research_radar_covered.yml`, Step 0 alternation and tie-break in both runbooks. Scope filter tightened after a dry run (min relevance 3). Issue 001 needed more checker passes than the runbook allows; the owner authorised one extra pass. This `CLAUDE.md` created as the publisher memory. |
| 2026-11-15 (later) | **Radar process version 2**: PHR spotlight added (`--track phr`, app research rules, three papers and three apps, one each from India, the Middle East and the US, in Issue 001), geography focus rule and `geo` tags, methodology moved to the end of the article as an extensible "How this issue was made" section, process version history, maker pre-flight and extra checker items added to the runbook, ledger gained `version`, `phr_*` fields. Issue 001 updated accordingly. |
| 2026-11-15 (final) | **PR #8 merged**: Issue 001 updated live to Radar process v2 (PHR spotlight with Aarogya Setu 2.0, Sehhaty and Google Health app; methodology at the end), geography focus, `CLAUDE.md` memory, runbook and script changes. Owner waived a re-check of the last deletion-only edit. |
| 2026-11-15 (Track 3) | **Radar process v3**: biomedical research agents track added (`--track agents`, separate section of three papers from Issue 002, framing as research tools not clinical care), per-track exclusion of skipped papers (`covered_ids(track)`), `--exclude` accepts several files, `--allow` brings skipped papers back; runbook Track 3, article order, checker item 11, version history row 3; ledger `agents_*` fields and `track:` on skipped entries. The Issue 001 agent-audit paper is eligible again for this track. No published article changed. |
| 2026-11-15 (image) | McKinsey gen AI reference architecture exhibit added to the PHR series Day 0 post (section 3.4) at the owner's request; credit caption linking McKinsey's "Overcoming two issues that are sinking gen AI programs" (link not verified from the sandbox). Owner plans a Caladrius Healthcare AI architecture article. |
| 2026-11-18 | **Clinical Frontier Issue 038** published (PR #14): NVIDIA's Artisight bedside fall-prevention example (Jetson Orin NX) against NABH 6th edition COP.16 and falls indicator, CMS PSI 08; angle `inpatient-fall-prevention-bedside-edge-ai-india`, regions India and US. One checker pass, APPROVED, no changes. Verified live (200) and in the feed. OpenAI's 16 Nov healthcare posts were skipped: pages return 403 and a headless-browser workaround was denied, so they remain uncovered (backlog item 2). Frontier ledger: 38 entries, none held. Next edition due: Research Radar Issue 003. |
| 2026-11-19 | **Frontier length and research standard** set by the owner after Issue 038 was judged too short (about 1,000 words): runbook step 4 "Look around the world" and a 2,000-word target added. An expanded Issue 038 (US, UK, Germany, Australia, WHO, NABH) went through three checker passes, none APPROVED (each found small wording errors, the last three fixed afterwards), so under the hold rule it is **not published** and the live Issue 038 is still the shorter, approved text. The owner decides whether to authorise one more pass. |
| 2026-12-20 (redesign) | **Home and about pages redesigned** (owner request; PR on `claude/project-thread-ppb0h6`). Brand blue `#4500C8` and yellow `#EADF4A` (from the owner's 2020 Canva designs), logo greens, Newsreader + Inter + JetBrains Mono (replaced on 2027-01-02, see the fonts row). New header and footer on every page; home shows the latest issue, edition cards and a year archive; `_includes/edition.html` labels posts as Clinical Frontier / Research Radar / series from the `description` prefix, so keep that prefix ("The Clinical Frontier, Issue NNN.") in new posts. About page rebuilt as `_pages/about-hcitexpert.html` (the WordPress import had broken images and zero counters). |
| 2026-12-20 (brand SEO) | **Brand names claimed in search** (owner request): site title `HCITExpert`; `brand_names` in `_config.yml` feeds Organization and WebSite `alternateName` (HCIT Expert, HCIT Experts, HCITExperts, Healthcare Information Technology Experts, Healthcare IT Experts); jekyll-seo-tag's own JSON-LD is stripped in `default.html` so only one set of entities is published; about page gained a visible FAQ with FAQPage schema; `llms.txt` added; commented slots in `_config.yml` for Google, Bing and Ahrefs verification codes. |
| 2026-12-20 (redirects) | **Old addresses redirect again**: `scripts/make_legacy_redirects.py` writes a stub into the `_legacy_redirects` collection (layout `legacy-redirect`; GitHub Pages safe mode ignores `_plugins`) at each post's or page's `original_url` path (WordPress `.html/` and Blogger addresses) that differs from its Jekyll URL; 316 at the time. Inbound links (for example Manorama Infosolutions' media page) had been returning 404. Keep `original_url` in front matter and re-run the script after adding posts that have one. |
| 2026-12-23 (Radar 004) | **Research Radar Issue 004** published for the held 2026-12-22 slot (owner request): `--end` option added to `research_radar.py`, "Publishing a missed edition later" rule in the Radar runbook. Next edition due 2026-12-23: Clinical Frontier Issue 040. `openai.com/index/health-in-chatgpt/`, `hamad.qa` and PIB pages load through WebFetch even where curl is blocked. |
| 2026-12-23 (links and categories) | **Old `blog.hcitexpert.com` links** in 118 posts and pages now point at the current articles (PR #26, owner request); the last 12, which had no matching page, had the link removed. **Category pages** added at `/category/<slug>/` (`_pages/category-*.html`, layout `edition-list`): the category label on a post links to the page whose `category_names` lists that exact category, and shows as plain text if none does. A post with a new category name needs that name added to a category page. |
| 2026-12-23 (PHR diary) | **Highlight box in the PHR series Day 0 post** linking to the complete diary at `https://caladriushealth.ai/solutions/phr-build-diary/` (owner request). Day 1 onwards is published there, so that page is the source for later parts. Reusable style: `.diary-callout` in `main.css`. |
| 2026-12-23 (stylesheet cache) | **Stylesheet address now carries the build time** (`main.css?v=...` in `default.html`): Cloudflare tells browsers to keep `main.css` for 4 hours, so returning readers saw new pages with old styles. When checking a style change live, request the exact address the page links to, not one with a made-up query. |
| 2026-12-23 (ProvenPath link) | **"From a friend of the blog" box on the home page** linking to `https://provenpath.co.in/` (owner request; a friend's career-fit assessment for MBA students). The site's sample jobs used made-up company names on 2026-12-23, so the box says they are samples; update that line once ProvenPath lists real openings. Section `.friend-link` in `index.html`, first page only. |
| 2026-12-23 (images) | **Old article images restored where possible** (owner request). The WordPress `wp-content/uploads` files were never copied to GitHub Pages, so every imported image returned 404. 332 of 934 were recovered from the Internet Archive (downloaded on the owner's Mac; the archive refuses cloud connections) and committed under `wp-content/uploads/` at their original paths, so post HTML is unchanged. The other 602 were never archived. `scripts/make_missing_images.py` writes `_data/missing_images.yml`; `_includes/fix-images.html` (used by the post and page layouts) hides images whose file is missing and drops links to them. Re-run the script after adding files under `wp-content/` (for example from a WordPress backup, which would fill the gaps). |
| 2026-12-24 (unlinked pages) | **Resources page** at `/resources/` (`_pages/resources.html`, linked in the footer) lists every category page plus the older standalone pages that nothing linked to. A new standalone page needs a link there or elsewhere, otherwise Ahrefs reports it as an orphan. Blank, thank-you, error and duplicate pages stay online but carry `sitemap: false`; so does a post whose `canonical_url` points to another site. `DESIGN.md` is no longer published. `/yajur-healthcare/` and `/yajur-healthcare-2/` (an unreadable WordPress import and its blank copy) now redirect to yajur.ai through `target_url` in the `legacy-redirect` layout (owner request). |
| 2026-12-25 (Christmas) | **Christmas look for the home page hero** (owner request): string of lights, snow, snowy hospital scene, greeting and a bow on the latest-issue card. A date check in `index.html` shows it until the end of 1 January 2027 IST, then the normal hero returns by itself; `?xmas=1` or `?xmas=0` previews either. Markup in `_includes/xmas-scene.html`, styles under "Home: Christmas hero" in `main.css`; safe to delete afterwards. |
| 2026-12-25 (Body Atlas) | **Body Atlas** at `/body-atlas/` (owner request): a sample lab report as an interactive 3D body, full width under the blog header, plus a post with the prompt. Source and tests are in `body-atlas/` (its README explains the build); built files are in `assets/body-atlas/`, so rebuild and commit both. The page uses `full_bleed: true` (header, no footer), which any page can set. **The person and every value are invented. Never commit a real person's report, photo or private `BodyAtlas.html` to this public repository.** The Step 0 guard now counts only edition posts, so an unrelated post no longer stops the day's edition. |
| 2026-12-25 (Radar 005, unattended Radars) | **The daily task now publishes full Radars by itself** (owner request): "Unattended runs" section in the Radar runbook, and a new stored prompt that follows Step 0 for both editions, given to the owner to paste (only the owner can edit that task; until pasted, the old Frontier-only prompt still points to the Frontier runbook, whose Step 0 sends Radar days to the Radar runbook). The 24 December run had held because its prompt only described the Frontier. **Research Radar Issue 005** published for that slot (two PHR papers, because only two were in scope). |
| 2026-12-25 (Body Atlas controls) | **Male and female views, stop/start rotation, drag along the body at a fixed zoom, smoother camera** (owner request). Each view has its own invented report (`body-atlas/src/sample-report*.js`) because lab ranges differ by sex; its text went through an independent check. The prompt is credited to @AnshMehraaa on X: keep that credit wherever the prompt appears. |
| 2026-12-25 (Body Atlas voices) | **Recorded narration** replaces the browser's robotic voice (owner request): one clip per stop and result in `assets/body-atlas/voice/`, male and female, made with the open Kokoro model. After changing any Body Atlas text, re-run `scripts/build-voice.py`; the test fails if a recording is out of date. |
| 2026-12-25 (Body Atlas sharpness) | **Body definition and scanning rings restored** (owner request): the smoother-motion change had lowered the drawing detail (1.5x, falling to 1x on slower frames), which softened the body on Retina screens. Detail is back to 2x, drops only after a sustained slow stretch, and shadows refresh every second frame to pay for it. The rings now also return when a visitor pulls out from an organ to the whole body. |
| 2026-12-25 (Paper Tracker) | **Paper Tracker** at `/papers/` (owner request, modelled on InstaXiv and alphaXiv): four topics (healthcare AI, healthcare agents, agentic AI, revenue cycle), shown as swipeable cards with the authors' abstract word for word. `.github/workflows/paper-tracker.yml` runs `scripts/paper_tracker.py` at 8:00 AM IST, commits `_data/paper_tracker.json` to `main` and starts the deploy, so always pull before pushing. Change topics, searches and news feeds in `_data/paper_topics.json`; a pull request that touches it does a trial run and prints the result in its log. `/papers/researchers/` lists the people with the most matching arXiv papers per topic (`_data/researchers.json`, written by the same script; names are matched by shared co-authors). These papers are ranked by script and not reviewed: use them as leads for the Frontier, never as a checked source. Europe PMC and most news feeds are blocked in the sandbox but work on GitHub. |
| 2026-12-25 (Body Atlas Vitruvian view) | **Opening view posed like the Vitruvian Man** (owner request): level arms, a second fainter set of arms and legs, circle and square. The pose is made offline by `body-atlas/scripts/pose.mjs`, so re-run `build-anatomy.mjs` for both bodies after changing it. The 3D canvas is now opaque, because the owner's Mac did not draw the skin and rings on a see-through one. The post gained a "What is a digital twin?" section with the owner's sources (National Academies, NHLBI, JAHA, and five projects to follow). |
| 2026-12-25 (Body Atlas search) | **Search and AI answers for Body Atlas** (owner request): shorter descriptions, a definition as the first sentence of the post, a "Common questions" section that matches the `faq` front matter (change both together), `mentions`, WebApplication schema on `/body-atlas/`, and both pages in `llms.txt`. The digital twin links sit in a light grey box; reuse it in any post with `<aside class="resource-box" markdown="1">`. |
| 2026-12-25 (Body Atlas Twin mode) | **Twin mode** (owner request): a timeline through one invented year, with three full reports, two short checks and a daily watch feed (resting heart rate, sleep, steps). Organs glow amber when a repeated test is outside its range and the heart beats at the rate shown. Data in `body-atlas/src/twin.js`; direct link `/body-atlas/?twin`. It must not predict or suggest that a signal caused a lab result. A "what if" control was suggested and left out: it needs a clinician's review first. |
| 2026-12-25 (Google Analytics) | **Google Analytics 4 tag on every page** (owner request): the site had no tag, probably lost in the move from WordPress. The ID is `google_analytics` in `_config.yml`, printed by `default.html` in production builds only, so local previews are not counted. The owner chose a new property ("HCITExpert Blog", `G-60R1E61KBJ`) in the existing HCITExpert account instead of the old one, which is in the Analytics trash until 29 January 2027. Pages that don't use `default.html` (redirect stubs) carry no tag. |
| 2026-12-25 (privacy and cookies) | **Privacy page** at `/privacy/` and a **cookie notice** (owner request): `_includes/analytics-consent.html` now loads Google Analytics. European time zones and Global Privacy Control get nothing until "Allow"; elsewhere it runs until "No thanks". It also sends two goal events, `follow_click` (LinkedIn, Telegram, RSS) and `contact_email_click`. If the site starts collecting anything new, update the privacy page and its date in the same change. |
| 2026-12-25 (Search Console 404s) | **16 more old addresses redirect** (dead ones listed in Search Console that had a clear match): add such cases to `EXTRA` in `scripts/make_legacy_redirects.py` and re-run it. |
| 2026-12-27 (DPDP section) | **DPDP section** at `/dpdp/` (owner request): a home page and three guides for hospitals (`_pages/dpdp*.md`, layout `page`), linked from the header menu, the footer, `/resources/` and `llms.txt`. Every legal statement links to an official source, and each page shows a "Last checked" date: re-check the "We have not found" lines and update that date when the government notifies something. Keep each page's `faq` front matter in step with its text. Related articles on the section home are chosen by hand, on purpose. The main duties start on 13 May 2027, so the wording needs a pass then. |
| 2026-12-27 (DPDP header) | **Blue section header for standalone pages** (owner request, for `/dpdp/`): any page on the `page` layout gets the edition pages' header by adding `hero:` with `kicker`, `meta` and optionally `lede` to its front matter. Without it the page keeps its plain title. |
| 2026-12-27 (five ways) | **Paper Tracker and DPDP cards in the home page's "ways to read us" block** (owner request). Counts and dates come from site data. If a card is added or removed, change the number in the heading and the five-card grid rules in `main.css`. |
| 2026-12-27 (DPDP articles) | **Article list on `/dpdp/`** (owner request): title, date and a short description for each article, in the edition pages' card style. The list is chosen by hand in the page's `articles:` front matter and drawn by `_includes/article-cards.html`, which any page can reuse. Before adding an article, read it in full and check what it says about the Act; several issues from September and October 2026 misstate it and are left out on purpose. |
| 2026-12-27 (DPDP guide cards) | **The three guides on `/dpdp/` show as cards** like the articles (owner request), from the page's `guides:` front matter. `_includes/article-cards.html` now takes pages as well as posts; a page's card shows the date from its own "Last checked: 27 December 2026." line, so keep that wording. The guides stay pages: they are not in the archive or the feed. |
| 2026-12-27 (DPDP list first) | **`/dpdp/` opens with one card list, like the edition pages** (owner request): the three guides, then the articles, newest first; the explanations follow below. This replaces the "Start here" and article sections described in the two rows above. The list is the page's `cards:` front matter, and `_layouts/page.html` draws it under the header for any page that has it. Label an article that discusses an earlier law or draft as such, and update the counts in `hero.meta` when the list changes. |
| 2026-12-27 (DPDP analysis) | **Analysis page at `/dpdp/act-analysis/`** (owner request): the Act and Rules read for hospitals, healthcare IT, healthtech and insuretech. It is in the card list on `/dpdp/`, `/resources/` and `llms.txt`, and is left out of the guide count on the home page's DPDP card. Every legal point links to its official source, and interpretation is marked "Our reading": keep both when editing. The part on IRDAI's 2026 cyber guidelines rests on a press report and says so; replace it once IRDAI's own copy has been read. The picture has a wide and a phone version (`assets/images/dpdp-roles*.svg`): change both together. Wide tables sit in a `table-scroll` box, which any page can reuse. |
| 2026-12-27 (Write for us) | **`/why-publish-on-hcitexpert-blog/` rewritten** (owner request): it now says at the top, in the section header and in a box, that the blog publishes only technology related posts. Keep that statement, and keep any other guest author text on the site in line with it. The old image was never archived, so it was taken out along with its `_data/missing_images.yml` entry. The Newsweekly, the #HITsmIND hashtag and the promise to re-share an article for three to four months were dropped because nothing on the site shows they still happen. |
| 2026-12-27 (lost image gaps) | **Lost images no longer leave a blank gap** (owner request): `fix-images.html` already marked them `hidden`, but the image rules in `main.css` still gave them a full-width square. `.post-body img[hidden]` now hides them; keep that rule after the other `.post-body img` rules. The link to `/50-digitalhealth-companies-in-india/` was taken out of the guest author page, because that page shows no list: it comes from a list.ly embed that no longer loads. |
| 2026-12-27 (DPDP guides 4 to 6) | **Three more DPDP guides** (owner request): `/dpdp/healthcare-it-vendors/`, `/dpdp/health-apps/` and `/dpdp/health-insurance/`. The hospital guides are now guides 1 to 3 of 6. If a guide is added, change the "of 6" in every guide's `hero.meta`, the labels and the counts in `_pages/dpdp.md`, `/resources/` and `llms.txt`; the home page counts by itself. The insurance guide says which insurance rules could not be opened in an official copy (IRDAI's 2026 cyber guidelines, the 2016 TPA regulations): replace those lines once they have been read. The two sample notices are for readers to adapt and have not been read by a lawyer. |
| 2026-12-27 (email links) | The email links on 22 older pages and posts had the domain misspelled ("hcitecxpert"), so mail from them went to the wrong domain. Corrected to `hcitexpert.com` on the owner's yes, which covered editing these earlier posts for this one fix. Nothing else in them changed. |
| 2026-12-27 (DPDP corrections) | **21 earlier posts corrected on the DPDP Act** (owner request; the owner's yes covered editing these posts for this fix only). The Act has no "sensitive personal data" class, does not require explicit consent for every use, and does not require data to stay in India in general; its main duties start on 13 May 2027. Each post carries a dated correction note under its opening lines. Check new issues against `/dpdp/` before making a DPDP claim. |
| 2026-12-28 (NABH guide article) | **How to review and use NABH's DPDP guide** (owner request): a post outside the two editions, on NABH's free toolkit for small hospitals. It has a card on `/dpdp/` and a link on the hospital checklist. It describes the toolkit as it stood on 28 December 2026: if NABH changes it, re-check the definition of a breach, the form table and the note on the Word files. |
| 2026-12-25 (share images) | **Every article gets its own share image** for LinkedIn, X and WhatsApp previews (owner request; articles had shown a 120x25 logo or nothing). `scripts/share_images.py` runs in the deploy workflow before the Jekyll build, writes `assets/share/` and `_data/share_images.yml` (neither is committed), and `default.html` and `seo-structured-data.html` read them, so posts need no change and new issues are covered automatically. Keep `image: /assets/images/logo.png` in new posts; set `image:` to a real 1200x630 picture only to override. If the script fails, the site still deploys with the old previews. LinkedIn remembers old previews: refresh one at linkedin.com/post-inspector. |
| 2026-12-28 (Maharashtra Bill) | **Post on Maharashtra's Clinical Establishments Bill, 2026** (owner request), not part of either edition. Written from the Bill as passed on 16 and 17 December 2026, with the National Health Authority's order of 12 October 2026 as an image (signature left out). When the Bill gets assent, or the draft rules or an NHA extension appear, the post needs a dated update, which waits for the owner's yes. |
| 2026-12-28 (topic guides) | **Topic guides for search** (owner request: the blog was not found for NHCX, ABDM, NABH and healthcare information technology): `/nhcx/`, `/abdm/`, `/nabh-digital-health-standards/` and `/healthcare-information-technology/` (`_pages/`, layout `page`). They sit in a new footer column, `/resources/` and `llms.txt`. `_includes/topic-guides.html` adds a "Our guides on this topic" box to every article whose text or tags name NHCX, ABDM, NABH or DPDP, so no article is edited. Keep each page's `faq` front matter in step with its text, keep the "Last checked: 28 December 2026." wording (cards read the date from it), and re-check the "We have not found" lines before changing that date. The NHA order of 12 October 2026 is known only from the copy in the Maharashtra article. The older glossary page now names the 2018 glossary post as the main copy (`canonical_url`). Published 2026-12-29 after the owner read the text and asked for it. |
| 2026-12-29 (Caladrius links, NHCX and ABDM corrections) | **`/nhcx/` and `/abdm/` link to related articles on caladriushealth.ai** (owner request), with a line saying who publishes them. `/abdm/` also covers medical college and CGHS hospitals. **Four earlier posts corrected on NHCX and ABDM** (29 September, 3 October, 9 October and 9 November 2026; owner request, for this fix only), each with a dated note. NHCX carries claims and the payer decides them; hospitals file PM-JAY requests in the National Health Authority's portal; PM-JAY rules ask for ABDM-enabled software. Check new issues against the two guides. |
| 2026-12-29 (founder editor's profile) | **Profile section on the About page** (owner request): `#author` on `/about-hcitexpert/`, written from the owner's LinkedIn profile, with the three roles and dates the owner gave. The page's structured data now has a matching `Person` entry in `seo-structured-data.html`: change both together when a role changes. |
| 2026-12-29 (technology showcases) | **Technology showcases** at `/showcases/` and as the sixth card in the home page's "ways to read us" block (owner request), so interactive demonstrations launch from one place. Body Atlas is the first. To add one, put an entry at the top of `_data/showcases.yml`: the page and the card's count update by themselves. The card's text and the page's description name Body Atlas as the first; change both when that no longer fits. The card grid in `main.css` is now three by two, so a seventh card needs a new look at it. |
| 2026-12-29 (DPDP tutor and quiz) | **DPDP quiz** at `/dpdp/quiz/` and **DPDP tutor** at `/dpdp/tutor/` (owner request). The quiz is drawn from `_data/dpdp_quiz.yml`, one round for each of the six guides, and each guide links to its round. The tutor is a prompt in `_includes/dpdp-tutor-prompt.txt`, adapted from Jane Street's socratic-tutor (MIT License): keep its notice at the end of the prompt. Its fact sheet and the quiz restate the guides, so when a guide changes, check both, then their "Last checked" lines. Lines marked READING or OPEN are not settled law: keep the marks. Neither page counts as a guide on the home page's DPDP card. |
| 2026-12-29 (Knee in Motion) | **Knee in Motion** at `/knee-in-motion/` (owner request: healthcare versions of the four Nyxera0x projects, each reviewed for security first and credited). The idea is from [anatomy](https://github.com/Nyxera0x/anatomy) (MIT); none of its code or images is used, so keep the credit on the page. Everything sits in `_pages/knee-in-motion.html` and `assets/knee-in-motion/`, plain SVG and JavaScript with no library. The bone pictures were rendered from `assets/body-atlas/anatomy.glb` (BodyParts3D, CC BY 4.0). Every anatomical statement and number has a source listed on the page: change both together. Tendon lever figures exist only from 0 to 60 degrees, so the page gives none past that. |
| 2026-12-29 (Inside the Machine) | **Showcases** (owner request): `/inside-an-infusion-pump/` and `/inside-a-ct-scanner/` (two devices that come apart in 3D, split into a page each on request; `/inside-the-machine/` was their shared page and now links to both) and `/build-a-light-ct-scanner/` (a scanner that uses light). The words live in each device's page in `_pages/`; the 3D source is in `inside-the-machine/` (its README explains the build) and the built file in `assets/inside-the-machine/`, so rebuild and commit both. The method and shape helpers come from Nyxera0x/cutaway (MIT): keep the credit on the page and `LICENSES.txt`. **Never add that project's own page shell (`sims/kit/runtime.js`, `director.js`, `hud.js`) to the site:** it writes text from the page address into the page, so a crafted link could run code. **The build guide must stay light only:** no X-ray source, parts or settings, and never people or animals. `assets/light-ct/light_ct.py` was tested on made-up photos only; say so until someone has built the scanner. Every part's text cites its source, so re-check the source when the text changes. The camera refits on every open, drag and resize so no part leaves the free space between the cards; keep that when changing `aim()`. |
| 2026-12-29 (Blueprint Clinic) | **Blueprint Clinic** at `/blueprint-clinic/` (owner request): an invented clinic that builds itself on its floor plan, after the open source project Nyxera0x/blueprint (MIT, security-checked first). Source, checks and build are in `blueprint-clinic/` (see its README); built files are in `assets/blueprint-clinic/`, so rebuild and commit both. Keep the credit on the page, the licence file and the notice in `app.js`. The stops' text lives only in the page. Its room sizes follow the health ministry's Accessibility Standards for Healthcare as notified on 4 May 2023 (Gazette of India, 9 May 2023), sections 4.1, 4.2, 5.1 and 5.6. |
| 2026-12-29 (Hospital Simulator) | **Hospital Simulator** at `/hospital-simulator/` (owner request): a toy hospital in 3D that follows one invented patient through ten steps and shows what each writes to her record. Source, tests and build notes are in `hospital-simulator/` (see its README); built files are in `assets/hospital-simulator/`, so rebuild and commit both. The idea and format come from `simulator` by Nyxera0x (MIT; checked for security, none of its code used): keep the credit link on the page. Everything in it is invented: name no real hospital, insurer or person. |
| 2026-12-29 (Blueprint Clinic, larger view) | **Taller and wider 3D view** on `/blueprint-clinic/` (owner request: parts of the picture were cut off). The camera now works out its own distance (`fitView` in `blueprint-clinic/src/motion.js`), so the whole sheet, building and trees stay in the picture at any window size and angle; `scripts/test.mjs` checks it. On a computer the heading is shorter and the controls sit in one row, so both fit a laptop screen with the model. |
| 2026-12-29 (Hospital Simulator, view) | The simulator's camera now frames the whole room at each step, and room names stay clear of the title, the counters, the step bar and the story panel (owner request that no part of a showcase is cut off). `hospital-simulator/scripts/test.mjs` fails if a room, a name or the full view is cut off, so run it at `desktop`, `phone` and `flat` after changing the layout. The page falls back to `still.jpg` only when one drawing is timed as too slow, not when the browser holds the tab back. |
| 2026-12-29 (Cutaway's Robot Animals) | **Cutaway's Robot Animals** at `/cutaway-robots/` (owner request): the three example robots of [cutaway](https://github.com/Nyxera0x/cutaway) by Nyxera0x and whaleyxbt (MIT). They are not HCITExpert's work: keep the line that says so at the top of the page, the note on the showcase card and `LICENSES.txt`. Their files in `cutaway-robots/vendor/` are unchanged copies; only the viewer in `cutaway-robots/src/` is ours. The words live in the page. Rebuild and commit `assets/cutaway-robots/robots.js` after a change (see the README). The project's own page shell and its sound files stay out. |
| 2026-12-29 (Paper Tracker order) | **`/papers/` opens newest first** (owner request: reverse chronological order). "Best" is still one press away, at `/papers/?sort=best`. Papers from the same day keep their "Best" order. The order is set by the script in `_pages/papers.html`; the daily data file is unchanged. |
| 2026-12-29 (Robot on the Ward) | **Robot on the Ward** at `/robot-on-the-ward/` (owner request): Asimov 1, the open source humanoid by Menlo Research, comes apart in 3D, then does eight imagined jobs in a clinic and on a ward, and readers can drive it (idea credited to Menlo Drive, none of its code). Source and rules are in `robot-on-the-ward/` (see its README and NOTICE.txt); built files are in `assets/robot-on-the-ward/`, so rebuild and commit both. **Licence: that folder, those assets and `_pages/robot-on-the-ward.html` are under CERN-OHL-S-2.0, not the rest of the site. Keep code from other pages out of them.** Its look and shape code are cutaway's (Nyxera0x, whaleyxbt, MIT), imported from `cutaway-robots/vendor/`. Keep both credits at the top of the page, on the showcase card and in `LICENSES.txt`, and keep the line that we are not connected to the maker. The words live only in the page. Every "Done" and "Only announced" line cites a source on its card, and several will date: the Genoa trials, the ISO drafts and the EU rules of 20 January 2027. |
| 2026-12-29 (Radar 006) | **Research Radar Issue 006** published by the unattended run (window 15 to 29 December; none of the ten ranked by Hugging Face upvotes; Track 2 had 0 papers in scope so the spotlight shows three products only: Aarogya Setu 2.0, Shifa, Copilot Health; Track 3 skipped 2612.44020 as not biomedical). Checker passes 1 to 3 found only wording and marking errors in the maker's lines, the one permitted restart was used, and pass 6 returned APPROVED (six checkers, the earlier 2026-12-28 held draft was a different window). Reading the papers and apps was delegated to subagents that returned verbatim quotes; the maker then verified the app pages itself. arXiv and Hugging Face returned 429 on the first run: wait 90 to 120 seconds and rerun. Next edition due: a Clinical Frontier. |
| 2026-12-29 (Distributed Cancer Care Network) | **Distributed Cancer Care Network** at `/distributed-cancer-care-network/` (owner request: four levels of cancer centre "in the same format as" Blueprint Clinic, opened from one network). Source, checks and build are in `cancer-network/` (see its README); built files are in `assets/cancer-network/`, so rebuild and commit both. It imports the shared styles from `blueprint-clinic/src/app.css`. The levels are attributed to Venkataramanan and colleagues, 2022, PubMed 36172676 (owner request): keep that credit under the model, in the text, in Credit and on the showcase card, and mark what we added to the paper's levels. Use published sources only. Keep the credit to blueprint and the licence file. The stops' text lives only in the page; every "Our drawing" line marks what no source says. |
| 2026-12-29 (Cancer lab) | **A Cancer Lab That Checks Its Own Work** at `/self-checking-lab/` (owner request: a model from the paper "The Laboratory as a World Model", arXiv:2612.43759, set in a cancer lab with genomics, histopathology, immunohistochemistry, drug trials and large-scale screening). Source, tests and build are in `self-checking-lab/` (see its README); built files are in `assets/self-checking-lab/`, so rebuild and commit both. The paper is under CC BY-NC-ND 4.0: use none of its figures, photos or text, keep the credit with all 14 authors, and keep the line that using its idea for a cancer lab is ours and untested. The steps' text and claims live only in the page; the script reads them, and the test checks the counts that the page states. Every step links to its published source. Use public sources only, and name no real lab, product, trial or patient. |
| 2026-12-30 (DPDP learn more) | **"Learn more" section on `/dpdp/`**, just above "Official sources" (owner request): one entry, the free Certified Data Protection Officer course by Adv. (Dr.) Prashant Mali on dpdpa.com. The owner approved the wording. It is a listing, not a recommendation: only the course's landing page was read, not its lessons. Keep the lines that its certificate is not a government or accredited qualification, and keep courses out of "Official sources". |
| 2026-12-30 (guest essay, author profiles) | **Guest essay by Guriqbal Singh Jaiya** on medical history, privacy and insurance (owner request: published as written, with full credit). It is under CC BY 4.0, so keep the credit, the licence link and the line saying what was changed. The owner had its section order, section and step numbers, one date and one leftover phrase corrected; do not edit its words further, or its own dashes, unless the author or the owner asks. **Any post can now end with a guest author's profile**: add `guest_author:` to its front matter (name, role, photo, linkedin, bio, credit) and set `author:` to the guest's name. `_includes/guest-author.html` draws it, and `seo-structured-data.html` then names the guest, not the founder editor, as the author. Photos go in `assets/images/authors/`. |
| 2026-12-30 (pinned home card) | **The large card at the top of the home page can hold one post** (owner request: keep Dr. Jaiya's guest essay there). `home_pinned_post` in `_config.yml` is the post's address; `index.html` falls back to the newest post when the line is commented out or no post has that address. Newer posts still lead the "Latest" list, and the yellow "Read the latest issue" button goes to the newest one. **Leave the essay pinned until the owner says otherwise**; publishing an edition does not change it. |
| 2026-12-30 (home page papers take turns) | **A paper leaves "Top papers right now" after three days** (owner request: three of the four had stayed since 25 December, the fourth since the 27th). `home_papers` in `scripts/paper_tracker.py` picks one paper for each topic, and `index.html` shows its picks from `_data/home_papers.json`, which also records the days each paper was shown. A paper leaves sooner if one that was never shown ranks higher, and does not come back until every paper of its topic has had a turn. The daily job writes the file: do not edit it by hand. The ranking on `/papers/` and the fields of `_data/paper_tracker.json` are unchanged. |
| 2026-12-30 (final pass) | **The nightly job no longer skips a day over wording or a small factual point** (owner request, after Radar was held on 28 December and Frontier on 30 December; the owner first allowed wording, then small facts). The checker labels each point FACT or WORDING, and each FACT point SMALL or LARGE. If the last allowed pass leaves only WORDING and SMALL FACT points, the run corrects the facts from their primary sources, fixes the wording, has a new checker look at the whole draft once more, and publishes unless that look finds a FACT point. A LARGE point (no source that settles it, or a correction that changes the main point) still stops the issue: the one restart, otherwise held. The checker must also search for newer results when a draft calls a study ongoing or rests on an older one. In `scripts/clinical-frontier-runbook.md` ("Checker procedure", "Final pass") and `scripts/research-radar-runbook.md` (process version 4). The scheduled job's own prompt may state an older limit; the runbook is the newer decision. |
| 2026-12-31 (framework article, PDF reader) | **The 29 October 2025 framework post now explains its diagram in words** (owner request, long form; the image, address and original date are unchanged). The title held an escaped `&amp;` that showed as code; it is now a plain `&`. **Any article can now show a PDF inside it**: `{% include pdf-reader.html src="..." title="..." pages="34" foot="credit and licence" %}`, wrapped in `{::nomarkdown}` and `{:/nomarkdown}` in a Markdown post. The reader is in `assets/pdf-reader/` and uses Mozilla's PDF.js (Apache 2.0) and OpenJPEG; keep their licence files there. PDFs go in `assets/documents/`. **Only host a PDF whose licence or owner allows a copy.** The WHO Europe report is under CC BY-NC-SA 3.0 IGO: keep the file unaltered, its citation and licence link, and no wording that suggests WHO endorses the site. SAHI is linked, not hosted or framed, because the ABDM site's policy requires the National Health Authority's permission; ask the owner before changing that. |
| 2026-12-31 (author profile box) | **The framework post ends with the owner's profile** (owner request, like Dr. Jaiya's box: photo, name, short description, in healthcare informatics since 2000, and the startup list, which the owner confirmed is exactly these three). Add `author_profile:` to a post's front matter with the same fields as `guest_author:`, plus `startups:` (name, role, years); `_includes/guest-author.html` draws both. Use `author_profile` for the blog's own editor, because `guest_author` changes the author in the structured data. The photo, `assets/images/authors/manish-sharma.jpg`, is from the owner's LinkedIn profile. |
| 2026-12-31 (ICMR guidelines, search terms) | **ICMR's 2023 ethical guidelines for AI open inside the framework post** (owner request, whole PDF, credited to the ICMR address the owner gave). ICMR's Zenodo record 8262489 lists the same file (same checksum) under CC BY 4.0; the PDF's own page 3 asks for written permission and ICMR's website terms allow reproduction with credit. The owner asked for a smaller file: the heavy page backgrounds were turned into pictures (26.8 MB to 1.5 MB), the text is identical, and the credit line says so. **Search and AI answers for the same post** (owner request): a post can now set `seo_title:` in its front matter, a shorter title for search results only; the page heading and share previews keep the full title. `author_profile:` now also feeds the author's role, photo and LinkedIn address to the structured data. Common questions must match the `faq` front matter: change both together. |
| 2026-12-31 (OHDSI India symposium) | **Post on the OHDSI India Symposium 2026** in Chennai and how to join the chapter (owner request), not part of either edition. Written from the chapter's LinkedIn posts, the slides readable in their photos and the agenda on its website, so sessions known only by title say so. **Three of the chapter's LinkedIn posts are embedded** inside `figure.li-post` (styles at the end of `main.css`): use the code as LinkedIn gives it, under its Embed Terms of Use. The India community call is monthly; the weekly call is OHDSI's global one. |
| 2027-01-01 (Caladrius roundup) | **Caladrius Pulse roundup for November and December 2026** (owner request), not part of either edition and first published here, not on yajur.ai. It covers the two Pulse articles of 21 and 30 December and the 17-part PHR build diary, read through WebFetch because curl to caladriushealth.ai is blocked in the sandbox. Each claim was put back to its source page before publishing. The incentive line ("on 1 January 2027 we had not found the terms that follow") needs a new look when the National Health Authority publishes terms for the months after September 2026. The disclosure names the owner as editor, diary author and co-founder of Caladrius Ventures: keep that in later roundups. |
| 2027-01-02 (2027 predictions round-up) | **A running article that collects experts' forecasts for 2027** (owner request): `_posts/2027-01-02-healthcare-technology-in-2027-what-the-experts-expect.html`. The owner sends links; each becomes one `expert-entry` block with a summary in our own words, who the author is (confirmed on their own or their employer's page) and a link to the original. The steps are in a comment at the top of the post. No photos, figures or long quotes. **Every new entry waits for the owner's yes.** When one is added, change the "Last updated" line and `last_modified_at`, and check that "Where they meet" and "Where they differ" still hold for everyone they name. |
| 2027-01-02 (healthcare technology guide) | **Guide to healthcare technology in India** at `/healthcare-technology/` (owner request: no page was mainly about the term, so Google showed the home page for it). It sits in the footer, `/resources/` and `llms.txt`, and the category page and the healthcare IT guide link to it. Keep its `faq` front matter in step with its text and keep the "Last checked: 2 January 2027." wording. Every figure carries its source and date: update both together. CDSCO's guidance on medical device software (21 July 2026) could not be opened, so that row rests on a law firm's summary. Re-check the "We have not found a separate Indian law on AI" line before changing the date. |
| 2027-01-02 (round-up image) | **The 2027 round-up shows a Pinterest post near the top** (owner request), through Pinterest's own embed. The painting is by an artist on RedNote whose permission was not found, so the file is not copied into this repo or used as the share image: keep it as an embed, keep the watermark and the caption, and take it out if the artist asks. `.pin-post` in `main.css` sizes the embed to this picture's shape. |
| 2027-01-02 (Telegram links) | **The links to our Telegram channel are gone from the pages** (owner request): the footer in `_layouts/default.html`, then the home page, `/contact-us/` and `/why-publish-on-hcitexpert-blog/`. Don't add them back. The channel's address is still in the site's structured data (`_config.yml` and `_includes/seo-structured-data.html`), which the request did not cover. |
| 2027-01-02 (fonts) | **Two typefaces** (owner request): titles of articles and guides are in Fraunces (`--title`: `.post-title`, `.card-title`, the home page's large card, and `h1.title-face` on a guide's blue header); everything else is in Georgia (`--body`), with Gelasio as the stand-in on devices without Georgia. Georgia has two weights, so text in `--body` uses 400 or 700 only. Sizes come from the `--fs-*` steps at the top of `assets/css/main.css`; take one of those before inventing a size. Small capital labels are Georgia bold, and code stays monospace (`--code`). `--serif` and `--mono` are older names that now point to `--body`. Inter, Newsreader and JetBrains Mono are no longer loaded, except Inter and JetBrains Mono on the showcase pages (`_data/showcases.yml`), whose panels and in-scene labels were left as they were. Old posts' inline fonts are overridden in CSS, not edited. The share pictures (`scripts/share_images.py`) still use Newsreader. |
