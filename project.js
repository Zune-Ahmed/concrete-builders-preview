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
  find('.eyebrow').textContent = item.status;
  find('.location').textContent = item.location;
  const description = find('.description');
  if (item.landmark) description.textContent = item.landmark;
  else description.hidden = true;
  find('#range').textContent = projectRange(item);
  find('#delivery').textContent = item.handover;
  find('#start').textContent = item.start;
  find('#flats').textContent = item.flats;
  find('#parking').textContent = item.parking;
  find('#direction').textContent = item.layouts.map(layout => layout.facing).join(', ');
  if (item.status === 'completed') find('#delivery-label').textContent = 'Handed over';
  find('#discuss').href = 'appointment.html?topic=office' + projectSuffix;
  find('.contact-link').href = find('#discuss').href;

  const zoom = find('dialog');
  for (const image of [find('.cover img'), zoom.querySelector('img')]) {
    image.src = item.image;
    image.alt = item.alt;
    image.style.objectPosition = item.position || 'center';
  }
  find('.cover').addEventListener('click', () => zoom.showModal());
  zoom.addEventListener('click', event => {
    if (event.target !== zoom.querySelector('img')) zoom.close();
  });

  for (const feature of item.features) {
    const li = document.createElement('li');
    li.textContent = feature;
    find('.project-features ul').append(li);
  }

  const sizes = find('.sizes');
  for (const layout of item.layouts) {
    const size = document.createElement('div');
    size.className = 'size';
    size.textContent = projectArea(layout.area) + ' · Facing ' + layout.facing;
    sizes.append(size);
  }
  function chooseSize(layout) {
    for (const key of ['bedrooms', 'bathrooms', 'balconies']) {
      find('#' + key).textContent = layout[key];
    }
    find('#plans').href = 'appointment.html?topic=plans' + projectSuffix + '&area=' + layout.area;
    const estimate = new URLSearchParams({ area: layout.area, bedrooms: layout.bedrooms });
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
