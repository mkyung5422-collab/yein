/* =========================================================
   메인 JS — 배너 슬라이드 · 모바일 최근 사례 슬라이드
   ========================================================= */
{
  /* ---------- 메인 배너: 서서히 바뀜, 저절로 넘어가지 않음 ---------- */
  const banner = document.querySelector('.banner');
  const slides = [...banner.querySelectorAll('.slide')];
  const dots = [...banner.querySelectorAll('.dot')];
  let current = 0;

  const show = (i) => {
    current = (i + slides.length) % slides.length;
    slides.forEach((s, n) => {
      const on = n === current;
      s.classList.toggle('is-active', on);
      s.toggleAttribute('inert', !on); // 안 보이는 장의 버튼은 Tab으로 가지 않음
    });
    dots.forEach((d, n) => d.setAttribute('aria-current', String(n === current)));
  };
  banner.querySelector('[data-banner="prev"]').addEventListener('click', () => show(current - 1));
  banner.querySelector('[data-banner="next"]').addEventListener('click', () => show(current + 1));
  dots.forEach((d) => d.addEventListener('click', () => show(Number(d.dataset.go))));
  // 키보드: 배너 버튼에 있을 때 ← → 로 넘김
  banner.querySelector('.banner-ctrl').addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') { e.preventDefault(); show(current - 1); }
    if (e.key === 'ArrowRight') { e.preventDefault(); show(current + 1); }
  });

  /* ---------- 모바일 최근 사례: 버튼 + 손가락으로 밀기 ---------- */
  const list = document.querySelector('.cases-list');
  const cards = [...list.querySelectorAll('.case-card')];
  const caseDots = [...document.querySelectorAll('[data-case-go]')];
  const nowEl = document.querySelector('.cases-count .now');
  let caseIndex = 0;

  const startOf = (card) => card.offsetLeft - list.offsetLeft - 24; // 왼쪽 여백 24px
  const goCase = (i) => {
    caseIndex = Math.max(0, Math.min(cards.length - 1, i));
    list.scrollTo({ left: startOf(cards[caseIndex]), behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  };
  const markCase = (i) => {
    caseIndex = i;
    nowEl.textContent = i + 1;
    caseDots.forEach((d, n) => d.setAttribute('aria-current', String(n === i)));
  };
  // 밀어서 넘긴 위치에 맞춰 "1 / 3"과 점을 바꿈
  let ticking = false;
  list.addEventListener('scroll', () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      ticking = false;
      const max = list.scrollWidth - list.clientWidth;
      let i = 0, best = Infinity;
      cards.forEach((c, n) => { const d = Math.abs(startOf(c) - list.scrollLeft); if (d < best) { best = d; i = n; } });
      if (list.scrollLeft >= max - 2) i = cards.length - 1;
      markCase(i);
    });
  });
  document.querySelector('[data-case="prev"]').addEventListener('click', () => goCase(caseIndex - 1));
  document.querySelector('[data-case="next"]').addEventListener('click', () => goCase(caseIndex + 1));
  caseDots.forEach((d) => d.addEventListener('click', () => goCase(Number(d.dataset.caseGo))));
  document.querySelector('.cases-ctrl').addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') { e.preventDefault(); goCase(caseIndex - 1); }
    if (e.key === 'ArrowRight') { e.preventDefault(); goCase(caseIndex + 1); }
  });
}
