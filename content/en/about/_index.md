---
title: About
date: 2024-03-25
type: landing

sections:

  - block: markdown
    content:
      title: About
      text: |-
        <div class="justify-text">

        I am Gyeongtae Kang, and I study medical AI in the MAI Lab at the POSTECH Graduate School of Artificial Intelligence. I entered Jeonbuk National University (JBNU) in the Department of Clothing and Textiles, but I was drawn to building things that solve problems, so I transferred to Computer Science and Engineering. Through hackathons, contests, and freelance work, I built web and app services from planning to deployment.

        In 2024 I began research in Professor Kyung-Soo Lee's medical AI lab at JBNU. I now work on reducing hallucination in medical AI at POSTECH.

        </div>

  - block: markdown
    content:
      title: From JBNU to POSTECH
      text: |-
        <div class="justify-text">

        - **Clothing and Textiles (2020)**: I entered JBNU in the Department of Clothing and Textiles, enlisted the same year, and completed my service in the 15th Infantry Division of the Republic of Korea Army as a sergeant.
        - **Transfer to Computer Science and Engineering**: After returning, I ranked first in my department, but I wanted to build things that solve problems, so I transferred to Computer Science and Engineering.
        - **Building (2023–2024)**: I won the Grand Prize at the JBNU Idea Hackathon with "Baedal Jogak," an app for splitting delivery fees, along with the Best Pitch Award at the Startup Idea Makethon and an Excellence Award at the SDGs Presentation Contest. I also worked as a freelance web and app developer.
        - **Starting research (2024)**: Moving a step beyond building services, I began medical imaging research in Professor Kyung-Soo Lee's medical AI lab at JBNU.
        - **POSTECH**: To study medical AI in more depth, I entered the POSTECH Graduate School of Artificial Intelligence and joined the MAI Lab, advised by Professor Sang Hyun Park. After a natural language processing course project on hallucination in language models, I now study the reliability of RAG and agents for medical images, using chest X-rays.

        </div>

  - block: markdown
    content:
      title: Research
      text: |-
        <div class="justify-text">

        The question behind my research is when an answer from medical AI can be trusted. Models that write a report from an image produce fluent sentences, but they omit findings and state things the image does not show. The more fluent the text, the harder these errors are to find.

        - **Reliable RAG for medical images**: Adding literature retrieval sometimes raises accuracy and sometimes lowers it. Even when a retrieved passage is relevant to the question, whether it applies to this patient's image has to be checked separately. I study methods that compare the conditions stated in the literature with the image evidence for each candidate finding.
        - **Evidence-based verification of report drafts**: I experiment with agent designs that split a draft into claims and verify each with a second look at the image and with literature evidence, and I design evaluations that score reports finding by finding.
        - **Hallucination in language models**: I tested whether register tokens can relieve attention sinks, where attention piles onto tokens that carry no meaning, and thereby reduce hallucination.

        Patient data is processed only on research servers and only de-identified aggregate results are shared outside. I have completed human subjects research ethics training (CITI Program). I will summarize results from ongoing work here once they are published.

        </div>

  - block: markdown
    content:
      title: Outside the Lab
      text: |-
        <div class="justify-text">

        Research is a long effort, so I try to keep a steady rhythm in daily life. I have recently started taking swimming lessons, and before that I kept running regularly. When I want to clear my head I sing, and I read practical books to broaden my thinking.

        I am a planner and a realist by temperament. I try to judge by evidence rather than by feeling, and I like to break a big goal into small steps and keep at it. I think that is how I managed to move from Clothing and Textiles to Computer Science, and then to medical AI research, one step at a time.

        </div>

  - block: features
    content:
      title:
      text: <br><span style="font-size:125%">Development Experience</span><br><span style="font-size:90%">Web and app work I did as a freelancer.</span>

  - block: slider
    content:
      slides:

      - title: <span style="font-size:90%">Personality Test Site</span>
        content: <span style="font-size:90%">Planned and built a website for taking personality type tests.</span>
        align: center
        background:
          image:
            filename: mbti.png
            filters:
              brightness: 0.4
          position: center
          color: '#000'
        link:
          icon: external-link-alt
          icon_pack: fas
          text: <span style="font-size:60%">Visit</span>
          url: https://supermbti.netlify.app/

      - title: <span style="font-size:90%">English Learning Site</span>
        content: <span style="font-size:90%">Modified and redeveloped an existing English learning site.</span>
        align: center
        background:
          image:
            filename: 영어사이트.png
            filters:
              brightness: 0.4
          position: center
          color: '#000'
        link:
          icon: external-link-alt
          icon_pack: fas
          text: <span style="font-size:60%">Visit</span>
          url: https://abceggs.co.kr/

      - title: <span style="font-size:90%">Shopping Mall Site</span>
        content: <span style="font-size:90%">Modified and built features for a shopping mall site.</span>
        align: center
        background:
          image:
            filename: 쇼핑스팟.png
            filters:
              brightness: 0.4
          position: center
          color: '#000'
        link:
          icon: external-link-alt
          icon_pack: fas
          text: <span style="font-size:60%">Visit</span>
          url: https://www.shospot.kr/

      - title: <span style="font-size:90%">Shopping Mall Admin Page</span>
        content: <span style="font-size:90%">Built the admin page of a shopping mall front end.</span>
        align: center
        background:
          image:
            filename: 관리자.png
            filters:
              brightness: 0.4
          position: center
          color: '#000'
        link:
          icon: external-link-alt
          icon_pack: fas
          text: <span style="font-size:60%">Visit</span>
          url: https://temp1234aa.netlify.app/back-end/

      - title: <span style="font-size:90%">React Native Push Notifications</span>
        content: <span style="font-size:90%">Integrated Firebase into a React Native app to deliver push notifications.</span>
        align: center
        background:
          image:
            filename: 리액트외주.png
            filters:
              brightness: 0.4
          position: center
          color: '#000'

    design:
      slide_height: '350px'
      is_fullscreen: true
      loop: true
      interval: 3000

---
