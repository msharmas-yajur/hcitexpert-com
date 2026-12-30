---
title: "MedGemma 2 and the Offline Guideline Assistant: What an Open Model on a Tablet Can and Cannot Do at an Indian Primary Health Centre"
date: 2026-12-30 23:24:58 +0530
author: Manish Sharma
description: "The Clinical Frontier, Issue 044. Google's open MedGemma 2 adds FHIR record queries, calculator code and guideline citations, and has a small version for phones and offline workstations. We read it against a primary health centre with poor connectivity, using an agent benchmark for virtual health records, a clinical calculator benchmark, field studies at clinics in Kenya and Nigeria, ICMR, WHO, FDA and the ABDM FHIR guide."
keywords: "MedGemma 2, offline clinical AI, primary health centre, on-device AI, FHIR tool calling, MedAgentBench, MedCalc-Bench, Penda Health AI Consult, ICMR AI guidelines, ABDM FHIR, India primary care"
image: /assets/images/logo.png
reading_time: "10 min read"
categories:
  - Healthcare Technology
  - AI/ML/DL
tags: [MedGemma 2, Google, open models, on-device AI, primary care, FHIR, clinical guidelines, ABDM, ICMR, India]
mentions:
  - name: "Introducing MedGemma 2: our most advanced open model for healthcare (Google, 3 December 2026)"
    description: "Google's announcement of MedGemma 2, with the two model sizes, the FHIR, calculation and guideline citation capabilities, and the AIIMS and Jacaranda Health examples."
    url: "https://blog.google/innovation-and-ai/technology/health/medgemma-2/"
  - name: "Introducing MedGemma 2: our most capable open model for health AI developers (Google Research, 3 December 2026)"
    description: "The technical companion post, with memory needs per size and the relative gains over Gemma 4 on four tool-use tests."
    url: "https://research.google/blog/introducing-medgemma-2-our-most-capable-open-model-for-health-ai-developers"
  - name: "MedGemma 2 model card (Google Health AI Developer Foundations)"
    description: "The model card with specifications, benchmark tables, intended use and limitations."
    url: "https://developers.google.com/health-ai-developer-foundations/medgemma/model-card"
  - name: "MedAgentBench: A Realistic Virtual EHR Environment to Benchmark Medical LLM Agents (arXiv 2501.14654)"
    description: "Benchmark of 300 physician-written tasks in a FHIR-compliant virtual record environment."
    url: "https://arxiv.org/abs/2501.14654"
  - name: "MedCalc-Bench: Evaluating Large Language Models for Medical Calculations (arXiv 2406.12036)"
    description: "A dataset of over 1000 manually reviewed instances from 55 medical calculation tasks."
    url: "https://arxiv.org/abs/2406.12036"
  - name: "MedCalc-Bench dataset page (NCBI, Hugging Face)"
    description: "Dataset page that describes MedCalc-Bench Verified as an update from version 1.2."
    url: "https://huggingface.co/datasets/ncbi/MedCalc-Bench"
  - name: "Pioneering an AI clinical copilot with Penda Health (OpenAI, 22 July 2025)"
    description: "OpenAI-funded quality improvement study of 39,849 visits at Penda Health clinics in Nairobi, Kenya."
    url: "https://openai.com/index/ai-clinical-copilot-penda-health/"
  - name: "Generative AI-enabled clinical decision support system in primary care: a pragmatic, cluster-randomized trial (Nature Medicine, 26 June 2026)"
    description: "Randomised trial of AI Consult in 9,691 patients at 16 Penda Health facilities in Kenya, with treatment failure within 14 days as the primary outcome."
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC13472850/"
  - name: "Does LLM Assistance Improve Healthcare Delivery? An Evaluation Using On-site Physicians and Laboratory Tests (NBER Working Paper 34660, January 2026)"
    description: "Working paper testing LLM feedback to health workers at two outpatient clinics in Nigeria against on-site physicians and laboratory tests."
    url: "https://www.nber.org/papers/w34660"
  - name: "Ethical guidelines for application of Artificial Intelligence in Biomedical Research and Healthcare (ICMR, 2023)"
    description: "India's national ethical guidelines for AI in health research and care, prepared by the DHR-ICMR Artificial Intelligence Cell."
    url: "https://www.icmr.gov.in/ethical-guidelines-for-application-of-artificial-intelligence-in-biomedical-research-and-healthcare"
  - name: "Ethics and governance of artificial intelligence for health: guidance on large multi-modal models (WHO)"
    description: "WHO guidance on large multi-modal models in health care."
    url: "https://www.who.int/publications/i/item/9789240084759"
  - name: "Clinical Decision Support Software: guidance for industry and FDA staff (US FDA)"
    description: "FDA guidance on which clinical decision support software functions are excluded from the device definition under the 21st Century Cures Act."
    url: "https://www.fda.gov/regulatory-information/search-fda-guidance-documents/clinical-decision-support-software"
  - name: "FHIR Implementation Guide for ABDM, version 6.5.0 (NRCeS)"
    description: "The FHIR R4 implementation guide for ABDM health data interchange."
    url: "https://nrces.in/ndhm/fhir/r4/index.html"
