---
layout: page
title: "What the DPDP Act asks of a health insurer and its partners"
permalink: /dpdp/health-insurance/
description: "What India's DPDP Act asks of health insurers, brokers, TPAs and claims platforms: consent for each insured adult, record keeping under IRDAI's rules and partner contracts, with a sample notice."
hero:
  kicker: "DPDP guide &middot; HCITExpert"
  meta: "Guide 6 of 6 &middot; main duties start 13 May 2027"
---

From 13 May 2027, a health insurer will need a legal ground for the data of every person it covers, not only the one who buys the policy.

*Last checked: 27 December 2026. This is general information, not legal advice. "Section" means the [DPDP Act, 2023][act] and "rule" means the [DPDP Rules, 2025][rules].*

This guide is for insurers, brokers, web aggregators, third party administrators (TPAs) and claims platforms. The Act says little about insurance by name, so more of this guide is interpretation than in our other guides. We mark it as our reading.

## 1. Work out who decides

A Data Fiduciary decides why and how data is used ([section 2(i)][act]). A Data Processor acts for one ([section 2(k)][act]). Our reading of the usual roles:

<div class="table-scroll" markdown="1">

| Party | Usual role | When it changes |
| --- | --- | --- |
| Insurer | Fiduciary for members and claims | Rarely |
| Broker or web aggregator | Fiduciary for its own leads and accounts | When it only carries out an insurer's instructions |
| TPA or claims platform | Processor for the insurer | When it uses claims data for itself, such as for its own analytics |
| Employer with a group policy | Fiduciary for its staff data | Rarely |
| Hospital | Fiduciary for its patients | Rarely |

</div>

Write the role into each contract, for each use of the data.

## 2. Choose a legal ground for each step

The Act allows processing with consent, or for a use listed in [section 7][act] ([section 4(1)][act]). Selling, underwriting, pricing and renewing insurance are not on that list. Our reading is:

- **Quotes, proposals and underwriting:** plan on consent. [Section 7(a)][act] may help where the person gave you the data herself, for that purpose, and has not objected.
- **Claims:** cover them in the notice and consent you take at the start, so that you don't have to ask a patient in a hospital bed.
- **Disputes and fraud:** most duties fall away where processing is necessary to enforce a legal right or claim, or is done to prevent, detect or investigate an offence ([section 17(1)(a) and (c)][act]). Routine claims, or scoring every customer, do not fit.
- **Marketing and cross-selling:** ask separately, and take no for an answer.

## 3. Ask each insured adult

Each insured person is her own Data Principal ([section 2(j)][act]). [Section 7(a)][act] covers data that a person provided herself. A buyer's answers about a spouse or a parent don't fit it neatly, so our reading is that you should collect each adult's own consent.

One way to do it: take only a name and a phone number from the buyer, then send each adult a link to give her own health details and consent.

### A sample to adapt

