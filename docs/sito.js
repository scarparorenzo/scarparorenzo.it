// Apre e chiude il menu sul telefono.
(function () {
  var menu = document.getElementById('menu');
  if (!menu) return;
  var bottone = menu.querySelector('.apri');
  if (!bottone) return;
  function chiudi() { menu.classList.remove('aperto'); bottone.setAttribute('aria-expanded', 'false'); bottone.textContent = 'Menu'; }
  bottone.addEventListener('click', function () {
    var aperto = menu.classList.toggle('aperto');
    bottone.setAttribute('aria-expanded', aperto ? 'true' : 'false');
    bottone.textContent = aperto ? 'Chiudi' : 'Menu';
  });
  menu.querySelectorAll('.voci a').forEach(function (a) { a.addEventListener('click', chiudi); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') chiudi(); });
})();
