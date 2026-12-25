---
title: "Body Atlas: A Lab Report as an Interactive 3D Tour of the Body"
date: 2026-12-25 11:11:02 +0530
author: Manish Sharma
description: "Body Atlas is a free 3D body that explains a lab report organ by organ, in plain English. Try the synthetic sample and copy the prompt to make your own."
keywords: "Body Atlas, digital twin, digital twins in healthcare, human digital twin, lab report explained, blood test results explained, 3D human body, interactive anatomy, patient education, health literacy, Claude prompt"
image: /assets/body-atlas/share-vitruvian.jpg
categories:
  - Healthcare Technology
  - AI/ML/DL
tags:
  - Body Atlas
  - Digital Twin
  - Lab Reports
  - Patient Education
  - Health Literacy
  - Claude
last_modified_at: 2026-12-25 18:00:07 +0530
mentions:
  - name: "Digital twin"
    description: "A virtual representation of a natural or engineered system that is updated with data from its physical counterpart"
    url: "https://doi.org/10.17226/26894"
  - name: "Building digital twins and hearts"
    description: "US National Heart, Lung, and Blood Institute article on heart simulations"
    url: "https://www.nhlbi.nih.gov/news/2025/building-digital-twins-and-hearts"
  - name: "Virtual Human Twins Initiative"
    description: "European Commission initiative on virtual human twins"
    url: "https://digital-strategy.ec.europa.eu/en/policies/virtual-human-twins"
  - name: "Human Reference Atlas"
    description: "HuBMAP reference atlas, the source of the female organs"
    url: "https://humanatlas.io/"
faq:
  - q: "What is Body Atlas?"
    a: "Body Atlas is a free, interactive 3D body on HCITExpert that explains a lab report in plain English. It places each blood and urine result on the organ it relates to, shows it beside the lab range, and links to medical sources."
  - q: "Does Body Atlas use real patient data?"
    a: "No. Both people, the lab and every value are invented. Nobody's health data is on the site, and the page does not ask for a report."
  - q: "Is Body Atlas a digital twin?"
    a: "It is a showcase of the visible part of the idea. By the US National Academies definition, a digital twin is dynamically updated with data from its physical twin and has a predictive capability. Body Atlas is not updated by a real person's data, and it predicts nothing. Its Twin mode shows how updating works, using thirteen invented months of blood tests and watch signals."
  - q: "Does a result outside the lab range mean something is wrong?"
    a: "Not by itself. A flag means a number is outside the range that one lab prints. It does not say that something is wrong, or that the number needs fixing. A clinician can say what it means for you."
  - q: "Can I make a Body Atlas from my own lab report?"
    a: "Yes. The full prompt, by @AnshMehraaa on X, is in this article. Paste it into an AI assistant that can write and run code, cover your personal details first, compare every value with your report, and keep the file private."
  - q: "Is Body Atlas medical advice?"
    a: "No. It is general education and it does not diagnose. No clinician has reviewed the explanations. If a result worries you, or you feel unwell, speak to a clinician."
---

Body Atlas is a free, interactive 3D body that explains a lab report in plain English. It places each blood and urine result on the organ it relates to, and shows it beside the lab range.

It is an attempt at a different first page. A lab report is a table written for clinicians. Most people see a column of numbers, a few letters in bold, and no hint of which part of the body each one belongs to.

<aside class="diary-callout" aria-labelledby="body-atlas-title">
  <p class="kicker">Interactive</p>
  <h2 id="body-atlas-title">Open Body Atlas</h2>
  <p>Take the guided tour or explore freely. It works on a phone, and it is best on a larger screen.</p>
  <a class="btn btn-yellow" href="/body-atlas/">Open the 3D tour</a>
</aside>

<a href="/body-atlas/"><img src="/assets/body-atlas/share-vitruvian.jpg" width="1200" height="630" alt="The Body Atlas opening view: a translucent body with its organs and vessels, posed like the Vitruvian Man inside a circle and a square"></a>

