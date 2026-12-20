---
title: Home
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
    id: tagline
    content:
      title: ''
      text: |-
        <p class="tagline">A medical AI researcher who got here through persistence rather than talent, working toward a world where everyone can get good medical care.</p>
    design:
      columns: '1'

  - block: slider
    content:
      slides:
        - title: "<span style=\"font-size:70%\">Research</span>"
          content: "<span style=\"font-size:70%\">Finding and reducing where medical AI goes wrong</span>"
          align: center
          background:
            image:
              filename: forest.jpg
              filters:
                brightness: 0.4
            position: center
            color: '#000'
          link:
            icon: arrow-right
            icon_pack: fas
            text: "See more →"
            url: research/
        - title: "<span style=\"font-size:70%\">Projects and Freelance Work</span>"
          content: "<span style=\"font-size:70%\">Websites and apps I built, with links</span>"
          align: center
          background:
            image:
              filename: forest1.jpg
              filters:
                brightness: 0.4
            position: center
            color: '#000'
          link:
            icon: arrow-right
            icon_pack: fas
            text: "See more →"
            url: projects/
        - title: "<span style=\"font-size:70%\">Awards and Activities</span>"
          content: "<span style=\"font-size:70%\">Hackathons, contests, a year-by-year record</span>"
          align: center
          background:
            image:
              filename: forest2.jpg
              filters:
                brightness: 0.4
            position: center
            color: '#000'
          link:
            icon: arrow-right
            icon_pack: fas
            text: "See more →"
            url: campus-life/awards/
        - title: "<span style=\"font-size:70%\">Life and Hobbies</span>"
          content: "<span style=\"font-size:70%\">Swimming, running, singing, travel photography</span>"
          align: center
          background:
            image:
              filename: 런닝.jpg
              filters:
                brightness: 0.4
            position: center
            color: '#000'
          link:
            icon: arrow-right
            icon_pack: fas
            text: "See more →"
            url: life/
        - title: "<span style=\"font-size:70%\">The Road to Graduate School</span>"
          content: "<span style=\"font-size:70%\">From Jeonbuk National University to POSTECH</span>"
          align: center
          background:
            image:
              filename: 공부.jpg
              filters:
                brightness: 0.4
            position: center
            color: '#000'
          link:
            icon: arrow-right
            icon_pack: fas
            text: "See more →"
            url: about/
    design:
      slide_height: '350px'
      is_fullscreen: false
      loop: true
      interval: 3500

  - block: markdown
    id: path-short
    content:
      title: How I Got Here
      text: |-
        I was not fast, but I did not stop.

        <table class="timeline">
        <tr><th>Start</th><td>Entered Jeonbuk National University, and studied Computer Science and Engineering after military service.</td></tr>
        <tr><th>Undergraduate</th><td>Started with a 3.5 GPA in my first semester and graduated in the top 10%. Worked as a lifeguard in summer and at a ski resort in winter while studying.</td></tr>
        <tr><th>Building</th><td>Entered hackathons and contests, and built websites and apps as a freelancer.</td></tr>
        <tr><th>Research</th><td>Started medical AI in an undergraduate lab, and now do research at the POSTECH Graduate School of Artificial Intelligence.</td></tr>
        <tr><th>English</th><td>Started studying in January and passed my target score in November.</td></tr>
        </table>

        The longer story is on the [About](about/) page.
    design:
      columns: '1'

  - block: markdown
    id: glance
    content:
      title: At a Glance
      text: |-
        <table class="kv">
        <tr><th>Name</th><td>Gyeongtae Kang (강경태)</td></tr>
        <tr><th>Affiliation</th><td>M.S. student, Graduate School of Artificial Intelligence, POSTECH</td></tr>
        <tr><th>Lab</th><td>MAI Lab (Medical AI Lab), advisor Sang Hyun Park</td></tr>
        <tr><th>Field</th><td>Medical AI. Multimodal research combining vision-language models (VLM) with retrieval-augmented generation (RAG)</td></tr>
        <tr><th>Based in</th><td>Pohang, South Korea</td></tr>
        <tr><th>Languages</th><td>Korean, English (TOEIC 760), Japanese</td></tr>
        <tr><th>MBTI</th><td>ISTJ (INFJ about five years ago)</td></tr>
        <tr><th>Career goal</th><td>An industry AI research and development team</td></tr>
        <tr><th>Long-term goal</th><td>To contribute to medical AI, a so-called “AI doctor,” that helps anyone get good care regardless of cost or where they live</td></tr>
        </table>
    design:
      columns: '1'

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
        - name: Travel Photography
          icon: camera
          icon_pack: fas
          description: "<span style=\"font-size:90%\">I like taking photos when I travel.</span>"
        - name: Understanding Myself
          icon: compass
          icon_pack: fas
          description: "<span style=\"font-size:90%\">I often take personality and career aptitude tests to understand myself better.</span>"

  - block: features
    id: features
    content:
      title: "<span style=\"font-size:75%\">Research Interests</span>"
      text: "Put simply, I check whether what an AI writes after looking at an X-ray is actually right, and work on reducing where it is wrong.<br><br>"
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
        - name: Multimodal Models
          icon: images
          icon_pack: fas
          description: "<span style=\"font-size:90%\">Vision-language models (VLMs) that handle images and language together to support diagnosis.</span>"
        - name: Uncertainty Estimation
          icon: question-circle
          icon_pack: fas
          description: "<span style=\"font-size:90%\">Identifying cases where a model is unsure, so that it does not give a wrong answer with confidence.</span>"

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

  - block: markdown
    id: explore
    content:
      title: More
      text: |-
        <ul class="nav-list">
        <li><a href="about/">About</a><span>From Jeonbuk National University to POSTECH, character, goals</span></li>
        <li><a href="research/">Research</a><span>Multimodal RAG for medical images and language</span></li>
        <li><a href="projects/">Projects</a><span>Freelance development, the lab's GPU monitoring system, tools I built</span></li>
        <li><a href="spec/">Background</a><span>Education, awards, languages</span></li>
        <li><a href="campus-life/awards/">Awards</a><span>Awards from my undergraduate years</span></li>
        <li><a href="campus-life/activities/">Activities</a><span>A year-by-year record from university entrance to now</span></li>
        <li><a href="field/">Project Posts</a><span>Write-ups of research and development projects</span></li>
        <li><a href="life/">Life</a><span>Outside the lab</span></li>
        <li><a href="contact/">Contact</a></li>
        </ul>
    design:
      columns: '1'
---
