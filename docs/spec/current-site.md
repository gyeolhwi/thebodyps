---
id: spec-current-site
title: 현재 사이트 구조·thebodyps.co.kr/new 전체 페이지 목록
category: spec
summary: 2026-12-21에 수집한 thebodyps.co.kr/new의 메뉴 트리, 페이지 98개(원본 경로·새 파일·이미지 수·담당 이슈), 병원 정보·외부 채널·공통 요소를 누락 점검표로 정리한다
keywords: [현재 사이트, 기존 사이트, 원본, thebodyps.co.kr, 사이트맵, 메뉴, GNB, 페이지 목록, 누락, 점검표, 그누보드, gnuboard, 게시판, 연락처, 진료시간]
related_files: [demo/js/common.js]
last_updated: "2026-12-21"
---
# 현재 사이트 구조·thebodyps.co.kr/new 전체 페이지 목록

원본: https://thebodyps.co.kr/new/index.php (그누보드 기반 PHP 사이트). 수집일 2026-12-21.
수집본은 `_source/`(git 제외)에, 이미지 392개는 원본 경로 그대로 `demo/assets/`에 있다.

- `_source/index.html`, `_source/pages/{키}.html`: 원본 HTML
- `_source/manifest.json`: 페이지별 원본 URL·콘텐츠 이미지(`assets`)·iframe 목록
- `_source/menu.json`: GNB 파싱 결과(원본 HTML이 쁘띠 메뉴에서 `</li>`가 빠져 있어 아래 트리로 보정)
- `_source/main.png`, `_source/sub.png`: 원본 메인·서브(n22) 화면 캡처

## 원본에서도 깨진 이미지

CSS·HTML이 참조하지만 원본 서버가 404 오류 페이지를 돌려주는 11개는 받지 않았다: `assets/popup/pop_210113.jpg`, `assets/new/error_logo.png`, `assets/new/error_bg.jpg`, `assets/new/images/f23.jpg`, `assets/new/subimg/n62.jpg`, `assets/new/subimg/n49.jpg`, `assets/new/subimg/n21.jpg`, `assets/new/subimg/n43.jpg`, `assets/new/subimg/n45_imgt3.jpg`, `assets/new/img/require.gif`, `assets/bbs/images/sub_title_bg.gif`. 원본 화면에서도 보이지 않으므로 새 사이트에서도 쓰지 않는다.

## 병원 정보 (모든 페이지 푸터·상담 영역)

| 항목 | 값 |
|---|---|
| 병원명 | 더바디 성형외과 의원 (THE BODY PLASTIC SURGERY CLINIC) |
| 대표자 | 장재훈 |
| 사업자등록번호 | 605-24-84271 |
| 주소 | 부산광역시 부산진구 서면로 51 (부전동) 4~7층, 안내데스크 7층 |
| 전화 | 051-818-9300~1 / 中国语·日本语·ENG 051-818-9304 / FAX 051-818-9302 |
| 진료시간 | 평일 09:00~19:00, 토요일 09:00~17:00, 일·공휴일 휴진 |
| 카카오톡 상담 | https://pf.kakao.com/_zVQxol/chat |
| 네이버 예약 | https://m.booking.naver.com/booking/13/bizes/606732 |
| 카페 | https://cafe.naver.com/loveringyou |
| 블로그 | https://blog.naver.com/rose_blanc |
| 해외 사이트 | thebodypsus.com(ENG), thebodyps.com(中文), thebodyps.jp(日本語), thebodypsru.com(RUS) |

## 공통 요소

- 상단 띠 배너 `더바디 EVENT >` (이벤트 게시판 링크), 로고, 전화 아이콘, 전체메뉴(햄버거)
- 우측 퀵메뉴: 카톡상담·네이버 예약·카페·전화상담·TOP, SNS(Youtube·Instagram·Blog·Facebook)
- 하단 고정 상담 신청 폼: 이름·연락처·상담 원하는 부위(가슴성형·지방흡입·체형성형·눈성형·코성형·리프팅·남성성형/여유증·피부/쁘띠·기타)·개인정보처리방침 동의
- 서브 페이지 하단 공통: BEFORE & AFTER 슬라이드(`assets/new/main_bna/a1~a5.jpg`), CONTACT(오시는 길·진료시간)
- 메인 레이어 팝업(겨울 프로모션·진료 안내), 로그인/회원가입 레이어

