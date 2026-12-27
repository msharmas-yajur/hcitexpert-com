---
title: "Google's Outbreak Forecasts Flagged 15 of 18 New Ebola Zones: What It Means for District Disease Surveillance in India"
date: 2026-12-26 19:00:00 +0530
last_modified_at: 2026-12-27 19:39:20 +0530
author: Manish Sharma
description: "The Clinical Frontier, Issue 043. Google Research opened early access to outbreak forecasting tools built on Earth AI, tested on the 2026 Ebola outbreak in DR Congo and on dengue in Brazil. What the numbers show, what they leave out, and what an Indian district surveillance unit should fix first."
keywords: "outbreak forecasting AI, IDSP, IHIP, Google Earth AI, Planetary Prediction Engine, Ebola Bundibugyo 2026, dengue forecasting, Health Sentinel, NCDC, disease surveillance India, FluSight, public health AI"
image: /assets/images/logo.png
reading_time: "10 min read"
categories:
  - Healthcare Technology
  - AI/ML/DL
tags:
  - Public Health
  - Disease Surveillance
  - IDSP
  - IHIP
  - Ebola
  - Dengue
  - Forecasting
  - Google
mentions:
  - name: "Google Research: Building planetary resilience against disease outbreaks"
    description: "Google Research post of 16 December 2026 on its Outbreak Resilience initiative and early results in DR Congo, Malawi and Brazil."
    url: "https://research.google/blog/building-planetary-resilience-against-disease-outbreaks/"
  - name: "Planetary Prediction Engine preprint"
    description: "Ma et al., arXiv:2608.26088, first submitted 26 August 2026. Describes the forecasting system and its test on the 2026 Ebola outbreak."
    url: "https://arxiv.org/abs/2608.26088"
  - name: "Real-time spatiotemporal risk modelling of the Bundibugyo Ebola virus outbreak 2026"
    description: "Report posted 17 July 2026 by DR Congo's INRB and INSP with international partners. It explains how far its own forecasts can be trusted."
    url: "https://www.epidemiological.org/t/real-time-spatiotemporal-risk-modelling-of-the-bundibugyo-ebola-virus-outbreak-2026/16"
  - name: "CDC FluSight 2025-2026 Evaluation"
    description: "The US CDC's evaluation, published 30 September 2026, of 39 influenza hospital admission forecasting models."
    url: "https://www.cdc.gov/flu-forecasting/evaluation/2025-2026-report.html"
  - name: "Health Sentinel: An AI Pipeline For Real-time Disease Outbreak Detection"
    description: "Pant et al., arXiv:2506.19548. Describes the AI media scanning system used by India's National Centre for Disease Control."
    url: "https://arxiv.org/html/2506.19548v2"
faq:
  - q: "What did Google announce on 16 December 2026?"
    a: "An Outbreak Resilience initiative that gives selected partners early access to experimental tools built on Google Earth AI, for mapping people at risk and forecasting where a disease may spread. Academic, scientific and public health organisations can apply."
  - q: "How accurate was the Ebola forecast?"
    a: "In a test on the 2026 outbreak in DR Congo, the system's weekly list of ten highest-risk health zones captured 15 of 18 newly affected zones over five weekly forecasts, or 83.3%. The 95% confidence interval runs from 60.8% to 94.2%, and the authors note that it covers a single outbreak."
  - q: "Does India already use AI for outbreak detection?"
    a: "Yes. The National Centre for Disease Control uses Health Sentinel, which scans news in 13 languages. Its authors say it identified over 95,000 unique health events since April 2022, of which experts shortlisted over 3,500 as potential outbreaks."
  - q: "What should a district surveillance unit do first?"
    a: "Our suggestion is to improve reporting before forecasting: raise the share of units that report on time, agree what action a warning triggers, and test any forecast against a simple baseline on past local data."
---

> **The Clinical Frontier** · 26 December 2026 · Issue 043
> A briefing on how the latest frontier AI models and hardware land in real healthcare workflows, written for India's health-IT community. No hype, just what changed and what to do about it.

> **Published 27 December.** This is the 26 December issue, published late.

**In this issue**

- Google Research has opened early access to **outbreak forecasting tools**. In a test on this year's Ebola outbreak in DR Congo, a weekly top-ten list caught **15 of 18** newly affected health zones.
- The published baseline it was compared with, about 73%, came from **DR Congo's own scientists and their partners**, who are also careful about what such a list can and cannot tell you.
- In the US CDC's review of last season's flu forecasts, a Google model was **the top individual model among 39**. The same evaluation shows how forecasts fail **when the curve turns quickly**.
- India already has AI reading the news for outbreaks. The weaker link may be simpler: **roughly one reporting unit in five is not reporting**.

## What shipped

Google Research's [post of 16 December](https://research.google/blog/building-planetary-resilience-against-disease-outbreaks/) introduces an Outbreak Resilience initiative. The tools are experimental, partners get early access, and academic, scientific and public health organisations can apply. There are three parts.