faq:
  - q: "Can MedGemma 2 run without an internet connection?"
    a: "Google says the E4B size is built for mobile devices and offline workstations, and its research post gives about 4 to 5 GB of memory for the mixed-precision build on phones, tablets and desktops. The 26B mixture-of-experts size is built for hospital servers and needs about 58 GB at 16-bit precision."
  - q: "Can a hospital use MedGemma 2 to make diagnoses or calculate clinical scores for patients?"
    a: "Not as shipped. The model card says outputs are not intended to directly inform clinical diagnosis, patient management, treatment or clinical calculations, and that developers must validate and adapt the model for their own use. Google says MedGemma 2 is designed for clinician oversight."
  - q: "Do the Kenyan Penda Health studies show that AI copilots work in primary care?"
    a: "Only in part. A 2025 quality improvement study, funded by OpenAI, reported fewer diagnostic and treatment errors as rated by independent physicians. A randomised trial of 9,691 patients, published in Nature Medicine in June 2026, found higher rated notes but no statistically significant reduction in treatment failure within 14 days."
  - q: "Does MedGemma 2 work with ABDM records?"
    a: "Google says it can generate FHIR queries, and ABDM publishes a FHIR R4 implementation guide. Neither source tests the two together, so a hospital has to check the model against ABDM profiles itself."
---

> **The Clinical Frontier** · 30 December 2026 · Issue 044
>
> An open medical model small enough for a tablet. What it could do for a primary health centre, and what it must never be left to do alone.

**In this issue**

- Google released MedGemma 2 on 3 December 2026, an open model with a 26B size for hospital servers and a small E4B size for phones and offline workstations, plus new tool use for FHIR records, calculations and guideline citations.
- Outside sources from the US, Kenya, Nigeria, India, the WHO and the FDA show what has been measured, what has not, and which failure modes to design around.
- A design for an Indian primary health centre: the model reads and cites, validated calculators compute, and the clinician decides.

## The signal: what Google shipped

