---
layout: page
title: "The DPDP Act, read for four healthcare audiences"
permalink: /dpdp/act-analysis/
description: "Who decides, who acts for them and what to do before 13 May 2027: India's DPDP Act and Rules read for healthcare organisations, healthcare IT companies, healthtech teams and insuretech teams."
hero:
  kicker: "DPDP analysis &middot; HCITExpert"
  meta: "4 audiences &middot; main duties start 13 May 2027"
---

The Act turns on one question: who decides why and how personal data is used? Hospitals, health apps and insurers usually do, so most duties fall on them. Healthcare IT companies usually act for someone else, so their duties arrive mostly through customer contracts. The main duties start on 13 May 2027, [the date the ministry gives][pib26].

*Last checked: 27 December 2026. This is general information, not legal advice. "Section" means the [Digital Personal Data Protection Act, 2023][act], and "rule" means the [2025 Rules][rules].*

A point with a section or rule beside it restates the text. A point marked **Our reading** is interpretation that no court or Board has confirmed.

## The four at a glance

<div class="table-scroll" markdown="1">

| Audience | Usual role | When the role changes | Start with | What is different for them |
| --- | --- | --- | --- | --- |
| Healthcare organisations | Data Fiduciary (decides) | Rarely, such as a lab testing on another hospital's instructions | A legal ground for each use of patient data | A children's exemption, limited to care |
| Healthcare IT companies | Data Processor (acts for a customer) | When they use customer data for their own analytics, products or AI training | Contracts, and hours to report a breach | Work for overseas clients on people outside India is largely outside the Act |
| Healthtech teams | Data Fiduciary for their own users | When they run an app on a hospital's instructions | A consent screen that asks only for what the service needs | No general children's exemption for apps, and no startup relief yet |
| Insuretech teams | Insurer: Data Fiduciary. TPA or claims platform: usually Processor | When a TPA, broker or platform uses the data for itself | Consent for each insured adult, not only the buyer | Insurance rules fix how long and where records are kept |

</div>

The roles come from [sections 2(i) and 2(k)][act]. Which role applies to a given activity, and consent for each insured adult, are our reading.

<figure class="dpdp-roles">
<picture>
<source media="(max-width: 640px)" srcset="/assets/images/dpdp-roles-phone.svg" width="360" height="612">
<img src="/assets/images/dpdp-roles.svg" width="760" height="300" alt="Around one patient, three parties decide and two act for them. The hospital, the insurer and the health app are Data Fiduciaries. The healthcare IT vendor works for the hospital, and the TPA or claims platform works for the insurer, both under contract and usually as Data Processors.">
</picture>
<figcaption>Around one patient, three parties decide and two act for them.</figcaption>
</figure>

## What is the same for everyone

- **It covers digital data,** including paper records once they are scanned or typed in ([section 3(a)][act]).
- **Health data has no special class.** There is one definition of personal data ([section 2(t)][act]). Sensitivity still matters: it is a factor in naming a Significant Data Fiduciary ([section 10(1)(a)][act]), and the type of data affects the size of a penalty ([section 33(2)(b)][act]).
- **Every use needs a ground.** That is consent or a use listed in [section 7][act] ([section 4(1)][act]), unless a [section 17][act] exemption applies. [Section 7][act] covers data given voluntarily for a specified purpose, medical emergencies, public health threats, disclosures to the State that a law requires, court orders and employment, among others. It does not name routine care, software improvement, underwriting or pricing.
- **The decider answers for its vendors.** A Data Fiduciary is responsible for its processors whatever the contract says ([section 8(1)][act]), and may use them to offer goods or services only under a valid contract ([section 8(2)][act]).
- **Existing users need a notice too.** Where consent was given before the Act starts, send a notice as soon as reasonably practicable ([section 5(2)][act]).
- **People need someone to contact.** Publish a contact person ([rule 9][rules]), answer complaints within 90 days at most ([rule 14(3)][rules]) and let people name a nominee ([section 14][act]).
- **Every breach is reportable.** The Rules set no minimum size ([rule 7][rules]).
- **Erase, but not too soon.** Data must go when consent is withdrawn or the purpose ends, whichever is earlier, unless a law requires it to be kept ([section 8(7)][act]). First, though, personal data, traffic data and logs must be held for at least one year from the processing, for the government purposes in the [Seventh Schedule][rules] ([rule 8(3)][rules]). **Our reading:** that year is a hold, not permission to go on using the data.
- **Data may leave India, for now.** The government can restrict a country ([section 16(1)][act]) or set conditions on giving data to a foreign State ([rule 15][rules]). Stricter sector rules still apply ([section 16(2)][act]).
- **Penalties are capped by type.** Up to ₹250 crore for weak security, up to ₹200 crore for unreported breaches or children's data failures, up to ₹150 crore for Significant Data Fiduciary duties and up to ₹50 crore for most other breaches ([Schedule][act]). The Board may fine only for a breach it finds significant, after a hearing ([section 33(1)][act]).

