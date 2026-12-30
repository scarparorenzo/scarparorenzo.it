// La lavatrice fa un lavaggio solo, quando si vede; fuori dallo schermo si ferma.
(() => {
  const f = document.querySelector('.fig');
  if (!f || !('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  new IntersectionObserver(e => {
    const si = e[e.length - 1].isIntersecting;
    f.classList.toggle('fermo', !si);
    if (si) f.classList.add('mosso');
  }, { threshold: .25 }).observe(f);
})();
