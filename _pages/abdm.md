---
layout: page
title: "ABDM explained: a guide for hospitals and health IT teams"
permalink: /abdm/
description: "ABDM is India's Ayushman Bharat Digital Mission. What ABHA, HFR, HPR and milestones M1 to M3 mean, and which hospitals must join by 31 December 2026."
hero:
  kicker: "Topic guide &middot; HCITExpert"
  lede: "The Ayushman Bharat Digital Mission connects patients' records across hospitals, labs and apps. Here is how the parts fit, and which dates apply to you."
  meta: "PM-JAY hospitals: ABDM-enabled software by 31 December 2026"
cards:
  - url: /nhcx/
    label: "Topic guide"
    text: "ABDM's claims gateway: what it does, whether hospitals have to use it, and what they need to join."
  - url: /dpdp/patient-consent-abdm/
    label: "DPDP guide"
    text: "How consent under the data protection Act differs from ABDM consent, and why a hospital may need both."
  - url: /2026/12/28/maharashtra-clinical-establishments-bill-2026-healthcare-technology/
    text: "Maharashtra's new Bill, and the central order that asks PM-JAY hospitals for ABDM-enabled software. The order is shown in the article."
  - url: /2026/10/07/claude-sonnet-55-abdm-fhir-interoperability-india/
    text: "Most hospital systems don't yet produce the structured records that ABDM exchanges. What the national FHIR profiles ask for, and where AI coding tools could help."
  - url: /2026/10/02/claude-sonnet-55-discharge-summaries-abdm-fhir-india/
    text: "The discharge summary is a main record that hospitals share on ABDM. How AI could draft it, with a doctor signing it off."
  - url: /2022/05/18/need-for-a-robust-abdm-healthcare-network-enabling-cancer-care-without-walls-by/
    title: "Why cancer care needs a strong ABDM network"
    label: "From the archive"
    text: "Written in 2022: why a cancer patient's record has to follow them across many places of care."
faq:
  - q: "What is the full form of ABDM?"
    a: "ABDM stands for Ayushman Bharat Digital Mission. It is India's national digital health programme, launched on 27 September 2021 and run by the National Health Authority."
  - q: "Is ABDM mandatory for hospitals?"
    a: "It depends on the hospital. Hospitals in the AB PM-JAY scheme must have ABDM-enabled hospital software by 31 December 2026, under a National Health Authority order of 12 October 2026. We have not found a national rule that covers every hospital."
  - q: "What is the difference between ABDM and ABHA?"
    a: "ABDM is the mission and its shared systems. ABHA is a patient's own account in it, with a 14-digit number that links their records when they agree."
  - q: "What are M1, M2 and M3 in ABDM?"
    a: "They are the three steps of connecting software to ABDM. M1 creates and verifies ABHA. M2 lets the software share records. M3 lets it ask for and show records from elsewhere, with the patient's consent."
  - q: "Does ABDM store patients' health records in one place?"
    a: "No. The health ministry told Parliament in July 2026 that there is no centralised repository. Records stay where they were made and move only with the patient's consent."
---

ABDM lets a patient's health records move between hospitals, labs, clinics and apps when the patient agrees. If your hospital treats patients under AB PM-JAY, it now carries a date: 31 December 2026.

*Last checked: 29 December 2026. This is general information, not legal advice. HCITExpert is published by Yajur Healthcare, which works in healthcare technology. This page recommends no product.*

## What ABDM is

ABDM stands for **Ayushman Bharat Digital Mission**. The government launched it on [27 September 2021][pibyear], and the National Health Authority (NHA) runs it. It is a set of shared registries and gateways that other people's software connects to, not one app or one hospital system.

**It keeps no central store of records.** The health ministry told Parliament in July 2026 that there is ["no centralised repository of health data"][pibjul]. Records stay with the hospital or lab that made them, and move only with the patient's consent.

### ABDM in numbers

These are the health ministry's figures [as on 30 November 2026][pibyear].