## Healthcare organisations

A hospital, clinic or lab decides why patient data is used, so it is the Data Fiduciary for patients and staff (our reading). Our [hospital guides](/dpdp/hospital-duties/) cover its duties in full. Four points add to them.

- **The insurance desk.** An insurer is another Data Fiduciary (our reading). Data sent to one must be complete, accurate and consistent ([section 8(3)(b)][act]). A patient who gave consent, or gave her data voluntarily under [section 7(a)][act], can ask which organisations received it, by name, and what was shared ([section 11(1)(b)][act]). Written requests from authorised bodies investigating offences or cyber incidents are an exception ([section 11(2)][act]).
- **Children.** Parental consent and the ban on tracking and targeted advertising are lifted for clinical establishments, mental health establishments and healthcare professionals, but only for health services needed to protect the child's health. Allied healthcare professionals have a similar exemption for supporting a treatment or referral plan ([rule 12][rules], [Fourth Schedule Part A][rules]). The ban on processing likely to harm a child's well-being applies to everyone ([section 9(2)][act]). **Our reading:** the exemption does not extend to marketing or to a vendor's own app.
- **Overseas patients.** The lighter regime in [section 17(1)(d)][act] covers people "not within the territory of India", and only under a contract with someone outside India. **Our reading:** a foreign patient treated here is in India, so the full Act applies.
- **Government hospitals.** The State may use data to provide benefits and services where the person consented earlier to a State benefit, or the data is already in a government database notified for this ([section 7(b)][act]). It must tell the person, and keep the data only as long as needed ([rule 5][rules], [Second Schedule][rules]). The Act's own erasure duties do not apply to it ([section 17(4)][act]). **Our reading:** this can cover treatment at a government hospital.

**Open question:** can planned care rest on [section 7(a)][act], where a person gives data voluntarily for a specified purpose and does not object, or does it need consent? The Act does not say. "Specified purpose" means the one in the notice ([section 2(za)][act]), so give a notice either way.

**Do before May**

1. List every outside party that receives patient data, and mark each one as decider or vendor.
2. Choose a ground for planned care, with a lawyer, and write it down.
3. Work through the [hospital checklist](/dpdp/hospital-checklist/).

## Healthcare IT companies

A Data Processor is anyone who processes personal data on behalf of a Data Fiduciary ([section 2(k)][act]). A company is a Data Fiduciary where it decides, alone or with others, the purpose and means ([section 2(i)][act]). **Our reading:** a company that hosts or handles patient data for a customer is a Processor. One that only sells software and never touches the data is neither. Our [guide for healthcare IT companies](/dpdp/healthcare-it-vendors/) goes through the work step by step.

**Our reading:** the points where a Processor becomes a Fiduciary are product analytics, benchmarks across customers, training AI on customer data, selling de-identified data and patient accounts under the vendor's own terms. A vendor is always the Fiduciary for its own staff and sales contacts.

