---
layout: page
title: "Healthcare information technology in India: a plain guide"
permalink: /healthcare-information-technology/
description: "Healthcare information technology (HCIT) in India: the main hospital systems, how they share data, and the rules, from ABDM and NHCX to NABH and DPDP."
hero:
  kicker: "Start here &middot; HCITExpert"
  lede: "What the main systems in a hospital do, how they share data, and which rules apply in India. Each part links to a longer guide."
  meta: "Links to 4 topic guides and our archive since 2013"
cards:
  - url: /abdm/
    label: "Topic guide"
    text: "India's national health data network: ABHA, the registries, milestones M1 to M3, and who has to join."
  - url: /nhcx/
    label: "Topic guide"
    text: "The exchange that carries insurance claims between hospitals and payers."
  - url: /nabh-digital-health-standards/
    label: "Topic guide"
    text: "NABH's programmes for digital hospitals and for the software they use."
  - url: /dpdp/
    label: "Topic guide"
    text: "What the data protection Act asks of hospitals, health IT companies, apps and insurers."
  - url: /2018/05/07/why-india-needs-healthcare-information-technology-hit-by-dr-pramod-d-jacob/
    title: "Why India needs healthcare information technology"
    label: "Guest post · Dr. Pramod D. Jacob · 2018"
    text: "A doctor's case for health IT in public health, starting from how slowly paper reports an epidemic. The figures are from 2018 and earlier."
  - url: /2018/01/23/health-information-technology-a-longer-roi-for-higher-roi-by-dr-ujjwal-rao-drujj/
    title: "Health information technology: a longer ROI for higher ROI?"
    label: "Guest post · Dr. Ujjwal Rao · 2018"
    text: "What a hospital gets back from health IT, and why errors in care belong in the sum."
  - url: /2020/05/15/fhir-important-concepts-terms-and-definitions-by-manish-sharma/
    title: "FHIR: concepts, terms and definitions"
    label: "Reference · 2020"
    text: "The words you need to read a FHIR specification."
faq:
  - q: "What is healthcare information technology?"
    a: "Healthcare information technology is the software, hardware and networks used to record, store, share and use health information. It is also called health IT, HIT or HCIT."
  - q: "What does HCIT stand for?"
    a: "HCIT stands for HealthCare Information Technology."
  - q: "What is the difference between an EMR and a hospital information system?"
    a: "An electronic medical record (EMR) holds the clinical record of a patient. A hospital information system (HIS) runs the hospital around it, such as registration, beds, billing and stores. Many products do both."
---

Healthcare information technology is the software, hardware and networks used to record, store, share and use health information. People also call it health IT, HIT or HCIT, which is where our name comes from. It is one part of [healthcare technology in India](/healthcare-technology/), which also covers devices, telemedicine and AI.

*Last checked: 28 December 2026. HCITExpert is published by Yajur Healthcare, which works in healthcare technology. This page recommends no product.*

## The main systems in a hospital

<div class="table-scroll" markdown="1">

| System | What it does | Who uses it most |
| --- | --- | --- |
| Hospital information system (HIS or HMIS) | Registration, beds, billing, stores and reports | Front desk, billing, managers |
| Electronic medical record (EMR) | Notes, orders, prescriptions and discharge summaries | Doctors and nurses |
| Laboratory information system (LIS) | Test orders, samples and results | Lab staff |
| Radiology system and image archive (RIS and PACS) | Scan bookings, images and reports | Radiologists |
| Pharmacy system | Stock, dispensing and checks on a prescription | Pharmacists |
| Claims and revenue software | Pre-authorisation, claims and payments | Insurance desk and finance |
| Patient app or portal | Bookings, reports, bills and records | Patients and families |

</div>

Many Indian products combine several of these. When you compare products, compare the jobs they do and not the names.

## How the systems share data

A lab result is useful only if the doctor's screen can show it. Three kinds of standard make that possible.

- **How data travels:** HL7 version 2 inside many hospitals, FHIR for newer connections, and DICOM for images.
- **What the words mean:** SNOMED CT for clinical terms, LOINC for lab tests, and ICD for diagnoses.
- **Who the patient is:** a hospital's own patient number, and [ABHA](/abdm/) across hospitals in India.

India's national network uses FHIR. The [national guide][fhir] sets out how each record should look.

## The rules and programmes in India

- **[ABDM](/abdm/):** the national network for health records. Hospitals in the PM-JAY scheme need ABDM-enabled software by 31 December 2026.
- **[NHCX](/nhcx/):** the national exchange for insurance claims.
- **[NABH digital health standards](/nabh-digital-health-standards/):** separate programmes for hospitals, hospital software and clinic software.
- **[The DPDP Act](/dpdp/):** India's data protection law. Its main duties start on 13 May 2027.
- **Ethical use of AI:** our [ethical AI framework for healthcare](/2025/10/29/framework-based-on-interoperability-principles-for-ethical-economically-sustaina/) has page guides to ICMR's guidelines and the health ministry's SAHI strategy.
- **State laws:** some states add their own. See our article on [Maharashtra's 2026 Bill](/2026/12/28/maharashtra-clinical-establishments-bill-2026-healthcare-technology/).

## Where to start

- **You run a hospital:** read [ABDM](/abdm/) first, then the [DPDP checklist](/dpdp/hospital-checklist/).
- **You run the insurance desk:** read [NHCX](/nhcx/).
- **You make health software:** read [NABH's software programmes](/nabh-digital-health-standards/), then [what the DPDP Act asks of a healthcare IT company](/dpdp/healthcare-it-vendors/).
- **You are new to the field:** use our [glossary](/2018/02/09/glossary-of-healthcare-healthit-terms-and-acronyms/), and the [Resources page](/resources/) for every topic we cover.

## Common questions

### What is healthcare information technology?

Healthcare information technology is the software, hardware and networks used to record, store, share and use health information. It is also called health IT, HIT or HCIT.

### What does HCIT stand for?

HCIT stands for HealthCare Information Technology.

### What is the difference between an EMR and a hospital information system?

An electronic medical record (EMR) holds the clinical record of a patient. A hospital information system (HIS) runs the hospital around it, such as registration, beds, billing and stores. Many products do both.

[fhir]: https://nrces.in/ndhm/fhir/r4/hcx-profile.html
