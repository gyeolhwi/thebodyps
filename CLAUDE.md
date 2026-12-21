# thebodyps

더바디성형외과(thebodyps.co.kr/new) UI/UX 리뉴얼 정적 시안. `demo/`가 배포되는 사이트다.

## 문서 규칙

- 질문을 받으면 `INDEX.md`부터 읽고, 맞는 문서만 연다.
- `docs/` 문서를 추가·수정·이동하면 같은 커밋에서 `INDEX.md`도 갱신한다.
- 문서는 `docs/guide`(사용·온보딩), `docs/spec`(기능·구조 명세), `docs/ops`(배포·운영)에 두고 YAML 머리말 7필드(id·title·category·summary·keywords·related_files·last_updated)를 붙인다.
- INDEX 갱신: `uv run ~/.claude/skills/docs-tidy/scripts/docs_index.py build --root .`

## 작업 규칙

- 원본 수집본은 `_source/`(git 제외). 원본 콘텐츠(이미지·영상·문구)는 빼거나 지어내지 않는다.
- 페이지를 만들거나 고치면 `python3 scripts/check_pages.py <키>`를 통과시킨다.
- 메뉴는 `demo/js/common.js`의 `MENU`, 색·공통 스타일은 `demo/css/style.css` `:root`만 고친다.