### What reaches you through the customer

- **Security.** The minimum list in [rule 6][rules] covers processing done by a vendor: encryption or masking, access control, logs, backups, and logs and personal data kept for a year. The contract must carry security terms ([rule 6(1)(f)][rules]).
- **Stop.** When consent is withdrawn, the customer must make you stop within a reasonable time, unless the law requires or allows the processing without consent ([section 6(6)][act]).
- **Erase.** The customer must make you erase when consent is withdrawn or the purpose ends, unless a law requires the record to be kept ([section 8(7)][act]).
- **Hold for a year first.** The Rules use a cloud provider as their example. The customer must make sure it holds data and logs for at least a year before erasing them, or longer if another law says so ([rule 8(3)][rules], Case 2).
- **Be named.** Patients can ask who the processors are ([section 11(1)(b)][act]). **Our reading:** customers will want your full list, subcontractors included.
- **Report fast.** The customer's 72-hour clock runs from when it becomes aware ([rule 7(2)(b)][rules]). Neither the Act nor the Rules set a deadline for a vendor to tell its customer, so the contract has to.

### Features customers will ask for

| Feature | Where it comes from |
| --- | --- |
| Proof of the notice shown and the consent given | [Section 6(10)][act] |
| Notices to people whose consent predates the Act | [Section 5(2)][act] |
| Withdrawal about as easy as giving consent, passed on to every system | [Sections 6(4) and 6(6)][act] |
| Notices and consent requests the user can open in English or any Eighth Schedule language | [Sections 5(3) and 6(3)][act] |
| A patient's data summary and the list of recipients | [Section 11(1)][act] |
| Correction, and erasure with a hold where the record is still needed for its purpose or a law requires it | [Sections 12(2) and 12(3)][act] |
| Recording a nominee | [Section 14][act], [rule 14(4)][rules] |
| Complaint tracking, with a reply within 90 days | [Section 13][act], [rule 14(3)][rules] |
| Flags for children and for adults with a lawful guardian | [Section 9(1)][act], [rules 10 and 11][rules] |
| A list of the people affected by a breach | [Rule 7(1)][rules] |
| Access logs kept for at least a year | [Rules 6(1)(e) and 8(3)][rules] |

### What is different

**Work for overseas clients.** When an Indian company processes data of people outside India under a contract with someone outside India, most of the Act does not apply. That includes notice, consent, reporting to the Board, individual rights and transfer limits. Responsibility for compliance and security safeguards stay ([section 17(1)(d)][act], read with [sections 8(1) and 8(5)][act]). **Our reading:** foreign law, the contract and CERT-In's rules continue as before.

### Open questions

- **Can a processor be penalised directly?** [Section 33(1)][act] speaks of a breach by "a person", but the Schedule's security penalty names the Data Fiduciary. Plan for liability under the contract first.
- **Is AI training "research"?** The research exemption applies only if the processing is necessary for research, archiving or statistics, the data is not used for decisions about a specific person, and the [Second Schedule][rules] standards are met ([section 17(2)(b)][act], [rule 16][rules]). Whether commercial training qualifies is untested.
- **When is data no longer personal?** The Act does not define anonymised data. The test is whether a person is "identifiable by or in relation to such data" ([section 2(t)][act]).

**Do before May**

1. Sort every product and data flow into "for the customer" and "for ourselves". The second list needs its own legal ground.
2. Offer customers a standard data agreement: security terms, breach notice in hours, subcontractors, return and erasure, the one-year hold.
3. Build the consent record, withdrawal and erasure functions first. Customers cannot comply without them.

## Healthtech teams

A telemedicine, health record, wellness or e-pharmacy app that signs up its own users is their Data Fiduciary. If it also runs a branded app on a hospital's instructions, it is a Processor there. Many teams are both, so keep the two sets of data apart (our reading). Our [guide for health apps](/dpdp/health-apps/) has a sample notice.

### What the law asks