| What | How many |
| --- | --- |
| ABHA numbers created | More than 98 crore |
| Health records linked | More than 131 crore |
| Healthcare professionals registered | 14.36 lakh |
| Health facilities registered | 6.25 lakh |
| Software integrators | 686 |

A registered facility is not the same as one that shares records every day. The figures count registrations and links, not use.

## The parts, in plain words

- **ABHA:** a patient's account, with a 14-digit number. It links that person's records.
- **Health Facility Registry (HFR):** the list of hospitals, clinics, labs and pharmacies.
- **Healthcare Professionals Registry (HPR):** the list of doctors, nurses and other professionals.
- **Consent manager:** carries a request for records to the patient, and the patient's answer back.
- **Unified Health Interface (UHI):** a gateway for finding and booking health services.
- **[NHCX](/nhcx/):** a gateway for insurance claims.

## Is ABDM mandatory?

There are different answers for different hospitals.

<div class="table-scroll" markdown="1">

| Who | What applies | Source |
| --- | --- | --- |
| Hospitals already in AB PM-JAY, public and private | ABDM-enabled hospital software by 31 December 2026, in order to continue in the scheme | NHA order of 12 October 2026, [shown in our article][maha] |
| Hospitals applying to join AB PM-JAY | ABDM-enabled software and ABHA-linked records from 1 March 2026, and a facility registry ID | [NHA guidelines, July 2026][nhaguide], paragraphs 3.2.2 and 5.1.1 |
| Hospital software that wants NABH certification | A valid ABDM M3 certificate | [NABH programme page][nabhhis] |
| Hospitals attached to medical colleges | The National Medical Commission told colleges in March 2026 to link these hospitals' software to ABDM. In July 2026 it told the ones that had not to do so at once | [NMC notice, March 2026][nmc1] and [NMC memorandum, July 2026][nmc2] |
| Hospitals applying to join the central government health scheme, CGHS | A facility registry ID, which the hospital needs before it can apply | [CGHS circular, December 2025][cghs], in a copy on a pensioners' association site |
| Any other private hospital | We found no national rule. A state may set its own | We looked on 29 December 2026 |

</div>

We did not find the October order on an official website, or any notice that changes its date. Confirm the date with your State Health Agency.

**What could change.** A Parliamentary committee recommended in August 2026 that ABDM should be [mandatory for all public facilities and for private hospitals in PM-JAY][committee] (176th report, paragraph 1.5.14). That is advice to the government, not a rule.

## What M1, M2 and M3 mean

Software connects to ABDM in three steps. This summary follows the [ABDM community documentation][docs].

1. **M1, know the patient:** the software creates an ABHA for a patient, or checks one at registration.
2. **M2, share records:** the software links each new record to the patient's ABHA and sends it when the patient agrees. The hospital becomes a Health Information Provider.
3. **M3, receive records:** the software asks the patient for records from other places, and shows them to the doctor. The hospital becomes a Health Information User.

New software is tried in a test environment first, and must pass [a security audit][pibjul].

**"ABDM compliant" can mean any of the three.** Ask your vendor which milestones have been passed, for which version of the product, and to show you the certificate.

## What to do in your hospital

These steps are our suggestion.

1. **Find your status.** Is the hospital in the facility registry, and are its details right? Are your doctors in the professionals registry?
2. **Ask your vendor for proof.** Get the milestone certificate, not a line in a brochure.
3. **Train the front desk.** Most of the work happens at registration, where ABHA is created or checked.
4. **Start with one record type.** Discharge summaries or lab reports are a good first choice. Count how many are linked each week.
5. **Sort out two kinds of consent.** ABDM consent moves a record. It is not the same as [consent under the data protection Act](/dpdp/patient-consent-abdm/).
6. **If you are in PM-JAY,** write to your State Health Agency now and keep its reply.

## Incentives

The Digital Health Incentive Scheme pays hospitals and software companies for linking records. By 30 November 2026 it had [paid INR 156.19 crore][pibyear], of which INR 129.24 crore went to 7,254 facilities.

