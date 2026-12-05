// Topic filters and search for the guides on For job seekers (content plan, 2026-12-05).
// A file, not inline, so the CSP allows it. Without JavaScript every guide stays visible and the filters stay hidden.
document.addEventListener('DOMContentLoaded', () => {
  const bar = document.querySelector('[data-guide-filters]');
  const list = document.querySelector('[data-guide-list]');
  if (!bar || !list) return;
  const pills = [...bar.querySelectorAll('[data-topic]')];
  const search = bar.querySelector('[data-guide-search]');
  const none = document.querySelector('[data-guide-none]');
  const cards = [...list.querySelectorAll('[data-search]')];
  let topic = '';
  const apply = () => {
    const words = search.value.toLowerCase().split(/\s+/).filter(Boolean);
    let shown = 0;
    for (const card of cards) {
      const ok = (!topic || card.dataset.topic === topic) && words.every((w) => card.dataset.search.includes(w));
      card.hidden = !ok;
      if (ok) shown += 1;
    }
    none.hidden = shown > 0;
  };
  for (const pill of pills) {
    pill.addEventListener('click', () => {
      topic = pill.dataset.topic;
      for (const p of pills) p.setAttribute('aria-pressed', String(p === pill));
      apply();
    });
  }
  search.addEventListener('input', apply);
  bar.hidden = false;
});
