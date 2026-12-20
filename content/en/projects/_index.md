---
title: Projects
date: 2026-12-20
type: landing

sections:

  - block: markdown
    content:
      title: Projects and Development
      text: |-
        I am a researcher who also builds things. When I have an idea, I do not just think about it; I make it.

        ### Freelance Development (Kmong, 15+ projects)

        - Web: websites built with HTML, CSS, JavaScript and PHP
        - Apps: changes to mobile apps built with React Native and Android Studio
        - Selected work 1: a React Native app for people with aphasia (commissioned by a Jeonbuk National University professor)
        - Selected work 2: front end of an elementary math learning site for Visang Education
        - Wrapped up this work myself to go to graduate school and focus on research.

        ### MAI Lab GPU Cluster Monitoring System

        - Maintain and extend a dashboard that shows usage of the lab's GPU servers on one screen.
        - Built with Node.js and Python. I manage the SSH tunnels, NFS setup and multi-server deployment.
        - Designed the interface too, including separate light, dark and green themes.

        ### Lab Operations

        - Post notices and news on the lab website and keep paper citations up to date
        - Collect the lab's research highlights for the department
        - Attended a technical exchange meeting for an AI research computing support program (December 18, 2026), summarized it and shared it with the lab

        ### Tools I Built

        - TOEIC Test Center Map: a survey project collecting information about TOEIC test centers (Google Apps Script)
        - Self-grading TOEIC grammar quiz and vocabulary test pages (HTML)

        ### Work Links

        Sites I built as freelance and personal projects.

        - [Personality test site](https://supermbti.netlify.app/)
        - [English learning site (modified and redeveloped)](https://abceggs.co.kr/)
        - [Shopping mall site (feature work)](https://www.shospot.kr/)
        - [Shopping mall admin page](https://temp1234aa.netlify.app/back-end/)
        - [Store map with markers and filters (freelance)](https://jkorea0201.cafe24.com/default/AIRIX/franchisee.php)
        - [JBNU CPU club website](https://lively-kataifi-3d76d7.netlify.app)
        - [Personal site "Gyeongtae's Development Practice"](https://gyeongtaekang.netlify.app/)

        ### Tech Stack

        <table class="kv">
        <tr><th>AI research</th><td>Python, deep learning, VLM, LLM, RAG</td></tr>
        <tr><th>Web</th><td>HTML, CSS, JavaScript, PHP, Node.js</td></tr>
        <tr><th>Apps</th><td>React Native, Android Studio</td></tr>
        <tr><th>Infrastructure</th><td>Linux servers, SSH, NFS, GPU server management</td></tr>
        <tr><th>Other</th><td>Google Apps Script, LaTeX</td></tr>
        </table>
    design:
      columns: '1'

  - block: features
    content:
      title:
      text: <br><span style="font-size:125%">Work Samples</span><br><span style="font-size:90%">Web and app work I did as a freelancer.</span>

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

  - block: collection
    content:
      title: Project Posts
      count: 0
      order: desc
      filters:
        folders:
          - field
    design:
      view: community/custom_card
      columns: '2'
---
