/* 더바디성형외과 리뉴얼 시안 공통 스크립트: 메뉴 데이터 하나로 헤더·전체메뉴·서브 머리·퀵메뉴·상담폼·푸터를 그린다. */
const SITE = {
  tel: '051-818-9300',
  telEn: '051-818-9304',
  fax: '051-818-9302',
  kakao: 'https://pf.kakao.com/_zVQxol/chat',
  booking: 'https://m.booking.naver.com/booking/13/bizes/606732?theme=place&service-target=map-pc&area=plt',
  cafe: 'https://cafe.naver.com/loveringyou',
  blog: 'https://blog.naver.com/rose_blanc',
  youtube: 'https://www.youtube.com/channel/UCRmVEjNQcmNbiU6v2nMjLNA',
  instagram: 'https://www.instagram.com/bsthebody/',
  facebook: 'https://www.facebook.com/bsthebody/',
  global: [
    ['ENG', 'http://thebodypsus.com'], ['中文', 'http://thebodyps.com'],
    ['日本語', 'http://thebodyps.jp'], ['RUS', 'http://thebodypsru.com'],
  ],
};

// [라벨, 파일, 하위]  원본 GNB(2026-12-21) 기준. 메뉴 변경은 여기만 고친다.
const MENU = [
  ['THEBODY', 'n11.html', [
    ['더바디소개', 'n11.html'], ['의료진소개', 'board_medicalstaff.html'], ['병원둘러보기', 'board_view.html'],
    ['더바디TV', 'board_youtube.html'], ['더바디SHORTS', 'board_shorts.html'], ['오시는길/진료안내', 'n14.html'],
  ]],
  ['가슴', 'n20.html', [
    ['더바디 가슴확대', 'n20.html'], ['모티바(Motiva)', 'n22.html'], ['멘토(Mentor)', 'n22b.html'], ['자가지방이식', 'n23.html'],
  ]],
  ['고난도 가슴', 'n31.html', [
    ['가슴재수술', 'n31.html'], ['처진가슴 유방하수', 'n32.html'], ['가슴축소 유방하수', 'n33.html'],
    ['성소수자가슴성형', 'n34.html', [['트랜스젠더 여성(MTF)', 'n34.html'], ['트랜스젠더 남성(FTM)', 'n34b.html']]],
  ]],
  ['체형', 'n41.html', [
    ['복부성형', 'n41.html'], ['힙업성형', 'n42.html'], ['부유방', 'n44.html'], ['쿨스컬프팅', 'n45.html'],
    ['LPG엔더몰로지', 'n46.html'], ['종아리퇴축술', 'n47.html'], ['유륜/유두성형', 'n48.html'],
  ]],
  ['지방흡입', 'n52.html', [
    ['디팻', 'n52.html'], ['뺌주사', 'n51.html'], ['지방흡입', 'n53.html'], ['미니지방흡입', 'n54.html'],
    ['얼굴지방흡입', 'n55.html'], ['지방흡입재수술', 'n56.html'],
  ]],
  ['남성', 'n61.html', [['여성형유방증', 'n61.html']]],
  ['동안/리프팅', 'n71.html', [
    ['미니리프팅', 'n71.html'], ['안면거상', 'n72.html'], ['이마거상(내시경)', 'n73.html'], ['브이로리프팅', 'n79.html'],
    ['실리프팅', 'n74.html', [['엘라스티꿈 V라인리프팅', 'n74.html'], ['엘라스티꿈 목주름리프팅', 'n74b.html'], ['민트리프팅', 'n75.html']]],
    ['보형물안면윤곽', 'n76.html', [['귀족수술', 'n76.html'], ['턱보형물', 'n76b.html'], ['관자놀이보형물', 'n76c.html'], ['이마보형물', 'n76d.html']]],
    ['인중축소술', 'n77.html'],
    ['얼굴지방이식', 'n78.html', [['얼굴지방이식(마프트건)', 'n78.html'], ['얼굴지방이식(PRP지방이식)', 'n78b.html']]],
  ]],
  ['눈', 'n81.html', [
    ['쌍꺼풀', 'n81.html'], ['눈매교정', 'n82.html'], ['눈재수술', 'n83.html'],
    ['중년눈성형', 'n84.html', [['상안검성형술', 'n84.html'], ['하안검성형술', 'n84b.html'], ['눈썹밑절제술', 'n84c.html']]],
    ['눈밑지방재배치', 'n85.html', [['눈밑지방재배치(다크써클)', 'n85.html'], ['눈밑지방제거술', 'n85b.html'], ['눈밑애교(안륜근융비술)', 'n85c.html']]],
    ['트임수술', 'n86.html', [['매직앞트임', 'n86.html'], ['뒷트임', 'n86b.html'], ['밑트임', 'n86c.html']]],
  ]],
  ['코', 'n91.html', [
    ['기능코성형', 'n91.html'], ['코재수술', 'n92.html'],
    ['유형별코성형', 'n93.html', [['매부리코', 'n93.html'], ['들창코,짧은코', 'n93b.html'], ['화살코,긴코', 'n93c.html'], ['낮은코', 'n93d.html'],
      ['복코', 'n93e.html'], ['휜코', 'n93f.html'], ['넓은코', 'n93g.html'], ['남자코', 'n93h.html']]],
    ['콧볼축소술', 'n94.html'], ['미스코', 'n95.html'],
  ]],
  ['쁘띠', 'n100.html', [
    ['쥬베룩', 'n100.html'],
    ['필러,보톡스', 'n101b.html', [['필러', 'n101b.html'], ['자가혈필러', 'n101c.html'], ['보톡스', 'n101d.html']]],
    ['엑소좀 라임라이트', 'n102.html'], ['리쥬란힐러', 'n103.html'],
    ['135/물광/갸름한주사', 'n104.html', [['135주사', 'n104.html'], ['물광주사', 'n104b.html'], ['갸름한주사', 'n104c.html']]],
    ['보조개수술', 'n106.html'],
    ['입술성형', 'n107.html', [['입꼬리시술', 'n107.html'], ['입꼬리수술', 'n107b.html'], ['입술축소술', 'n107c.html']]],
  ]],
  ['전후사진/후기', 'board_bna.html', [
    ['더바디 전/후사진', 'board_bna.html'], ['더바디 리얼후기', 'board_ps.html'], ['더바디 고객만족', 'board_sa.html'],
  ]],
  ['커뮤니티', 'board_notice.html', [
    ['공지사항', 'board_notice.html'], ['이벤트', 'board_event.html'], ['더바디활동', 'board_media.html'],
    ['고객문의', 'board_qna.html'], ['리얼모델 모집', 'board_model_write.html'],
  ]],
];

