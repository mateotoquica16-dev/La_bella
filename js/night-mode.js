(() => {
  const root = document.documentElement;
  const storageKey = 'la-bella-theme';
  let savedTheme = null;
  try { savedTheme = localStorage.getItem(storageKey); } catch (_) {}
  const prefersNight = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  const applyTheme = (theme) => {
    const isNight = theme === 'night';
    root.dataset.theme = isNight ? 'night' : 'day';
    const button = document.querySelector('.boton-tema');
    if (button) {
      button.setAttribute('aria-pressed', String(isNight));
      button.setAttribute('aria-label', isNight ? 'Cambiar a modo día' : 'Cambiar a modo noche');
      button.title = isNight ? 'Cambiar a modo día' : 'Cambiar a modo noche';
      button.querySelector('.icono-tema').textContent = isNight ? '☀️' : '🌙';
      button.querySelector('.texto-tema').textContent = isNight ? 'Día' : 'Noche';
    }
  };

  applyTheme(savedTheme || (prefersNight ? 'night' : 'day'));
  const nav = document.querySelector('.navegador');
  if (!nav) return;
  const button = document.createElement('button');
  button.className = 'boton-tema';
  button.type = 'button';
  button.innerHTML = '<span class="icono-tema" aria-hidden="true">🌙</span><span class="texto-tema">Noche</span>';
  nav.append(button);
  applyTheme(root.dataset.theme);

  button.addEventListener('click', () => {
    const nextTheme = root.dataset.theme === 'night' ? 'day' : 'night';
    applyTheme(nextTheme);
    try { localStorage.setItem(storageKey, nextTheme); } catch (_) {}
  });
})();