## 메인 페이지 구성 (`index.html`, 이슈 #1)

메인 비주얼 슬라이드 → 더바디 시그니처(가슴성형·고난도 가슴수술·복부거상·더바디 디팻) → 놓치지 말아야 할 이벤트 → 더바디 Shorts → 더바디 Youtube → BEFORE & AFTER → 끊임없이 연구하는 더바디(활동 소식) → 더바디 SELFIES·리얼후기 → CONTACT.

## 메뉴 트리 (보정본)

```
THEBODY: 더바디소개 n11 · 의료진소개 board_medicalstaff · 병원둘러보기 board_view · 더바디TV board_youtube · 더바디SHORTS board_shorts · 오시는길/진료안내 n14
가슴: 더바디 가슴확대 n20 · 모티바(Motiva) n22 · 멘토(Mentor) n22b · 자가지방이식 n23
고난도 가슴: 가슴재수술 n31 · 처진가슴 유방하수 n32 · 가슴축소 유방하수 n33 · 성소수자가슴성형(MTF n34 · FTM n34b)
체형: 복부성형 n41 · 힙업성형 n42 · 부유방 n44 · 쿨스컬프팅 n45 · LPG엔더몰로지 n46 · 종아리퇴축술 n47 · 유륜/유두성형 n48
지방흡입: 디팻 n52 · 뺌주사 n51 · 지방흡입 n53 · 미니지방흡입 n54 · 얼굴지방흡입 n55 · 지방흡입재수술 n56
남성: 여성형유방증 n61
동안/리프팅: 미니리프팅 n71 · 안면거상 n72 · 이마거상(내시경) n73 · 브이로리프팅 n79 · 실리프팅(엘라스티꿈 V라인 n74 · 엘라스티꿈 목주름 n74b · 민트 n75) · 보형물안면윤곽(귀족수술 n76 · 턱 n76b · 관자놀이 n76c · 이마 n76d) · 인중축소술 n77 · 얼굴지방이식(마프트건 n78 · PRP n78b)
눈: 쌍꺼풀 n81 · 눈매교정 n82 · 눈재수술 n83 · 중년눈성형(상안검 n84 · 하안검 n84b · 눈썹밑절제 n84c) · 눈밑지방재배치(다크써클 n85 · 제거술 n85b · 눈밑애교 n85c) · 트임수술(매직앞트임 n86 · 뒷트임 n86b · 밑트임 n86c)
코: 기능코성형 n91 · 코재수술 n92 · 유형별코성형(매부리 n93 · 들창·짧은 n93b · 화살·긴 n93c · 낮은 n93d · 복코 n93e · 휜코 n93f · 넓은 n93g · 남자코 n93h) · 콧볼축소술 n94 · 미스코 n95
쁘띠: 쥬베룩 n100 · 필러·보톡스(필러 n101b · 자가혈필러 n101c · 보톡스 n101d) · 엑소좀 라임라이트 n102 · 리쥬란힐러 n103 · 135/물광/갸름한주사(n104 · n104b · n104c) · 보조개수술 n106 · 입술성형(입꼬리시술 n107 · 입꼬리수술 n107b · 입술축소술 n107c)
전후사진/후기: 더바디 전/후사진 board_bna · 더바디 리얼후기 board_ps · 더바디 고객만족 board_sa
커뮤니티: 공지사항 board_notice · 이벤트 board_event · 더바디활동 board_media · 고객문의 board_qna · 리얼모델 모집 board_model_write
```

원본 메뉴에서 주석으로 숨긴 페이지(n21·n24·n43·n49·n62·n101·n105·board_thebodyselfi)도 URL로는 열리므로 새 사이트에 만들고 메뉴에는 넣지 않는다. 메인의 SELFIES 영역과 연결한다.

## 전체 페이지 점검표

이슈 #2 THEBODY·게시판, #3 가슴·체형·지방흡입·남성, #4 동안/리프팅·눈, #5 코·쁘띠. "원본 콘텐츠 이미지 수"는 HTML 주석(원본에서 안 보이는 부분)과 공통 요소를 뺀 이미지 참조 수로, 누락 점검의 하한선이다(`_source/manifest.json`의 `assets`).

