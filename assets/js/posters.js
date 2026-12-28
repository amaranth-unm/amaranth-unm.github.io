(() => {
  const viewer = document.querySelector('#poster-viewer');
  if (!viewer || !viewer.showModal) return;

  const posters = [...document.querySelectorAll('.poster-open')];
  const preview = new Image();
  const title = viewer.querySelector('#poster-viewer-title');
  const count = viewer.querySelector('#poster-count');
  const description = viewer.querySelector('.poster-description');
  const credit = viewer.querySelector('.poster-credit');
  const original = viewer.querySelector('.poster-original');
  let current = 0;

  function show(index) {
    current = (index + posters.length) % posters.length;
    const link = posters[current];
    const source = link.querySelector('img');
    const caption = link.closest('figure').querySelector('figcaption');
    const note = caption.querySelector('p');
    preview.alt = note ? source.alt : '';
    preview.src = link.href;
    if (!preview.isConnected) viewer.querySelector('.poster-view').prepend(preview);
    original.href = link.href;
    count.textContent = (current + 1) + ' / ' + posters.length;
    title.textContent = caption.querySelector('strong').textContent;
    description.textContent = note?.textContent || source.alt;
    credit.replaceChildren(caption.querySelector('a, span').cloneNode(true));
    viewer.scrollTop = 0;
  }

  posters.forEach((link, index) => {
    link.setAttribute('aria-haspopup', 'dialog');
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey || event.button) return;
      event.preventDefault();
      show(index);
      viewer.showModal();
    });
  });

  viewer.querySelectorAll('[data-move]').forEach(button => {
    button.addEventListener('click', () => show(current + Number(button.dataset.move)));
  });
  viewer.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft') show(current - 1);
    if (event.key === 'ArrowRight') show(current + 1);
  });
  viewer.querySelector('[data-close]').addEventListener('click', () => viewer.close());
  viewer.addEventListener('click', event => {
    if (event.target === viewer) viewer.close();
  });
})();