// 원본에서 메뉴에 없지만 열리는 페이지: 서브 머리에 쓸 소속과 이름
const HIDDEN = {
  n21: ['가슴', '더바디가슴성형'], n24: ['가슴', '벡트라가상성형'], n43: ['체형', '바디필러'],
  n49: ['체형', '체형거상(팔,허벅지)'], n62: ['남성', '남성 유륜/유두성형'], n101: ['쁘띠', '필러시술비용'],
  n105: ['쁘띠', '노메스리프팅'], board_thebodyselfi: ['전후사진/후기', '더바디 셀피'],
  info: ['THEBODY', '개인정보취급방침'], unpaid: ['THEBODY', '비급여 항목'],
};

const PARTS = ['가슴성형', '지방흡입', '체형성형', '눈성형', '코성형', '리프팅', '남성성형/여유증', '피부/쁘띠', '기타'];

const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const page = document.body.dataset.page || '';
const file = page ? page + '.html' : 'index.html';

// 현재 페이지의 [대메뉴, 중메뉴, 소메뉴] 경로를 찾는다 (같은 파일이 여러 번 나오면 가장 깊은 첫 항목)
function findTrail() {
  let best = null;
  const walk = (items, trail) => items.forEach(it => {
    const t = [...trail, it];
    if (it[1] === file && (!best || t.length > best.length)) best = t;
    if (it[2]) walk(it[2], t);
  });
  walk(MENU, []);
  return best;
}

