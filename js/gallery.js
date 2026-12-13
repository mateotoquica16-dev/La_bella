(() => {
  const viewer = document.createElement('div');
  viewer.className = 'visor-foto';
  viewer.setAttribute('role', 'dialog');
  viewer.setAttribute('aria-modal', 'true');
  viewer.setAttribute('aria-label', 'Contenido ampliado');
  viewer.innerHTML = '<button class="visor-cerrar" type="button" aria-label="Cerrar">×</button><div class="visor-contenido"></div>';
  document.body.append(viewer);

  const content = viewer.querySelector('.visor-contenido');
  const closeButton = viewer.querySelector('.visor-cerrar');
  const close = () => {
    viewer.classList.remove('abierto', 'visor-tarjeta');
    document.body.classList.remove('foto-abierta');
    content.replaceChildren();
  };
  const openImage = (image) => {
    const largeImage = document.createElement('img');
    largeImage.src = image.currentSrc || image.src;
    largeImage.alt = image.alt || 'Imagen ampliada';
    content.replaceChildren(largeImage);
    viewer.classList.remove('visor-tarjeta');
    viewer.classList.add('abierto');
    document.body.classList.add('foto-abierta');
    closeButton.focus();
  };
  const openCard = (card) => {
    const copy = card.cloneNode(true);
    content.replaceChildren(copy);
    viewer.classList.add('visor-tarjeta', 'abierto');
    document.body.classList.add('foto-abierta');
    closeButton.focus();
  };

  document.addEventListener('click', (event) => {
    const galleryImage = event.target.closest('.tarjeta-foto img');
    if (galleryImage) {
      event.preventDefault();
      openImage(galleryImage);
      return;
    }
    const whaleCard = event.target.closest('.tarjetas .tarjeta');
    if (whaleCard) {
      openCard(whaleCard);
      return;
    }
    const letterImage = event.target.closest('.carta img, body > img');
    if (letterImage && document.querySelector('.carta')) {
      openImage(letterImage);
      return;
    }
    const centralImage = event.target.closest('.imagenCentral');
    if (centralImage) openImage(centralImage);
  });

  closeButton.addEventListener('click', close);
  viewer.addEventListener('click', (event) => {
    if (event.target === viewer) close();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && viewer.classList.contains('abierto')) close();
  });
})();
