---
# Leave the homepage title empty to use the site title
title: 메인페이지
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
      title: About me
      text: |-
        <span class="justified-text" style="color: gray;text-align: justify;">
          POSTECH 인공지능대학원 MAI Lab에서 의료 인공지능을 연구하고 있습니다. 의료 AI는 그럴듯하게 틀립니다. 영상을 보고 쓴 판독문에 없는 소견이 들어가고, 근거를 찾아 주려고 붙인 검색이 오히려 정확도를 떨어뜨리기도 합니다. 저는 이런 오류를 정확히 측정하고, 영상과 문헌 근거를 다시 확인해 줄이는 방법을 연구합니다. 전북대학교 의류학과에서 컴퓨터공학부로 전과했고, 해커톤과 외주 개발로 서비스를 만들어 본 뒤 의료 인공지능 연구로 방향을 정해 POSTECH에 진학했습니다.
        </span>

  - block: features
    id: features
    content:
      title: "<span style=\"font-size:75%\">연구 관심사</span>"
      text: "<br>"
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
