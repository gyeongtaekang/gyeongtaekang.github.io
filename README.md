# 강경태 개인 사이트

https://gyeongtaekang.github.io/

[![Screenshot](./preview.png)](https://gyeongtaekang.github.io/)

빌드 도구 없이 HTML, CSS, JS 파일만으로 이루어진 정적 사이트입니다. 저장소에 있는 파일이 그대로 배포됩니다.
원래 Hugo(Hugo Blox, blox-bootstrap v5 테마)로 만들던 사이트이고, 마지막 Hugo 버전은 커밋 `3cc2301`에 남아 있습니다.

## 폴더 구성

| 경로 | 내용 |
| --- | --- |
| `index.html` | 홈 (한국어) |
| `about/`, `research/`, `projects/`, `spec/`, `life/`, `contact/` | 소개, 연구, 프로젝트와 개발, 이력, 일상과 취미, 연락처 |
| `field/` | 프로젝트 글 |
| `campus-life/awards/`, `campus-life/activities/` | 수상, 활동 이력 |
| `post/`, `notification/`, `event/` | 수상 소식, 발표·공모전 기록 |
| `author/` | 프로필 페이지 |
| `en/` | 영어 페이지 (한국어와 같은 구성) |
| `css/custom.css` | 디자인 (색, 카드, 애니메이션). 맨 위 변수만 바꿔도 색이 전체에 반영됨 |
| `js/custom.js` | 움직임 효과 (첫 화면 신경망·불꽃 배경, 스크롤 효과, 궤도, 커서 빛) |
| `css/wowchemy.css` | 원래 테마 스타일 |
| `css/vendor-bundle.min.css`, `js/` | 부트스트랩, 아이콘 등 라이브러리 |
| `ko/js/wowchemy.min.js`, `en/js/wowchemy.min.js` | 언어별 사이트 스크립트 (검색, 다크 모드 등) |
| `media/` | 사진, 로고 |
| `index.json`, `en/index.json` | 검색에 쓰는 목록 |
| `원본자료/` | 사이트에서 쓰지 않는 원본 이미지와 상장 파일 (배포하지 않음) |

## 고치는 법

1. 바꾸려는 페이지의 `index.html`을 직접 고칩니다. 한국어와 영어 페이지가 따로 있으니 둘 다 고칩니다.
2. 메뉴는 모든 페이지에 들어 있습니다. 메뉴를 바꾸면 모든 `index.html`에서 같이 바꿔야 합니다.
3. 새 사진은 `media/`에 넣고, 그 페이지 위치 기준 상대 경로로 씁니다. 예: 홈에서는 `media/파일이름`, `about/` 페이지에서는 `../media/파일이름`.

## 로컬에서 보기

```bash
python3 -m http.server 8000
```

브라우저에서 http://localhost:8000/ 을 엽니다. `index.html`을 더블클릭하거나 VS Code Live Server로 열어도 사진과 스타일이 그대로 보입니다(모든 주소가 상대 경로). 다만 검색 기능은 서버로 띄웠을 때만 동작합니다.

## 배포

`main`에 푸시하면 GitHub Actions(`.github/workflows/publish.yaml`)가 빌드 없이 파일을 그대로 GitHub Pages에 올립니다.
`원본자료/`, `README.md`처럼 사이트가 아닌 파일은 배포에서 뺍니다.
