---
layout: page
title: "NHCX explained: what it is, and is it mandatory for hospitals?"
permalink: /nhcx/
description: "NHCX is India's National Health Claims Exchange. What it does, who has to use it, how a cashless claim moves through it, and what a hospital needs."
hero:
  kicker: "Topic guide &middot; HCITExpert"
  lede: "The National Health Claims Exchange lets hospitals and payers send claims in one standard format. Here is who has to use it, and what it takes to join."
  meta: "Official sources, with dates"
cards:
  - url: /abdm/
    label: "Topic guide"
    text: "The digital mission that NHCX belongs to: ABHA, the registries, milestones M1 to M3, and the date that applies to PM-JAY hospitals."
  - url: /2026/09/23/claude-opus-55-gpt6-sol-prior-auth-pmjay-india/
    text: "Why prior authorisation under PM-JAY suits AI document review, and what two price cuts in one week did to the cost."
  - url: /2026/11/12/gemini-for-healthcare-ehr-billing-revenue-leakage-pmjay-india/
    text: "Money goes missing when the chart and the bill disagree. What an AI tool that reads both could catch before a claim goes out."
  - url: /dpdp/health-insurance/
    label: "DPDP guide"
    text: "What India's data protection Act asks of health insurers, TPAs and claims platforms."
faq:
  - q: "What is the full form of NHCX?"
    a: "NHCX stands for National Health Claims Exchange. It is a gateway for health insurance claims, built by India's National Health Authority under the Ayushman Bharat Digital Mission."
  - q: "Is NHCX mandatory for hospitals?"
    a: "We have not found a national rule that makes every hospital use NHCX. The insurance regulator advised insurers and providers to join in June 2023, and a Parliamentary committee recommended making it mandatory in August 2026. Hospitals in the PM-JAY scheme should ask their State Health Agency, because states can set their own dates."
  - q: "Is NHCX the same as ABDM?"
    a: "No. ABDM is the wider digital health mission. NHCX is one of its gateways, and it handles claims."
  - q: "Does a hospital need ABDM milestone M1 for NHCX?"
    a: "The National Health Authority described M1 as an essential step to complete NHCX integration in November 2023. M1 lets software create and verify a patient's ABHA."
---

NHCX is a gateway that carries health insurance claims between hospitals and payers in one standard format. We have not found a national rule that makes every hospital use it.

*Last checked: 29 December 2026. This is general information, not legal advice. HCITExpert is published by Yajur Healthcare, which works in healthcare technology. This page recommends no product.*

## What NHCX is

NHCX stands for **National Health Claims Exchange**. The government built it [as a gateway under the Ayushman Bharat Digital Mission][pib2024] (ABDM), with the support of the insurance regulator, IRDAI, and the General Insurance Council. It passes claim information between insurers, third party administrators (TPAs), hospitals and patients.

Today a hospital's insurance desk often works through a different portal, form or mailbox for each payer. NHCX replaces the format, not the decision. The insurer or TPA still decides what to approve.

The health minister launched NHCX, with other digital health services, on [29 June 2026][launch]. The exchange itself is older: [34 insurers and TPAs were live on it by 21 July 2024][pib2024].

## Is NHCX mandatory?

It depends on who you are.

<div class="table-scroll" markdown="1">

| Who | What we found | Source |
| --- | --- | --- |
| Insurers and TPAs | In June 2023 the regulator "advised all insurers and providers to onboard" | [Press Information Bureau, November 2023][pib2023] |
| Private hospitals, for insured patients | The same advice. We found no order that compels them | [Press Information Bureau, November 2023][pib2023] |
| Hospitals in PM-JAY | They must have ABDM-enabled hospital software by 31 December 2026. The order does not name NHCX | [NHA order, shown in our article][maha] |
| PM-JAY hospitals in Madhya Pradesh | The scheme's state head gave 31 March 2027 as the date for joining NHCX | [Press report, December 2026][mp] |

</div>

**What could change.** On 7 August 2026 a Parliamentary committee recommended [the mandatory integration of insurers, TPAs and healthcare providers][committee] into NHCX (176th report, paragraph 2.2.37). A committee's recommendation is not a rule. In November 2026 the health ministry and the states [reviewed how NHCX will reach PM-JAY hospitals][nov], and the release gave no date.

If your hospital is in PM-JAY, ask your State Health Agency for its date in writing.

## How a cashless claim moves through NHCX

The [national FHIR guide][fhir] sets out these steps. FHIR is the data standard that both sides use.

1. **Find the payer:** the hospital looks up the insurer or TPA on the exchange.
2. **Check cover:** it asks whether the policy covers this patient and this treatment.
3. **Ask for pre-authorisation:** it sends the planned treatment, the estimate and the documents.
4. **Send the claim:** after discharge, it sends the final bill and the clinical records.
5. **Get paid:** the payer sends a payment notice, and the hospital confirms it.

At any point the hospital can look up where a claim stands.

## What a hospital needs

This list is our reading of the official papers.

