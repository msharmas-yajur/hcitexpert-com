---
layout: page
title: "What the DPDP Act asks of a hospital"
permalink: /dpdp/hospital-duties/
description: "The duties India's DPDP Act and Rules place on hospitals, clinics and labs from 13 May 2027: legal grounds, notice, security, breach reporting, children, vendors, retention and patients' rights."
hero:
  kicker: "DPDP guide &middot; HCITExpert"
  meta: "Guide 1 of 6 &middot; main duties start 13 May 2027"
faq:
  - q: "Is a hospital a Data Fiduciary under the DPDP Act?"
    a: "Usually, yes. A Data Fiduciary is whoever decides why and how personal data is processed, and a hospital does that for its patients' records. A vendor that only processes data on the hospital's behalf is a Data Processor."
  - q: "How quickly must a hospital report a personal data breach?"
    a: "From 13 May 2027, it must tell each affected person and the Data Protection Board without delay, and give the Board a detailed report within 72 hours of becoming aware of the breach, unless the Board allows longer."
  - q: "Do hospitals need a parent's verifiable consent under the DPDP Act to use a child's data for treatment?"
    a: "The Rules exempt clinical establishments and healthcare professionals from the Act's verifiable parental consent requirement when they provide health services to the child, to the extent needed to protect the child's health. The exemption does not cover other uses, such as marketing. This is about data only: consent to the treatment itself is a separate matter under medical law."
---

From 13 May 2027, a hospital has to be able to say why it holds each kind of patient data, keep it safe, and answer patients who ask about it.

*Last checked: 27 December 2026. This is general information, not legal advice. "Section" means the [DPDP Act, 2023][act] and "rule" means the [DPDP Rules, 2025][rules].*

## Who is who

- **Data Principal:** the person the data is about. In a hospital that is mostly patients, and also staff, visitors and donors. For a child, it includes the parents or lawful guardian ([section 2(j)][act]).
- **Data Fiduciary:** whoever decides why and how the data is processed ([section 2(i)][act]). For patient records, that is usually the hospital.
- **Data Processor:** anyone who processes the data for the fiduciary ([section 2(k)][act]). A hosted hospital information system or a transcription service will often be one.

The Act covers data in digital form, and paper records once they are digitised ([section 3][act]). A paper file that is never scanned falls outside it.

## 1. Have a legal ground for each use

The Act allows processing on two grounds: consent, or one of the "certain legitimate uses" listed in section 7 ([section 4][act]). Three of those uses matter most in healthcare:

- **Data the patient gave you for a purpose:** you may use it for that purpose, unless she has told you she does not consent ([section 7(a)][act]).
- **Medical emergencies:** when there is a threat to life or an immediate threat to health, of the patient or anyone else ([section 7(f)][act]).
- **Epidemics and other threats to public health:** for treatment or health services ([section 7(g)][act]).

The list also covers information that a law requires you to give the State ([section 7(d)][act]), court orders ([section 7(e)][act]) and employment purposes, which matters for staff data ([section 7(i)][act]).

**Routine, planned treatment is not on the list by name.** Our reading is that a planned visit will rest on consent, or on section 7(a) for the purpose the patient came in for. We have found no Board decision on how far section 7(a) goes, so ask your counsel. Using the same data later for something else, such as marketing a health package, needs its own ground.

State bodies have further grounds, for example for providing benefits and services ([section 7(b)][act]).

## 2. Tell patients what you are doing

A request for consent must come with a notice that stands on its own and uses clear, plain language. It lists the data, the purpose, and how to withdraw consent, use one's rights and complain to the Board ([section 5][act], [rule 3][rules]).

Patients who gave consent before the Act starts must get a notice too, as soon as reasonably practicable. You may keep processing their data unless they withdraw ([section 5(2)][act]).

[Our consent guide](/dpdp/patient-consent-abdm/) has a sample notice.

## 3. Keep the data secure

[Rule 6][rules] sets the minimum:

- encryption, masking or similar protection
- control over who can access systems
- logs, monitoring and review, so that you can detect misuse
- backups, so that care can continue if data is lost or locked
- logs and related personal data kept for one year, unless another law says otherwise
- security terms in every contract with a processor

## 4. Keep the data accurate

When you use a patient's data to make a decision about her, or pass it to another fiduciary such as a referral hospital, it must be complete, accurate and consistent ([section 8(3)][act]).

## 5. Report every breach

The Act defines a breach widely. It includes unauthorised use of personal data, accidental disclosure, loss of data, and loss of access to it ([section 2(u)][act]). A ransomware attack that locks your records can count, even if nothing is stolen.

You must tell two groups ([section 8(6)][act], [rule 7][rules]):

- **Each affected person, without delay:** what happened, what it may mean for them, what you are doing, what they can do, and whom to contact.
- **The Data Protection Board, without delay:** followed by a detailed report within 72 hours of becoming aware of the breach. The Board can allow more time if you ask in writing.