**This is a digital twin showcase, and all of its data is synthetic.** Both people, the lab and every value are invented. Nobody's health data is on this site.

The opening view borrows its pose from Leonardo da Vinci's Vitruvian Man: arms and legs drawn twice, inside a circle and a square.

## What is a digital twin?

The US National Academies of Sciences, Engineering, and Medicine published a [report on digital twins](https://doi.org/10.17226/26894) in 2024. It uses this definition:

> A digital twin is a set of virtual information constructs that mimics the structure, context, and behavior of a natural, engineered, or social system (or system-of-systems), is dynamically updated with data from its physical twin, has a predictive capability, and informs decisions that realize value. The bidirectional interaction between the virtual and the physical is central to the digital twin.

By that definition, Body Atlas shows only the visible part of the idea. It puts results on a body, but it is not updated by a real person's data, and it predicts nothing. Its [Twin mode](/body-atlas/?twin) shows how updating works, with thirteen invented months of blood tests and watch signals. The same report says many researchers hold that digital twins "are not yet in practical use for decision-making in the biomedical space", while extensive work on them continues.

<aside class="resource-box" aria-label="Digital twin resources" markdown="1">

### Read and watch more

- [Building digital twins and hearts](https://www.nhlbi.nih.gov/news/2025/building-digital-twins-and-hearts), US National Heart, Lung, and Blood Institute, January 2025. It describes how Johns Hopkins researchers build a computer simulation of a patient's heart to plan treatment for atrial fibrillation. The article also includes [this video](https://youtu.be/EjY4DMva6wk).
- [Building Digital Twins for Cardiovascular Health: From Principles to Clinical Impact](https://www.ahajournals.org/doi/full/10.1161/JAHA.123.031981), Journal of the American Heart Association, 2024. It covers models of the heart and circulation, and how to check that such models can be trusted.
- [Foundational Research Gaps and Future Directions for Digital Twins](https://www.nationalacademies.org/projects/DEPS-BMSA-21-03), National Academies, 2024. This is the project page for the report quoted above.

### Projects to follow

- [Virtual Human Twins Initiative](https://digital-strategy.ec.europa.eu/en/policies/virtual-human-twins), European Commission. It calls a virtual human twin "a digital representation of a human health or disease state", and supports the development and use of such twins in health and care.
- [Duke Digital Twin Initiative](https://comphealth.duke.edu/digital-twin-initiative/), Duke University, US. Its first pilot is a heart failure twin, with the long-term aim of spotting a decline before symptoms or a hospital stay.
- [Neurotwin](https://www.neurotwin.eu/), funded by the European Union. It builds personal brain models to plan non-invasive brain stimulation, with a focus on Alzheimer's disease.
- [Human Digital Twin Platform](https://techport.nasa.gov/projects/154412), NASA, completed in 2024. It paired a 3D avatar with wearable sensors to track vital signs, sleep and readiness, with long space missions in mind.
- [Twin Health India](https://ind.twinhealth.com/), a company. It says its AI digital twin uses daily data to model a member's metabolism and guide a care plan for conditions such as type 2 diabetes. We have not checked the results it reports, and this link is not a recommendation.

</aside>

## What you can do in it

- **Switch between a male and a female body.** Each has its own sample report of 67 results, because labs print different ranges for some tests, such as haemoglobin and HDL cholesterol.
- **Take the tour.** Next and Back fly the camera from the heart to the bone marrow, spleen, pancreas, liver, kidneys, bladder, skeleton and thyroid.
- **Move along the body.** Zoom in, then drag up or down to travel from head to feet at the same zoom. One button stops or starts the rotation.
- **Open any result.** Each one shows the value, the lab range, what the test measures, what higher or lower can mean, one practical step, and links to medical sources.
- **See the links between results.** In the male sample, low iron could be making HbA1c read higher than it should, so the blood results change how the sugar result is read.
- **Listen to it.** Turn on narration for a spoken explanation at each stop, with a different voice for each body.
- **Try Twin mode.** [Open it](/body-atlas/?twin) and drag through thirteen invented months. An invented watch sends a resting heart rate, sleep and steps on most days, and five blood tests update the body. Organs glow amber when a repeated test is outside the lab range, and the heart beats at the rate shown.
- **Search and filter.** All results are in one list, with trends where there are earlier readings.
- **Leave with questions.** The last stop is a list of priorities and questions for a doctor.

## Lab range is not the same as your goal

A flag means a number is outside the range that one lab prints. It does not say that something is wrong, or that the number needs fixing. LDL cholesterol is a good example: the American Heart Association says [there isn't one normal LDL level that works for everyone](https://www.heart.org/en/health-topics/cholesterol/about-cholesterol/what-your-cholesterol-levels-mean), because the goal depends on personal risk. Body Atlas shows the two separately where it matters.

## How it was made

The prompt is by [@AnshMehraaa on X](https://x.com/AnshMehraaa/status/2134361337862254860). Claude built this version from it, and the full text is below. The explanations cite sources such as MedlinePlus, the US National Institutes of Health, the NHS and the World Health Organization. A second, independent Claude checked them against those sources and asked for corrections before publication. No clinician has reviewed them.

The anatomy comes from BodyParts3D, © The Database Center for Life Science, licensed [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The female organs come from the [Human Reference Atlas](https://humanatlas.io/), HuBMAP (CC BY 4.0), and the female body from MakeHuman (CC0). All of it was adapted by the [open-anatomy-3d](https://github.com/MervinR07/open-anatomy-3d) project. It was smoothed and textured for this page, and the thyroid was drawn for it. It is illustrative, and not a scan of anyone. The narration is computer generated with [Kokoro](https://huggingface.co/hexgrad/Kokoro-82M), an open speech model.

## Make a private one from your own report

This is [@AnshMehraaa's prompt](https://x.com/AnshMehraaa/status/2134361337862254860). Paste it into an AI assistant that can write and run code, and attach your report when it asks. Before you do:

- Cover your ID numbers, address, phone number and barcodes.
- Check the assistant's privacy settings, because you are sharing health data with it.
- Compare every value in the finished app with your report.
- Keep the file to yourself. The prompt asks for one that works offline.

<p><button type="button" class="btn btn-yellow" id="copy-prompt" style="border:0;cursor:pointer">Copy the prompt</button> <span id="copy-status" role="status"></span></p>

<pre id="body-atlas-prompt" tabindex="0" style="white-space:pre-wrap;max-height:28rem;overflow:auto">Build me Body Atlas, a private, interactive 3D web app that turns my lab report into a guided tour of my body. Create, test and deliver the working app.
First, ask me for any missing items in one message.

1. My complete blood report as a PDF or clear images of every page. Include other lab results in the same report, such as urine tests.
2. An optional front-facing photo for my case file and the name or initials I want displayed. If I skip the photo, use a neutral avatar.

Remind me I can cover IDs, addresses, phone numbers and barcodes. Wait for the report. Never send my files or personal details to external services, include them in web searches or publish the app. Once you have the report, make the design decisions yourself.

READ THE REPORT
Extract every result into one dataset. Preserve dates, exact values, units, inequality signs, lab reference ranges, flags, previous readings and page numbers. Include non-numeric findings. Remove duplicates and reconcile the total against every page. Ask about unreadable results instead of guessing. Group tests by relevant body system. Explain indirect links and keep a whole-body section for tests that involve several systems.

MAKE IT FEEL LIKE A MEDICAL LAB
Use Three.js and GSAP. Open on a large, rotatable, translucent human body against a midnight-blue lab with cyan scanner rings, subtle particles and glowing blood flow. Build anatomically positioned 3D organs, a skeleton and branching vessels. Animate the heartbeat and breathing. Add custom surface textures, fine vessels, soft shadows and highlights that move with the light. Make heart muscle fibres, the smooth liver surface and the lobules of the pancreas look distinct at close range. Label the anatomy as illustrative. It is not a scan of me.
Pin my portrait in a clickable case file at the top left. Embed it as a real image with explicit dimensions, including on mobile. Put the body-system menu on the left, anatomy in the centre and a readable report panel on the right. On phones, stack the model above the report.

TELL A STORY
Start with a summary of results inside and outside the lab ranges, plus anything unclassified. Offer Start guided tour and Explore freely. Clicking an organ, its label, Next or Back should smoothly fly the camera to that organ, fade surrounding tissue and reveal clickable result tags. Add Isolate organ for an unobstructed close-up, rotate, zoom, reset, layers, pause, optional on-device narration and reduced motion.

EXPLAIN EVERY TEST
Show my value beside the lab range, with a visual marker where appropriate. Explain in plain English what the test measures, what my result suggests, what higher or lower values can mean, and one practical step to improve or maintain it. Distinguish lab ranges from personal treatment goals. Explain relevant habits, supplement evidence, risks and when to speak to a clinician. Cite reliable medical sources. Never diagnose, prescribe or assume every flagged number needs fixing.
Add searchable All results, filters, trends where available and a final list of priorities and questions for my doctor.

DELIVER
Package everything into one offline BodyAtlas.html with embedded assets and a fallback for devices without WebGL. Test the portrait, every result, camera moves, controls and desktop and phone layouts. Give me the file, opening instructions and any limitations. If usage records are available, also give me the full build token breakdown and estimated API cost in INR using dated rates. If records are missing, say so and clearly label any estimate.</pre>

<script>
document.getElementById('copy-prompt').addEventListener('click', function () {
  var box = document.getElementById('body-atlas-prompt'), status = document.getElementById('copy-status');
  navigator.clipboard.writeText(box.textContent).then(function () { status.textContent = 'Copied.'; }, function () { getSelection().selectAllChildren(box); status.textContent = 'Selected. Press Ctrl or Cmd and C to copy.'; });
});
</script>

## Limits

Body Atlas is general education, not medical advice, and it does not diagnose. It covers the common tests in the sample report, not every test a lab can run. If a result worries you, or you feel unwell, speak to a clinician.

## Common questions

### What is Body Atlas?

Body Atlas is a free, interactive 3D body on HCITExpert that explains a lab report in plain English. It places each blood and urine result on the organ it relates to, shows it beside the lab range, and links to medical sources.

### Does Body Atlas use real patient data?

No. Both people, the lab and every value are invented. Nobody's health data is on the site, and the page does not ask for a report.

### Is Body Atlas a digital twin?

It is a showcase of the visible part of the idea. By the US National Academies definition, a digital twin is dynamically updated with data from its physical twin and has a predictive capability. Body Atlas is not updated by a real person's data, and it predicts nothing. Its Twin mode shows how updating works, using thirteen invented months of blood tests and watch signals.

### Does a result outside the lab range mean something is wrong?

Not by itself. A flag means a number is outside the range that one lab prints. It does not say that something is wrong, or that the number needs fixing. A clinician can say what it means for you.

### Can I make a Body Atlas from my own lab report?

Yes. The full prompt, by @AnshMehraaa on X, is in this article. Paste it into an AI assistant that can write and run code, cover your personal details first, compare every value with your report, and keep the file private.

### Is Body Atlas medical advice?

No. It is general education and it does not diagnose. No clinician has reviewed the explanations. If a result worries you, or you feel unwell, speak to a clinician.

<aside class="diary-callout" aria-labelledby="body-atlas-end-title">
  <p class="kicker">Interactive</p>
  <h2 id="body-atlas-end-title">Open Body Atlas</h2>
  <p>Take the guided tour or explore freely. It works on a phone, and it is best on a larger screen.</p>
  <a class="btn btn-yellow" href="/body-atlas/">Open the 3D tour</a>
</aside>