function subList(items, depth) {
  return '<ul>' + items.map(([l, h, c]) =>
    `<li${h === file ? ' class="is-current"' : ''}><a href="${h}">${esc(l)}</a>${c && depth < 3 ? subList(c, depth + 1) : ''}</li>`).join('') + '</ul>';
}

function header() {
  const trail = findTrail();
  const top = trail ? trail[0][0] : (HIDDEN[page] || [])[0];
  return `
  <a class="skip" href="#main">본문 바로가기</a>
  <div class="topbar"><a href="board_event.html">더바디 EVENT <span aria-hidden="true">›</span></a></div>
  <header class="hd">
    <div class="hd-in">
      <a class="hd-logo" href="index.html"><img src="assets/new/images/new_logo.png" alt="더바디성형외과의원 THE BODY PLASTIC SURGERY" width="240" height="40"></a>
      <nav class="gnb" aria-label="주 메뉴">
        <ul>${MENU.map(([l, h, c]) => `<li class="${l === top ? 'is-active' : ''}"><a href="${h}">${esc(l)}</a>
          <div class="mega">${subList(c, 2)}</div></li>`).join('')}</ul>
      </nav>
      <div class="hd-util">
        <a class="hd-tel" href="tel:${SITE.tel}" aria-label="전화상담 ${SITE.tel}">
          <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path fill="currentColor" d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z"/></svg>
          <span>${SITE.tel}</span></a>
        <button class="hd-menu" type="button" aria-expanded="false" aria-controls="allmenu" aria-label="전체메뉴 열기"><span></span><span></span><span></span></button>
      </div>
    </div>
  </header>
  <div class="allmenu" id="allmenu" hidden>
    <div class="allmenu-in">
      <div class="allmenu-hd">
        <a href="index.html"><img src="assets/new/images/new_logo.png" alt="더바디성형외과의원" width="200" height="34"></a>
        <button class="allmenu-close" type="button" aria-label="전체메뉴 닫기">×</button>
      </div>
      <div class="allmenu-grid">${MENU.map(([l, h, c]) => `<div class="allmenu-col"><h3><a href="${h}">${esc(l)}</a></h3>${subList(c, 2)}</div>`).join('')}</div>
      <p class="allmenu-global">${SITE.global.map(([l, u]) => `<a href="${u}" target="_blank" rel="noopener">${l}</a>`).join('')}</p>
    </div>
  </div>`;
}

function subHero() {
  const trail = findTrail();
  let top, title, groupItems;
  if (trail) {
    top = trail[0]; title = trail[trail.length - 1][0];
    // LNB: 소메뉴가 있으면 형제 소메뉴, 없으면 대메뉴의 중메뉴
    groupItems = trail.length === 3 ? trail[1][2] : top[2];
  } else if (HIDDEN[page]) {
    top = MENU.find(m => m[0] === HIDDEN[page][0]); title = HIDDEN[page][1]; groupItems = top[2];
  } else return '';
  const mid = trail && trail.length === 3 ? trail[1] : null;
  const crumbs = [['HOME', 'index.html'], [top[0], top[1]], ...(mid ? [[mid[0], mid[1]]] : []), [title, file]];
  return `
  <section class="sub-hero">
    <div class="wrap">
      <p class="eyebrow">THE BODY · ${esc(top[0])}</p>
      <h2 class="sub-title">${esc(title)}</h2>
      <ol class="crumbs">${crumbs.map(([l, h], i) => `<li>${i === crumbs.length - 1 ? `<span aria-current="page">${esc(l)}</span>` : `<a href="${h}">${esc(l)}</a>`}</li>`).join('')}</ol>
    </div>
  </section>
  <nav class="lnb" aria-label="${esc(top[0])} 메뉴"><div class="wrap"><ul>
    ${groupItems.map(([l, h]) => `<li><a href="${h}"${h === file || (mid && h === mid[1] && trail.length === 2) ? ' aria-current="page"' : ''}>${esc(l)}</a></li>`).join('')}
  </ul></div></nav>`;
}

