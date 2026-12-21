---
id: guide-work-plan
title: 작업 계획·이슈 5개와 herdr 병렬 세션 진행 방법
category: guide
summary: 리뉴얼을 카테고리별 GitHub 이슈 5개(#1 공통·메인, #2 THEBODY·게시판, #3 가슴·체형, #4 리프팅·눈, #5 코·쁘띠)로 나누고, main 세션과 herdr 병렬 세션이 git worktree 브랜치에서 작업·검사·통합하는 순서와 완료 기준을 정한다
keywords: [작업 계획, 이슈, issue, herdr, 병렬, 세션, worktree, 워크트리, 브랜치, 통합, merge, 누락 점검, 완료 기준, check_pages.py, 질문]
related_files: [scripts/check_pages.py, demo/js/common.js]
last_updated: "2026-12-21"
---
# 작업 계획·이슈 5개와 herdr 병렬 세션 진행 방법

목표: 원본 사이트 98개 페이지와 메인을 하나도 빠짐없이 화이트 모던 정적 시안(HTML·CSS·JS)으로 옮겨 https://thebodyps.hwiii.com 에 올린다.

## 순서

1. **문서 먼저** (main): 원본 구조 [현재 사이트 구조](../spec/current-site.md), 규칙 [디자인 시스템](../spec/design-system.md), 이 계획, [배포](../ops/deploy.md).
2. **공통·메인 #1** (main): `demo/css/style.css`, `demo/js/common.js`(메뉴 `MENU`·헤더·푸터·퀵메뉴·상담폼), `demo/index.html`, 샘플 시술 페이지 `demo/n22.html`, 검사 도구 `scripts/check_pages.py`. main 브랜치에 커밋해 병렬 세션의 기준으로 삼는다.
3. **병렬 #2~#5** (herdr 세션 4개): 각자 `git worktree`(`../thebodyps-wt/issue-N`, 브랜치 `issue-N-주제`)에서 담당 페이지만 만든다. 공통 파일(`style.css`·`common.js`)은 고치지 않고, 필요한 공통 변경은 main 세션에 요청한다. 페이지 전용 스타일은 페이지의 `<style>`에 둔다.
4. **통합** (main): 브랜치를 차례로 main에 merge → `scripts/check_pages.py` 전체 통과 → 화면 캡처 확인.
5. **배포** (main): GitHub `gyeolhwi/thebodyps` 푸시 → 서버 `git pull`.

## 이슈 구분

| 이슈 | 범위 | 페이지 |
|---|---|---|
| #1 | 공통 레이아웃·디자인 시스템·메인 | index, n22(샘플), 공통 CSS·JS |
| #2 | THEBODY·전후사진/후기·커뮤니티·약관 | n11, n14, board_* 13개, board_model_write, info, unpaid |
| #3 | 가슴·고난도 가슴·체형·지방흡입·남성 | n20~n62 (숨김 n21·n24·n43·n49·n62 포함) |
| #4 | 동안/리프팅·눈 | n71~n86c |
| #5 | 코·쁘띠 | n91~n107c (숨김 n101·n105 포함) |

전체 페이지와 담당은 [현재 사이트 구조의 점검표](../spec/current-site.md#전체-페이지-점검표)가 정본이다.

## 세션 규칙

- 원본은 `_source/pages/{키}.html`을 직접 읽는다. 원본 HTML의 콘텐츠 영역(`.sub_title` 아래부터 BEFORE & AFTER·CONTACT 전까지, 게시판은 목록 영역)에 있는 이미지·영상·텍스트를 모두 옮긴다.
- 수집 안 된 이미지(CSS 배경 등)가 있으면 `https://thebodyps.co.kr` 원본 경로에서 받아 `demo/assets/` 같은 경로에 둔다.
- 질문은 직접 사용자에게 묻지 않고 main 세션에 보낸다. 답을 기다리는 동안 다른 페이지를 진행한다.
- 커밋은 `git-commit` 형식(`CONTENT(scope): ... - YYYY-MM-DD`, 본문 `Refs: #N`). 푸시·merge는 main 세션만 한다.

## 완료 기준 (페이지마다)

1. `python3 scripts/check_pages.py <키...>` 통과: 파일 존재, `data-page` 일치, 원본 `assets` 목록의 이미지가 모두 HTML에 있고 실제 파일이 있음, 원본 iframe이 모두 있음, 상대 링크가 존재하는 파일을 가리킴.
2. 데스크톱 1440px·모바일 390px 캡처를 직접 보고 깨짐 없음.
3. 이미지 `alt`는 원본 문구 유지, 원본에 없는 문구 추가 없음.