| 이슈 | 키 | 페이지 | 원본 경로 | 새 파일 | 원본 콘텐츠 이미지 수 | 비고 |
|---|---|---|---|---|---|---|
| #2 | `board_bna` | 더바디 전/후사진 | `/new/bbs/board.php?bo_table=bna` | `demo/board_bna.html` | 0 | 원본 로그인 필요 |
| #2 | `board_event` | 이벤트 | `/new/bbs/board.php?bo_table=event` | `demo/board_event.html` | 0 |  |
| #2 | `board_media` | 더바디활동 | `/new/bbs/board.php?bo_table=media` | `demo/board_media.html` | 20 |  |
| #2 | `board_medicalstaff` | 의료진소개 | `/new/bbs/board.php?bo_table=medicalstaff` | `demo/board_medicalstaff.html` | 0 |  |
| #2 | `board_model_write` | 리얼모델 모집(신청서) | `/new/bbs/write.php?bo_table=model` | `demo/board_model_write.html` | 6 |  |
| #2 | `board_notice` | 공지사항 | `/new/bbs/board.php?bo_table=notice` | `demo/board_notice.html` | 0 |  |
| #2 | `board_ps` | 더바디 리얼후기 | `/new/bbs/board.php?bo_table=ps` | `demo/board_ps.html` | 0 | 원본 로그인 필요 |
| #2 | `board_qna` | 고객문의 | `/new/bbs/board.php?bo_table=qna` | `demo/board_qna.html` | 0 |  |
| #2 | `board_sa` | 더바디 고객만족 | `/new/bbs/board.php?bo_table=sa` | `demo/board_sa.html` | 1 |  |
| #2 | `board_shorts` | 더바디SHORTS | `/new/bbs/board.php?bo_table=shorts` | `demo/board_shorts.html` | 9 |  |
| #2 | `board_thebodyselfi` | 더바디 셀피 | `/new/bbs/board.php?bo_table=thebodyselfi` | `demo/board_thebodyselfi.html` | 26 | 원본 메뉴 숨김 |
| #2 | `board_view` | 병원둘러보기 | `/new/bbs/board.php?bo_table=view` | `demo/board_view.html` | 13 |  |
| #2 | `board_youtube` | 더바디TV | `/new/bbs/board.php?bo_table=youtube` | `demo/board_youtube.html` | 16 |  |
| #2 | `info` | 개인정보취급방침 | `/new/info.php` | `demo/info.html` | 0 |  |
| #2 | `n11` | 더바디소개 | `/new/n11.php` | `demo/n11.html` | 10 |  |
| #2 | `n14` | 오시는길/진료안내 | `/new/n14.php` | `demo/n14.html` | 3 |  |
| #2 | `unpaid` | 비급여 항목 | `/new/unpaid.php?page_code=new` | `demo/unpaid.html` | 0 |  |
| #3 | `n20` | 더바디 가슴확대 | `/new/n20.php` | `demo/n20.html` | 17 |  |
| #3 | `n21` | 더바디가슴성형 | `/new/n21.php` | `demo/n21.html` | 6 | 원본 메뉴 숨김 |
| #3 | `n22` | 모티바(Motiva) 가슴확대 | `/new/n22.php` | `demo/n22.html` | 5 |  |
| #3 | `n22b` | 멘토(Mentor) 가슴확대 | `/new/n22b.php` | `demo/n22b.html` | 2 |  |
| #3 | `n23` | 자가지방이식 | `/new/n23.php` | `demo/n23.html` | 3 |  |
| #3 | `n24` | 벡트라가상성형 | `/new/n24.php` | `demo/n24.html` | 4 | 원본 메뉴 숨김 |
| #3 | `n31` | 가슴재수술 | `/new/n31.php` | `demo/n31.html` | 3 |  |
| #3 | `n32` | 처진가슴 유방하수 | `/new/n32.php` | `demo/n32.html` | 2 |  |
| #3 | `n33` | 가슴축소 유방하수 | `/new/n33.php` | `demo/n33.html` | 2 |  |
| #3 | `n34` | 트랜스젠더 여성(MTF) | `/new/n34.php` | `demo/n34.html` | 2 |  |
| #3 | `n34b` | 트랜스젠더 남성(FTM) | `/new/n34b.php` | `demo/n34b.html` | 2 |  |
| #3 | `n41` | 복부성형 | `/new/n41.php` | `demo/n41.html` | 3 |  |
| #3 | `n42` | 힙업성형 | `/new/n42.php` | `demo/n42.html` | 3 |  |
| #3 | `n43` | 바디필러 | `/new/n43.php` | `demo/n43.html` | 2 | 원본 메뉴 숨김, 원본 준비중 화면 |
| #3 | `n44` | 부유방 | `/new/n44.php` | `demo/n44.html` | 2 |  |
| #3 | `n45` | 쿨스컬프팅 | `/new/n45.php` | `demo/n45.html` | 4 |  |
| #3 | `n46` | LPG엔더몰로지 | `/new/n46.php` | `demo/n46.html` | 2 |  |
| #3 | `n47` | 종아리퇴축술 | `/new/n47.php` | `demo/n47.html` | 3 |  |
| #3 | `n48` | 유륜/유두성형 | `/new/n48.php` | `demo/n48.html` | 2 |  |
| #3 | `n49` | 체형거상(팔,허벅지) | `/new/n49.php` | `demo/n49.html` | 2 | 원본 메뉴 숨김 |
| #3 | `n51` | 뺌주사 | `/new/n51.php` | `demo/n51.html` | 3 |  |
| #3 | `n52` | 디팻 | `/new/n52.php` | `demo/n52.html` | 3 |  |
| #3 | `n53` | 지방흡입 | `/new/n53.php` | `demo/n53.html` | 3 |  |
| #3 | `n54` | 미니지방흡입 | `/new/n54.php` | `demo/n54.html` | 3 |  |
| #3 | `n55` | 얼굴지방흡입 | `/new/n55.php` | `demo/n55.html` | 2 |  |
| #3 | `n56` | 지방흡입재수술 | `/new/n56.php` | `demo/n56.html` | 3 |  |
| #3 | `n61` | 여성형유방증 | `/new/n61.php` | `demo/n61.html` | 2 |  |
| #3 | `n62` | 남성 유륜/유두성형 | `/new/n62.php` | `demo/n62.html` | 2 | 원본 메뉴 숨김 |
| #4 | `n71` | 미니리프팅 | `/new/n71.php` | `demo/n71.html` | 2 |  |
| #4 | `n72` | 안면거상 | `/new/n72.php` | `demo/n72.html` | 2 |  |
| #4 | `n73` | 이마거상(내시경) | `/new/n73.php` | `demo/n73.html` | 2 |  |
| #4 | `n74` | 엘라스티꿈 V라인리프팅 | `/new/n74.php` | `demo/n74.html` | 2 |  |
| #4 | `n74b` | 엘라스티꿈 목주름리프팅 | `/new/n74b.php` | `demo/n74b.html` | 2 |  |
| #4 | `n75` | 민트리프팅 | `/new/n75.php` | `demo/n75.html` | 2 |  |
| #4 | `n76` | 귀족수술 | `/new/n76.php` | `demo/n76.html` | 3 |  |
| #4 | `n76b` | 턱보형물 | `/new/n76b.php` | `demo/n76b.html` | 3 |  |
| #4 | `n76c` | 관자놀이보형물 | `/new/n76c.php` | `demo/n76c.html` | 2 |  |
| #4 | `n76d` | 이마보형물 | `/new/n76d.php` | `demo/n76d.html` | 3 |  |
| #4 | `n77` | 인중축소술 | `/new/n77.php` | `demo/n77.html` | 2 |  |
| #4 | `n78` | 얼굴지방이식(마프트건) | `/new/n78.php` | `demo/n78.html` | 2 |  |
| #4 | `n78b` | 얼굴지방이식(PRP지방이식) | `/new/n78b.php` | `demo/n78b.html` | 2 |  |
| #4 | `n79` | 브이로리프팅 | `/new/n79.php` | `demo/n79.html` | 5 |  |
| #4 | `n81` | 쌍꺼풀 | `/new/n81.php` | `demo/n81.html` | 3 |  |
| #4 | `n82` | 눈매교정 | `/new/n82.php` | `demo/n82.html` | 3 |  |
| #4 | `n83` | 눈재수술 | `/new/n83.php` | `demo/n83.html` | 2 |  |
| #4 | `n84` | 상안검성형술 | `/new/n84.php` | `demo/n84.html` | 3 |  |
| #4 | `n84b` | 하안검성형술 | `/new/n84b.php` | `demo/n84b.html` | 3 |  |
| #4 | `n84c` | 눈썹밑절제술 | `/new/n84c.php` | `demo/n84c.html` | 3 |  |
| #4 | `n85` | 눈밑지방재배치(다크써클) | `/new/n85.php` | `demo/n85.html` | 3 |  |
| #4 | `n85b` | 눈밑지방제거술 | `/new/n85b.php` | `demo/n85b.html` | 3 |  |
| #4 | `n85c` | 눈밑애교(안륜근융비술) | `/new/n85c.php` | `demo/n85c.html` | 3 |  |
| #4 | `n86` | 매직앞트임 | `/new/n86.php` | `demo/n86.html` | 3 |  |
| #4 | `n86b` | 뒷트임 | `/new/n86b.php` | `demo/n86b.html` | 3 |  |
| #4 | `n86c` | 밑트임 | `/new/n86c.php` | `demo/n86c.html` | 3 |  |
| #5 | `n100` | 쥬베룩 | `/new/n100.php` | `demo/n100.html` | 2 |  |
| #5 | `n101` | 필러시술비용 | `/new/n101.php` | `demo/n101.html` | 0 | 원본 메뉴 숨김 |
| #5 | `n101b` | 필러 | `/new/n101b.php` | `demo/n101b.html` | 2 |  |
| #5 | `n101c` | 자가혈필러 | `/new/n101c.php` | `demo/n101c.html` | 1 |  |
| #5 | `n101d` | 보톡스 | `/new/n101d.php` | `demo/n101d.html` | 0 |  |
| #5 | `n102` | 엑소좀 라임라이트 | `/new/n102.php` | `demo/n102.html` | 1 |  |
| #5 | `n103` | 리쥬란힐러 | `/new/n103.php` | `demo/n103.html` | 1 |  |
| #5 | `n104` | 135주사 | `/new/n104.php` | `demo/n104.html` | 2 |  |
| #5 | `n104b` | 물광주사 | `/new/n104b.php` | `demo/n104b.html` | 1 |  |
| #5 | `n104c` | 갸름한주사 | `/new/n104c.php` | `demo/n104c.html` | 1 |  |
| #5 | `n105` | 노메스리프팅 | `/new/n105.php` | `demo/n105.html` | 1 | 원본 메뉴 숨김 |
| #5 | `n106` | 보조개수술 | `/new/n106.php` | `demo/n106.html` | 1 |  |
| #5 | `n107` | 입꼬리시술 | `/new/n107.php` | `demo/n107.html` | 1 |  |
| #5 | `n107b` | 입꼬리수술 | `/new/n107b.php` | `demo/n107b.html` | 1 |  |
| #5 | `n107c` | 입술축소술 | `/new/n107c.php` | `demo/n107c.html` | 1 |  |
| #5 | `n91` | 기능코성형 | `/new/n91.php` | `demo/n91.html` | 2 |  |
| #5 | `n92` | 코재수술 | `/new/n92.php` | `demo/n92.html` | 2 |  |
| #5 | `n93` | 매부리코 | `/new/n93.php` | `demo/n93.html` | 3 |  |
| #5 | `n93b` | 들창코,짧은코 | `/new/n93b.php` | `demo/n93b.html` | 3 |  |
| #5 | `n93c` | 화살코,긴코 | `/new/n93c.php` | `demo/n93c.html` | 3 |  |
| #5 | `n93d` | 낮은코 | `/new/n93d.php` | `demo/n93d.html` | 3 |  |
| #5 | `n93e` | 복코 | `/new/n93e.php` | `demo/n93e.html` | 3 |  |
| #5 | `n93f` | 휜코 | `/new/n93f.php` | `demo/n93f.html` | 3 |  |
| #5 | `n93g` | 넓은코 | `/new/n93g.php` | `demo/n93g.html` | 3 |  |
| #5 | `n93h` | 남자코 | `/new/n93h.php` | `demo/n93h.html` | 3 |  |
| #5 | `n94` | 콧볼축소술 | `/new/n94.php` | `demo/n94.html` | 3 |  |
| #5 | `n95` | 미스코 | `/new/n95.php` | `demo/n95.html` | 3 |  |