// 원본 서브·메인 공통 BEFORE & AFTER: 수술항목 탭 5개, 카테고리별 기본 탭 (원본 baData 그대로)
const BA = [
  ['ba_breast', '가슴', '가슴성형', [['a1', '모티바 L 335cc / R 315cc'], ['a2', '모티바 L 425cc / R 425cc'], ['a3', '모티바 L 295cc / R 295cc'], ['a4', '모티바 L 265cc / R 265cc'], ['a5', '모티바 L 275cc / R 295cc']]],
  ['ba_breast2', '고난이도가슴', '고난이도가슴성형', [['b1', '모티바 355cc + 유륜거상'], ['b2', '모티바 340cc + 유륜거상'], ['b3', '유륜거상'], ['b4', '모티바 L245cc / R285cc + 수직거상'], ['b5', '모티바 335cc + 유륜거상']]],
  ['ba_eye', '눈', '눈성형', [['c1', '앞트임 + 절개눈매교정'], ['c2', '눈썹하거상술 + 하안검'], ['c3', '매몰 + 눈썹하거상술 + 하안검'], ['c4', '매몰 + 비절개눈매교정'], ['c5', '매몰 + 앞트임 + 뒷트임 + 밑트임']]],
  ['ba_nose', '코', '코성형', [['e1', '비중격연장술+코끝귀연골이식+코끝연골묶기+실리콘삽입'], ['e2', '비중격연장술+코끝귀연골이식+코끝연골묶기+실리콘삽입'], ['e3', '매부리정리+비중격연장술+코끝연골이식+코끝연골묶기+실리콘 삽입'], ['e4', '개방형 코수술'], ['e5', '휜코교정+매부리정리+바깥절골+비중격연장술+코끝연골묶기']]],
  ['ba_face', '얼굴', '얼굴성형', [['d1', '얼굴전체지방이식'], ['d2', '얼굴전체지방이식'], ['d3', '얼굴전체지방이식'], ['d4', '얼굴전체지방이식'], ['d5', '얼굴전체지방이식']]],
];
const BA_DEFAULT = { '고난도 가슴': 'ba_breast2', '눈': 'ba_eye', '코': 'ba_nose', '동안/리프팅': 'ba_face', '쁘띠': 'ba_face' };

function beforeAfter() {
  const trail = findTrail();
  const top = trail ? trail[0][0] : (HIDDEN[page] || [])[0];
  const def = BA_DEFAULT[top] || 'ba_breast';
  return `
  <section class="ba section soft" aria-labelledby="ba-title">
    <div class="wrap">
      <div class="sec-head"><div><p class="eyebrow">Before &amp; After</p><h2 class="sec-title" id="ba-title">BEFORE &amp; AFTER</h2></div>
        <a class="more" href="board_bna.html">더 많은 전후사진 보기</a></div>
      <div class="ba-tabs" role="tablist" aria-label="수술항목">${BA.map(([k, n]) => `<button type="button" role="tab" data-cat="${k}" aria-selected="${k === def}">${n}</button>`).join('')}</div>
      <div class="ba-body">
        <figure class="ba-main"><img alt="" width="600" height="400"><figcaption><span>수술항목</span><b class="ba-desc"></b></figcaption></figure>
        <div class="ba-side"><p class="ba-sub"></p><ul class="ba-thumbs"></ul></div>
      </div>
      <p class="ba-notice">수술 후 출혈, 감염, 염증 등 일반적으로 발생할 수 있는 합병증은 개인에 따라 정도의 차이가 있으므로 주의가 필요합니다.</p>
    </div>
  </section>`;
}

