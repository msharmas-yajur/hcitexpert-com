---
layout: page
title: "What the DPDP Act asks of a healthcare IT company"
permalink: /dpdp/healthcare-it-vendors/
description: "What India's DPDP Act asks of companies that supply software, hosting, integration, billing and AI to hospitals: roles, contract terms, features to build and the questions hospitals will ask."
hero:
  kicker: "DPDP guide &middot; HCITExpert"
  meta: "Guide 4 of 6 &middot; main duties start 13 May 2027"
---

From 13 May 2027, your customers will answer for what you do with their patients' data, so most of your duties will reach you through their contracts.

*Last checked: 27 December 2026. This is general information, not legal advice. "Section" means the [DPDP Act, 2023][act] and "rule" means the [DPDP Rules, 2025][rules].*

This guide is for companies that supply hospital information systems, lab and imaging software, cloud hosting, integration, transcription, billing and AI tools. A hospital can also use it to question a vendor.

## 1. Work out your role for each service

The Act gives you duties by role, and one company can hold more than one.

- **Data Processor:** you process personal data for someone else, who decides why and how ([section 2(k)][act]). Our reading is that hosting, supporting or converting a hospital's records puts you here.
- **Data Fiduciary:** you decide, alone or with others, why and how the data is used ([section 2(i)][act]). You are this for your own staff, sales contacts and website visitors.
- **Neither:** our reading is that you are neither when you only sell software that the hospital runs itself, and nobody at your end can see the data. Remote support on a live system changes that.

**Some uses move you from processor to fiduciary.** Our reading is that these do:

- product analytics on patient records
- benchmarks that compare customers
- training or testing an AI model on customer data
- selling data after names have been removed
- patient accounts under your own terms

For those uses you need your own legal ground, and [the duties in our hospital guide](/dpdp/hospital-duties/) apply to you directly.

## 2. Know what the law puts on you, and what it leaves to the contract

The Act places its main duties on the fiduciary. Your customer stays responsible for what you do, whatever the contract says ([section 8(1)][act]). Expect it to pass that risk on to you.

Whether the Board can fine a processor directly is not settled. [Section 33(1)][act] speaks of a breach by "a person", but the penalty for weak security, up to 250 crore rupees, is written for the Data Fiduciary ([Schedule][act]). A general entry, for up to 50 crore rupees, does not say who it covers. Plan for claims under the contract first.

CERT-In's directions of 28 April 2022 already reach you directly. The two that matter most here are to:

- report the cyber incidents listed in Annexure I within six hours of noticing them or being told ([direction (ii)][certin])
- keep logs of your systems for a rolling 180 days, within Indian jurisdiction ([direction (iv)][certin])

Cloud and data centre companies must also keep their customers' registration details for five years or longer after the service ends ([direction (v)][certin]).

## 3. Get the contract ready before the customer asks

The law asks for two things. A customer may use you to serve patients only under a valid contract ([section 8(2)][act]). That contract must have terms on security safeguards, where they apply ([rule 6(1)(f)][rules]).

The rest of this list is our suggestion. Each term helps your customer meet a duty of its own.

<div class="table-scroll" markdown="1">

| Term | What to offer | The customer's duty behind it |
| --- | --- | --- |
| Instructions | You use the data only for the services listed | [Sections 4 and 8(1)][act] |
| Security | Encryption or masking, access control, logs, monitoring and backups | [Rule 6][rules] |
| Breach notice | A fixed number of hours, such as 24, and what the notice will contain | [Rule 7][rules] |
| Subcontractors | A current list, and notice before you add one | [Section 11(1)(b)][act] |
| Withdrawal | How soon you stop when a patient withdraws consent | [Section 6(6)][act] |
| Return and erasure | What happens to data at the end, including backups | [Section 8(7)][act] |
| One year hold | Data and logs kept for at least a year before you erase them | [Rule 8(3)][rules] |
| Your own uses | None, unless the customer agrees in writing | [Section 4][act] |

</div>

**Why the hours matter.** The customer must tell the affected patients and the Board without delay. It must also send the Board a detailed report within 72 hours of becoming aware, unless the Board allows longer ([rule 7][rules]). Neither the Act nor the Rules say how soon you must tell the customer. If the contract is silent, nobody has agreed on an answer.

## 4. Build what your customers will need

