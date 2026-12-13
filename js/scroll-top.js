(() => {
  const button = document.createElement('button');
  button.className = 'volver-arriba';
  button.type = 'button';
  button.setAttribute('aria-label', 'Volver arriba');
  button.title = 'Volver arriba';
  button.innerHTML = '<span aria-hidden="true">↑</span>';
  document.body.append(button);

  const updateVisibility = () => {
    button.classList.toggle('visible', window.scrollY > 220);
  };
  window.addEventListener('scroll', updateVisibility, { passive: true });
  updateVisibility();

  button.addEventListener('click', () => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
  });
})();