function initBA(root) {
  const main = root.querySelector('.ba-main img'), desc = root.querySelector('.ba-desc');
  const sub = root.querySelector('.ba-sub'), thumbs = root.querySelector('.ba-thumbs');
  const pick = (cases, i) => {
    main.src = `assets/new/main_bna/${cases[i][0]}.jpg`; main.alt = `전후사진 ${cases[i][1]}`; desc.textContent = cases[i][1];
    thumbs.querySelectorAll('button').forEach((b, j) => b.setAttribute('aria-pressed', j === i));
  };
  const open = key => {
    const [, , label, cases] = BA.find(b => b[0] === key);
    root.querySelectorAll('.ba-tabs button').forEach(b => b.setAttribute('aria-selected', b.dataset.cat === key));
    sub.textContent = `다른 ${label} 전후 케이스`;
    thumbs.innerHTML = cases.map(([f, d], i) => `<li><button type="button" aria-label="케이스${i + 1} ${esc(d)}"><img src="assets/new/main_bna/${f}.jpg" alt="" loading="lazy"></button></li>`).join('');
    thumbs.querySelectorAll('button').forEach((b, i) => b.addEventListener('click', () => pick(cases, i)));
    pick(cases, 0);
  };
  root.querySelectorAll('.ba-tabs button').forEach(b => b.addEventListener('click', () => open(b.dataset.cat)));
  open(root.querySelector('.ba-tabs [aria-selected="true"]').dataset.cat);
}

function quick() {
  return `
  <aside class="quick" aria-label="빠른 상담">
    <a href="${SITE.kakao}" target="_blank" rel="noopener"><img src="assets/new/images/sidebar_kakao.png" alt=""><span>카톡상담</span></a>
    <a href="${SITE.booking}" target="_blank" rel="noopener"><img src="assets/new/images/sidebar_booking.png" alt=""><span>네이버 예약</span></a>
    <a href="${SITE.cafe}" target="_blank" rel="noopener"><img src="assets/new/images/sidebar_cafe.png" alt=""><span>카페</span></a>
    <a href="tel:${SITE.tel}"><img src="assets/new/images/sidebar_tel.png" alt=""><span>전화상담</span></a>
    <button type="button" class="quick-top" aria-label="맨 위로">TOP</button>
  </aside>`;
}

function consult() {
  return `
  <section class="consult" id="consult" aria-labelledby="consult-title">
    <div class="wrap consult-in">
      <div class="consult-info">
        <p class="eyebrow">CONTACT</p>
        <h2 id="consult-title">상담 신청</h2>
        <dl class="hours">
          <div><dt>평일</dt><dd>AM 09:00 ~ PM 07:00</dd></div>
          <div><dt>토요일</dt><dd>AM 09:00 ~ PM 05:00</dd></div>
        </dl>
        <p class="muted">* 일/공휴일은 휴진입니다.</p>
        <a class="consult-tel" href="tel:${SITE.tel}">051 · 818 · 9300</a>
      </div>
      <form class="consult-form" novalidate>
        <label><span>이름</span><input name="name" required autocomplete="name"></label>
        <label><span>연락처</span><input name="tel" type="tel" required autocomplete="tel" inputmode="numeric" pattern="[0-9\\-]{9,13}"></label>
        <label><span>상담 원하는 부위</span><select name="part" required><option value="">선택</option>${PARTS.map(p => `<option>${p}</option>`).join('')}</select></label>
        <label class="agree"><input type="checkbox" name="agree" required> 개인정보처리방침 동의 <a href="info.html">[자세히보기]</a></label>
        <button class="btn" type="submit">상담 신청하기</button>
        <p class="form-msg" role="status" aria-live="polite"></p>
      </form>
    </div>
  </section>`;
}

