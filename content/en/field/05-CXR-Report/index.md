---
title: Drafting Chest X-ray Reports and Verifying Them Against Evidence
date: 2026-12-20
tags: ['Research', 'Medical AI', 'Chest X-ray', 'Report Generation', 'Vision-Language Models', 'RAG', 'Agents']
featured: true
---
<div class="justify-text">
I am studying how accurate chest X-ray report drafts written by vision-language models are, and how to verify those drafts with evidence from the medical literature and a second look at the image. This research is in progress.

<!--more-->
<br>

**Affiliation**  
This research is carried out in the MAI Lab at the POSTECH Graduate School of Artificial Intelligence.

**Problem**  
Models that write a report from an image produce fluent sentences, but they sometimes omit real findings or state things the image does not show. The more fluent the text, the harder these errors are to spot.

**Approach**  
- Drafts are generated from the image together with clinical information such as the exam type, the reason for the exam, and the technique, to match the inputs of real reporting.
- Each claim in a draft is checked against evidence retrieved from the medical literature and against a second look at the image.
- Methods that need no additional training are tested first, and their limits are used to identify what does need training.

**Evaluation**  
Rather than comparing whole reports at once, each report is split into findings, and presence, location, laterality, severity, and uncertainty are scored separately. Control experiments that swap in another patient's clinical information or image check whether the model is really using its inputs.

**Data and principles**  
The work uses a public chest X-ray dataset (MIMIC-CXR) and public medical vision-language models. Patient data is processed only on research servers, and only de-identified aggregate results are shared outside.

I will summarize results on this page once they are published.
</div>