- **A description of places.** The Population Dynamics Foundation Model turns each area into a set of 330 numbers, refreshed monthly, that can be added to an existing forecasting model.
- **A mapping agent.** Geospatial Reasoning, built with Gemini, plans and runs map analysis across more than 70 tools and public datasets. Google says the plans can be audited and the code inspected.
- **A forecasting engine.** The Planetary Prediction Engine picks the data, then trains and checks the models. Google says work that took weeks can run in minutes.

The post says human oversight stays central, and that workflows should respect national data sovereignty. It does not mention India.

## The Ebola test, read closely

The outbreak is real, large and still going. The [European Centre for Disease Prevention and Control](https://www.ecdc.europa.eu/en/public-health-events/2026-eip-00026/2026-12-23) reported on 23 December, with data to 21 December, that DR Congo had 13,759 confirmed cases of Ebola disease caused by the Bundibugyo virus, with 6,917 deaths, in 69 health zones. It adds that the true size is likely larger.

**What was tested.** The [preprint](https://arxiv.org/html/2608.26088) covers five weekly forecasts, with cut-off dates from 8 June to 6 July. For each date, the engine ranked health zones that had no confirmed cases by their risk of a first one. The top tens contained 15 of the 18 zones that were newly affected: 83.3%. Google calls this real-time forecasting. The preprint does not say whether the lists were issued live. It describes the work as simulating the outbreak and cites the case registry as accessed on 1 August, after the last forecast date, so we read it as a test done afterwards.

**The mapping agent in the field.** Separately, Google says the WHO regional office's emergency hub in Dakar used the mapping agent during an active Ebola outbreak in DR Congo (the post does not say which one) to map remote mining corridors. It identified 48 exposed settlements and more than 45,500 people at risk. Google says this helped prioritise mobile laboratories and cross-border monitoring.

Now the caution.

- **Eighteen events is a small number.** The preprint gives a 95% confidence interval of 60.8% to 94.2%. The published baseline, about 73%, sits inside it. That figure comes from its authors' own test on 17 events. We found no statement that both were scored on the same weeks, so treat the gap as indicative.
- **One outbreak, early on.** The authors say the evaluation is limited to a single outbreak and needs testing elsewhere. The last forecast date is 6 July. The outbreak has gone on since.
- **No false alarm rate.** We found no precision figure. Five weekly lists of ten make 50 places on the list for 15 hits. That is our arithmetic, and it matters to whoever has to send the teams.

**Maturity:** a preprint, mostly by Google authors, with co-authors from DR Congo's national biomedical research institute (INRB) and the University of Oxford.

## The better lesson comes from Kinshasa

The baseline is a [July report](https://www.epidemiological.org/t/real-time-spatiotemporal-risk-modelling-of-the-bundibugyo-ebola-virus-outbreak-2026/16) from INRB and the national public health institute, INSP, with partners including WHO, Oxford and Africa CDC. It is marked preliminary, and it is frank about its limits. (Two of its contributors, from INRB and Oxford, are also authors of Google's preprint.)

- Its top-ten list would have caught about 73% of the next week's newly affected zones. A random list of ten would have caught about 2%.
- When tested on later weeks, its stated probabilities were too high by a factor of about 2.3. So the authors tell readers to treat them as upper bounds, and to use the ranking instead.

That is a rule worth keeping for any risk score: **trust the order before you trust the number.**

A newer [preprint](https://www.medrxiv.org/content/10.64898/2026.11.27.26369138v1) from authors in South Africa and the US, posted on 30 November, adds a simpler finding. Of 54 health zones affected after the first cluster, 70% were next door to one already affected. To us, that makes "watch the neighbours" the baseline any AI forecast should have to beat.

There is also a limit that no model fixes. [WHO's update of 18 December](https://www.who.int/emergencies/disease-outbreak-news/item/2026-DON636) put contact follow-up at 74.4%, against a 95% threshold. The lowest rate, 66.0% in Nord-Kivu, came amid a strike by response workers, and WHO says attacks on health care have made contacts harder to find. It also lists delayed pay for field workers, poor network connectivity and insecurity as constraints on the wider response. A forecast tells a team where to go. It cannot get the team there.

## Around the world: dengue and flu

### Brazil: a gain in most tests, but an uneven one

A [medRxiv preprint](https://www.medrxiv.org/content/10.64898/2026.11.05.26367335v1) posted on 6 November tested five kinds of model on monthly dengue cases in 5,570 Brazilian municipalities, looking 1 to 12 months ahead. Its authors include Google staff. Adding Google's place data improved the average score in 19 of 20 combinations of model and time horizon.

The detail matters more than the headline. The size of the gain varied by model, horizon and municipality, and retraining every month brought no consistent benefit. This was a test on past data, not a live service.

### United States: good models, still caught out

The US CDC runs an open flu forecasting exercise and publishes the marks. Its [evaluation of the 2025-26 season](https://www.cdc.gov/flu-forecasting/evaluation/2025-2026-report.html) covers 39 models that forecast hospital admissions.

- A Google model was the top individual model. [Google says](https://research.google/blog/building-planetary-resilience-against-disease-outbreaks/) it came from a separate system, its Empirical Research Assistant, not from the tools announced on 16 December. The CDC's combined forecast, the ensemble, came seventh.
- 33 of the 39 beat the simple baseline. Six did not.
- The ensemble's ranges missed the sharp rise in late December and the fall in mid-January. In the worst week, fewer than a quarter of its two-week-ahead ranges contained the real figure.

A forecast is most wanted when the curve is turning, and that is when this one struggled. The CDC deserves credit for saying so in public.

### Nigeria: the plan comes before the forecast

The most useful example in Google's post may be the least technical. In Adamawa State, the UN's humanitarian office, OCHA, has a floods framework that draws on river flood forecasts, Google's among them. [Google says](https://research.google/blog/building-planetary-resilience-against-disease-outbreaks/) it connects early flood warnings to health, water and sanitation support arranged in advance, to help head off outbreaks such as cholera. The forecast is one input. To us, the agreement on what happens next is the part worth copying.

### Saudi Arabia: act on the first signal

The [Saudi Public Health Authority, Weqaya](https://www.moh.gov.sa/en/ministry/mediacenter/news/pages/news-2026-05-21-002.aspx), described its Ebola measures on 21 May, days after WHO declared an international emergency. They included stronger health response at all ports of entry and daily monitoring at pilgrim accommodation for arrivals from countries neighbouring the outbreak. The statement mentions no AI. It is a reminder that a warning is worth what the response behind it is worth.

## For India: we have the reader, now fix the reporting

**The pipes.** India's Integrated Disease Surveillance Programme (IDSP) collects three streams on its digital platform, IHIP: symptoms reported by health workers (S), clinicians' diagnoses (P) and laboratory confirmations (L). The [National Centre for Disease Control](https://ncdc.mohfw.gov.in/includes/About/CentresAndDivision/IDSP.php) (NCDC) says about 40 outbreaks are reported to it every week.

**The AI already in place.** Since April 2022, NCDC has used Health Sentinel, built with Wadhwani AI, to scan online news. Its [paper](https://arxiv.org/html/2506.19548v2), whose authors include NCDC staff, reports:

- over 300 million articles processed, in 13 languages;
- over 95,000 unique health events found, of which NCDC experts shortlisted over 3,500 as potential outbreaks;
- 96% of the events published in 2024 came from the system, and 4% from manual scanning.

Do the division and fewer than 4 in 100 events were shortlisted. That is no failure. The authors attribute the gap to duplicates, expected seasonal outbreaks and endemic disease. They say extracted information must be reviewed by health experts before it is published. Even the best language model they tested had an exact-match accuracy of about 60%. **The machine reads. People decide.**

**The gap.** NCDC's page gives IHIP reporting rates for April to August 2026: 82% for S, 76.5% for P and 76.9% for L. So roughly one unit in five did not report. If silent units are not spread evenly, a forecast will learn that the quiet districts are the safe ones. That last step is our inference, and each state can check it on its own data.

## What a district or state could do (our suggestion)

This section is our proposal, not something from the sources above.

1. **Map the silence first.** Before any forecast, plot which units have not reported in the last four weeks. That map is your first risk map, and it needs no AI.
2. **Write the action before the alert.** For each warning level, name who moves, with what, within how many hours. If nothing changes when the list changes, do not buy the list.
3. **Start with one disease and one season.** Dengue is a fair candidate, because it returns and there are past years to test on.
4. **Make it beat something simple.** Compare any vendor's forecast with "same as last week" and "next door to an affected block", on your own past data.
5. **Ask for the misses and the false alarms.** Get both, with the range of uncertainty, and ask how the tool did in weeks when cases rose fast.
6. **Use the ranking, not the percentage,** until the tool has been checked against local results.
7. **Settle the data terms.** Google's initiative is early access. Decide what leaves your systems, at what level of detail and under whose authority, before anyone applies. Totals by block are a very different thing from line lists of patients.

**For health-IT teams,** the useful work is plain. Get laboratory systems to report to IHIP on time and without retyping. Keep a dated copy of each week's figures as they stood, because a fair test of a forecast needs the numbers people had on the day, not the corrected ones.

## The takeaway

Google's tools look promising, and it is to the authors' credit that they show the uncertainty. But the outbreak evidence we read is 18 events in one outbreak and a test on past dengue data. The flu result belongs to a different Google system. The INRB and INSP team and its partners, working on the outbreak itself, give the best advice in the whole set: use the ranking, doubt the percentage. For an Indian district, we think the first step is not a forecast. It is hearing from the units that are not reporting.

---

*The Clinical Frontier is a daily briefing from [HCITExperts](https://hcitexpert.com/). Read the source: [Google Research's outbreak resilience post](https://research.google/blog/building-planetary-resilience-against-disease-outbreaks/). See you in the next issue.*
