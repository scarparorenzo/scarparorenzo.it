// La tavola dei controlli si disegna una volta sola, quando si vede.
(() => {
  const t = document.querySelector('.tavola');
  if (t && 'IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    t.classList.add('pronta');
    const o = new IntersectionObserver(e => { if (e.some(x => x.intersectionRatio >= .25 || x.boundingClientRect.bottom < 0)) { o.disconnect(); t.classList.replace('pronta', 'parte'); } }, { threshold: [0, .25] });
    o.observe(t);
  }
})();
