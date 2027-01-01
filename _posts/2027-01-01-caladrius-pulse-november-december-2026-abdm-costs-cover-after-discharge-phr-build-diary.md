---
title: "Caladrius Pulse, November and December 2026: What ABDM Costs and Returns, Cover After Discharge and a PHR Build Diary"
seo_title: "Caladrius Pulse roundup: November and December 2026"
date: 2027-01-01 17:04:41 +0530
author: Manish Sharma
description: "Our roundup of new writing from Caladrius Health AI Studio for November and December 2026: what ABDM adoption costs a hospital and returns, what health insurance still covers after a discharge, and a 17-part diary of building a personal health record app with AI coding agents, with our own analysis."
keywords: "Caladrius Pulse, Caladrius Health AI Studio, ABDM costs and returns, Digital Health Incentive Scheme, DHIS Corrigendum 7, NHCX claims, post-hospitalisation cover, physiotherapy reimbursement, Arogya Sanjeevani, PHR build diary, personal health record India, ABHA, health locker, ABDM sandbox, UHI, AI coding agents, India digital health"
image: /assets/images/logo.png
reading_time: "14 min read"
categories:
  - INTEROPERABILITY
  - EMR/EHR/HIMS
tags:
  - ABDM
  - NHCX
  - PHR
  - Caladrius Pulse
  - Health Insurance
  - AI Agents
mentions:
  - name: "Caladrius Pulse: ABDM on the Ledger"
    description: "Caladrius Health AI Studio article of 21 December 2026 on the costs and returns of ABDM adoption for hospitals."
    url: "https://caladriushealth.ai/blog/2026/12/21/ABDM-on-the-Ledger/"
  - name: "Caladrius Pulse: After the Discharge"
    description: "Caladrius Health AI Studio article of 30 December 2026 on what health insurance still covers at home after a hospital stay."
    url: "https://caladriushealth.ai/blog/2026/12/30/After-the-Discharge/"
  - name: "Building the Caladrius PHR with agents"
    description: "A day-by-day technical diary by Manish Sharma on how a personal health record for India's ABDM was planned and built, published from 17 November to 3 December 2026."
    url: "https://caladriushealth.ai/solutions/phr-build-diary/"
faq:
  - q: "What did Caladrius Health publish in November and December 2026?"
    a: "Nineteen pieces. Two Caladrius Pulse articles: ABDM on the Ledger (21 December 2026), on what ABDM adoption costs a hospital and returns, and After the Discharge (30 December 2026), on what health insurance still covers at home. And a 17-part build diary of its personal health record app, Day 0 to Day 15 and a bonus part, published from 17 November to 3 December 2026."
  - q: "Does ABDM adoption pay a hospital an incentive?"
    a: "It did from April to September 2026. According to Caladrius, the National Health Authority's Corrigendum 7 to the Digital Health Incentive Scheme paid a facility 10 rupees for a linked diagnostic report or discharge summary and 5 rupees for most other records, after the first 100 in a month, and the lower of 200 rupees or 10 percent of the claim for a PM-JAY claim filed through NHCX. The corrigendum sets no terms beyond September 2026, and on 1 January 2027 we had not found the terms that follow. Check before you budget."
  - q: "Does health insurance cover physiotherapy after a hospital discharge in India?"
    a: "Often, but it depends on the policy. Caladrius explains that most policies pay related expenses for a fixed number of days after discharge, 60 days in the standard Arogya Sanjeevani policy, and that physiotherapy typically counts when the doctor prescribed it for recovery from the same condition. These claims are usually paid by reimbursement, so keep the prescription, the bills and the receipts. Read your own policy or its Customer Information Sheet for the limits."
  - q: "Is the Caladrius PHR app certified and live?"
    a: "Not yet, by the diary's own account. Its last day, which describes work up to 14 November 2026, says the app is deployed to a test environment, that NHCX and PHR certification are in progress, and that the full National Health Authority functional run and certification come later."
---

