# 프로젝트 규칙

## 개요 (선택 B: 정적)
- 이은비 프로덕트 디자인 포트폴리오. 정적 사이트(HTML / CSS / 최소한의 JavaScript), GitHub Pages로 배포한다.
- 프레임워크, 빌드 도구, 외부 라이브러리를 도입하지 않는다. (웹폰트 Geist, Instrument Serif, Noto Serif KR, Pretendard만 사용)
- 홈(index.html)이 기준 페이지다. 다른 페이지를 고칠 때는 홈의 토큰, 레이아웃, 간격을 따른다.

## 파일 구조
- index.html: 홈 (공지 띠 → 내비 → 히어로 → 화면 띠 → 소개 → 프로젝트 → 일하는 방식 → 연락처 → 푸터). 메뉴는 같은 페이지 안 섹션으로 이동
- works.html: 작업물 목록 / walla.html, ride.html: 프로젝트 상세 (문제 → 과정 → 결과 흐름) / about.html: 소개 / contact.html: 연락처
- tokens.css: 디자인 토큰
- base.css: 모든 페이지 공통 스타일 (기본, 공지 띠, 내비, 칩, 카드, 연락처, 푸터) + 하위 페이지 공통 스타일
- nav.js: 하위 페이지 내비의 현재 메뉴 표시
- img/, assets/: 이미지
- design-notes.md: 레퍼런스에서 가져올 것 / 가져오지 않을 것
- brief.md: 프로젝트 내용의 기준
- style.css, reveal.js: 이전 버전에서 쓰던 파일. 지금은 어느 페이지도 쓰지 않는다.

## 공통 영역
- 모든 페이지는 같은 공지 띠, 헤더(로고 + 메뉴 4개), 연락처 섹션, 푸터 구조를 쓴다.
- 현재 페이지 메뉴에는 class="on"과 aria-current="page"를 넣는다. (상세 페이지는 Work)

## 디자인 토큰
- 색상, 간격, 글자 크기, 모서리는 tokens.css의 CSS 변수만 사용한다.
- 새 색상이나 하드코딩 값(#xxxxxx, 숫자 px)을 임의로 만들지 않는다. 필요하면 tokens.css에 변수를 먼저 추가하고 이유를 주석으로 남긴다.
- 라이트/다크는 light-dark()로 한 변수에 함께 정의한다.
- 포인트 색은 --brand 하나. 화면마다 주요 버튼은 하나만 둔다.

## 레퍼런스
- 레퍼런스의 문구, 이미지, 로고, 소스 코드를 가져오지 않는다.
- 레퍼런스는 design-notes.md에 적힌 '구조와 규칙'만 참고한다.

## 타이포
- 한글 본문에는 word-break: keep-all을 적용한다.
- 본문 16px 이상, 줄간격 1.5 이상.
- 영문 로고는 Instrument Serif, 연락처 제목은 Noto Serif KR, 그 외는 Geist + Pretendard.
- 한 단어만 따로 강조(기울임, 색)하지 않는다.

## 접근성
- 의미 있는 태그 사용(header, nav, main, section, footer), 제목 순서 지키기(h1 → h2 → h3).
- 이미지에는 내용을 설명하는 alt를 쓴다. (장식 이미지는 alt="")
- 텍스트 대비 4.5:1 이상.
- :focus-visible 스타일을 없애지 않는다.
- 움직임은 prefers-reduced-motion: reduce일 때 모두 끈다.

## 반응형
- 모바일 우선으로 작성하고 375px에서 가로 스크롤이 없어야 한다.
- 고정 px 폭 대신 max-width와 상대 단위를 사용한다.
- 확인 폭: 375px, 768px, 1280px.

## 작업 방식
- 요청한 범위만 수정하고, 무엇을 바꿨는지 마지막에 요약한다.
- 모르는 값은 추측하지 말고 질문한다.
- 프로젝트 문구는 brief.md에 있는 내용만 쓴다. 결과 수치를 지어내지 않는다.
- 수정 전에 Git 커밋으로 저장 지점을 만든다.
