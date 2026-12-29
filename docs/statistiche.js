// Statistiche delle visite con Umami: niente cookie, niente nomi, e solo dopo "Accetta" nel banner dei cookie.
// Finché la persona non accetta, il sito non si collega a Umami.
var CODICE = '411d452e-05e4-45c4-ba76-628eddd16f23';
(function () {
  var K = 'statistiche', SEI_MESI = 184 * 864e5, acceso = false;
  var nonTracciare = navigator.doNotTrack === '1' || window.doNotTrack === '1';

  // La risposta resta sul dispositivo e vale sei mesi, poi si chiede di nuovo.
  function leggi() {
    try {
      var v = (localStorage.getItem(K) || '').split('|'), eta = Date.now() - Number(v[1]);
      return (v[0] === 'si' || v[0] === 'no') && eta >= 0 && eta < SEI_MESI ? v[0] : '';
    } catch (e) { return ''; }
  }
  function scrivi(v) {
    try {
      localStorage.setItem(K, v + '|' + Date.now());
      if (v === 'si') localStorage.removeItem('umami.disabled');
      else localStorage.setItem('umami.disabled', '1');   // ferma subito anche una pagina già collegata
      return true;
    } catch (e) { return false; }
  }

  function accendi() {
    if (acceso || nonTracciare || location.hostname !== 'scarparorenzo.it') return;
    acceso = true;
    var s = document.createElement('script');
    s.defer = true; s.src = 'https://cloud.umami.is/script.js';
    s.setAttribute('data-website-id', CODICE);
    s.setAttribute('data-do-not-track', 'true');
    s.setAttribute('data-exclude-hash', 'true');     // dopo il # passa il comune cercato in home: non deve uscire da lì
    s.setAttribute('data-salt-rotation', 'daily');   // il codice del visitatore cambia ogni giorno
    // Quello che succede mentre Umami si carica (es. il comune cercato dalla home) aspetta qui.
    var attesa = [];
    window.conta = function (nome, dati) { if (window.umami) window.umami.track(nome, dati); else if (attesa) attesa.push([nome, dati]); };
    s.addEventListener('load', function () { var c = attesa || []; attesa = null; c.forEach(function (x) { window.conta(x[0], x[1]); }); });
    s.addEventListener('error', function () { attesa = null; });
    document.head.appendChild(s);
    document.addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('a[href]');
      if (!a) return;
      var h = a.getAttribute('href'), nome =
        h.indexOf('tel:') === 0 ? 'Chiamata' :
        h.indexOf('https://wa.me/') === 0 ? 'WhatsApp' :
        h.indexOf('mailto:') === 0 ? 'Email' :
        h.indexOf('https://maps.app.goo.gl/') === 0 ? 'Google Maps' :
        h.indexOf('https://g.page/') === 0 ? 'Recensione' : '';
      if (nome) window.conta(nome, { da: a.closest('.barra') ? 'barra in basso' : 'pagina' });
    });
  }

  if (leggi() === 'si') accendi();

  // Pagina privacy: qui la scelta si vede e si cambia. Il banner non serve.
  var b = document.getElementById('scelta-statistiche'), stato = document.getElementById('scelta-stato');
  if (b && stato) {
    var mostra = function () {
      var v = leggi();
      stato.textContent = 'Statistiche: ' + (nonTracciare ? 'rifiutate, perché nel browser avete attivato "Non tenere traccia".' :
        v === 'si' ? 'accettate.' : v === 'no' ? 'rifiutate.' : 'spente, non avete ancora scelto.');
      b.hidden = nonTracciare;
    };
    b.addEventListener('click', function (e) {
      var t = e.target.closest('[data-scelta]');
      if (!t) return;
      if (!scrivi(t.getAttribute('data-scelta'))) { stato.textContent = 'Il vostro browser non permette di salvare la scelta, quindi le statistiche restano spente.'; return; }
      if (leggi() === 'si') accendi();
      mostra();
    });
    mostra();
    return;
  }

  // Banner dei cookie: solo a chi non ha ancora risposto e può salvare la risposta.
  if (leggi() || nonTracciare) return;
  try { localStorage.setItem(K + '-prova', '1'); localStorage.removeItem(K + '-prova'); } catch (e) { return; }
  var r = document.createElement('section');
  r.className = 'consenso'; r.setAttribute('aria-label', 'Cookie e privacy');
  r.innerHTML = '<button class="consenso__chiudi" type="button" data-scelta="no" aria-label="Chiudi e rifiuta">×</button>' +
    '<h2>Cookie e privacy</h2>' +
    '<p>Usiamo tecnologie simili ai cookie per ricordare la vostra scelta e, se accettate, per le statistiche sulle visite con un servizio di terze parti. Chiudendo con la X rifiutate. <a href="/privacy/#t-cookie">Cookie policy</a></p>' +
    '<div><button class="tasto tasto--chiaro" type="button" data-scelta="no">Rifiuta</button><button class="tasto tasto--chiaro" type="button" data-scelta="si">Accetta</button></div>';
  r.addEventListener('click', function (e) {
    var t = e.target.closest('[data-scelta]');
    if (!t) return;
    scrivi(t.getAttribute('data-scelta'));
    if (t.getAttribute('data-scelta') === 'si') accendi();
    r.remove();
  });
  document.body.insertBefore(r, document.querySelector('.barra') || null);
})();