function footer() {
  return `
  ${consult()}
  <footer class="ft">
    <div class="wrap ft-in">
      <img class="ft-logo" src="assets/new/images/new_logo.png" alt="더바디성형외과의원" width="200" height="34">
      <ul class="ft-sns">
        <li><a href="${SITE.youtube}" target="_blank" rel="noopener">Youtube</a></li>
        <li><a href="${SITE.instagram}" target="_blank" rel="noopener">Instagram</a></li>
        <li><a href="${SITE.blog}" target="_blank" rel="noopener">Naver Blog</a></li>
        <li><a href="${SITE.facebook}" target="_blank" rel="noopener">Facebook</a></li>
      </ul>
      <address>
        병원명: 더바디 성형외과 의원 <i>|</i> 대표자명: 장재훈 <i>|</i> 사업자등록번호: 605-24-84271<br>
        부산광역시 부산진구 서면로 51 4,5,6,7층(안내 7층)<br>
        TEL: 051 818 9300~1 <i>|</i> 中国语,日本语, ENG: ${SITE.telEn} <i>|</i> FAX: 051 818 9302
      </address>
      <p class="ft-links"><a href="info.html">개인정보취급방침</a><a href="unpaid.html">비급여 항목</a></p>
      <p class="copy">Copyright (C) 2010 THE BODY PLASTIC SURGERY CLINIC. All right reserved.</p>
    </div>
  </footer>
  <nav class="mbar" aria-label="모바일 상담">
    <a href="${SITE.kakao}" target="_blank" rel="noopener">카톡상담</a>
    <a href="tel:${SITE.tel}">전화상담</a>
    <a href="${SITE.booking}" target="_blank" rel="noopener">네이버 예약</a>
    <a href="#consult">상담신청</a>
  </nav>
  ${quick()}`;
}

function mount() {
  const h = document.getElementById('site-header');
  const f = document.getElementById('site-footer');
  if (h) h.outerHTML = header();
  if (f) f.outerHTML = footer();
  const main = document.querySelector('main');
  if (main) {
    main.id = 'main';
    if (main.classList.contains('sub')) {
      main.insertAdjacentHTML('afterbegin', subHero());
      if (!main.hasAttribute('data-no-ba')) main.insertAdjacentHTML('beforeend', beforeAfter());
    }
    main.querySelectorAll('[data-ba]').forEach(el => { el.outerHTML = beforeAfter(); });
    main.querySelectorAll('.ba').forEach(initBA);
  }

  const btn = document.querySelector('.hd-menu');
  const panel = document.getElementById('allmenu');
  const toggle = open => {
    panel.hidden = !open;
    btn.setAttribute('aria-expanded', open);
    document.documentElement.classList.toggle('no-scroll', open);
    if (open) panel.querySelector('.allmenu-close').focus(); else btn.focus();
  };
  btn?.addEventListener('click', () => toggle(true));
  panel?.querySelector('.allmenu-close').addEventListener('click', () => toggle(false));
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && panel && !panel.hidden) toggle(false); });

  document.querySelector('.quick-top')?.addEventListener('click', () => scrollTo({ top: 0, behavior: 'smooth' }));
  const hd = document.querySelector('.hd');
  const onScroll = () => hd?.classList.toggle('is-scrolled', scrollY > 10);
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  // shortcut: 정적 시안이라 접수 서버가 없다, 운영 이관 시 원본 상담폼 액션에 연결
  document.querySelectorAll('.consult-form').forEach(form => form.addEventListener('submit', e => {
    e.preventDefault();
    const msg = form.querySelector('.form-msg');
    if (!form.checkValidity()) { msg.textContent = '이름·연락처·부위를 입력하고 개인정보처리방침에 동의해 주세요.'; form.reportValidity(); return; }
    msg.textContent = '시안 화면입니다. 실제 상담은 전화(051-818-9300) 또는 카톡상담을 이용해 주세요.';
    form.reset();
  }));

  // 스크롤 등장 효과 (모션 줄이기 설정이면 생략)
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } }), { rootMargin: '0px 0px -10% 0px' });
    document.querySelectorAll('.reveal').forEach(el => io.observe(el));
  } else document.querySelectorAll('.reveal').forEach(el => el.classList.add('in'));
}

mount();
