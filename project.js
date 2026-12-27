function showProject(item) {
  const find = selector => document.querySelector(selector);
  const params = new URLSearchParams(location.search);
  const status = categories.includes(params.get('status')) ? params.get('status') : '';
  const sector = params.get('sector') || '';
  const query = params.get('q') || '';
  const filterParams = new URLSearchParams();
  if (status) filterParams.set('status', status);
  if (sector) filterParams.set('sector', sector);
  if (query) filterParams.set('q', query);
  const filterQuery = filterParams.toString();
  const extra = filterQuery ? '&' + filterQuery : '';

  const filtered = portfolio.filter(p => matchesProject(p, status, sector, query));
  const back = find('.return');
  back.href = 'projects.html' + (filterQuery ? '?' + filterQuery : '');
  back.lastChild.textContent = ' ' + (status
    ? status[0].toUpperCase() + status.slice(1) + ' projects'
    : 'Our Projects');

  document.title = projectName(item) + ' | Concrete Builders';
  find('article').hidden = false;
  find('.project-copy h1').textContent = item.name;
  if (item.name.length > 28) find('.project-copy h1').classList.add('long-title');
  find('.eyebrow').textContent = [item.status, item.progress && (item.progress.endsWith('%')
    ? item.progress + ' complete' : item.progress)].filter(Boolean).join(' · ');
  if (item.coords) {
    find('.map-link').hidden = false;
    find('.map-link').href = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(item.coords);
  }
  find('.location').textContent = item.location;
  const description = find('.description');
  if (item.landmark) description.textContent = item.landmark;
  else description.hidden = true;
  find('#range').textContent = projectRange(item);
  for (const [selector, value] of [['#delivery', item.handover], ['#start', item.start]]) {
    if (value) find(selector).textContent = value;
    else find(selector).parentElement.hidden = true;
  }
  find('#plot-size').textContent = item.features[0].replace(' plot', '');
  find('#structure').textContent = item.features[1];
  find('#direction').textContent = item.layouts[0].facing;
  if (item.status === 'completed') find('#delivery-label').textContent = 'Handed over';
  find('#discuss').href = 'appointment.html?topic=office' + projectSuffix;
  find('.contact-link').href = find('#discuss').href;

  const grid = find('.plan-grid');
  item.plans.forEach(plan => {
    const button = document.createElement('button');
    button.className = 'plan-view';
    button.dataset.src = plan.src;
    button.dataset.caption = plan.caption;
    const preview = new Image();
    preview.alt = item.name + ' · ' + plan.caption;
    preview.src = plan.thumb;
    preview.loading = 'lazy';
    const caption = document.createElement('span');
    caption.textContent = plan.caption + ' · Enlarge';
    button.append(preview, caption);
    grid.append(button);
    grid.hidden = false;
  });
  setupGallery(item);

  for (const feature of item.features.slice(2)) {
    const li = document.createElement('li');
    li.textContent = feature;
    find('.project-features ul').append(li);
  }

  const sizes = find('.sizes');
  item.layouts.forEach(layout => {
    const size = document.createElement(item.layouts.length > 1 ? 'button' : 'div');
    size.textContent = projectArea(layout.area);
    if (item.layouts.length > 1) size.addEventListener('click', () => chooseSize(layout));
    sizes.append(size);
  });
  function chooseSize(layout) {
    sizes.querySelectorAll('button').forEach((btn, i) => {
      btn.setAttribute('aria-pressed', String(layout === item.layouts[i]));
      grid.children[i].hidden = item.layouts[i] !== layout;
    });
    for (const key of ['bedrooms', 'bathrooms', 'balconies']) {
      find('#' + key).textContent = layout[key];
    }
    find('#plans').href = 'appointment.html?topic=plans' + projectSuffix + '&area=' + layout.area;
    const estimate = new URLSearchParams({ area: layout.area, bedrooms: layout.bedrooms >= 5 ? "5+" : layout.bedrooms });
    if (['North', 'South', 'East', 'West'].includes(layout.facing)) estimate.set('facing', layout.facing);
    find('#estimate-link').href = 'estimator.html?mode=buy' + projectSuffix + '#' + estimate;
  }
  chooseSize(item.layouts[0]);

  const copyLink = find('#copy-link');
  copyLink.hidden = false;
  const copyStatus = find('#copy-status');
  copyLink.addEventListener('click', async () => {
    const link = new URL('project.html', location.href);
    link.searchParams.set('project', item.id);
    const url = link.href;
    try {
      await navigator.clipboard.writeText(url);
      copyStatus.textContent = 'Link copied';
    } catch (error) {
      window.prompt('Copy this link:', url);
      copyStatus.textContent = 'Copy the link shown';
    }
  });

  const index = filtered.indexOf(item);
  const next = filtered.length > 1 ? filtered[(index + 1) % filtered.length] : null;
  find('#next-project').hidden = !next;
  if (next) {
    find('#next-name').textContent = next.name;
    find('#next-project').href = 'project.html?project=' + encodeURIComponent(next.id) + extra;
  }
}

