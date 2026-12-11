/* =========================================================
   커뮤니티 JS — 온라인 접수 양식 (목록 ↔ 양식 바꾸기, 빈칸 확인, 보내기)

   ※ 접수 내용을 업체 메일로 받으려면:
     1) 예인디자인이 Formspree 같은 양식 연결 서비스에 가입해 주소를 받고
     2) 아래 FORM_ENDPOINT에 그 주소를 넣으면 됩니다. (예: 'https://formspree.io/f/xxxxxx')
     지금은 비어 있어서, 보내기를 눌러도 전달되지 않고 전화 안내가 나옵니다. (확인 필요)
   ========================================================= */
{
  const FORM_ENDPOINT = '';

  const panel = document.getElementById('panel-online');
  const listView = panel.querySelector('.online-list');
  const form = panel.querySelector('.online-form');
  const result = form.querySelector('.form-result');

  /* 목록 ↔ 양식 */
  const showForm = (on) => {
    listView.hidden = on;
    form.hidden = !on;
    (on ? form.querySelector('h2') : panel.querySelector('.write-btn')).focus();
  };
  panel.querySelector('.write-btn').addEventListener('click', () => showForm(true));
  form.querySelector('.back-btn').addEventListener('click', () => showForm(false));
  // 다른 탭으로 갔다 오면 목록부터 보이게
  document.addEventListener('tabchange', () => { listView.hidden = false; form.hidden = true; });

  /* 빈칸 확인 */
  const check = (input) => {
    const err = document.getElementById(input.id + '-err');
    let msg = '';
    if (input.required && input.type === 'checkbox' && !input.checked) msg = '동의해 주셔야 접수할 수 있어요.';
    else if (input.required && !input.value.trim()) msg = '꼭 적어 주세요.';
    else if (input.type === 'tel' && input.value && !/^[0-9-\s]{9,14}$/.test(input.value)) msg = '전화번호를 숫자로 적어 주세요. 예: 010-0000-0000';
    else if (input.type === 'email' && input.value && !input.checkValidity()) msg = '메일 주소를 확인해 주세요.';
    input.setAttribute('aria-invalid', msg ? 'true' : 'false');
    if (err) err.textContent = msg;
    return !msg;
  };
  const fields = [...form.querySelectorAll('[data-check]')];
  fields.forEach((f) => {
    f.addEventListener('blur', () => check(f));
    // 이미 잘못 표시된 칸은 고치는 즉시 다시 확인
    ['input', 'change'].forEach((ev) => f.addEventListener(ev, () => { if (f.getAttribute('aria-invalid') === 'true') check(f); }));
  });

  /* 보내기 */
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    result.textContent = '';
    const bad = fields.filter((f) => !check(f));
    if (bad.length) { bad[0].focus(); return; }

    if (!FORM_ENDPOINT) {
      result.textContent = '지금은 시험용 화면이라 접수 내용이 업체로 전달되지 않아요. 전화 033-254-5422로 연락 주세요.';
      result.focus();
      return;
    }
    const btn = form.querySelector('button[type="submit"]');
    btn.disabled = true;
    try {
      const res = await fetch(FORM_ENDPOINT, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
      result.textContent = res.ok
        ? '접수되었어요. 확인 후 연락드릴게요.'
        : '접수하지 못했어요. 전화 033-254-5422로 연락 주세요.';
      if (res.ok) form.reset();
    } catch {
      result.textContent = '접수하지 못했어요. 전화 033-254-5422로 연락 주세요.';
    }
    btn.disabled = false;
    result.focus();
  });
}
