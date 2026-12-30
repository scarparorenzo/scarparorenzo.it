// Storia: si trascina la riga per passare dal 2004 al 2016. La prima volta scorre da sola.
(() => {
  const c = document.querySelector('.confronto'), i = c.querySelector('input');
  const metti = () => { c.classList.remove('scorre'); c.style.setProperty('--x', i.value + '%'); dico(); };
  const dico = () => i.setAttribute('aria-valuetext', `Visibile: 2004 ${i.value}%, 2016 ${100 - i.value}%`);
  i.hidden = false; i.value = 50; dico();
  i.addEventListener('input', metti);
  if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const o = new IntersectionObserver(e => { if (e.some(x => x.isIntersecting)) { o.disconnect(); c.classList.add('scorre'); } }, { threshold: .5 });
  o.observe(c);
})();
