// Contatti: l'anteprima del messaggio e la nota sull'apparecchio. Il resto del modulo sta in base/modulo.js
(() => {
  const f = document.getElementById('modulo'), scelto = f.elements.apparecchio, nota = document.getElementById('nota-apparecchio'), fumetto = document.querySelector('.fumetto');
  const VUOTE = { comune: 'Comune', apparecchio: 'Cosa avete', problema: 'Cosa succede' };
  const NOTE = { caldaia: 'Per le caldaie siamo specializzati BAXI.', elettrodomestico: 'Ripariamo gli elettrodomestici del gruppo Electrolux.' };
  function aggiorna() {
    const r = f.righe();
    fumetto.querySelectorAll('p').forEach(p => {
      const k = p.dataset.r, piena = !!r[k];
      if (piena && p.classList.contains('vuota')) { p.classList.remove('entra'); void p.offsetWidth; p.classList.add('entra'); }
      p.classList.toggle('vuota', !piena); p.textContent = r[k] || VUOTE[k] + ': …';
    });
    nota.textContent = NOTE[scelto.value] || '';
    const s = scelto.value === 'caldaia' ? 'caldaie' : '';
    if ((f.dataset.settore || '') !== s) { f.dataset.settore = s; f.rispondi(); }
  }
  f.addEventListener('input', aggiorna); f.addEventListener('change', aggiorna);
  addEventListener('pageshow', aggiorna); aggiorna();
})();