A hospital can't meet its duties under the Act unless its systems let it. Our suggestion is to start with the first three.

1. **Consent record:** the notice shown, the consent given, and when. The fiduciary must be able to prove both ([section 6(10)][act]).
2. **Withdrawal that travels:** about as easy as giving consent, and passed to every connected system ([sections 6(4) and 6(6)][act]).
3. **Erasure with a hold:** erase on request, on withdrawal or when the purpose is over, but keep what a law requires, and keep the one year minimum ([sections 8(7) and 12(3)][act], [rule 8(3)][rules]).
4. **A patient's summary:** what is held, how it is used, and which other companies and bodies it was shared with ([section 11(1)][act]).
5. **Access logs:** who opened which record, kept for at least a year ([rules 6 and 8(3)][rules]).
6. **A breach list:** the people affected and how to reach them ([rule 7(1)][rules]).
7. **Flags:** for children, and for people with a disability who have a lawful guardian ([section 9(1)][act]).

Our analysis has [the full list of features and their sources](/dpdp/act-analysis/).

## 5. Keep AI and analytics apart from the service

**A hospital's consent for care is not permission for you to train a model.** Our reading is that training is a separate purpose. It needs the hospital's written agreement and its own legal ground.

**Removing names may not be enough.** The Act doesn't define anonymised data. Personal data is any data about a person "who is identifiable by or in relation to such data" ([section 2(t)][act]). A rare diagnosis with a pin code and a date can still point to one person.

**The research exemption is narrow.** The processing must be necessary for research, archiving or statistics. The data must not be used to take a decision about a particular person, and the standards in the [Second Schedule][rules] must be met ([section 17(2)(b)][act], [rule 16][rules]). Whether it covers training a commercial product is untested.

A safe default is to keep these uses switched off until a customer agrees to them.

## 6. If you work for clients abroad

When you process data of people outside India under a contract with a foreign client, most of the Act does not apply. Two duties remain, both written for the Data Fiduciary: to keep the data secure and to answer for its processors ([section 17(1)(d)][act], with [sections 8(1) and 8(5)][act]). Our suggestion is to plan as if the security duty applies to you too. The client's own law and contract continue as before.

Check two things: that the people are outside India, and that the contract is with someone outside India. A foreign parent company with Indian patients does not fit.

## Eight questions a hospital will ask you

Have the answers written down before May.

1. Where is our data stored, and who can see it?
2. Which subcontractors handle it?
3. How many hours after you find a breach will you tell us?
4. Can you show the notice and the consent for any one patient?
5. Can you stop using, and then erase, one patient's data, backups included?
6. How long do you keep access logs?
7. Do you use our data for your own products or models?
8. What do we get back when the contract ends, and in what format?

## Before 13 May 2027

The months are our suggestion.

- [ ] **January:** sort every service into "for the customer" and "for ourselves".
- [ ] **February:** write a standard data agreement and send it to customers first.
- [ ] **March:** ship the consent record, withdrawal and erasure functions.
- [ ] **April:** rehearse a breach with one customer, from your first alert to its report to the Board.
- [ ] **By 13 May:** publish your list of subcontractors and answer the eight questions above.

## Sources

- [Digital Personal Data Protection Act, 2023](https://www.meity.gov.in/static/uploads/2024/06/2bf1f0e9f04e6fb4f8fef35e82c42aa5.pdf)
- [Digital Personal Data Protection Rules, 2025](https://www.meity.gov.in/static/uploads/2025/11/53450e6e5dc0bfa85ebd78686cadad39.pdf)
- [CERT-In Directions, 28 April 2022](https://www.cert-in.org.in/PDF/CERT-In_Directions_70B_28.04.2022.pdf)

**Test yourself:** [five questions on this guide](/dpdp/quiz/#healthcare-it-vendors), or [a tutor for your AI assistant](/dpdp/tutor/).

**Next:** [the guide for health apps](/dpdp/health-apps/), or [back to the DPDP section](/dpdp/).

[act]: https://www.meity.gov.in/static/uploads/2024/06/2bf1f0e9f04e6fb4f8fef35e82c42aa5.pdf
[rules]: https://www.meity.gov.in/static/uploads/2025/11/53450e6e5dc0bfa85ebd78686cadad39.pdf
[certin]: https://www.cert-in.org.in/PDF/CERT-In_Directions_70B_28.04.2022.pdf
