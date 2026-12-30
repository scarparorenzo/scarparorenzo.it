// La caldaia dell'apertura si accende una volta; fuori dallo schermo si ferma.
(() => {
  const s = document.querySelector('.stanza');
  if (!s || !('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  new IntersectionObserver(e => {
    const si = e[e.length - 1].isIntersecting;
    s.classList.toggle('fuori', !si);
    if (si) s.classList.add('mosso');
  }, { threshold: .3 }).observe(s);
})();
