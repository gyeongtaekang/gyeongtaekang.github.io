---
# Leave the homepage title empty to use the site title
title: 홈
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
        <p class="tagline">재능보다 꾸준함으로, 누구나 좋은 의료를 받는 세상을 향해 가는 의료 AI 연구자.</p>
    design:
      columns: '1'

  - block: slider
    content:
      slides:
        - title: "<span style=\"font-size:70%\">연구</span>"
          content: "<span style=\"font-size:70%\">의료 AI가 틀리는 곳을 찾아 줄이는 연구</span>"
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
            text: "보러 가기 →"
            url: research/
        - title: "<span style=\"font-size:70%\">프로젝트와 외주</span>"
          content: "<span style=\"font-size:70%\">직접 만든 웹과 앱, 외주 작업 링크</span>"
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
            text: "보러 가기 →"
            url: projects/
        - title: "<span style=\"font-size:70%\">수상과 활동</span>"
          content: "<span style=\"font-size:70%\">해커톤과 공모전, 연도별 기록</span>"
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
            text: "보러 가기 →"
            url: campus-life/awards/
        - title: "<span style=\"font-size:70%\">일상과 취미</span>"
          content: "<span style=\"font-size:70%\">수영, 달리기, 노래, 여행 사진</span>"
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
            text: "보러 가기 →"
            url: life/
        - title: "<span style=\"font-size:70%\">대학원까지</span>"
          content: "<span style=\"font-size:70%\">전북대에서 POSTECH까지 온 길</span>"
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
            text: "보러 가기 →"
            url: about/
    design:
      slide_height: '350px'
      is_fullscreen: false
      loop: true
      interval: 3500

  - block: markdown
    id: path-short
    content:
      title: 여기까지 온 길
      text: |-
        빠르지는 않았지만 멈추지는 않았습니다.

        <table class="timeline">
        <tr><th>시작</th><td>전북대학교에 입학했고, 군 복무를 마친 뒤 컴퓨터공학부에서 공부했습니다.</td></tr>
        <tr><th>학부</th><td>1학년 1학기 학점 3.5에서 시작해 상위 10% 성적으로 졸업했습니다. 여름에는 라이프가드로, 겨울에는 스키장에서 일하며 학교를 다녔습니다.</td></tr>
        <tr><th>만들기</th><td>해커톤과 공모전에 나가고, 프리랜서로 웹과 앱을 만들었습니다.</td></tr>
        <tr><th>연구</th><td>학부 연구실에서 의료 AI를 시작해, 지금은 POSTECH 인공지능대학원에서 연구합니다.</td></tr>
        <tr><th>영어</th><td>1월에 공부를 시작해 11월에 목표 점수를 넘겼습니다.</td></tr>
        </table>

        자세한 이야기는 [소개](about/)에 있습니다.
    design:
      columns: '1'

  - block: markdown
    id: glance
    content:
      title: 한눈에 보기
      text: |-
        <table class="kv">
        <tr><th>이름</th><td>강경태</td></tr>
        <tr><th>소속</th><td>POSTECH(포항공과대학교) 인공지능대학원 석사과정</td></tr>
        <tr><th>연구실</th><td>MAI Lab (Medical AI Lab), 지도교수 박상현</td></tr>
        <tr><th>연구 분야</th><td>의료 AI. 비전-언어 모델(VLM)과 검색 증강 생성(RAG)을 결합한 멀티모달 연구</td></tr>
        <tr><th>사는 곳</th><td>포항</td></tr>
        <tr><th>언어</th><td>한국어, 영어(TOEIC 760), 일본어</td></tr>
        <tr><th>MBTI</th><td>ISTJ (5년 전쯤에는 INFJ)</td></tr>
        <tr><th>진로 목표</th><td>기업 AI 연구개발(R&amp;D) 부서</td></tr>
        <tr><th>장기 목표</th><td>누구나 비용과 지역에 상관없이 좋은 의료를 받도록 돕는 의료 AI, 이른바 “AI 의사” 기술에 기여하는 것</td></tr>
        </table>
    design:
      columns: '1'

  - block: features
    id: hobbies
    content:
      title: "<span style=\"font-size:75%\">연구 밖에서</span>"
      text: "연구실 밖에서는 몸을 움직이고, 노래하고, 읽는 시간을 챙깁니다.<br><br>"
      items:
        - name: 수영
          icon: swimmer
          icon_pack: fas
          description: "<span style=\"font-size:90%\">요즘 수영을 배우러 다니고 있습니다. 물속에서는 다른 생각 없이 호흡과 동작에만 집중하게 되는 점이 좋습니다.</span>"
        - name: 달리기
          icon: running
          icon_pack: fas
          description: "<span style=\"font-size:90%\">꾸준히 달리기를 해 왔습니다. 체력이 연구를 오래 버티게 해 준다고 생각합니다.</span>"
        - name: 노래
          icon: microphone
          icon_pack: fas
          description: "<span style=\"font-size:90%\">노래 부르는 것을 좋아합니다. 혼자 코인노래방에 가는 것이 가장 확실한 휴식입니다.</span>"
        - name: 독서
          icon: book
          icon_pack: fas
          description: "<span style=\"font-size:90%\">소설보다는 관심 분야의 지식을 넓혀 주는 실용서를 즐겨 읽습니다.</span>"
        - name: 여행 사진
          icon: camera
          icon_pack: fas
          description: "<span style=\"font-size:90%\">여행지에서 사진 찍는 것을 좋아합니다.</span>"
        - name: 자기 이해
          icon: compass
          icon_pack: fas
          description: "<span style=\"font-size:90%\">성격 검사와 직업 적성 검사를 종종 해 보며 스스로를 이해하려 합니다.</span>"

  - block: features
    id: features
    content:
      title: "<span style=\"font-size:75%\">연구 관심사</span>"
      text: "쉽게 말하면, AI가 X선 사진을 보고 쓴 소견이 정말 맞는지 확인하고 틀린 곳을 줄이는 연구입니다.<br><br>"
      items:
        - name: 의료 AI의 환각 감소
          icon: shield-alt
          icon_pack: fas
          description: "<span style=\"font-size:90%\">영상에 없는 소견을 쓰거나 근거 없이 단정하는 오류를 찾아내고 줄이는 방법을 연구합니다.</span>"
        - name: 의료 영상 RAG의 신뢰성
          icon: book-medical
          icon_pack: fas
          description: "<span style=\"font-size:90%\">검색한 문헌이 현재 환자의 영상에 실제로 적용되는지 확인하는 검색 증강 생성을 다룹니다.</span>"
        - name: 에이전트 기반 검증
          icon: project-diagram
          icon_pack: fas
          description: "<span style=\"font-size:90%\">판독문 초안의 주장을 하나씩 나누어 영상과 문헌으로 검증하는 에이전트 구조를 실험합니다.</span>"
        - name: 평가 방법론
          icon: clipboard-check
          icon_pack: fas
          description: "<span style=\"font-size:90%\">판독문을 소견 단위로 나누어 존재 여부·위치·중증도까지 채점하는 평가를 설계합니다.</span>"
        - name: 멀티모달 모델
          icon: images
          icon_pack: fas
          description: "<span style=\"font-size:90%\">영상과 언어를 함께 다루는 비전-언어 모델(VLM)로 진단을 돕는 방법을 연구합니다.</span>"
        - name: 불확실성 추정
          icon: question-circle
          icon_pack: fas
          description: "<span style=\"font-size:90%\">모델이 확신하지 못하는 경우를 가려내어, 틀린 답을 자신 있게 내놓지 않게 하는 방법에 관심이 있습니다.</span>"

  - block: collection
    content:
      id: section-2
      title: 연구 및 프로젝트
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
      title: 수상 및 소식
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
      title: 더 보기
      text: |-
        <ul class="nav-list">
        <li><a href="about/">소개</a><span>전북대에서 POSTECH까지, 성격과 가치관, 목표</span></li>
        <li><a href="research/">연구</a><span>의료 영상과 언어를 함께 다루는 멀티모달 RAG</span></li>
        <li><a href="projects/">프로젝트와 개발</a><span>프리랜서 개발, 연구실 GPU 모니터링 시스템, 직접 만든 도구</span></li>
        <li><a href="spec/">이력</a><span>학력, 수상과 성적, 어학</span></li>
        <li><a href="campus-life/awards/">수상</a><span>학부 때 받은 상</span></li>
        <li><a href="campus-life/activities/">활동 이력</a><span>입학부터 지금까지 연도별 기록</span></li>
        <li><a href="field/">프로젝트 글</a><span>연구와 개발 프로젝트별 설명</span></li>
        <li><a href="life/">일상과 취미</a><span>연구실 밖의 생활</span></li>
        <li><a href="contact/">연락처</a></li>
        </ul>
    design:
      columns: '1'
---