if (selectedProject) showProject(selectedProject);
else document.querySelector('#missing').hidden = false;

function setupGallery(item) {
  const gallery = item.gallery.length ? item.gallery : item.plans;
  const cover = document.querySelector('.cover');
  const conceptLabel = cover?.querySelector('.concept-label');
  const media = document.querySelector('.media');
  const thumbnails = media?.querySelector('.thumbnails');
  let current = 0;
  let mode = 'gallery'; // 'gallery' | 'plan'

  const dialog = document.querySelector('.gallery-dialog');
  const zoomButton = dialog.querySelector('.zoom-plan');
  const img = dialog.querySelector('img');
  const label = dialog.querySelector('.concept-label');
  const prevBtn = dialog.querySelector('.prev');
  const nextBtn = dialog.querySelector('.next');
  const closeBtn = dialog.querySelector('.close');
  const viewport = dialog.querySelector('.viewport');

  // --- Thumbnail helpers ---
  function selectThumb(i) {
    thumbnails?.querySelectorAll('button').forEach((b, j) =>
      b.setAttribute('aria-pressed', j === i ? 'true' : 'false'));
  }

  if (thumbnails && gallery.length > 1) {
    gallery.forEach((g, i) => {
      const btn = document.createElement('button');
      btn.setAttribute('aria-pressed', 'false');
      btn.setAttribute('aria-label', `Select image ${i + 1}: ${g.alt || ''}`);
      const thumb = document.createElement('img');
      thumb.src = g.thumb;
      thumb.alt = '';
      btn.appendChild(thumb);
      btn.addEventListener('click', () => {
        showSlide(i);
      });
      thumbnails.appendChild(btn);
    });
  }

  if (gallery.length < 2) thumbnails.hidden = true;
  showSlide(0);
  cover.addEventListener('click', () => {
    if (item.gallery.length) openDialog('gallery', current);
    else document.querySelector('.plan-view').click();
  });

  function openDialog(m, index) {
    mode = m;
    if (m === "gallery") current = index;
    const isGallery = mode === 'gallery';
    prevBtn.hidden = !isGallery || gallery.length === 1;
    nextBtn.hidden = !isGallery || gallery.length === 1;
    if (isGallery) showSlide(current);
    dialog.classList.remove('zoomed');
    dialog.classList.toggle('plan-mode', !isGallery);
    zoomButton.hidden = isGallery;
    zoomButton.textContent = 'Zoom in';
    dialog.showModal();
    viewport.scrollTo(0, 0);
  }

  function showSlide(i) {
    current = i;
    const g = gallery[i];
    const coverImg = cover.querySelector('img');
    cover.classList.toggle('plan-only', !item.gallery.length || g.caption.includes('layout'));
    coverImg.src = g.src;
    coverImg.alt = g.alt || g.caption;
    conceptLabel.textContent = g.caption;
    img.src = g.src;
    img.alt = g.alt || '';
    label.textContent = g.caption || '';
    selectThumb(i);
  }

  function go(dir) {
    current = (current + dir + gallery.length) % gallery.length;
    showSlide(current);
  }

  function closeDialog() {
    dialog.close();
    dialog.classList.remove('zoomed');
  }

  // --- Dialog events ---
  prevBtn.addEventListener('click', () => go(-1));
  nextBtn.addEventListener('click', () => go(1));
  closeBtn.addEventListener('click', closeDialog);

  dialog.addEventListener('keydown', (e) => {
    if (mode !== 'gallery' || gallery.length < 2) return;
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1); }
    if (e.key === 'ArrowRight') { e.preventDefault(); go(1); }
  });

  // Backdrop click
  dialog.addEventListener('click', (e) => {
    if (e.target === dialog || e.target === viewport) closeDialog();
  });

  // Swipe
  let touchStartX = 0;
  dialog.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].clientX;
  }, { passive: true });
  dialog.addEventListener('touchend', (e) => {
    if (mode !== 'gallery' || gallery.length < 2) return;
    const dx = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
  }, { passive: true });

  // --- Plan view buttons ---
  document.querySelectorAll('.plan-view').forEach((btn) => {
    btn.setAttribute('aria-label', `View plan: ${btn.dataset.caption || ''}`);
    btn.addEventListener('click', () => {
      img.src = btn.dataset.src;
      img.alt = btn.dataset.caption || '';
      label.textContent = btn.dataset.caption || '';
      openDialog('plan', 0);
    });
  });

  function zoom() {
    if (mode !== 'plan') return;
    const zoomed = dialog.classList.toggle('zoomed');
    zoomButton.textContent = zoomed ? 'Fit plan' : 'Zoom in';
    viewport.scrollTo(zoomed ? (viewport.scrollWidth - viewport.clientWidth) / 2 : 0, 0);
  }
  img.addEventListener('click', zoom);
  zoomButton.addEventListener('click', zoom);
}
