/* =========================================================
   공통 JS — 현재 페이지 표시 · PC 하위 메뉴 패널 · 모바일 햄버거 메뉴
   ========================================================= */
{
  const header = document.getElementById('header');
  const page = document.body.dataset.page;

  /* ---------- 현재 페이지 표시 (그 페이지 메뉴에만 버건디 밑줄) ---------- */
  document.querySelectorAll('.gnb-top[data-page], .m-nav a[data-page]').forEach((a) => {
    if (a.dataset.page === page) a.setAttribute('aria-current', 'page');
  });

  /* ---------- PC 하위 메뉴 패널 ---------- */
  const gnb = header.querySelector('.gnb');
  const items = [...header.querySelectorAll('.gnb-item')];
  const megaBg = header.querySelector('.mega-bg');

  // 패널 높이 = 가장 긴 하위 메뉴 줄의 높이
  const fitPanel = () => {
    const tallest = Math.max(...[...header.querySelectorAll('.gnb-sub')].map((ul) => ul.offsetHeight));
    megaBg.style.height = tallest + 'px';
  };
  const setHover = (item) => items.forEach((li) => li.classList.toggle('is-hover', li === item));
  const openMega = (item) => { fitPanel(); header.classList.add('is-open'); setHover(item); };
  const closeMega = () => { header.classList.remove('is-open'); setHover(null); };

  items.forEach((item) => {
    item.addEventListener('mouseenter', () => openMega(item));
    item.addEventListener('focusin', () => openMega(item));
  });
  // 메뉴 줄과 패널을 벗어나면 닫힘
  header.addEventListener('mouseleave', closeMega);
  megaBg.addEventListener('mouseenter', () => header.classList.add('is-open'));
  // 키보드: 메뉴 밖으로 Tab 하면 닫힘, Esc 누르면 닫힘
  gnb.addEventListener('focusout', (e) => { if (!gnb.contains(e.relatedTarget)) closeMega(); });
  gnb.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      const top = e.target.closest('.gnb-item')?.querySelector('.gnb-top');
      closeMega();
      top?.focus();
    }
  });
  // 마우스가 없는 터치 화면(큰 태블릿): 첫 번째 누름 = 하위 메뉴 열기, 두 번째 누름 = 이동
  items.forEach((item) => {
    const top = item.querySelector('.gnb-top');
    const hasSub = item.querySelector('.gnb-sub');
    top.addEventListener('pointerup', (e) => {
      if (e.pointerType !== 'mouse' && hasSub && !item.classList.contains('is-hover-touch')) {
        items.forEach((li) => li.classList.remove('is-hover-touch'));
        item.classList.add('is-hover-touch');
        openMega(item);
        top.dataset.block = '1';
      }
    });
    top.addEventListener('click', (e) => {
      if (top.dataset.block === '1') { e.preventDefault(); delete top.dataset.block; }
    });
  });
  document.addEventListener('pointerdown', (e) => {
    if (!header.contains(e.target)) { items.forEach((li) => li.classList.remove('is-hover-touch')); closeMega(); }
  });

  /* ---------- 모바일 햄버거 메뉴 ---------- */
  const menuBtn = header.querySelector('.menu-btn');
  const mNav = header.querySelector('.m-nav');
  const setMenu = (open) => {
    header.classList.toggle('is-menu-open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', open ? '메뉴 닫기' : '메뉴 열기');
  };
  menuBtn.addEventListener('click', () => setMenu(!header.classList.contains('is-menu-open')));
  // 항목을 누르면 닫힘
  mNav.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
  // Esc 누르면 닫히고 햄버거 버튼으로 돌아감
  header.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && header.classList.contains('is-menu-open')) { setMenu(false); menuBtn.focus(); }
  });
  // 화면이 PC 폭으로 넓어지면 모바일 메뉴 닫기
  window.matchMedia('(min-width: 1024px)').addEventListener('change', (m) => { if (m.matches) setMenu(false); });
}