> **You are being added to a health policy**
>
> [Buyer's name] has asked [insurer] to cover you. We need your consent to use your name, age, contact details, your health details ([list them, such as past illnesses, operations and current medicines]), and the records of any claim you make, including hospital records.
>
> We use them to decide on your cover and its price, issue the policy and settle your claims. We share them with [TPA] and with the hospital that treats you.
>
> You can withdraw your consent, ask to see, correct or erase your data, or name someone to act for you if you can't, here: [link]. We must keep some records even after you withdraw, for the periods set by the insurance regulator.
>
> Questions or complaints: [name, phone, email]. If we don't resolve your complaint, you can complain to the Data Protection Board: [link].
>
> Read this in: English, हिन्दी, [other languages]
>
> [I agree] [Not now]

Have a lawyer read your version before you use it.

**Children.** You need a parent's verifiable consent ([section 9(1)][act], [rule 10][rules]). Insurers are not on the list of healthcare exemptions ([Fourth Schedule Part A][rules]). You also may not track children, monitor their behaviour or aim advertising at them ([section 9(3)][act]).

**Group cover.** An employer may process data for employment purposes, including a benefit that an employee has asked for ([section 7(i)][act]). Our reading is that this helps the employer. Whether the insurer can rely on it is unclear, and dependants are not employees. The safer course is to give every member a notice and take consent at enrolment.

**Existing members.** Anyone who gave you consent before the Act starts must get a notice as soon as reasonably practicable. You may go on using her data unless she withdraws ([section 5(2)][act]). Our reading is that a family member who never gave consent herself needs to be asked.

## 4. Cut the questions

Consent covers only the data that is necessary for the purpose ([section 6(1)][act]). For each question in the proposal form, ask whether the answer changes cover, price or a claim. If it doesn't, take it out.

**An open question:** can you refuse cover when someone won't share health details? Consent must be "unconditional", but it may cover data that is "necessary" ([section 6(1)][act]). The Act does not settle the two, so ask a lawyer, and write down why each question is needed.

**Never ask anyone to sign away a right.** The Act's own example is a person who buys a policy through an insurer's app and agrees not to complain to the Data Protection Board. That part of her consent is invalid ([section 6(2)][act], illustration). Check your old terms for clauses like it.

## 5. Get the data right before you decide

When data is likely to be used for a decision that affects a person, or passed to another fiduciary, it must be complete, accurate and consistent ([section 8(3)][act]). Our reading is that this covers pricing, declining a proposal and rejecting a claim, whether a person or software decides.

So give members a simple way to see and correct what you hold ([sections 11 and 12][act]), and check hospital data before a claim is turned down because of it.

## 6. Keep what the insurance rules require, and erase the rest

You must erase personal data once consent is withdrawn or the purpose is over, unless a law requires you to keep it ([section 8(7)][act]). For insurers, one often does. These periods come from IRDAI's [Maintenance of Information Regulations, 2025][irdai]:

| Record | How long |
| --- | --- |
| Claims settled, under ₹1 lakh | 3 years |
| Claims settled, ₹1 lakh to under ₹10 lakh | 5 years |
| Claims settled, ₹10 lakh to under ₹20 lakh | 7 years |
| Claims settled, ₹20 lakh or more | 12 years |
| All other records | At least 10 years from the last transaction or the end of the policy, or longer if another law says so |

The claim periods are written for insurers. They run from the date of settlement, and the bands go by the amount of the claim made ([Schedule I, paragraph 8][irdai]). The ten year rule covers brokers, TPAs and other intermediaries too. So does the duty to have a policy on keeping and destroying records, approved by your board ([regulation 16][irdai]).

**Where the records live.** Insurers must keep records of policies and claims made in India in data centres in India only ([regulation 9(iii)][irdai]). The DPDP Act leaves stricter rules like this one in place ([section 16(2)][act]).

**When a customer withdraws consent,** our reading is that marketing and optional uses stop, while the records IRDAI requires stay until their period ends. Tell her so in your reply.

The DPDP Rules also set their own minimum: at least one year for the data and logs of any processing ([rule 8(3)][rules]).

## 7. Put partners under contract

You answer for your processors whatever the contract says ([section 8(1)][act]), and you may use them to serve customers only under a valid contract ([section 8(2)][act]). For TPAs, claims platforms, call centres and investigators, agree on:

- who decides for each use of the data, and what the partner may not do with it
- security terms, which the Rules require ([rule 6(1)(f)][rules])
- how many hours the partner has to tell you about a breach
- what it must return or erase when the contract ends

IRDAI's own rules for TPAs, from 2016, also deal with confidentiality. We could not open an official copy, so check them with your compliance team.

## 8. Know which clocks start after a breach

- **CERT-In:** within six hours, for the incidents it lists ([direction (ii)][certin], 28 April 2022). This already applies.
- **Affected people and the Data Protection Board:** without delay, with a detailed report to the Board within 72 hours, unless the Board allows longer ([rule 7][rules]).
- **IRDAI:** [press reports][medianama] say its April 2026 cyber security guidelines ask insurers and regulated intermediaries for a copy of the CERT-In report. We could not open IRDAI's own text, so check it.

## What large insurers should watch

The government can name an organisation as a Significant Data Fiduciary, looking at factors such as the volume and sensitivity of its data ([section 10(1)][act]). Those named must appoint a Data Protection Officer based in India and an independent auditor ([section 10(2)][act]). They must also carry out an impact assessment and an audit every twelve months, and keep in India any data that the government specifies ([rule 13][rules]). We have found no one named yet.

## Before 13 May 2027

The months are our suggestion.

- [ ] **January:** write down the ground for each step, from quote to claim, with a lawyer.
- [ ] **February:** redraw the proposal form, cut the questions you can't justify, and add a notice and consent for each adult.
- [ ] **March:** settle roles, security and breach notice in the contracts with TPAs, brokers and platforms.
- [ ] **April:** get your board to approve one policy on keeping and erasing records, and rehearse a breach.
- [ ] **By 13 May:** publish your contact person, how to make a request, and how soon you answer complaints, which is 90 days at most ([rule 14(3)][rules]). Send the notice to existing members.

## Sources

- [Digital Personal Data Protection Act, 2023](https://www.meity.gov.in/static/uploads/2024/06/2bf1f0e9f04e6fb4f8fef35e82c42aa5.pdf)
- [Digital Personal Data Protection Rules, 2025](https://www.meity.gov.in/static/uploads/2025/11/53450e6e5dc0bfa85ebd78686cadad39.pdf)
- [IRDAI Maintenance of Information Regulations, 2025](https://financialservices.gov.in/sites/default/files/Act-Policies/2026-01/1-IRDAI-Maintenance-of-Information-by-the-Regulated-Entities-and-Sharing.pdf)
- [CERT-In Directions, 28 April 2022](https://www.cert-in.org.in/PDF/CERT-In_Directions_70B_28.04.2022.pdf)
- Press report: [MediaNama on IRDAI's 2026 cyber guidelines](https://www.medianama.com/2026/04/223-lowdown-insurers-comply-dpdp-irdai-updates-cyber-security-guidelines/)

**Test yourself:** [five questions on this guide](/dpdp/quiz/#health-insurance), or [a tutor for your AI assistant](/dpdp/tutor/).

**Next:** [our analysis of the Act for four audiences](/dpdp/act-analysis/), or [back to the DPDP section](/dpdp/).

[act]: https://www.meity.gov.in/static/uploads/2024/06/2bf1f0e9f04e6fb4f8fef35e82c42aa5.pdf
[rules]: https://www.meity.gov.in/static/uploads/2025/11/53450e6e5dc0bfa85ebd78686cadad39.pdf
[certin]: https://www.cert-in.org.in/PDF/CERT-In_Directions_70B_28.04.2022.pdf
[irdai]: https://financialservices.gov.in/sites/default/files/Act-Policies/2026-01/1-IRDAI-Maintenance-of-Information-by-the-Regulated-Entities-and-Sharing.pdf
[medianama]: https://www.medianama.com/2026/04/223-lowdown-insurers-comply-dpdp-irdai-updates-cyber-security-guidelines/