- **Ask only for what the service needs.** The Act's own example is a telemedicine app that also asks for the phone's contact list. That part of the consent does not count ([section 6(1)][act], illustration).
- **Give a notice that stands alone.** It must list the data, the purpose and the service it enables, in plain language and separate from other information. It must also link to where the user can withdraw consent, use her rights and complain to the Board ([section 5(1)][act], [rule 3][rules]). **Our reading:** a link to a long privacy policy is not enough.
- **Make withdrawing consent about as easy as giving it** ([section 6(4)][act], [rule 3(c)(i)][rules]).
- **Treat everyone under 18 as a child.** You need a parent's or lawful guardian's verifiable consent, and you may not track, monitor behaviour or target advertising ([sections 2(f), 9(1) and 9(3)][act], [rule 10][rules]). Processing likely to harm a child's well-being is banned outright ([section 9(2)][act]).
- **Get the data right when it drives a decision** about the user ([section 8(3)(a)][act]). **Our reading:** that covers risk scores and symptom checkers.
- **Overseas teams are covered too,** if they offer goods or services to people in India ([section 3(b)][act]).

### What is different

- **The children's exemption does not name apps.** It lists clinical and mental health establishments, healthcare professionals and allied healthcare professionals ([Fourth Schedule Part A][rules]). A few narrow purposes are exempt for everyone, including checking whether a user is a child ([Part B][rules]). **Our reading:** a doctor on a platform may be covered while the platform's own accounts and analytics are not.
- **Two ages apply to teleconsultation.** The 2020 [Telemedicine Practice Guidelines][tele] treat a minor as "aged 16 or less" (paragraph 4.2.2). The Act treats a patient as a child until the 18th birthday, so parental consent is needed unless the health exemption applies.
- **Startup relief does not exist yet.** The government may exempt notified startups from [sections 5, 8(3), 8(7), 10 and 11][act] ([section 17(3)][act]). We found no such notification by 27 December 2026. Even with one, consent, security, breach reporting and children's rules would stay.
- **A health record app is not a Consent Manager.** That is a company registered with the Data Protection Board, with a net worth of at least ₹2 crore. It must not be able to read the data it passes on, and must avoid conflicts of interest with Data Fiduciaries ([rule 4][rules], [First Schedule][rules]). **Our reading:** an app that stores and shows records would struggle to qualify.
- **Very large platforms get a fixed clock.** An e-commerce entity with two crore or more registered users in India must erase data after three years without contact, with at least 48 hours' warning and a few exceptions ([rule 8][rules], [Third Schedule][rules]). The three years cannot start before the Rules do. Smaller platforms must still erase when the purpose ends. **Our reading:** this could reach the largest e-pharmacies.

### Open questions

- Does a telemedicine platform count as a "clinical establishment"? The Rules borrow the definition from the Clinical Establishments Act, 2010.
- How much can an app infer from wearable data before it needs a new consent?

**Do before May**

1. Remove every permission and field the service can run without.
2. Separate consent for care, marketing and partner sharing, with a withdrawal switch for each.
3. Decide whether to accept users under 18. If yes, build the parent check and turn off tracking for them.
4. Do not plan around a startup exemption.

## Insuretech teams

An insurer decides what it collects and why, so it is a Data Fiduciary (our reading). **Our reading of the rest:**

- **Brokers and web aggregators** are Fiduciaries for the leads and accounts they gather.
- **TPAs and claims platforms** are usually Processors for the insurer, and Fiduciaries for anything they do for themselves.
- **Employers** are Fiduciaries for the staff data they send in for group cover.

Our [guide for health insurers](/dpdp/health-insurance/) has a sample notice for each insured adult.

### What the law asks