The [last terms we found][dhis] cover April to September 2026. They paid a facility INR 10 for a linked diagnostic report or discharge summary, and INR 5 for most other record types, after the first 100 in a month. From July 2026 they paid only for software that meets version 3 of M1, M2 and M3. We have not found the terms that follow, so check before you budget. [What ABDM costs and returns](https://caladriushealth.ai/blog/2026/12/21/ABDM-on-the-Ledger/), on caladriushealth.ai, works through the sums.

## Read more on caladriushealth.ai

These articles are from Caladrius Health AI, a company that makes healthcare software. Manish Sharma, who runs this blog, is one of its co-founders.

- **[ABDM in short](https://caladriushealth.ai/what-is-abdm/):** a one-page explainer. Its counts are older than the ones on this page.
- **[What ABHA is, and what it isn't](https://caladriushealth.ai/blog/2026/06/12/ABHA-Unpacked/):** four common mistakes, and why care can't depend on having one.
- **[The two registries](https://caladriushealth.ai/blog/2026/06/18/HFR-and-HPR/):** how to register a facility and its professionals, and which schemes ask for it.
- **[Adoption, state by state](https://caladriushealth.ai/blog/2026/08/25/Where-ABDM-Adoption-Stands/):** why some states are ahead of others.
- **[Your next hospital visit with ABHA](https://caladriushealth.ai/blog/2026/07/30/how-to-use-abha-at-a-hospital/):** for patients.
- **[Building an app on ABDM](https://caladriushealth.ai/solutions/phr-build-diary/day-1-the-app-starts-talking-to-abdm/):** a developer's diary of a health records app.

## Common questions

### What is the full form of ABDM?

ABDM stands for Ayushman Bharat Digital Mission. It is India's national digital health programme, launched on 27 September 2021 and run by the National Health Authority.

### Is ABDM mandatory for hospitals?

It depends on the hospital. Hospitals in the AB PM-JAY scheme must have ABDM-enabled hospital software by 31 December 2026, under a National Health Authority order of 12 October 2026. We have not found a national rule that covers every hospital.

### What is the difference between ABDM and ABHA?

ABDM is the mission and its shared systems. ABHA is a patient's own account in it, with a 14-digit number that links their records when they agree.

### What are M1, M2 and M3 in ABDM?

They are the three steps of connecting software to ABDM. M1 creates and verifies ABHA. M2 lets the software share records. M3 lets it ask for and show records from elsewhere, with the patient's consent.

### Does ABDM store patients' health records in one place?

No. The health ministry told Parliament in July 2026 that there is no centralised repository. Records stay where they were made and move only with the patient's consent.

[pibyear]: https://www.pib.gov.in/PressReleasePage.aspx?PRID=2349453
[pibjul]: https://www.pib.gov.in/PressReleasePage.aspx?PRID=2288848
[committee]: https://www.pib.gov.in/PressReleasePage.aspx?PRID=2296281
[nhaguide]: https://www.sachis.in/assets/uploads/guidelines/4dd9e5b0675b4267b340409279668e23.pdf
[nabhhis]: https://nabh.co/programmes/digital-health-standards-his-emr-systems/
[docs]: https://kiranma72.github.io/abdm-docs/1-basics/making_your_app_abdm_compliant
[dhis]: https://abdmjharkhand.org/storage/notifications/01KP3D0XH8C03F2AYES70TGTMN.pdf
[maha]: /2026/12/28/maharashtra-clinical-establishments-bill-2026-healthcare-technology/
[nmc1]: https://nmc.org.in/whats-new/download/950
[nmc2]: https://nmc.org.in/whats-new/download/1808
[cghs]: https://snpwachq.com/Important%20Circulars/CGHS/CGHS%20OM%20on%20%20Empanelment%20of%20Fresh%20hospitals%20under%20CGHS%20%2022-12-25.pdf
