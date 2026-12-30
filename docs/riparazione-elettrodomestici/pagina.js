(() => {
  const $ = (s, d = document) => d.querySelector(s), $$ = (s, d = document) => [...d.querySelectorAll(s)];
  const calmo = matchMedia('(prefers-reduced-motion: reduce)');

  // Controlli: senza JavaScript sono sei collegamenti e sei schede aperte; qui diventano sei linguette
  const lista = $('.scelte'), schede = $$('.scheda');
  lista.setAttribute('role', 'tablist');
  const tasti = $$('a', lista).map((a, i) => {
    const b = document.createElement('button'), s = schede[i];
    b.type = 'button'; b.innerHTML = a.innerHTML; b.id = s.id + '-b';
    b.setAttribute('role', 'tab'); b.setAttribute('aria-controls', s.id);
    a.parentNode.setAttribute('role', 'presentation'); a.replaceWith(b);
    s.setAttribute('role', 'tabpanel'); s.setAttribute('aria-labelledby', b.id); s.tabIndex = 0;
    return b;
  });
  const scegli = i => {
    tasti.forEach((b, n) => { b.setAttribute('aria-selected', n === i); b.tabIndex = n === i ? 0 : -1; });
    schede.forEach((s, n) => { s.hidden = n !== i; s.classList.toggle('aperta', n === i); });
  };
  const mostra = i => { // sul telefono la scheda sta sotto: si porta in vista se non si vede
    const r = schede[i].getBoundingClientRect();
    if (r.top > innerHeight * .55) schede[i].scrollIntoView({ block: 'start', behavior: calmo.matches ? 'auto' : 'smooth' });
  };
  tasti.forEach((b, i) => {
    b.onclick = () => { scegli(i); mostra(i); };
    b.onkeydown = e => {
      const n = { ArrowRight: i + 1, ArrowDown: i + 1, ArrowLeft: i - 1, ArrowUp: i - 1, Home: 0, End: tasti.length - 1 }[e.key];
      if (n === undefined) return;
      e.preventDefault(); const k = (n + tasti.length) % tasti.length; scegli(k); tasti[k].focus();
    };
  });
  const daIndirizzo = () => { const i = schede.findIndex(s => '#' + s.id === location.hash); if (i > -1) { scegli(i); schede[i].scrollIntoView(); } return i; };
  if (daIndirizzo() < 0) scegli(0);
  addEventListener('hashchange', daIndirizzo);
})();