- **No signing away rights.** The Act's own example is an insurer whose app asks a buyer to give up her right to complain to the Board. That part of the consent is invalid ([section 6(2)][act], illustration).
- **Insurance is not a listed use.** [Section 7][act] does not name selling, underwriting, pricing or renewals. **Our reading:** plan on consent, or on [section 7(a)][act] where the person gave the data herself for that purpose.
- **Family members count separately.** Each insured person is her own Data Principal ([section 2(j)][act]). [Section 7(a)][act] covers data she provided herself, so a buyer's answers about a spouse or parent do not fit neatly. **Our reading:** collect each adult's own consent. For a child, get a parent's or guardian's verifiable consent, because insurers are not on the exemption list.
- **Group cover has a gap.** [Section 7(i)][act] covers employment purposes, including a benefit sought by "a Data Principal who is an employee". **Our reading:** this helps the employer. It is unclear whether the insurer can rely on it. Dependants are not employees, so they need their own ground.
- **Fraud and disputes have a lighter regime.** Most duties fall away where processing is necessary to enforce a legal right or claim, or is done to prevent, detect or investigate an offence ([section 17(1)(a) and (c)][act]). Responsibility and security stay. **Our reading:** this does not cover routine claims handling or scoring every customer.

### What is different

The insurance regulator (IRDAI) fixes how long and where records are kept. These figures come from its [Maintenance of Information Regulations, 2025][irdai].

<div class="table-scroll" markdown="1">

| Record | Rule | Regulation |
| --- | --- | --- |
| Policies issued and claims made in India | Electronic form, in data centres in India only | [9(i) and 9(iii)][irdai] |
| Records of brokers, TPAs and other intermediaries | At the principal place of business in India. Other offices, or data centres in India, only where that is not practicable | [13][irdai] |
| Settled claim documents, by the amount of the claim made, counted from settlement | Under ₹1 lakh: 3 years. ₹1 lakh to under ₹10 lakh: 5. ₹10 lakh to under ₹20 lakh: 7. ₹20 lakh or more: 12 | [Schedule I, paragraph 8][irdai] |
| All other records | At least 10 years from the last transaction or policy expiry, or longer if another law says so | [16][irdai] |

</div>

On these two points the DPDP Act makes room for IRDAI's rules. It allows retention that another law requires ([section 8(7)][act]) and leaves stricter transfer rules in place ([section 16(2)][act]). On anything else, if the two conflict, the DPDP Act wins ([section 38(2)][act]). **Our reading:** when a customer withdraws consent, marketing and optional uses stop, but the required record stays.

IRDAI also issued new Information and Cyber Security Guidelines in April 2026. [Press reports][medianama] say they cover insurers, brokers, web aggregators and TPAs, and ask them to take measures to comply with the DPDP Act. We could not open IRDAI's own copy, so check it before relying on this.

### Open questions

- Can an insurer refuse cover when someone withholds health data? Consent must be "unconditional" but may cover data that is "necessary" ([section 6(1)][act]). The Act does not settle the two.
- Will large insurers be named Significant Data Fiduciaries? Volume and sensitivity are listed factors ([section 10(1)(a)][act]). We found no one named by 27 December 2026.

**Do before May**

1. Redraw the proposal form so each insured adult gets a notice and gives consent.
2. Cut questions that do not change cover, price or a claim.
3. Get your board to approve one retention and destruction policy ([IRDAI regulation 16][irdai]). Match it to IRDAI's periods, other laws and the one-year DPDP hold, and erase what none of them requires.
4. Settle in the TPA and platform contracts who is the decider for each use.

## One incident, several clocks

A single breach can start all of these. CERT-In's rule already applies today, and the DPDP clocks start on 13 May 2027.

<div class="table-scroll" markdown="1">

| Report to | Who reports | How fast | Source |
| --- | --- | --- | --- |
| CERT-In | Any service provider, intermediary, data centre, company or government organisation, vendors included | Within 6 hours of noticing or being told, for the incident types in Annexure I | [CERT-In Directions][certin], 28 April 2022, (ii) |
| Affected people | Data Fiduciary | Without delay | [Rule 7(1)][rules] |
| Data Protection Board, first report | Data Fiduciary | Without delay | [Rule 7(2)(a)][rules] |
| Data Protection Board, full report | Data Fiduciary | Within 72 hours, unless the Board allows longer | [Rule 7(2)(b)][rules] |
| IRDAI | Insurers and regulated intermediaries | A copy of the CERT-In report, according to [press reports][medianama] | 2026 Guidelines, not opened |

