/* =========================================================
   게시판 JS — 지금 보이는 쪽의 글을 정렬·검색
   (다른 쪽의 글은 아직 없어서 쪽 번호는 이동하지 않음)
   ========================================================= */
{
  document.querySelectorAll('[data-board]').forEach((board) => {
    const list = board.querySelector('[data-items]');
    const items = [...list.children];
    items.forEach((el, i) => { el.dataset.order = i; });
    const empty = board.querySelector('.board-empty');
    const sort = board.querySelector('.board-sort select');
    const form = board.querySelector('.board-search');

    // 정렬: 최신순(기존 순서) · 조회순(조회수 많은 순). 추천·업데이트 정보는 없어 최신순과 같음
    sort?.addEventListener('change', () => {
      const by = sort.value;
      const sorted = [...items].sort((a, b) =>
        by === 'views' ? Number(b.dataset.views) - Number(a.dataset.views) : a.dataset.order - b.dataset.order);
      sorted.forEach((el) => list.appendChild(el));
    });

    // 검색: 범위(전체·제목·작성자)에 검색어가 들어간 글만 보이기
    form?.addEventListener('submit', (e) => {
      e.preventDefault();
      const q = form.querySelector('input').value.trim().toLowerCase();
      const scope = form.querySelector('select').value;
      let shown = 0;
      items.forEach((el) => {
        const title = (el.dataset.title || '').toLowerCase();
        const author = (el.dataset.author || '').toLowerCase();
        const hay = scope === 'title' ? title : scope === 'author' ? author : title + ' ' + author;
        const on = !q || hay.includes(q);
        el.hidden = !on;
        if (on) shown++;
      });
      if (empty) empty.hidden = shown > 0;
    });
  });
}
