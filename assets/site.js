// Shared by every page: the light/dark switch and playing recordings only while they are on screen.
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
document.querySelectorAll('.theme').forEach(b => b.addEventListener('click', () => {
  const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  document.documentElement.dataset.theme = next;
  try { localStorage.setItem('theme', next); } catch (e) {}
}));
function autoplayInView() {
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const vids = document.querySelectorAll('video[data-auto]');
  if (still || !('IntersectionObserver' in window)) { vids.forEach(v => v.controls = true); return; }
  const io = new IntersectionObserver(es => es.forEach(en => {
    const v = en.target;
    if (en.isIntersecting) { v.play().catch(() => { v.controls = true; }); } else { v.pause(); }
  }), { threshold: 0.35 });
  vids.forEach(v => io.observe(v));
}
