(() => {
  const photos = [...document.querySelectorAll('.project-figma .pf-photo img')];
  if (!photos.length) return;
  const en = document.documentElement.lang.startsWith('en');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const dialog = document.createElement('dialog');
  dialog.className = 'pf-view';
  dialog.setAttribute('aria-label', en ? 'Project images' : 'Изображения проекта');
  dialog.innerHTML = '<div class="pf-frame"><img alt="" draggable="false"><button type="button" class="pf-close" autofocus><svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path d="M5 5L19 19M19 5L5 19" fill="none" stroke="currentColor" stroke-width="1.8"/></svg></button></div>';
  document.body.append(dialog);
  const frame = dialog.firstElementChild;
  const image = frame.querySelector('img');
  const close = frame.querySelector('button');
  close.setAttribute('aria-label', en ? 'Close' : 'Закрыть');
  let index, origin, closing = false, revision = 0;
  let scale = 1, x = 0, y = 0, moved = false;
  const points = new Map();
  function zoom(value, dx = 0, dy = 0) {
    scale = Math.max(1, Math.min(4, value));
    const limit = (v, size) => Math.sign(v) * Math.min(Math.abs(v), size * (scale - 1) / 2);
    x = limit(dx, frame.offsetWidth);
    y = limit(dy, frame.offsetHeight);
    image.style.transform = 'translate(' + x + 'px,' + y + 'px) scale(' + scale + ')';
  }
  function fit() {
    const gap = dialog.clientWidth < 768 ? 12 : 40;
    const ratio = image.naturalWidth / image.naturalHeight || photos[index].naturalWidth / photos[index].naturalHeight || 1;
    const width = Math.min(dialog.clientWidth - gap * 2, (dialog.clientHeight - gap * 2) * ratio);
    frame.style.width = width + 'px';
    frame.style.height = width / ratio + 'px';
    frame.classList.toggle('inside', dialog.clientWidth < 768 && (dialog.clientWidth - width) / 2 < 40);
    zoom(1);
  }
  function motion(back) {
    const from = photos[origin].getBoundingClientRect();
    const to = frame.getBoundingClientRect();
    const start = {transform:'translate(' + (from.left-to.left+(from.width-to.width)/2) + 'px,' +
      (from.top-to.top+(from.height-to.height)/2) + 'px) scale(' + from.width/to.width + ',' + from.height/to.height + ')', opacity:0.25};
    const end = {transform:'none',opacity:1};
    const frames = origin === index ? [start,end] : [{opacity:0},{opacity:1}];
    return frame.animate(back ? frames.reverse() : frames, {
      duration: reduced.matches ? 0 : back ? 270 : 420, easing:'cubic-bezier(.22,1,.36,1)'
    });
  }
  function show(n, initial = false) {
    const id = ++revision;
    index = (n + photos.length) % photos.length;
    const source = photos[index];
    image.alt = source.alt;
    image.src = source.src;
    if (initial) {
      origin = index;
      dialog.showModal();
      fit();
      motion(false);
    }
    image.decode().catch(() => {
      if (id === revision && source.currentSrc !== image.src) image.src = source.currentSrc;
    }).then(() => { if (id === revision && dialog.open) fit(); });
  }
  function dismiss() {
    if (closing || !dialog.open) return;
    closing = true;
    dialog.classList.add('leaving');
    motion(true).finished.then(() => {
      dialog.close();
      dialog.classList.remove('leaving');
      points.clear();
      closing = moved = false;
      revision++;
    });
  }
  dialog.oncancel = e => { e.preventDefault(); dismiss(); };
  dialog.onclick = e => {
    if (close.contains(e.target)) return dismiss();
    if (moved) return;
    if (scale > 1) zoom(1);
    else dismiss();
  };
  dialog.onkeydown = e => {
    if (closing) return;
    if (e.key === 'ArrowLeft') show(index - 1);
    if (e.key === 'ArrowRight') show(index + 1);
    if (e.key === '+' || e.key === '=') zoom(scale + .5);
    if (e.key === '-') zoom(scale - .5);
  };
  const distance = () => {
    const [a,b] = points.values();
    return Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY) || 1;
  };
  dialog.onpointerdown = e => {
    moved = false;
    if (e.target !== image) return;
    points.set(e.pointerId,e);
    image.setPointerCapture(e.pointerId);
  };
  dialog.onpointermove = e => {
    const old = points.get(e.pointerId);
    if (!old) return;
    const pinch = points.size === 2;
    const before = pinch && distance();
    points.set(e.pointerId,e);
    if (!pinch && old.clientX === e.clientX && old.clientY === e.clientY) return;
    if (pinch) zoom(scale * distance()/before,x,y);
    else if (scale > 1) zoom(scale,x+e.clientX-old.clientX,y+e.clientY-old.clientY);
    else return;
    moved = true;
  };
  dialog.onpointerup = dialog.onpointercancel = e => points.delete(e.pointerId);
  window.addEventListener('resize', () => { if (dialog.open) fit(); });
  photos.forEach((photo,i) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'pf-open';
    button.setAttribute('aria-label',(en ? 'Enlarge ' : 'Увеличить ') + (photo.alt || i+1));
    button.setAttribute('aria-haspopup','dialog');
    button.onclick = () => show(i,true);
    photo.parentElement.append(button);
  });
})();
