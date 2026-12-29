---
layout: page
title: "What the DPDP Act asks of a health app"
permalink: /dpdp/health-apps/
description: "What India's DPDP Act asks of telemedicine, health record, wellness and e-pharmacy apps from 13 May 2027: consent screens, account deletion, users under 18 and AI features, with a sample notice."
hero:
  kicker: "DPDP guide &middot; HCITExpert"
  meta: "Guide 5 of 6 &middot; main duties start 13 May 2027"
---

If people sign up for your app, you decide how their data is used, so from 13 May 2027 the DPDP Act's duties fall on you directly.

*Last checked: 27 December 2026. This is general information, not legal advice. "Section" means the [DPDP Act, 2023][act] and "rule" means the [DPDP Rules, 2025][rules].*

This guide is for telemedicine, health record, wellness, wearable and e-pharmacy apps. An app based abroad is covered too, if it offers goods or services to people in India ([section 3(b)][act]).

## 1. Know whose users they are

- **Your own users:** you are the Data Fiduciary, the one who decides why and how data is used ([section 2(i)][act]).
- **A hospital's patients, in an app you run on its instructions:** our reading is that you are its Data Processor ([section 2(k)][act]). [Our guide for healthcare IT companies](/dpdp/healthcare-it-vendors/) covers that role.

Many teams do both. Keep the two sets of data apart. Sharing a platform doesn't let you use a hospital's patient data for your own purposes.

## 2. Ask only for what the service needs

The Act uses a health app as its own example. A telemedicine app asks for consent to provide telemedicine services, and also to read the phone's contact list. The user agrees to both. The contact list isn't needed for the service, so her consent covers only the telemedicine ([section 6(1)][act], illustration).

Consent must be free, specific, informed, unconditional and unambiguous, and given by a clear action ([section 6(1)][act]). Our reading is that these fail the test:

- a box that is already ticked
- "by using this app you agree"
- one button that covers care, marketing and sharing with partners

Go through the app's permissions one by one: contacts, location, microphone, photos, notifications. Remove any that the service can run without.

## 3. Put the notice on its own screen

The notice must make sense without reading anything else. In clear and plain language, it must give ([section 5(1)][act], [rule 3][rules]):

- an itemised description of the data
- the purpose, and the service it makes possible
- a link, and any other way, for withdrawing consent, using her rights and complaining to the Board

The consent request must also carry the contact details of someone who can answer her. She must be able to open the notice and the request in English or any of the languages in the Eighth Schedule to the Constitution ([sections 5(3) and 6(3)][act]). Our reading is that a link to a long privacy policy is not enough.

### A sample to adapt

> **Before we book your consultation**
>
> [App name], run by [company], needs your consent to use your name, age, phone number, the symptoms you describe, the reports you upload and your prescription.
>
> We use them to book your consultation, show your details to the doctor you choose, and send you the prescription.
>
> You can withdraw your consent, ask to see, correct or erase your data, or name someone to act for you if you can't, here: [link]. The law makes us keep some records for at least a year, even if you delete your account.
>
> Questions or complaints: [name, phone, email]. If we don't resolve your complaint, you can complain to the Data Protection Board: [link].
>
> Read this in: English, हिन्दी, [other languages]
>
> [I agree] [Not now]

Ask for anything optional, such as health tips by message, on a separate line with its own purpose and its own yes. Have a lawyer read your version before you use it.

**People who gave you consent before the Act starts** need a notice too, as soon as reasonably practicable. You may go on using their data unless they withdraw ([section 5(2)][act]). An in-app message or an email will do, as the Act's own example shows. Our reading is that if someone never gave consent, you need to ask for it.

## 4. Make leaving as easy as joining

- **Withdrawal:** it must be about as easy as giving consent ([section 6(4)][act]). If joining took one tap, a letter to your office is too much.
- **Stopping:** you must stop within a reasonable time, and make your vendors stop, unless the law allows the use without consent ([section 6(6)][act]).
- **Erasing:** you must erase the data, and make your vendors erase it, once she withdraws or the purpose is over, unless a law requires you to keep it ([section 8(7)][act]).
- **The one year minimum:** you must first keep the data and logs for at least a year from the processing, for the government purposes the Rules list ([rule 8(3)][rules]). The Rules' example says this holds even if she deletes her account.

So a "delete my account" screen should say what goes now, what stays, for how long and why.

**Very large platforms have a fixed clock.** An e-commerce entity with at least two crore registered users in India must erase data after three years without contact, and warn the user at least 48 hours before. There are a few exceptions ([rule 8][rules], [Third Schedule][rules]). Our reading is that this could reach the largest e-pharmacies.

## 5. Decide about users under 18

Everyone under 18 is a child ([section 2(f)][act]). Before you use a child's data, you need a parent's verifiable consent. You may not track children, monitor their behaviour or aim advertising at them ([sections 9(1) and 9(3)][act]). Processing likely to harm a child's well-being is banned outright ([section 9(2)][act]).

**Checking the parent.** You must check that she is an identifiable adult ([rule 10][rules]). You can use:

