(() => {
  const photos = Array.from(document.querySelectorAll('.project-figma .pf-photo img'));
  if (!photos.length) return;
  const en = document.documentElement.lang.startsWith('en');
  const dialog = document.createElement('dialog');
  dialog.className = 'pf-view';
  dialog.setAttribute('aria-label', en ? 'Project images' : 'Изображения проекта');
  dialog.innerHTML = '<img alt=""><button type="button" class="pf-close" autofocus>×</button><button type="button" class="pf-prev">←</button><button type="button" class="pf-next">→</button><span aria-live="polite"></span>';
  document.body.append(dialog);
  const image = dialog.querySelector('img');
  const [close, prev, next] = dialog.querySelectorAll('button');
  let index = 0;
  function show(n) {
    index = (n + photos.length) % photos.length;
    const source = photos[index];
    image.alt = source.alt;
    image.src = source.src;
    dialog.querySelector('span').textContent = (index + 1) + ' / ' + photos.length;
  }
  close.ariaLabel = en ? 'Close' : 'Закрыть';
  prev.ariaLabel = en ? 'Previous' : 'Предыдущее';
  next.ariaLabel = en ? 'Next' : 'Следующее';
  prev.onclick = () => show(index - 1);
  next.onclick = () => show(index + 1);
  close.onclick = () => dialog.close();
  dialog.onclick = e => { if (e.target === dialog) dialog.close(); };
  dialog.onkeydown = e => {
    if (e.key === 'ArrowLeft') prev.click();
    if (e.key === 'ArrowRight') next.click();
  };
  photos.forEach((photo, i) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'pf-open';
    button.ariaLabel = (en ? 'Enlarge ' : 'Увеличить ') + (photo.alt || i + 1);
    button.setAttribute('aria-haspopup','dialog');
    button.onclick = () => { show(i); dialog.showModal(); };
    photo.parentElement.append(button);
  });
})();
