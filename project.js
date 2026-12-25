function showProject(item) {
  const find = selector => document.querySelector(selector);
  const status = statusQuery() === item.status ? item.status : null;
  const filtered = status ? portfolio.filter(p => p.status === status) : portfolio;
  if (status) {
    find('.return').href = 'projects.html?status=' + status;
    find('.return').lastChild.textContent = ' ' + status[0].toUpperCase() + status.slice(1) + ' projects';
  }
  document.title = projectName(item) + ' | Concrete Builders';
  find('article').hidden = false;
  find('.project-copy h1').textContent = item.name;
  find('.eyebrow').textContent = item.status;
  find('.location').textContent = item.location;
  find('.description').textContent = item.description;
  find('.sample-note').hidden = !item.sample;
  find('#range').textContent = projectRange(item);
  find('#delivery').textContent = item.handover;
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

  const sizes = item.layouts.map((layout, index) => {
    const button = document.createElement('button');
    button.textContent = projectArea(layout.area);
    button.addEventListener('click', () => chooseSize(index));
    find('.sizes').append(button);
    return button;
  });
  function chooseSize(index) {
    const layout = item.layouts[index];
    sizes.forEach((button, i) => button.setAttribute('aria-pressed', index === i));
    for (const key of ['bedrooms','bathrooms','balconies']) {
      find('#' + key).textContent = layout[key];
    }
    find('#plans').href = 'appointment.html?topic=plans' + projectSuffix + '&area=' + layout.area;
    const params = new URLSearchParams({area:layout.area, bedrooms:layout.bedrooms});
    find('#estimate-link').href = 'estimator.html?mode=buy' + projectSuffix + '#' + params;
  }
  chooseSize(0);
  const next = filtered[(filtered.indexOf(item) + 1) % filtered.length];
  find('#next-project').hidden = next === item;
  find('#next-name').textContent = next.name;
  find('#next-project').href = 'project.html?project=' + encodeURIComponent(next.id) +
    (status ? '&status=' + status : '');
}

if (selectedProject) showProject(selectedProject);
else document.querySelector('#missing').hidden = false;