- reliable identity and age details that you already hold, for example because she is a registered user
- identity and age details that she gives you voluntarily, or a token that stands for them. The Rules' examples use details issued by an authorised body, for example through a Digital Locker service

**The healthcare exemption does not name apps.** It lists clinical establishments, mental health establishments, healthcare professionals and allied healthcare professionals, and only for looking after the child's health ([rule 12][rules], [Fourth Schedule Part A][rules]). Our reading is that a doctor on your platform may be covered for the consultation, while your accounts, analytics and marketing are not.

**Teleconsultation has a second age.** The [Telemedicine Practice Guidelines of 2020][tele] treat a minor as "aged 16 or less" ([paragraph 4.2.2][tele]). Under the DPDP Act, a user of 17 is still a child.

If you don't want users under 18, say so and check age at sign-up. You don't need a parent's consent for that check, as long as you use the data only for the check ([Fourth Schedule Part B][rules]).

## 6. Take care with AI features

- **Accuracy:** when data is likely to be used for a decision that affects the user, it must be complete, accurate and consistent ([section 8(3)][act]). Our reading is that this covers risk scores and symptom checkers.
- **Advice:** the [Telemedicine Practice Guidelines][tele] say platforms based on AI "are not allowed to counsel the patients or prescribe any medicines to a patient". AI may support a doctor, but the doctor must speak to the patient directly ([paragraph 5.4][tele]).
- **Training:** our reading is that training a model on users' data is a separate purpose. Ask for it separately, or don't do it.

## 7. Look at every tool inside the app

Analytics, crash reports, advertising, chat, payments and maps often send data to another company. For each one, write down what it receives and who decides how it is used.

- If it works only on your instructions, it is your processor. You need a valid contract ([section 8(2)][act]), and you answer for it ([section 8(1)][act]).
- If it uses the data for itself, our reading is that it is a fiduciary too, and your notice should say that you share data with it.

Either way, a user can ask which other companies and bodies received her data, and what they received ([section 11(1)(b)][act]). The simplest answer is a short list.

## 8. Be ready for a breach

The Rules set the minimum security for every Data Fiduciary: encryption or masking, access control, logs, backups and vendor contracts ([rule 6][rules]). If there is a breach, tell each affected user and the Board without delay, and send the Board a detailed report within 72 hours, unless the Board allows longer ([rule 7][rules]). [Our hospital guide](/dpdp/hospital-duties/) covers both, and CERT-In's six hour rule.

## Three things not to count on

1. **A startup exemption.** The government may exempt startups from some duties by notification ([section 17(3)][act]). A [ministry release of 3 December 2025][pib25] speaks of a "simplified compliance framework for start-ups", but it announces no notification, and we have found none. Even with one, consent, security, breach reporting and the rules on children would stay.
2. **Being a "Consent Manager".** That is a company registered with the Board, with a net worth of at least two crore rupees, which can't read the data it passes on ([rule 4][rules], [First Schedule][rules]). Our reading is that an app that stores and shows health records would struggle to qualify.
3. **"We only collect wellness data."** The Act has one definition of personal data and no lighter class for wellness ([section 2(t)][act]).

## Before 13 May 2027

The months are our suggestion.

- [ ] **January:** remove every permission and field the service can run without, and list every outside tool in the app.
- [ ] **February:** write the notice, and separate the consents for care, marketing and sharing.
- [ ] **March:** build withdrawal, account deletion and the user's data summary.
- [ ] **April:** decide about users under 18, build the parent check if you accept them, and rehearse a breach.
- [ ] **By 13 May:** publish your contact person, how to make a request, and how soon you answer complaints, which is 90 days at most ([rule 14(3)][rules]). Send the notice to existing users.

## Sources

- [Digital Personal Data Protection Act, 2023](https://www.meity.gov.in/static/uploads/2024/06/2bf1f0e9f04e6fb4f8fef35e82c42aa5.pdf)
- [Digital Personal Data Protection Rules, 2025](https://www.meity.gov.in/static/uploads/2025/11/53450e6e5dc0bfa85ebd78686cadad39.pdf)
- [Telemedicine Practice Guidelines, 25 March 2020](https://covid19dashboard.mohfw.gov.in/pdf/Telemedicine.pdf)
- [Ministry release of 3 December 2025](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2198217)

**Test yourself:** [five questions on this guide](/dpdp/quiz/#health-apps), or [a tutor for your AI assistant](/dpdp/tutor/).

**Next:** [the guide for health insurers](/dpdp/health-insurance/), or [back to the DPDP section](/dpdp/).

[act]: https://www.meity.gov.in/static/uploads/2024/06/2bf1f0e9f04e6fb4f8fef35e82c42aa5.pdf
[rules]: https://www.meity.gov.in/static/uploads/2025/11/53450e6e5dc0bfa85ebd78686cadad39.pdf
[tele]: https://covid19dashboard.mohfw.gov.in/pdf/Telemedicine.pdf
[pib25]: https://www.pib.gov.in/PressReleasePage.aspx?PRID=2198217
