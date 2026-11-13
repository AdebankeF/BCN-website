// The phone menu (Header.astro) closes on a tap outside it, on a link in it (e.g. Guides, an anchor on the same page) or on Escape. A file, not inline, so the CSP allows it.
document.addEventListener('click', (e) => {
  document.querySelectorAll('details.mobile[open]').forEach((d) => { if (!d.contains(e.target) || e.target.closest('nav a')) d.open = false; });
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') document.querySelectorAll('details.mobile[open]').forEach((d) => { d.open = false; });
});
