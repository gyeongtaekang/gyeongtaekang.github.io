---
title: 프로젝트와 개발
date: 2026-12-20
type: landing

sections:

  - block: markdown
    content:
      title: 프로젝트와 개발
      text: |-
        연구자이면서 직접 만들어 내는 개발자이기도 합니다. 아이디어가 생기면 생각만 하지 않고 바로 만들어 봅니다.

        ### 프리랜서 개발 (크몽, 15건 이상)

        - 웹: HTML, CSS, JavaScript, PHP 기반 웹사이트 개발
        - 앱: React Native, Android Studio 기반 모바일 앱 수정 작업
        - 대표 작업 1: 실어증 환자를 위한 React Native 앱 (전북대 교수 의뢰)
        - 대표 작업 2: 비상에듀 초등 수학 학습 사이트 프론트엔드
        - 대학원 진학과 연구 집중을 위해 스스로 활동을 마무리했습니다.

        ### MAI Lab GPU 클러스터 모니터링 시스템

        - 연구실 여러 GPU 서버의 사용 현황을 한 화면에서 보는 대시보드를 유지하고 확장합니다.
        - Node.js와 Python으로 만들었고, SSH 터널, NFS 설정, 다중 서버 배포를 직접 관리합니다.
        - 밝은 테마, 어두운 테마, 초록 테마를 나누는 등 화면 디자인까지 직접 챙겼습니다.

        ### 연구실 운영 기여

        - 연구실 웹사이트의 공지와 뉴스 게시, 논문 인용 정리 담당
        - 학과에 제출하는 연구실 연구 성과 홍보자료 취합 담당
        - AI 연구용 컴퓨팅 지원 사업 기술교류회(2026년 12월 18일)에 참석해 내용을 정리하고 연구실에 공유

        ### 직접 만든 도구

        - 토익대동여지도: 토익 고사장 정보를 모으는 설문 프로젝트 (Google Apps Script)
        - 토익 문법 자가 채점 퀴즈와 단어 테스트 웹페이지 (HTML)

        ### 작업 링크

        외주와 개인 프로젝트로 만든 사이트입니다.

        - [심리검사 사이트](https://supermbti.netlify.app/)
        - [영어 학습 사이트 (수정·재개발)](https://abceggs.co.kr/)
        - [쇼핑몰 사이트 (기능 수정·제작)](https://www.shospot.kr/)
        - [쇼핑몰 관리자 페이지](https://temp1234aa.netlify.app/back-end/)
        - [지점 지도·마커·필터 (외주)](https://jkorea0201.cafe24.com/default/AIRIX/franchisee.php)
        - [전북대 중앙동아리 CPU 사이트](https://lively-kataifi-3d76d7.netlify.app)
        - [자기소개 사이트 "경태의 개발연습"](https://gyeongtaekang.netlify.app/)

        ### 기술 스택

        <table class="kv">
        <tr><th>AI 연구</th><td>Python, 딥러닝, VLM, LLM, RAG</td></tr>
        <tr><th>웹</th><td>HTML, CSS, JavaScript, PHP, Node.js</td></tr>
        <tr><th>앱</th><td>React Native, Android Studio</td></tr>
        <tr><th>인프라</th><td>Linux 서버, SSH, NFS, GPU 서버 관리</td></tr>
        <tr><th>기타</th><td>Google Apps Script, LaTeX</td></tr>
        </table>
    design:
      columns: '1'

  - block: features
    content:
      title:
      text: <br><span style="font-size:125%">작업 예시</span><br><span style="font-size:90%">프리랜서로 수행한 웹·앱 개발 작업입니다.</span>

  - block: slider
    content:
      slides:

      - title: <span style="font-size:90%">심리검사 사이트</span>
        content: <span style="font-size:90%">성격 유형 검사를 해 볼 수 있는 웹 사이트를 기획하고 제작했습니다.</span>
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
          text: <span style="font-size:60%">바로가기</span>
          url: https://supermbti.netlify.app/

      - title: <span style="font-size:90%">영어 학습 사이트</span>
        content: <span style="font-size:90%">기존 영어 학습 사이트를 수정하고 재개발했습니다.</span>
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
          text: <span style="font-size:60%">바로가기</span>
          url: https://abceggs.co.kr/

      - title: <span style="font-size:90%">쇼핑몰 사이트</span>
        content: <span style="font-size:90%">쇼핑몰 사이트의 일부 기능을 수정하고 제작했습니다.</span>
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
          text: <span style="font-size:60%">바로가기</span>
          url: https://www.shospot.kr/

      - title: <span style="font-size:90%">쇼핑몰 관리자 페이지</span>
        content: <span style="font-size:90%">쇼핑몰 프론트엔드 중 관리자 페이지를 제작했습니다.</span>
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
          text: <span style="font-size:60%">바로가기</span>
          url: https://temp1234aa.netlify.app/back-end/

      - title: <span style="font-size:90%">React Native 푸시 알림 연동</span>
        content: <span style="font-size:90%">React Native 앱에 Firebase를 연동해 푸시 알림 기능을 구현했습니다.</span>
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
      title: 프로젝트 글
      count: 0
      order: desc
      filters:
        folders:
          - field
    design:
      view: community/custom_card
      columns: '2'
---
