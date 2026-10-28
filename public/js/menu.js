// The phone menu (Header.astro) closes on a tap outside it or on Escape. A file, not inline, so the CSP allows it.
document.addEventListener('click', (e) => {
  document.querySelectorAll('details.mobile[open]').forEach((d) => { if (!d.contains(e.target)) d.open = false; });
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') document.querySelectorAll('details.mobile[open]').forEach((d) => { d.open = false; });
});