> **The Caladrius roundup, for November and December 2026.** Our [last edition](/2026/11/10/caladrius-pulse-september-october-2026-ehr-compliance-and-aarogya-manthan/) covered September and October. No roundup appeared here in December, so this one covers two months. In that time **[Caladrius Health](https://caladriushealth.ai/blog/)** published **19 pieces**: two Caladrius Pulse articles, on **21 December** and **30 December**, and a **17-part build diary** of its personal health record app, published daily from **17 November to 3 December**. Every summary links to the original, and our own analysis comes at the end.

The three do different jobs for different readers. *ABDM on the Ledger* is for the person who signs a hospital's budget. *After the Discharge* is for a patient's family. The build diary is for engineers, and for anyone who wants to see what building on India's digital health rails involves day to day.

A note on method before we start. We went through each piece and describe it as faithfully as we can, attributing figures to Caladrius and, through Caladrius, to its named sources. We have not independently re-derived every number, and where an article flags a figure as uncertain, we say so. The diary is written by Manish Sharma, who also edits this blog, so read our summary of it as an insider's account, not an outside review. Where we add our own interpretation, we mark it as ours.

### 1. ABDM on the Ledger: The Costs and Returns of Adoption

**Published 21 December 2026. Part 8 of the nine-part ABDM series.**

This is the article a hospital finance head could take into a budget meeting. Its question is plain: what does ABDM adoption return, and what does it cost? Its answer is honest about how little of that is fixed in writing. It finds four places where adoption can return value, and only one of them came with a rate card.

**The one return with a rate card.** From April to September 2026, the National Health Authority's Corrigendum 7 to the Digital Health Incentive Scheme set the payments. As the article reads it:

- **Linking a record:** ₹10 to the facility for a diagnostic report or discharge summary, and ₹5 for prescriptions, OPD consultations, immunisation and other records. The software vendor got half of each amount.
- **Sharing a record with consent:** ₹10 to the hospital that asks for the record, and ₹5 to the source. The article adds that only private health lockers earned the source payment.
- **A PM-JAY claim filed through NHCX** in FHIR format and linked to an ABHA address: the lower of ₹200 or 10 percent of the claim for the facility, and ₹10 for the vendor.

**The conditions matter as much as the rates.** Only records linked to KYC-verified ABHA addresses counted. Payment began after the first 100 eligible transactions in a month. Scan and Share records did not qualify. There was a limit of one transaction per ABHA a day and five a month. Hospitals and clinics needed software integrated up to M3, while labs and pharmacies could qualify at M2. From July 2026, nothing was paid unless the software met version 3 of all three milestones. The caps were ₹1 crore for NHCX claims and ₹5 crore overall. All of it was "subject to the availability of funds", and the corrigendum sets no terms beyond September 2026.

**Three returns with no rate card.** The rest, the article says, "is not set by any notice."

- **Claims and the cash cycle.** The article quotes IRDAI figures for 2023-24, as reported by Business Standard: of about ₹1.17 lakh crore in health claims, insurers paid ₹83,493 crore, disallowed ₹15,100 crore, repudiated ₹10,937 crore and held ₹7,585 crore as outstanding. It is careful to call these system-wide figures, and then says the important thing: none of these sources "quantifies how ABDM-linked documentation changes disallowance or settlement time at an individual hospital". Its advice is to track three numbers before and after integration: query rates, deductions and days to settlement.
- **Continuity of care.** A hospital whose software has reached M3 can view a patient's earlier records with consent. The article ties this to the PM-JAY cover for people aged 70 and above. It cites a Rajya Sabha reply of 3 February 2026: more than 96.73 lakh Ayushman Vay Vandana cards created by 31 December 2025, and 10.33 lakh admissions worth ₹2,154.37 crore authorised under that cover. The planning question it poses is which service lines, such as geriatric care, would draw most on earlier records.
- **Alignment with payers and regulators.** IRDAI's master circular of 29 May 2024 asks every insurer to strive for 100 percent cashless settlement. NABH's digital health standards for hospital software ask for a valid ABDM M3 certificate. Two launches reported from Aarogya Manthan 2026, an auto-adjudication framework for PM-JAY claims and an NHCX implementation guide for payers, rest on news reports in the article's source list.

**The cost side.** Here the article gives no figures, and says why: software upgrades, staff training and changes to documentation depend on each hospital's systems and its vendor contract. Its one firm point is that these costs belong in the same estimate as the returns, measured against the same baseline.

🔗 **Read it:** [caladriushealth.ai/blog/2026/12/21/ABDM-on-the-Ledger](https://caladriushealth.ai/blog/2026/12/21/ABDM-on-the-Ledger/)

### 2. After the Discharge: What Health Insurance Still Covers at Home

**Published 30 December 2026. Part 4 of the eight-part Your Health series.**

This one is written for patients and families, and it is told as a story. Ten days after a discharge, Meera, whom readers of the series met in Part 3, visits a former colleague's father at home. His surgery went well. The doctor has advised ten physiotherapy sessions and the family is paying for each visit. The father is sure of one thing: "The insurance finished at the hospital gate." Nobody in the room can say whether he is right.

**Where the cover goes after discharge.** Most Indian health policies, the article explains, have a post-hospitalisation clause that pays related medical expenses for a fixed number of days after discharge. In the standard Arogya Sanjeevani policy that is 60 days after discharge, plus 30 days before admission. Other policies set their own numbers. The expense must relate to the hospital stay that was covered. Physiotherapy typically counts when the doctor prescribed it for recovery from the same condition and it falls inside the time limit. For that last point the article leans on an insurer's explainer page, not on a regulation, so treat it as a general guide.

**A different kind of claim.** The surgery was cashless: the insurer paid the hospital. Clinic sessions after discharge usually work the other way. The family pays first and claims the money back, with the physiotherapy prescription, the clinic bills, the payment receipts and any reports. The article's quiet point is that the paperwork has moved from the hospital to the family.

**The clock.** Citing IRDAI's 2024 master circular on the protection of policyholders' interests, the article says a reimbursement claim must be settled within 15 days of the last necessary document reaching the insurer. A rejection must point to specific policy terms, and the reply to a grievance must carry the Insurance Ombudsman's contact details.

**Company cover, read closely.** The family's cover is a group policy from an employer, and group terms are agreed policy by policy. Each member is meant to receive a Customer Information Sheet that lists benefits, sub-limits, exclusions and the claim procedure. In the story, the son finds his in an old HR email. The advice Meera leaves behind is short: check the post-hospitalisation days, keep every receipt, and ask the doctor to write the physiotherapy advice down. The article adds that ABHA lets people receive digital reports and prescriptions from verified providers, so the discharge summary and the advice can be kept on a phone.

🔗 **Read it:** [caladriushealth.ai/blog/2026/12/30/After-the-Discharge](https://caladriushealth.ai/blog/2026/12/30/After-the-Discharge/)

### 3. Building the Caladrius PHR with agents: a 17-part build diary

**Published 17 November to 3 December 2026. Day 0 to Day 15, and a bonus part.**

The largest piece of writing from Caladrius in these two months is not a Pulse article. It is a technical diary by Manish Sharma, built with Giridhar, Venkatakrishna and Preetha, about a personal health record (PHR) app for ABDM: an app in which a person creates an ABHA, finds the records hospitals hold, decides who may read them and keeps documents in a health locker. Almost all of the code, the diary says, was written by AI coding agents. [Day 0 also ran on this blog](/2026/11/14/building-a-national-grade-personal-health-record-with-ai-agents-day-0-from-a-plan-to-a-repository/) on 14 November.

One thing to know before reading: each numbered part was published about three weeks after the work it describes. The sixteen numbered days cover 26 October to 14 November 2026, and the bonus part covers 22 to 28 November. The parts run to about 13 to 18 minutes each, and the bonus to 52. We summarise them in five stretches.

**Days 0 and 1: from a plan to the first sandbox run.** In 48 hours the PHR went from out of scope, to a plan for patients inside Caladrius Health AI Studio, to a separate product with its own repository, database and API. The repository was created on 28 October. Two early choices shape everything after. The National Health Authority's catalogue of 200 PHR test cases went into the repository on the first day, with automated tests that name the cases they cover ("The test catalogue is the best specification you will get"). And a rules file that every coding agent reads before it works sets the checks, the risk classes and the rule that tool output is data, not instructions ("The rules file is the leverage"). On Day 1 the app stopped talking to a mock. An agent's audit against the test cases found 18 gaps, and the first live run against the ABDM sandbox found seven bugs in ten steps.

**Days 2 to 6: what only the live sandbox shows.** This is the stretch an ABDM integrator will recognise. The health locker began to act as a provider of records. Then the sandbox began to disagree with the specification. The specification names a field `Patient`, and the sandbox sent `patient`. ABDM created the locker's subscription by itself, and its callbacks arrived about 100 milliseconds before the set-up response did, so the app dropped them. The team's stand-in for ABDM reproduced none of this, so every automated check had stayed green. A test run that crossed midnight exposed a date taken from UTC: between midnight and 5:30 AM in India, a person could not upload a document dated today. On Day 6 a test locker was found holding 464 records for 49 visits, with up to twelve copies of one record. The clean-up that followed erased 18 distinct records. Day 7 reports it, notes that the records were still at the hospital and came back on the next pull, and fixes the rule, with the line "storing a near-duplicate is a nuisance; erasing a record by mistake is a harm." The diary's rule from these days: "Make the stub match the sandbox, not the document."

**Days 7 and 8: a public demo, and finding care.** A separate demo build runs on invented data, with no sign-in, two made-up personas, a 12-step tour and five languages. The diary notes that four of the five languages in one demo feature are machine-drafted and still need a person's review. The app then gained care search and booking over the Unified Health Interface (UHI): PM-JAY hospitals, blood banks, transplant hospitals and Jan Aushadhi medicines, a doctor booking flow that never sends the person's address or email, and an ambulance request that stops at a quote, with "Call 108" on every ambulance screen. The UHI sandbox registration was still pending, so this was tested against a strict stand-in gateway the team built.

**Days 9 to 12: a platform, a staff console and production readiness.** Three days passed with no merges and five written plans. The rule that came out of them is "Apps share code, never runtime": each app keeps its own database, deployment, secrets and audit trail, so certification stays per app. Day 10 then merged 62 pull requests. Five shared packages appeared, along with a desktop console for staff whose sign-in stays off unless a setting enables it ("Off by default is a release strategy"). The plan for staff access asks whether support staff can ever see a person's health data, and answers no. A 22-item production-readiness review followed, a static one with no penetration or load test, and its findings became work: backups that are encrypted and then restored in a drill, database accounts with the least rights they need, 23 missing indexes, and retries that never re-send a person's words or audio to a vendor.

**Days 13 to 15: a software factory, and a privacy gate.** The build process moved into the repository, out of agent sessions and one person's head: a charter of nine rules, ten agents with fixed roles, change classes set by file path, and a job that starts only when a person with write access has approved the issue. In a pilot, six jobs went from approved issue to merged pull request in about 26 hours, and the diary reports its own failures: two defects reached the development branch, and the person who reviews the work, the diary's author, was the bottleneck. On Day 14 a privacy reviewer found that the voice feature for Cally, the Caladrius copilot, could be switched on where the privacy notice did not mention voice. Day 15 describes the fix: the server refuses voice unless the notice in force covers it and the person consented to that notice. Voice was then switched off on every environment the diary names until the translations of the notice are reviewed ("Privacy is a property of the running system").

**Where the diary leaves things.** Day 15 counts 326 pull requests into the development branch over fifteen working days. Built: the four milestones of NHA's PHR test cases, records with a FHIR viewer, care search over UHI, a read-only Cally, the staff console and seventeen shared packages. Not done: deleting derived data when a consent ends, object storage, and the production environment's own ABDM registration. Nothing is certified yet. The diary says NHCX and PHR certification are in progress, and that the full NHA functional run and certification come later.

**The bonus part.** *PHR UI Changes, Before and After* lists 64 pull requests that changed a screen, with the screen before and after wherever the change can be seen, on phone and iPad, in light and dark. The pictures come from the demo build with invented data. Its rule: "Every change starts from the Caladrius Health design system, not from the one screen being fixed."

🔗 **Read it in order:** [the PHR build diary](https://caladriushealth.ai/solutions/phr-build-diary/)

<aside class="resource-box" markdown="1">

**All 17 parts**

- [Day 0: From a Plan to a Repository](https://caladriushealth.ai/solutions/phr-build-diary/day-0-from-a-plan-to-a-repository/)
- [Day 1: The App Starts Talking to ABDM](https://caladriushealth.ai/solutions/phr-build-diary/day-1-the-app-starts-talking-to-abdm/)
- [Day 2: The Locker Becomes a Hospital](https://caladriushealth.ai/solutions/phr-build-diary/day-2-the-locker-becomes-a-hospital/)
- [Day 3: When the Sandbox Disagrees with the Specification](https://caladriushealth.ai/solutions/phr-build-diary/day-3-when-the-sandbox-disagrees-with-the-specification/)
- [Day 4: Midnight in India, and the First Formal Test Run](https://caladriushealth.ai/solutions/phr-build-diary/day-4-midnight-in-india-and-the-first-formal-test-run/)
- [Day 5: What Only the Live Sandbox Shows](https://caladriushealth.ai/solutions/phr-build-diary/day-5-what-only-the-live-sandbox-shows/)
- [Day 6: The QA Runs Write the Backlog](https://caladriushealth.ai/solutions/phr-build-diary/day-6-the-qa-runs-write-the-backlog/)
- [Day 7: A Demo for People, a Signature for Machines](https://caladriushealth.ai/solutions/phr-build-diary/day-7-a-demo-for-people-a-signature-for-machines/)
- [Day 8: Find Care, Book a Doctor, Call an Ambulance](https://caladriushealth.ai/solutions/phr-build-diary/day-8-find-care-book-a-doctor-call-an-ambulance/)
- [Day 9: Apps Share Code, Never Runtime](https://caladriushealth.ai/solutions/phr-build-diary/day-9-apps-share-code-never-runtime/)
- [Day 10: Sixty-Two Merges and a Platform](https://caladriushealth.ai/solutions/phr-build-diary/day-10-sixty-two-merges-and-a-platform/)
- [Day 11: Who May Do What, and Text You Can Read](https://caladriushealth.ai/solutions/phr-build-diary/day-11-who-may-do-what-and-text-you-can-read/)
- [Day 12: Production Readiness, and Cally Finds Its Voice](https://caladriushealth.ai/solutions/phr-build-diary/day-12-production-readiness-and-cally-finds-its-voice/)
- [Day 13: The Repository Owns the Process](https://caladriushealth.ai/solutions/phr-build-diary/day-13-the-repository-owns-the-process/)
- [Day 14: The Factory's First Jobs, and a Goldfish Reads the Spec](https://caladriushealth.ai/solutions/phr-build-diary/day-14-the-factorys-first-jobs-and-a-goldfish-reads-the-spec/)
- [Day 15: Four Builders, a Privacy Gate on Voice, and Where We Are](https://caladriushealth.ai/solutions/phr-build-diary/day-15-four-builders-a-privacy-gate-on-voice-and-where-we-are/)
- [Bonus: PHR UI Changes, Before and After](https://caladriushealth.ai/solutions/phr-build-diary/bonus-phr-ui-changes-before-and-after/)

</aside>

## Our analysis: what the three say when read together

The Caladrius pieces stand on their own. Read side by side, they raise several points we think hospitals and builders should sit with. These are our views.

**1. The only return with a fixed price has lapsed.** The incentive terms that *ABDM on the Ledger* works through ended in September 2026. On 1 January 2027 we had not found the terms that follow, and [our ABDM guide](/abdm/) and [NHCX guide](/nhcx/), which give the same figures from the same corrigendum, say the same. A business case that rests on incentive income has no published basis today. The claims, continuity and alignment returns are the ones to model, and they are the harder ones.

**2. The most useful sentence in the Ledger article is an admission.** None of its sources, it says, quantifies how ABDM-linked documentation changes disallowance or settlement time. That is a fair test to put to any claim that ABDM will cut denials: ask for the baseline. It is also a prompt to start measuring now. Query rates, deductions and days to settlement cost little to track, and a hospital that starts before integration will have the only before-and-after figures that matter to it, its own.

**3. The two Pulse articles meet at the billing desk.** One sees a claim as a hospital's cash cycle. The other sees it as a family's folder of receipts. Read together, they show where the digital claims work stops today: the cashless claim inside the hospital is the part being standardised, while the claim after discharge still depends on papers a family remembers to keep. That gap is the practical case for a personal health record. A discharge summary and a written physiotherapy note that sit in a person's own locker are the documents the reimbursement claim asks for.

**4. The diary's lesson that travels furthest is about the sandbox.** Anyone integrating with ABDM can use it without using a single AI agent. A test double written from the specification is wrong where the specification is silent, and the diary shows it three ways: the capital letter, the early callback and the field that took three tries to fill. Put a real person and the live sandbox into the loop early, and change the test double every time the sandbox disagrees with it.

**5. A green test run is not a certificate.** The diary keeps two things apart: automated runs against its own test double, and NHA's cases run through the sandbox by a person. It says plainly that the first is not certification evidence. By its own account nothing is certified yet, and what it describes is a test deployment, not a launch. Read the diary as an engineering record, not a product announcement.

**6. The agents moved the bottleneck. They did not remove it.** Three hundred and twenty-six pull requests in fifteen working days is a striking number. The more useful details are the brakes: every higher-risk change waits for one person's review, staff sign-in and voice are off by default, and a reviewer whose only job is privacy caught a gap that the tests had passed. For software that holds health records, those are the parts of the method we would copy first.

**7. Mind the dates.** The diary's last numbered day describes 14 November, and it was published on 2 December. The incentive window in the Ledger article closed in September. The insurance rules in *After the Discharge* are as the article read them in December 2026, and a policy's own wording decides a claim. If a decision of yours rests on any of these, check the current notice, the current policy or the current state of the product first.

## The through-line

In November we said the Caladrius writing had moved from *can records move?* to *who has to change what, and by when?* This batch asks the next questions. What does it cost and what does it return? What does the patient still have to carry home? And what does it take to build the patient's side of the network to the standard the National Health Authority tests for?

The answers share one habit we like: each piece says what it does not know. The Ledger article has no figure for its cost side. The discharge article says the answer "sat in his son's policy." The diary lists what is not built and not certified. On a subject where confident numbers are easy to find and hard to check, that is worth more than another estimate.

For the earlier reads, see our [September and October roundup](/2026/11/10/caladrius-pulse-september-october-2026-ehr-compliance-and-aarogya-manthan/), and for the rules themselves, our guides to [ABDM](/abdm/), [NHCX](/nhcx/) and the [DPDP Act](/dpdp/). For the full feed, follow **[Caladrius Pulse](https://caladriushealth.ai/blog/)** directly.

<div markdown="1">

**Disclosure.** Manish Sharma, who edits this blog and wrote the PHR build diary summarised above, is a co-founder of Caladrius Ventures, whose product is Caladrius Health AI Studio. HCITExpert is published by **Yajur Healthcare**, which is involved in building the **medical data infrastructure for Caladrius Health AI Studio**, in collaboration with **GPracta Technology Services Pvt Ltd**. We share this roundup because the material is useful to anyone working on India's digital health rails, and in the spirit of transparency about those relationships. The analysis section reflects our own views, not those of the National Health Authority or any regulator.

</div>
