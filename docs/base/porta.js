// La porta (chi-siamo/ e home) si apre una volta sola, quando si vede.
(() => {
  const s = document.querySelector('.ingresso');
  if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  s.classList.add('chiusa');
  const o = new IntersectionObserver(e => { if (e.some(x => x.isIntersecting)) { o.disconnect(); s.classList.replace('chiusa', 'apre'); } }, { threshold: .45 });
  o.observe(s);
})();