[Google's announcement](https://blog.google/innovation-and-ai/technology/health/medgemma-2/) says MedGemma 2 is built on Gemma 4 and goes beyond question answering to tools that help clinicians in real workflows, with clinician oversight. It names three uses: querying electronic health records through FHIR, generating code to calculate clinical scores that developers run in their own secure environment, and searching literature such as PubMed or a hospital's own protocols and citing the passages so clinicians can check them.

There are two sizes. The [model card](https://developers.google.com/health-ai-developer-foundations/medgemma/model-card) describes a 26B mixture-of-experts model that activates about 4B parameters per token, aimed at hospital on-premises servers and private cloud, and an E4B model (4.5B effective parameters) aimed at edge, mobile and local deployments. Both are validated at 128K tokens of context, according to the card.

The [Google Research post](https://research.google/blog/introducing-medgemma-2-our-most-capable-open-model-for-health-ai-developers) gives the hardware picture. At 16-bit precision the 26B model needs about 58 GB and runs on a single 80 GB class GPU. The E4B model needs about 18 GB at 16-bit, and about 4 to 5 GB in a mixed-precision build for phones, tablets and desktops. Google lists a Pixel 11 Pro and a Samsung Galaxy S26 as phone examples for the 4-bit E4B.

Google also reports adoption: more than 10 million downloads and more than 1,000 derivative models in the 18 months since the first MedGemma. In India, it says the All India Institute of Medical Sciences in New Delhi is adapting MedGemma and other open models to build and evaluate applications for outpatient triage and dermatology screening. That is Google's description of work in progress, and we have no AIIMS source for it.

## What the numbers say, and what they do not

The model card reports results against Gemma 4, the base model. Some of the figures that matter for a tool-using assistant:

- MedAgentBench success rate: 86.3 for the 26B model against 81.3 for Gemma 4 26B, and 53.3 for E4B against 48.7 for Gemma 4 E4B.
- MedCalc-Bench Verified accuracy: 72.8 for the 26B model against 66.2 for Gemma 4 26B, and 59.1 for E4B against 37.9 for Gemma 4 E4B.
- Grounded Clinical QA accuracy: 94.8 for E4B, against 85.2 for Gemma 4 E4B. The card marks this as an internal dataset.
- Audio is available in E4B only. On radiology dictation, the card gives a word error rate of 10.6% for MedGemma 2 E4B against 5.4% for the separate MedASR model the card lists for comparison.

Two cautions come from the card itself. First, its intended use section says outputs are not intended to directly inform clinical diagnosis, patient management decisions, treatment recommendations or clinical calculations, and should be treated as preliminary and independently verified. Second, it says tool calls and code the model generates should be validated and run in sandboxed environments, and that grounded answers can still contain content the supplied sources do not support. It also says its evaluations included primarily English-language prompts.

So the headline is not "the model can calculate clinical scores". It is that, compared with its base model, its accuracy on MedCalc-Bench Verified is higher in Google's tests, and the maker tells developers not to use the output unchecked.

## What independent benchmarks add

The papers behind two of these benchmarks are older than this release, so they tell us about the task more than about MedGemma 2.

- **MedAgentBench (Jiang and colleagues, [arXiv 2501.14654](https://arxiv.org/abs/2501.14654)).** It has 300 clinically derived tasks in 10 categories written by physicians, 100 patient profiles with over 700,000 data elements, and a FHIR-compliant interactive environment. When it was published in early 2025 its best model, Claude 3.5 Sonnet v2, reached a 69.67% success rate, and the authors noted large variation across task categories. Google says it used a lightweight harness where needed, so its figures are not directly comparable with the paper's.
- **MedCalc-Bench ([arXiv 2406.12036](https://arxiv.org/abs/2406.12036)).** Over 1,000 manually reviewed instances from 55 calculation tasks. The authors found that none of the models they tested was effective enough for clinical settings. Their common failures were extracting the wrong entities from the patient note, using the wrong equation or rule, and making arithmetic errors. That was June 2024, with models of that time. Google's scores use [MedCalc-Bench Verified](https://huggingface.co/datasets/ncbi/MedCalc-Bench), a later update of the dataset, so they should not be set beside the paper's.

The useful lesson is where calculation fails: pulling the right numbers out of a note, then choosing the right rule. In our reading, code generation addresses the arithmetic, but not the first two.

## Field evidence: clinics in Kenya and Nigeria

The best real-world evidence for a clinical copilot in primary care that we found is not about MedGemma. OpenAI and Penda Health in Nairobi, Kenya, published a [quality improvement study](https://openai.com/index/ai-clinical-copilot-penda-health/) of Penda's AI Consult, which ran in the background of visits and sent documentation without patient identifiers to the OpenAI API at key points. It flagged possible errors as green, yellow or red, and the clinician made every decision.

In 39,849 visits (20,859 with AI Consult, 18,990 without), independent physicians rated 5,666 randomly selected visits. The AI group had 16% fewer diagnostic errors and 13% fewer treatment errors, in relative terms. Two caveats matter. OpenAI funded the study and consulted on the copilot's further development, so it is vendor-affiliated. And eight days after the visit, 3.8% of patients in the AI group and 4.3% in the other group said they were not feeling better, a difference the authors report as not statistically significant.

Then came the stronger test. A [cluster-randomised trial](https://pmc.ncbi.nlm.nih.gov/articles/PMC13472850/) of AI Consult, published in Nature Medicine on 26 June 2026, enrolled 9,691 patients at 16 Penda facilities, seen by 103 clinical officers. Treatment failure within 14 days was 2.2% with the tool and 2.0% without it. After adjustment the odds ratio was 0.77 (95% confidence interval 0.55 to 1.08), not a statistically significant difference. A panel of family physicians rated diagnoses and treatment plans as appropriate more often in the AI group. The authors conclude that the assistance was safe but did not reduce treatment failure. They add that failures were rarer than expected, that the trial was not powered to detect rare severe adverse events, and that a private urban network may not represent rural or public clinics. The Gates Foundation funded the trial and PATH sponsored it; OpenAI gave Penda in-kind support and, the paper says, had no role in the study's design or analysis.

A separate [working paper](https://www.nber.org/papers/w34660) (NBER, January 2026) tested LLM feedback to health workers at two outpatient clinics in Nigeria. Academic reviewers reading notes later preferred the assisted plans, but physicians who saw the same patients on site observed little to no improvement in diagnostic alignment or treatment decisions, and detection rates for the tested conditions did not rise significantly.

So better notes did not become a measured gain for patients. In our view, an Indian primary health centre should plan around that.

To us, the first study's most transferable finding is about deployment. Early on, 35 to 40% of visits in both groups ended with an unresolved red alert (or, without the copilot, a would-be one). After Penda added peer champions, tracking and recognition, that share fell to 20% in the AI group while the other group stayed near 40%. The authors say this shows how important active deployment was to the copilot's impact. Unlike our scenario, Penda's copilot used a cloud API.

## What regulators and guidelines say

- **India (ICMR, 2023).** The [ICMR ethical guidelines for AI in biomedical research and healthcare](https://www.icmr.gov.in/ethical-guidelines-for-application-of-artificial-intelligence-in-biomedical-research-and-healthcare) run to 76 pages and cover ethical principles, guiding principles for stakeholders, an ethics review process, governance of AI use and informed consent. For a hospital that fine-tunes or evaluates a model on patient records, they are, in our reading, the starting point for ethics review.
- **WHO.** Its [guidance](https://www.who.int/publications/i/item/9789240084759) addresses large multi-modal models in health care and says it is not yet proven that these models can accomplish a wide range of tasks and purposes.
- **US (FDA).** The FDA's [clinical decision support guidance](https://www.fda.gov/regulatory-information/search-fda-guidance-documents/clinical-decision-support-software) explains that the 21st Century Cures Act excludes certain decision support software from the device definition, and that software meeting the definition stays under the agency's digital health policies. Whether a function qualifies depends on the criteria in the guidance, so a US-facing product needs that analysis. We have not tested any MedGemma 2 application against it.
- **India (ABDM).** The [FHIR Implementation Guide for ABDM](https://nrces.in/ndhm/fhir/r4/index.html) (version 6.5.0, based on FHIR R4) defines minimum conformance requirements for accessing health data under ABDM. Google says MedGemma 2 generates FHIR queries, but neither source tests it against ABDM profiles.

## How it would actually work at a primary health centre

This is our design, not a product or a deployment described by any source above. Imagine a primary health centre or sub-centre where connectivity drops for hours. A tablet holds the E4B model, the state's standard treatment guidelines as local documents, and a read-only view of the patient's record.

- **Read and cite.** The nurse or medical officer asks a question. The model searches only the local guideline set and the patient's record, and shows the exact passages it used. Anything without a passage is shown as unsupported. This follows Google's own description of citation, and the model card's warning that grounding is only as good as the supplied material.
- **Extract, then compute with validated code.** The model's role is to pull the inputs for a score from the note (age, creatinine, blood pressure) and show them for confirmation. A validated calculator library, reviewed by the hospital's clinicians, computes the result. This sidesteps arithmetic errors and keeps one failure MedCalc-Bench highlights, wrong inputs, in front of a human who can fix it. Running model-written code is possible, but the model card places sandboxing and validation on the developer.
- **FHIR with narrow rights.** Give the assistant read access to the record through a service account scoped to the current patient. It should write nothing. A model that writes FHIR queries is also a model that can write a wrong one.
- **Clinician decides, and the log records it.** Every suggestion, its citations and the clinician's action are logged locally and synced when the link returns. Penda's lesson applies here: someone must own coaching, measurement and follow-up of ignored alerts.
- **Language.** The model card says its evaluations included primarily English-language prompts. A site that works in Hindi, Tamil or Bengali needs its own evaluation of the answers, not an assumption.

## What to do before any pilot

- Fix the first question: which guideline decisions at this site waste the most time or go wrong most often? Start with one.
- Build a small local test set from de-identified, consented cases, with clinicians marking input extraction, the cited passage and the final answer separately.
- Take the project through ethics review under the ICMR guidelines. Treat fine-tuning on patient records as research, with consent and governance set up first.
- Decide the regulatory position early. In India that is a question for your counsel and the relevant authorities. In the US, run the FDA decision support analysis before building.
- Plan the deployment as much as the model: training, champions, a dashboard of ignored warnings, and a stop rule.

## The takeaway

MedGemma 2 makes a tool-using medical model small enough, Google says, to run on phones, tablets and offline workstations. The evidence behind it is mostly Google's own test results and independent benchmarks of earlier models, and the maker's intended-use text says not to use the output unchecked. The field evidence we found comes from clinics in Kenya and Nigeria, using other tools. An OpenAI-funded study in Kenya found fewer clinician errors, and its authors stress active deployment. The randomised trial that followed found no significant reduction in treatment failure, and the Nigerian study found little to no improvement when physicians saw the same patients. For India, the useful move is a narrow, offline, cited assistant with validated calculators and a clinician in charge. Build that, and measure what happens to patients as well as to the notes, before expanding.

*That is Issue 044. If you work in a hospital or a state health programme and want a scenario covered, write to us. The primary sources are linked above, so check them against our reading.*

*The Clinical Frontier is a market-trend briefing for health-IT readers. It is not clinical or legal advice.*