The Act sets no minimum size for a breach.

This is separate from CERT-In's [direction to report cyber incidents within six hours][certin], which already applies.

## 6. Treat children's data with care

A child is anyone under 18 ([section 2(f)][act]). The Act requires verifiable consent from a parent before processing a child's data. It bans tracking, behavioural monitoring and targeted advertising aimed at children. It also bans processing that is likely to harm a child's well-being ([section 9][act]).

**There is an exemption for healthcare.** It covers clinical establishments, mental health establishments, healthcare professionals and allied healthcare professionals. For the first three it applies to health services for the child, and only as far as needed to protect her health. For allied professionals it covers supporting the child's treatment and referral plan ([rule 12 and the Fourth Schedule][rules]).

Three limits to remember:

- It doesn't cover other uses, such as sending the family offers.
- It doesn't lift the ban on processing that is likely to harm a child's well-being.
- It is only for children. For an adult with a disability who has a lawful guardian, the guardian's verifiable consent is still needed ([section 9(1)][act], [rule 11][rules]).

## 7. Put your vendors under contract

A processor may work for you only under a valid contract, and you stay responsible for what it does ([section 8(1) and (2)][act]). Your list probably includes the hospital information system, cloud hosting, lab and imaging systems, messaging services, billing support and any AI tool that sees patient data.

Not every partner is a processor. An insurer that decides for itself how to use claim data is likely to be a fiduciary in its own right.

## 8. Keep records for as long as the law needs, then erase

You must erase personal data once the patient withdraws consent or the purpose is over, whichever comes first, **unless a law requires you to keep it**. You must make your processors erase it too ([section 8(7)][act]).

Medical records often fall under such a law. The Indian Medical Council's ethics regulations, for example, tell physicians to keep inpatient records for [three years from the start of treatment][nmc]. Your state, your accreditation body or a pending case may call for longer.

The Rules also require every fiduciary to keep personal data and processing logs for at least one year from the date of processing, for certain government purposes ([rule 8(3)][rules]). That holds even if a patient withdraws consent sooner.

So write down, for each type of record, how long you keep it and which law says so.

## 9. Answer patients who use their rights

Where you rely on consent or section 7(a), a patient can ask for:

- a summary of her data and who it was shared with ([section 11][act])
- correction, completion, updating or erasure ([section 12][act])

She can also complain to you ([section 13][act]) and name someone to act for her after death or incapacity ([section 14][act]).

You must publish how to make a request, and how long you take to respond to grievances, which can't be more than 90 days ([rule 14][rules]). Give your contact person's details in every reply as well ([rule 9][rules]).

A request for medical records has its own, shorter limit for physicians: [72 hours][nmc] under the ethics regulations.

## What it costs to get it wrong

The Act's Schedule sets the most the Board can impose ([section 33 and the Schedule][act]):

- **Weak security:** up to 250 crore rupees
- **Breach not reported:** up to 200 crore rupees
- **Children's duties not met:** up to 200 crore rupees
- **Significant Data Fiduciary duties not met:** up to 150 crore rupees
- **Any other duty, including notice and consent:** up to 50 crore rupees

## What large hospital groups should watch

The Central Government can name an organisation, or a class of them, as a **Significant Data Fiduciary**. It looks at factors such as the volume and sensitivity of the data ([section 10(1)][act]). Those named must also:

- appoint a Data Protection Officer based in India, and an independent data auditor ([section 10(2)][act])
- carry out an impact assessment and an audit every twelve months ([rule 13][rules])
- check that their technical measures, including algorithmic software, don't put patients' rights at risk ([rule 13][rules])

We have not found a notification that names anyone yet. A large hospital group should plan for the possibility.

## Two situations health IT teams ask about

- **Research:** the Act doesn't apply to processing needed for research or statistics, if the data isn't used to take a decision about a particular person and the standards in the Rules are met ([section 17(2)][act], [rule 16 and the Second Schedule][rules]). Ethics committee and other research rules still apply.
- **Work for clients abroad:** if you process data of people outside India under a contract with a foreign client, most of the duties above don't apply. You still have to keep the data secure, and you stay responsible for your own processors ([section 17(1)(d)][act]).

**Test yourself:** [five questions on this guide](/dpdp/quiz/#hospital-duties), or [a tutor for your AI assistant](/dpdp/tutor/).

**Next:** [the readiness checklist](/dpdp/hospital-checklist/), or [back to the DPDP section](/dpdp/).

[act]: https://www.meity.gov.in/static/uploads/2024/06/2bf1f0e9f04e6fb4f8fef35e82c42aa5.pdf
[rules]: https://www.meity.gov.in/static/uploads/2025/11/53450e6e5dc0bfa85ebd78686cadad39.pdf
[certin]: https://www.cert-in.org.in/PDF/CERT-In_Directions_70B_28.04.2022.pdf
[nmc]: https://nmc.org.in/storage/cms/Ethics-Regulations-2002.pdf
