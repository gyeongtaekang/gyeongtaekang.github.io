---
# Leave the homepage title empty to use the site title
title: Main Page
date: 2024-03-25
type: landing
sections:

  - block: about.biography
    id: about
    content:
      title: ''
      username: admin
    design:
      background:
        image:
          filename: 18216.jpg
          size: cover
          position: center
          parallax: false

  - block: markdown
    content:
      title: About Me
      text: |-
        <span class="justified-text" style="color: gray;text-align: justify;">
        I study medical AI in the MAI Lab at the POSTECH Graduate School of Artificial Intelligence. Medical AI is wrong in convincing ways: a report written from an image can include findings that are not there, and retrieval added to supply evidence can lower accuracy instead. I work on measuring these errors precisely and reducing them by checking the image and the literature again. I transferred from Clothing and Textiles to Computer Science and Engineering at Jeonbuk National University, built services through hackathons and freelance work, then turned to medical AI research and came to POSTECH.
        </span>

  - block: features
    id: features
    content:
      title: "<span style=\"font-size:75%\">Research Interests</span>"
      text: "<br>"
      items:
        - name: Reducing Hallucination in Medical AI
          icon: shield-alt
          icon_pack: fas
          description: "<span style=\"font-size:90%\">Finding and reducing errors where a model reports findings the image does not show or asserts without evidence.</span>"
        - name: Reliable RAG for Medical Images
          icon: book-medical
          icon_pack: fas
          description: "<span style=\"font-size:90%\">Retrieval-augmented generation that checks whether retrieved literature actually applies to the current patient image.</span>"
        - name: Agent-Based Verification
          icon: project-diagram
          icon_pack: fas
          description: "<span style=\"font-size:90%\">Agent designs that split a report draft into claims and verify each against the image and the literature.</span>"
        - name: Evaluation Methodology
          icon: clipboard-check
          icon_pack: fas
          description: "<span style=\"font-size:90%\">Scoring reports finding by finding, including presence, location, and severity.</span>"

  - block: features
    id: hobbies
    content:
      title: "<span style=\"font-size:75%\">Outside the Lab</span>"
      text: "Outside the lab, I make time to move, to sing, and to read.<br><br>"
      items:
        - name: Swimming
          icon: swimmer
          icon_pack: fas
          description: "<span style=\"font-size:90%\">I have recently started taking swimming lessons. I like that in the water I focus only on breathing and movement.</span>"
        - name: Running
          icon: running
          icon_pack: fas
          description: "<span style=\"font-size:90%\">I have kept running regularly. I believe stamina is what lets research last.</span>"
        - name: Singing
          icon: microphone
          icon_pack: fas
          description: "<span style=\"font-size:90%\">I enjoy singing. Going to a coin karaoke booth on my own is my most reliable way to rest.</span>"
        - name: Reading
          icon: book
          icon_pack: fas
          description: "<span style=\"font-size:90%\">I prefer practical books that broaden what I know in my areas of interest over fiction.</span>"

  - block: collection
    content:
      id: section-2
      title: Research & Projects
      count: 3
      offset: 0
      order: desc
      filters:
        folders:
          - field
    design:
      view: community/custom_card
      columns: '2'

  - block: collection
    content:
      id: section-1
      title: Awards & News
      count: 3
      offset: 0
      order: desc
      filters:
        folders:
          - notification
          - post
          - event
    design:
      view: compact
      columns: '2'

  - block: tag_cloud
    content:
      title: Tags
      subtitle: ''
      text: ''
      taxonomy: tags
      count: 0
    design:
      font_size_min: 0.7
      font_size_max: 2.0
---
