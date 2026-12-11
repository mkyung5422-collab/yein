/* =========================================================
   제품보기 JS — 하위 탭 (사례 카드 거르기)
   제품 종류 탭 10개는 tabs.js가 맡음
   ========================================================= */
{
  // 각 탭 내용에서: 하위 탭을 누르면 그 하위 분류의 사례만 보임, 없으면 "확인 필요"
  const update = (panel) => {
    const pressed = panel.querySelector('.subtab[aria-pressed="true"]');
    const sub = pressed ? pressed.dataset.sub : null;
    const cards = [...panel.querySelectorAll('.case-card')];
    let shown = 0;
    cards.forEach((c) => {
      const on = !sub || c.dataset.sub === sub;
      c.hidden = !on;
      if (on) shown++;
    });
    const empty = panel.querySelector('.case-empty');
    if (!empty.dataset.base) empty.dataset.base = empty.textContent;
    empty.hidden = shown > 0;
    empty.textContent = sub ? `${sub} 사례: 확인 필요` : empty.dataset.base;
  };

  document.querySelectorAll('.products .tab-panel').forEach((panel) => {
    const subtabs = [...panel.querySelectorAll('.subtab')];
    subtabs.forEach((btn) => {
      btn.addEventListener('click', () => {
        subtabs.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
        update(panel);
      });
    });
    update(panel);
  });
}
