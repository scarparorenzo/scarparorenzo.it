// Statistiche delle visite con Umami: niente cookie, niente nomi, solo totali.
// Finché CODICE è vuoto non si carica niente e non si conta niente.
var CODICE = '';
(function () {
  if (!CODICE || location.hostname !== 'scarparorenzo.it') return;
  var s = document.createElement('script');
  s.defer = true; s.src = 'https://cloud.umami.is/script.js';
  s.setAttribute('data-website-id', CODICE);
  s.setAttribute('data-do-not-track', 'true');
  document.head.appendChild(s);
  window.conta = function (nome, dati) { if (window.umami) window.umami.track(nome, dati); };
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
})();
