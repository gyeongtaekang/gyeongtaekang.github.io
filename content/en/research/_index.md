---
title: Research
date: 2026-12-20
type: landing

sections:

  - block: markdown
    content:
      title: Research
      text: |-
        Put simply, I check whether what an AI writes after looking at an X-ray is actually right, and work on reducing where it is wrong.

        I study medical AI in the MAI Lab (advisor Sang Hyun Park) at the POSTECH Graduate School of Artificial Intelligence. My work combines models that handle images and language together (VLMs) with retrieval (RAG) to support diagnosis.

        ### Keywords

        <ul class="tags-plain">
        <li>Medical image interpretation</li>
        <li>Multimodal RAG</li>
        <li>Agentic RAG</li>
        <li>Hallucination mitigation</li>
        <li>Uncertainty estimation</li>
        </ul>

        ### Conferences and Activities

        - August 2026: attended KCCV 2026 at BEXCO, Busan, with the lab.
        - December 2026: returned to the lab in Pohang and started on a new research topic.
        - December 16, 2026: completed human subjects research ethics training (CITI Program).
        - December 18, 2026: attended the technical exchange meeting of the AI research computing support program.

        ### Publications

        Published papers will be listed here.
    design:
      columns: '1'

  - block: markdown
    content:
      title: Current Work
      text: |-
        <div class="justify-text">

        The question behind my research is when an answer from medical AI can be trusted. Models that write a report from an image produce fluent sentences, but they omit findings and state things the image does not show. The more fluent the text, the harder these errors are to find.

        - **Reliable RAG for medical images**: Adding literature retrieval sometimes raises accuracy and sometimes lowers it. Even when a retrieved passage is relevant to the question, whether it applies to this patient's image has to be checked separately. I study methods that compare the conditions stated in the literature with the image evidence for each candidate finding.
        - **Evidence-based verification of report drafts**: I experiment with agent designs that split a draft into claims and verify each with a second look at the image and with literature evidence, and I design evaluations that score reports finding by finding.
        - **Hallucination in language models**: I tested whether register tokens can relieve attention sinks, where attention piles onto tokens that carry no meaning, and thereby reduce hallucination.

        Patient data is processed only on research servers and only de-identified aggregate results are shared outside. I have completed human subjects research ethics training (CITI Program). I will summarize results from ongoing work here once they are published.

        </div>

  - block: collection
    content:
      title: Research Projects
      count: 5
      order: desc
      filters:
        folders:
          - field
        featured_only: true
    design:
      view: community/custom_card
      columns: '2'
---
