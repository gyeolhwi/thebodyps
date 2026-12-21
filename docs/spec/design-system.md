---
id: spec-design-system
title: 디자인 시스템·화이트 모던 색·글꼴·공통 컴포넌트와 서브 페이지 템플릿
category: spec
summary: 로고 보라(#7B1F86)를 대표색으로 한 화이트 모던 색 토큰, Pretendard 글꼴, 헤더·전체메뉴·퀵메뉴·상담폼·푸터 공통 컴포넌트, 시술 페이지와 게시판 페이지의 HTML 템플릿 규칙을 정한다
keywords: [디자인 시스템, 디자인, 화이트 모던, 대표색, 브랜드 색상, 보라, purple, 색 토큰, CSS 변수, Pretendard, 글꼴, 헤더, GNB, 전체메뉴, 퀵메뉴, 상담폼, 푸터, 템플릿, 서브 페이지, style.css, common.js, data-page]
related_files: [demo/css/style.css, demo/js/common.js, demo/n22.html, demo/index.html]
last_updated: "2026-12-21"
---
# 디자인 시스템·화이트 모던 색·글꼴·공통 컴포넌트와 서브 페이지 템플릿

방향: 흰 바탕과 넓은 여백, 얇은 선, 큰 제목 중심의 **화이트 모던**. 원본의 대표색(로고 보라, 띠 배너 연보라, 본문 이미지의 주황 강조)은 포인트로만 쓴다.

## 색 토큰 (`demo/css/style.css` `:root`)

| 변수 | 값 | 근거·용도 |
|---|---|---|
| `--brand` | `#7B1F86` | 로고 `B` 보라. 버튼·활성 메뉴·제목 포인트 |
| `--brand-soft` | `#B96BB8` | 원본 상단 띠 배너·GNB 강조색. 띠 배너·배지 |
| `--brand-tint` | `#F6EEF7` | 보라를 옅게 깐 배경(섹션 구분·호버) |
| `--accent` | `#FF8724` | 원본 본문 이미지·CSS의 주황 강조(`#ff8724`·`#ff953e`). 이벤트·강조 텍스트만 |
| `--ink` | `#161616` | 본문 글자 (원본 `#161616`) |
| `--muted` | `#747474` | 보조 글자 (원본 `#747474`) |
| `--line` | `#E9E9EC` | 구분선 |
| `--bg` / `--bg-soft` | `#FFFFFF` / `#F7F7F8` | 바탕 / 회색 섹션 |

원본 콘텐츠 이미지는 자체 색을 가지므로 바꾸지 않는다. 이미지 주변 UI만 위 토큰을 쓴다.

## 글꼴·크기

- 글꼴: Pretendard Variable(CDN `cdn.jsdelivr.net/gh/orioncactus/pretendard`), 대체 `system-ui`.
- 제목: `clamp()`로 반응형. 섹션 제목 32~44px·굵기 700, 영문 보조 라벨은 12px·자간 0.2em·대문자·`--brand-soft`.
- 본문 16px, 줄간격 1.7.

## 레이아웃

- 최대 폭 `--max: 1200px`, 콘텐츠 이미지 영역은 원본 폭(1000~1200px)을 넘지 않게 `max-width: 1000px` 가운데 정렬.
- 반응형 기준점 하나: `768px`. 그 아래는 모바일 배치(전체메뉴 패널, 하단 고정 버튼 바).

## 공통 컴포넌트 (`demo/js/common.js`가 주입)

모든 페이지는 `<body data-page="키">`와 빈 `<div id="site-header"></div>`·`<div id="site-footer"></div>`만 두고, `common.js`가 메뉴 데이터 `MENU` 하나로 아래를 그린다. 메뉴를 고칠 때는 `MENU`만 바꾼다.

1. **띠 배너**: `더바디 EVENT >` → `board_event.html`
2. **헤더**: 로고(`assets/new/images/new_logo.png`), 데스크톱 GNB(대메뉴 + 호버 메가메뉴), 전화 버튼, 전체메뉴 버튼
3. **전체메뉴 패널**: 대·중·소 메뉴 전체, 해외 사이트 링크
4. **퀵메뉴**(우측 고정): 카톡상담·네이버 예약·카페·전화·TOP
5. **상담 신청 영역**: 이름·연락처·부위·개인정보 동의 → 정적 시안이라 전송하지 않고 안내 메시지(`shortcut: 실제 접수 API 없음, 운영 이관 시 원본 폼 액션 연결`)
6. **푸터**: 병원 정보·SNS·개인정보취급방침·비급여 항목 링크
7. **서브 페이지 머리**: `data-page`로 현재 메뉴 위치를 찾아 대메뉴명·페이지명·브레드크럼·같은 그룹 탭(LNB)을 그린다

## 시술 페이지 템플릿 (n20~n107)

```html
<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
  <title>{페이지명} | 더바디성형외과</title>
  <meta name="description" content="{원본 description}">
  <link rel="stylesheet" href="css/style.css">
</head>
<body data-page="n22">
  <div id="site-header"></div>
  <main class="sub">
    <!-- common.js가 .sub-hero(제목·브레드크럼·LNB)를 여기 맨 앞에 넣는다 -->
    <h1 class="sr-only">{원본 sr-only h1}</h1>
    <section class="content">
      <!-- 원본 콘텐츠를 순서대로. 이미지 글자는 alt에 원문 그대로 -->
      <picture>
        <source media="(max-width:768px)" srcset="assets/new/subimg/n22_img_m.jpg">
        <img src="assets/new/subimg/n22_img.jpg" alt="..." loading="lazy">
      </picture>
      <div class="video"><iframe src="https://player.vimeo.com/video/..." title="..." allowfullscreen loading="lazy"></iframe></div>
    </section>
  </main>
  <div id="site-footer"></div>
  <script src="js/common.js"></script>
</body>
</html>
```

규칙:

- **원본 콘텐츠 이미지·영상·텍스트를 하나도 빼지 않는다.** 순서도 원본을 따른다. PC·모바일 이미지가 따로 있으면 `<picture>`로 묶는다. `_off`/`_on` 같은 상태 이미지는 원본이 실제로 보여 주는 쪽을 쓰고 나머지는 원본의 탭·토글 동작을 재현할 때만 쓴다.
- 원본이 HTML 텍스트로 쓴 내용(제목·설명·표·FAQ)은 이미지로 바꾸지 말고 새 스타일의 HTML로 옮긴다(`.lead`, `.card-grid`, `.faq` 클래스 사용).
- 경로는 모두 상대경로(`assets/...`, `n22.html`). 원본 링크 `/new/n22.php` → `n22.html`, `/new/bbs/board.php?bo_table=x` → `board_x.html`.
- 원본에 없는 문구·수치·효과를 만들어 넣지 않는다(의료광고 문구는 원본 그대로).

## 게시판 페이지 템플릿 (board_*.html)

- 원본 1페이지 목록을 정적으로 옮긴다: 썸네일(`assets/new/data/file/...`)·제목·날짜, 상세는 원본 글 URL로 새 창 연결.
- 카드형(`.board-grid`: 이벤트·활동·셀피·영상)과 목록형(`.board-list`: 공지·고객문의·고객만족) 두 가지만 쓴다.
- 로그인이 필요한 원본 게시판(전/후사진 `bna`, 리얼후기 `ps`)은 "회원 전용" 안내와 원본 로그인 링크를 보여 준다.
