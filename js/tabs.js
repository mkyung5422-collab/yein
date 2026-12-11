/* =========================================================
   탭 JS (회사소개 · 제품보기 공통)
   - 탭을 누르면 그 내용이 보임
   - 주소 끝 #이름(앵커)으로 해당 탭이 열림 (예: about.html#location)
   - 키보드: ← → 로 탭 이동, Home/End 처음·끝
   ========================================================= */
{
  const tablist = document.querySelector('.tabs[role="tablist"]');
  const tabs = [...tablist.querySelectorAll('[role="tab"]')];

  const select = (tab, { focus = false, updateHash = false } = {}) => {
    tabs.forEach((t) => {
      const on = t === tab;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
    });
    if (focus) tab.focus();
    if (updateHash) history.replaceState(null, '', '#' + tab.dataset.hash);
    document.dispatchEvent(new CustomEvent('tabchange', { detail: tab }));
  };

  tabs.forEach((tab) => tab.addEventListener('click', () => select(tab, { updateHash: true })));

  tablist.addEventListener('keydown', (e) => {
    const i = tabs.indexOf(document.activeElement);
    if (i < 0) return;
    let next = null;
    if (e.key === 'ArrowRight') next = tabs[(i + 1) % tabs.length];
    if (e.key === 'ArrowLeft') next = tabs[(i - 1 + tabs.length) % tabs.length];
    if (e.key === 'Home') next = tabs[0];
    if (e.key === 'End') next = tabs[tabs.length - 1];
    if (next) { e.preventDefault(); select(next, { focus: true, updateHash: true }); }
  });

  // 주소의 #이름에 맞는 탭 열기 (없으면 첫 번째 탭)
  const fromHash = (scroll) => {
    const name = decodeURIComponent(location.hash.slice(1));
    const tab = tabs.find((t) => t.dataset.hash === name);
    select(tab || tabs[0]);
    if (tab && scroll) tablist.scrollIntoView({ block: 'start' });
  };
  fromHash(true);
  // 같은 페이지에서 헤더 하위 메뉴를 눌렀을 때
  window.addEventListener('hashchange', () => fromHash(true));
}
