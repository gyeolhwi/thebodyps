# thebodyps

> 부산 서면 더바디성형외과 홈페이지(thebodyps.co.kr/new)를 화이트 모던 스타일로 다시 만든 정적 리뉴얼 시안

## 현재 상태

시안 제작 단계. 원본 98개 페이지와 메인을 HTML·CSS·JS로 옮기는 중이며 https://thebodyps.hwiii.com 에 배포한다(검색 노출 차단).

## 주요 기능

- **원본 콘텐츠 보존**: 원본 시술 페이지의 이미지·영상·문구를 순서 그대로 옮기고 이미지 글자는 `alt`로 유지
- **화이트 모던 디자인**: 로고 보라(#7B1F86)를 포인트로 한 흰 바탕·넓은 여백 레이아웃
- **메뉴 데이터 하나로 공통 화면 구성**: 헤더·메가메뉴·전체메뉴·서브 머리·LNB·푸터를 `MENU` 하나로 생성
- **빠른 상담 동선**: 우측 퀵메뉴(카톡·네이버 예약·카페·전화), 모바일 하단 상담 바, 상담 신청 폼
- **누락 검사**: 원본 이미지·영상·링크가 새 페이지에 모두 있는지 검사하는 스크립트

## 핵심 개념

| 용어 | 의미 |
|---|---|
| 키 | 원본 파일명 기반 페이지 식별자. `/new/n22.php` → `n22`, 게시판 `bo_table=event` → `board_event` |
| `data-page` | 각 페이지 `<body>`의 키. `common.js`가 이것으로 현재 메뉴·브레드크럼·LNB를 찾음 |
| manifest | `_source/manifest.json`. 원본 페이지별 콘텐츠 이미지·iframe 목록, 누락 검사의 기준 |
| 숨김 페이지 | 원본 메뉴에서 주석 처리됐지만 URL로 열리는 페이지(n21·n24 등). 만들되 메뉴에는 넣지 않음 |

## 동작 방식

```mermaid
flowchart LR
  A[원본 thebodyps.co.kr/new] -->|수집| B[_source/ HTML·manifest]
  A -->|이미지 원본 경로 그대로| C[demo/assets/]
  B --> D[demo/키.html]
  E[demo/js/common.js MENU] -->|헤더·LNB·푸터 주입| D
  D --> F[scripts/check_pages.py 누락 검사]
  D --> G[nginx 컨테이너 → thebodyps.hwiii.com]
```

## 프로젝트 구조

```
thebodyps/
├── demo/                 # 배포되는 정적 사이트
│   ├── index.html        # 메인
│   ├── n*.html, board_*.html  # 시술·게시판 페이지 (원본 키 이름)
│   ├── css/style.css     # 디자인 토큰·공통 스타일
│   ├── js/common.js      # 메뉴 데이터·공통 화면
│   └── assets/           # 원본 이미지 (원본 경로 유지)
├── scripts/check_pages.py  # 누락 검사
├── docs/                 # guide·spec·ops 문서
├── compose.yml           # 서버 nginx 컨테이너
└── _source/              # 원본 수집본 (git 제외)
```

## 시작하기

```sh
python3 scripts/check_pages.py        # 전체 페이지 누락 검사
cd demo && python3 -m http.server 8765  # http://localhost:8765 미리보기
```

## 문서 안내

- [현재 사이트 구조](docs/spec/current-site.md): 원본 메뉴·전체 페이지 98개 점검표·병원 정보
- [디자인 시스템](docs/spec/design-system.md): 색·글꼴·공통 컴포넌트·페이지 템플릿
- [작업 계획](docs/guide/work-plan.md): 이슈 5개와 병렬 세션 진행·완료 기준
- [배포](docs/ops/deploy.md): aws-ubuntu-1 서버 배포·업데이트
- 전체 목록: [INDEX.md](INDEX.md)
