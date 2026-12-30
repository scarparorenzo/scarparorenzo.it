(() => {
  const $ = (s, d = document) => d.querySelector(s);

  // il climatizzatore si accende una volta: aletta, aria, e i gradi scendono da 30 a 24
  const ap = $('.apertura'), gradi = $('.temp span', ap), calmo = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (calmo) ap.classList.add('acceso');
  else {
    gradi.textContent = '30°';
    const parti = () => {
      ap.classList.add('acceso', 'mosso');
      let n = 30; const giu = () => { gradi.textContent = --n + '°'; if (n > 24) setTimeout(giu, 260 + (30 - n) * 45); };
      setTimeout(giu, 1300);
    };
    if (document.readyState === 'complete') setTimeout(parti, 350); else addEventListener('load', () => setTimeout(parti, 350));
    if ('IntersectionObserver' in window) new IntersectionObserver(e => ap.classList.toggle('fermo-fuori', !e[e.length - 1].isIntersecting)).observe(ap);
  }

  // modulo: la domanda cambia con quello che serve (il resto lo fa base/modulo.js)
  const f = $('.modulo'), testo = f.elements.problema, domanda = $('label[for=problema]', f);
  const DOMANDE = {
    'un climatizzatore nuovo': 'Quali stanze, quanto sono grandi e a che piano siete',
    'l’igienizzazione': 'Quanti climatizzatori avete e dove sono',
    'una riparazione': 'Marca, modello e cosa succede'
  };
  const chiedi = () => { domanda.textContent = testo.dataset.riga = DOMANDE[f.elements.cosa.value]; };
  f.addEventListener('change', chiedi);
  addEventListener('pageshow', chiedi); chiedi();
})();
