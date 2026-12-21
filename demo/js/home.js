/* 메인 비주얼 슬라이드: 5초 자동 넘김, 이전·다음·멈춤 버튼, 모션 줄이기 설정이면 자동 넘김 안 함 */
(() => {
  const slides = [...document.querySelectorAll('.hero-slide')];
  if (slides.length < 2) return;
  const count = document.querySelector('.hero-count b');
  const pauseBtn = document.querySelector('.hero-pause');
  let i = 0, timer = null;
  const show = n => {
    slides[i].classList.remove('is-on');
    i = (n + slides.length) % slides.length;
    slides[i].classList.add('is-on');
    count.textContent = String(i + 1).padStart(2, '0');
  };
  const play = () => { stop(); timer = setInterval(() => show(i + 1), 5000); pauseBtn.textContent = 'Ⅱ'; pauseBtn.setAttribute('aria-label', '자동 넘김 멈춤'); };
  const stop = () => { clearInterval(timer); timer = null; pauseBtn.textContent = '▶'; pauseBtn.setAttribute('aria-label', '자동 넘김 시작'); };
  document.querySelector('.hero-prev').addEventListener('click', () => { show(i - 1); if (timer) play(); });
  document.querySelector('.hero-next').addEventListener('click', () => { show(i + 1); if (timer) play(); });
  pauseBtn.addEventListener('click', () => (timer ? stop() : play()));
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) play(); else stop();
})();
