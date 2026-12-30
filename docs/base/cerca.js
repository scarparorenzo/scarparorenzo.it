// Ricerca del comune: la usano zone-coperte/ e i quattro moduli (modulo.js). L'elenco sta in comuni.js, che scrive strumenti/genera-zone.py.
window.CERCA = (() => {
  const tipo = {}, tutti = [];
  // e = tutto, c = solo caldaie, n = fuori zona. Le città grandi vicine sono fuori dalla mappa, ma chi le scrive deve avere una risposta
  for (const t of ['e', 'c', 'n']) for (const n of COMUNI[t]) { tipo[n] = t; tutti.push(n); }
  for (const n of ['Milano', 'Pavia', 'Novara', 'Vercelli']) if (!tipo[n]) { tipo[n] = 'n'; tutti.push(n); }
  tutti.sort((a, b) => a.localeCompare(b, 'it'));

  const norma = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/\bs\.?\s/g, 'san ').replace(/[^a-z0-9]/g, '');
  const lontani = (x, y) => { // quante lettere cambiano tra due parole
    const r = Array.from({ length: y.length + 1 }, (_, j) => j);
    for (let i = 1; i <= x.length; i++) {
      let su = r[0]; r[0] = i;
      for (let j = 1; j <= y.length; j++) { const t = r[j]; r[j] = Math.min(r[j] + 1, r[j - 1] + 1, su + (x[i - 1] === y[j - 1] ? 0 : 1)); su = t; }
    }
    return r[y.length];
  };
  // { nome } se è chiaro, altrimenti { simili: [...] }
  function trova(testo) {
    const q = norma(testo.replace(/\((pv|mi)\)\s*$/i, ''));
    if (!q) return { simili: [] };
    const uguale = tutti.find(n => norma(n) === q);
    if (uguale) return { nome: uguale };
    if (q.length < 3) return { simili: [] };
    const inizio = tutti.filter(n => norma(n).startsWith(q));
    if (inizio.length === 1) return { nome: inizio[0] };
    const dentro = inizio.length ? inizio : tutti.filter(n => norma(n).includes(q));
    if (dentro.length) return { simili: dentro.slice(0, 5) };
    const soglia = q.length > 7 ? 2 : 1;
    return { simili: tutti.filter(n => lontani(q, norma(n)) <= soglia).slice(0, 5) };
  }
  const lista = document.getElementById('comuni');
  if (lista) lista.append(...tutti.filter(n => tipo[n] !== 'n').map(n => Object.assign(document.createElement('option'), { value: n })));
  const a = n => (/^a/i.test(n) ? 'ad ' : 'a ') + n;
  // le risposte: le stesse in tutte le pagine. [titolo, dettaglio]
  const RISPOSTE = {
    e: n => [n === 'Vigevano' ? 'Sì, siamo proprio a Vigevano' : 'Sì, lavoriamo anche ' + a(n), 'Per caldaie BAXI, climatizzatori ed elettrodomestici.'],
    c: n => ['Sì, ' + a(n) + ' lavoriamo sulle caldaie BAXI', 'Per climatizzatori ed elettrodomestici, invece, siete fuori zona.'],
    n: n => [n + ' è fuori zona', 'Vi conviene un centro assistenza più vicino a voi.']
  };
  return {
    RISPOSTE,
    tipo, tutti, trova,
    a,
    wa: testo => 'https://wa.me/393208379401' + (testo ? '?text=' + encodeURIComponent(testo) : ''),
    conta: (nome, dati) => { if (window.conta) window.conta(nome, dati); } // statistiche, solo se accettate
  };
})();