- **A facility ID.** Register in the [Health Facility Registry][pibyear], ABDM's list of hospitals, clinics and labs.
- **ABHA in your software.** The National Health Authority called ABDM's first milestone, M1, an [essential step][pib2023] for NHCX. M1 lets software create and verify a patient's ABHA number.
- **Software that speaks FHIR.** Your hospital system, or a service it connects to, has to build and read the claim bundles in the [national guide][fhir].
- **Coded data.** Diagnoses, procedures and bill items need codes. In our view this takes more work than the connection.
- **Payers who are live.** The exchange helps only when your own insurers and TPAs are using it. Ask each one.

## Five questions for your software vendor

1. Which NHCX steps work in live hospitals today, and which only in testing?
2. Which insurers and TPAs have you exchanged real claims with?
3. Which version of the national FHIR guide do you support?
4. What happens when a payer rejects a file, and who sees the error?
5. Can we still use the payer's own portal for the same patient without typing everything twice?

## Is there an incentive?

The last terms we found covered April to September 2026. Under those [Digital Health Incentive Scheme terms][dhis], a facility got INR 200 for each PM-JAY claim filed through NHCX in FHIR format, or 10% of the claim if that was lower. The software company got INR 10. We have not found the terms that follow, so check before you put an incentive in a budget. [What ABDM costs and returns](https://caladriushealth.ai/blog/2026/12/21/ABDM-on-the-Ledger/), on caladriushealth.ai, works through the sums.

## What we could not check

- **Live numbers:** the NHCX site shows current counts of hospitals and claims. It did not open for us, so we quote none.
- **The regulator's own text:** IRDAI's website did not open for us either. Our wording on its June 2023 circular comes from the government's press release.

## Read more on caladriushealth.ai

These articles are from Caladrius Health AI, a company that makes healthcare software. Manish Sharma, who runs this blog, is one of its co-founders.

- **[NHCX in short](https://caladriushealth.ai/what-is-nhcx/):** a one-page explainer with the main terms.
- **[138 questions put to the NHCX team](https://caladriushealth.ai/solutions/nhcx-nha-knowledge-base/):** answers from 17 recorded sessions held between 2024 and 2026. Its incentive figures are older than the ones on this page.
- **[The eligibility check](https://caladriushealth.ai/blog/2025/12/25/nhcx-digital-eligibility-check/):** how a query through NHCX could replace the phone call about cover.
- **[Connecting software to NHCX](https://caladriushealth.ai/blog/2026/03/13/Navigating-NHCX-Integration/):** for IT teams, on callbacks, tokens, errors and common mistakes.
- **[Claims exchanges in other countries](https://caladriushealth.ai/blog/2026/04/24/Beyond-NHCX/):** what the United States, Australia, Singapore and Germany did, and what India can take from it.
- **[Aarogya Manthan 2026](https://caladriushealth.ai/blog/2026/10/30/Aarogya-Manthan-2026/):** what officials and insurers said about claims in September 2026. The figures are the speakers' own and have not been audited.
- **[Why a claim takes so long](https://caladriushealth.ai/blog/2026/08/07/Why-Insurance-Claim-Takes-So-Long/):** for patients and families.

## Common questions

### What is the full form of NHCX?

NHCX stands for National Health Claims Exchange. It is a gateway for health insurance claims, built by India's National Health Authority under the Ayushman Bharat Digital Mission.

### Is NHCX mandatory for hospitals?

We have not found a national rule that makes every hospital use NHCX. The insurance regulator advised insurers and providers to join in June 2023, and a Parliamentary committee recommended making it mandatory in August 2026. Hospitals in the PM-JAY scheme should ask their State Health Agency, because states can set their own dates.

### Is NHCX the same as ABDM?

No. [ABDM](/abdm/) is the wider digital health mission. NHCX is one of its gateways, and it handles claims.

### Does a hospital need ABDM milestone M1 for NHCX?

The National Health Authority described M1 as an essential step to complete NHCX integration in November 2023. M1 lets software create and verify a patient's ABHA.

[pib2024]: https://www.pib.gov.in/PressReleasePage.aspx?PRID=2037634
[pib2023]: https://www.pib.gov.in/PressReleasePage.aspx?PRID=1976957
[launch]: https://www.pib.gov.in/PressReleasePage.aspx?PRID=2279006
[committee]: https://www.pib.gov.in/PressReleasePage.aspx?PRID=2296281
[nov]: https://www.pib.gov.in/PressReleasePage.aspx?PRID=2333617
[pibyear]: https://www.pib.gov.in/PressReleasePage.aspx?PRID=2349453
[fhir]: https://nrces.in/ndhm/fhir/r4/hcx-profile.html
[dhis]: https://abdmjharkhand.org/storage/notifications/01KP3D0XH8C03F2AYES70TGTMN.pdf
[maha]: /2026/12/28/maharashtra-clinical-establishments-bill-2026-healthcare-technology/
[mp]: https://ehealth.eletsonline.com/2026/12/abdm-hmis-deadline-mp-ayushman-hospitals/