</div>

CERT-In also requires system logs to be kept for 180 days, in India ([direction (iv)][certin]). The DPDP Rules ask for a year, so keep the longer period.

## Where a lawyer should look

1. The ground for planned care, and whether [section 7(a)][act] can carry it.
2. Processor liability, and how contracts share the cost of a penalty.
3. Use of customer or patient data for analytics and AI training.
4. Consent for family members and dependants in insurance.
5. Whether refusing service or cover without consent is allowed.
6. Compensation claims. Penalties go to the government ([section 34][act]), and section 43A of the Information Technology Act is removed on the same date ([section 44(2)(a)][act]).

## Sources

Read in full:

- [Digital Personal Data Protection Act, 2023](https://www.meity.gov.in/static/uploads/2024/06/2bf1f0e9f04e6fb4f8fef35e82c42aa5.pdf), Gazette copy, 44 sections and a Schedule
- [Digital Personal Data Protection Rules, 2025](https://www.meity.gov.in/static/uploads/2025/11/53450e6e5dc0bfa85ebd78686cadad39.pdf), G.S.R. 846(E), 23 rules and seven schedules
- [Commencement notification](https://www.meity.gov.in/static/uploads/2025/11/c56ceae6c383460ca69577428d36828b.pdf), G.S.R. 843(E), 13 November 2025
- [Removal of Difficulties Order, 2026](https://egazette.gov.in/WriteReadData/2026/276885.pdf), S.O. 5458(E), which corrects wording in sections 9(1) and 10(2)

Read in part:

- [Ministry release on Consent Managers](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2336151), 14 November 2026, which gives the date 13 May 2027
- [IRDAI Maintenance of Information Regulations, 2025](https://financialservices.gov.in/sites/default/files/Act-Policies/2026-01/1-IRDAI-Maintenance-of-Information-by-the-Regulated-Entities-and-Sharing.pdf), regulations 5 to 18 and Schedule I
- [CERT-In Directions](https://www.cert-in.org.in/PDF/CERT-In_Directions_70B_28.04.2022.pdf), 28 April 2022, directions (i) to (v)
- [Telemedicine Practice Guidelines](https://covid19dashboard.mohfw.gov.in/pdf/Telemedicine.pdf), 25 March 2020, the paragraphs on minors

Press report only: [MediaNama on IRDAI's 2026 cyber guidelines](https://www.medianama.com/2026/04/223-lowdown-insurers-comply-dpdp-irdai-updates-cyber-security-guidelines/). IRDAI's own file would not open for us.

**Next:** [what the Act asks of a hospital](/dpdp/hospital-duties/), or [back to the DPDP section](/dpdp/).

[act]: https://www.meity.gov.in/static/uploads/2024/06/2bf1f0e9f04e6fb4f8fef35e82c42aa5.pdf
[rules]: https://www.meity.gov.in/static/uploads/2025/11/53450e6e5dc0bfa85ebd78686cadad39.pdf
[pib26]: https://www.pib.gov.in/PressReleasePage.aspx?PRID=2336151
[certin]: https://www.cert-in.org.in/PDF/CERT-In_Directions_70B_28.04.2022.pdf
[irdai]: https://financialservices.gov.in/sites/default/files/Act-Policies/2026-01/1-IRDAI-Maintenance-of-Information-by-the-Regulated-Entities-and-Sharing.pdf
[tele]: https://covid19dashboard.mohfw.gov.in/pdf/Telemedicine.pdf
[medianama]: https://www.medianama.com/2026/04/223-lowdown-insurers-comply-dpdp-irdai-updates-cyber-security-guidelines/
