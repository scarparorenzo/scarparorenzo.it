(() => {
  const $ = (s, d = document) => d.querySelector(s), $$ = (s, d = document) => [...d.querySelectorAll(s)];
  const calmo = matchMedia('(prefers-reduced-motion: reduce)'), stretto = matchMedia('(max-width:599px)');

  // settori: il campo toccato si allarga, gli altri gli fanno posto, l'oggetto si accende
  const palco = $('.palco'), campi = $$('.s', palco), di = k => campi.find(s => s.dataset.k === k);
  const LENTO = 'cubic-bezier(.22,.8,.24,1)', DUR = 640;
  campi.forEach(s => {
    const a = $('.nome', s), n = document.createElement('span'), id = $('.txt', s).id;
    n.className = 'nome'; n.id = id + '-n'; n.textContent = a.textContent;
    const q = document.createElement('button'), g = document.createElement('span');
    q.type = 'button'; q.className = 'tocco'; q.setAttribute('aria-labelledby', n.id); q.setAttribute('aria-controls', id);
    g.className = 'segno'; g.setAttribute('aria-hidden', 'true');
    a.replaceWith(n, q, g);
    q.onclick = () => apri(palco.dataset.a === s.dataset.k ? '' : s.dataset.k);
  });
  // l'ordine da tastiera e' quello che si vede; si riordina a corsa finita e il campo aperto o col fuoco non si sposta mai (perderebbe transizioni e fuoco)
  function ordina() {
    const v = (stretto.matches ? (palco.dataset.a === 'e' ? 'eck' : 'cek') : palco.dataset.a === 'k' ? 'cke' : palco.dataset.a === 'e' ? 'cek' : 'cke').split('').map(di);
    if (v.every((s, i) => palco.children[i] === s)) return;
    const fuoco = v.find(s => s.contains(document.activeElement)), aperto = di(palco.dataset.a);
    if (fuoco && aperto && fuoco !== aperto) return;
    const fermo = aperto || fuoco || v[0], i = v.indexOf(fermo);
    v.slice(0, i).forEach(s => fermo.before(s));
    v.slice(i + 1).reduce((p, s) => (p.after(s), s), fermo);
  }
  let attesa = 0;
  const TAMBURO = '.cest,.p1,.p2,.p3,.h2o';
  function stato(k) {
    campi.forEach(s => {
      const si = s.dataset.k === k;
      if (s.classList.contains('mosso')) { // si ferma da dov'e', senza scatti
        const giro = $$(TAMBURO, s), ora = giro.map(e => getComputedStyle(e).transform);
        s.classList.remove('mosso');
        if (!calmo.matches) giro.forEach((e, i) => e.animate([{ transform: ora[i] }, { transform: getComputedStyle(e).transform }], { duration: 700, easing: 'cubic-bezier(.2,.7,.2,1)' }));
      }
      s.classList.toggle('aperto', si); s.classList.toggle('piccolo', !!k && !si);
      $('.tocco', s).setAttribute('aria-expanded', si);
    });
    palco.dataset.a = k; clearTimeout(attesa);
    if (calmo.matches || palco.classList.contains('fermo')) ordina(); else attesa = setTimeout(ordina, 900);
  }
  const pezzi = campi.flatMap(s => ['.fondo', '.fig', '.nome'].map(c => $(c, s))), canna = $('.canna'), figC = $('.c .fig');
  const misura = () => pezzi.map(e => e.getBoundingClientRect());
  const quotaCanna = () => { const f = figC.getBoundingClientRect(); return (canna.getBoundingClientRect().top - f.top) / f.width; };
  let vive = [];
  let sopra = null;
  function apri(k) {
    if (calmo.matches) return stato(k);
    const era = palco.dataset.a, prima = misura(), qPrima = quotaCanna(); // comprese le posizioni a meta' corsa: un tocco rapido riparte da li'
    vive.forEach(a => a.cancel()); vive = []; $$('.fantasma', palco).forEach(e => e.remove());
    const chiude = era && di(era), copia = chiude && fantasma(chiude, prima);
    stato(k);
    // il campo che si apre passa sopra agli altri; se si chiude soltanto, sopra resta quello che si chiude
    if (sopra) sopra.classList.remove('sopra');
    sopra = di(k || era); if (sopra) sopra.classList.add('sopra');
    const dopo = misura(), qDopo = quotaCanna(), op = { duration: DUR, easing: LENTO };
    pezzi.forEach((e, i) => {
      const a = prima[i], z = dopo[i], x = a.left - z.left, y = a.top - z.top, s = a.width / z.width;
      // il fondo cambia misura davvero: gli angoli restano tondi a ogni fotogramma
      if (e.classList.contains('fondo')) vive.push(e.animate([{ inset: `${y}px ${z.right - a.right}px ${z.bottom - a.bottom}px ${x}px` }, { inset: '0px' }], op));
      else vive.push(e.animate([{ transform: `translate(${x}px,${y}px) scale(${s})` }, { transform: 'translate(0,0) scale(1)' }], op));
    });
    vive.push(canna.animate([{ transform: `translateY(${(qPrima - qDopo) * dopo[pezzi.indexOf(figC)].width}px)` }, { transform: 'none' }], op));
    // il tondo + / - non attraversa il campo: ricompare al posto nuovo
    campi.forEach(c => { vive.push($('.segno', c).animate([{ opacity: 0, transform: 'scale(.5)' }, { opacity: 1, transform: 'none' }], { duration: 320, delay: 240, fill: 'backwards', easing: LENTO })); });
    palco.classList.add('muove'); vive[0].onfinish = () => { palco.classList.remove('muove'); if (sopra) sopra.classList.remove('sopra'); sopra = null; };
    if (copia) { $('.fondo', chiude).append(copia); copia.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 220, fill: 'forwards' }).onfinish = () => copia.remove(); }
    const s = di(k);
    if (s) {
      s.classList.add('mosso');
      vive.push($('.txt', s).animate([{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'none' }], { duration: 360, delay: 260, fill: 'backwards', easing: 'ease-out' }));
    }
  }
  // l'arredo del campo che si chiude svanisce al suo posto, invece di sparire di colpo
  function fantasma(s, prima) {
    const r = prima[pezzi.indexOf($('.fondo', s))], amb = $('.amb', s), cs = getComputedStyle(amb), d = document.createElement('div'), a = document.createElement('div');
    d.className = 'fantasma'; a.className = 'amb'; d.style.cssText = `width:${r.width}px;height:${r.height}px`;
    a.style.backgroundImage = cs.backgroundImage; a.style.opacity = cs.opacity; d.append(a); return d;
  }
  palco.addEventListener('keydown', e => { if (e.key === 'Escape' && palco.dataset.a) { const s = di(palco.dataset.a); apri(''); $('.tocco', s).focus(); } });
  palco.classList.add('fermo'); stato(''); void palco.offsetWidth;
  requestAnimationFrame(() => palco.classList.remove('fermo'));
  stretto.addEventListener('change', ordina);
  // gli ambienti si caricano a pagina ferma, cosi' la prima apertura non aspetta
  const tenute = [];
  addEventListener('load', () => setTimeout(() => {
    const m = innerWidth < 600 ? ['tel', 'tel', 'tel'] : innerWidth < 900 ? ['tel', 'pc', 'tel'] : ['pc', 'pc', 'pc'];
    ['cucina', 'salotto', 'lavanderia'].forEach((n, i) => { const im = new Image(); im.src = `base/img/${n}-${m[i]}.webp`; im.decode().catch(() => {}); tenute.push(im); });
  }, 400));
  // fuori dallo schermo tutto si ferma
  if ('IntersectionObserver' in window) new IntersectionObserver(e => palco.classList.toggle('fermo-fuori', !e[e.length - 1].isIntersecting)).observe(palco);

  // il furgone parte da Vigevano, una volta sola
  const m = $('.mappa'), f = $('.furgone', m);
  if ('IntersectionObserver' in window && !calmo.matches) {
    f.classList.add('pronto');
    const o = new IntersectionObserver(e => { if (e.some(x => x.isIntersecting)) { o.disconnect(); f.classList.replace('pronto', 'parte'); } }, { threshold: .35 });
    o.observe(m);
  }
})();
