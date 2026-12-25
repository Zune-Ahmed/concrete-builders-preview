const grid = document.querySelector('.project-grid');
const filters = document.querySelectorAll('[data-filter]');
const cards = portfolio.map((item, index) => {
  const card = document.querySelector('#card').content.firstElementChild.cloneNode(true);
  const image = card.querySelector('img');
  if (index > 2) image.loading = 'lazy';
  image.src = item.image;
  image.style.objectPosition = item.position || 'center';
  card.querySelector('.stage').textContent = item.status;
  card.querySelector('h2').textContent = item.name;
  card.querySelector('.location').textContent = item.location;
  card.querySelector('.card-spec').textContent = projectRange(item) + (item.sample ? '  ·  Sample project' : '');
  grid.append(card);
  return card;
});

function filterProjects() {
  const status = categories.includes(statusQuery()) ? statusQuery() : 'all';
  filters.forEach(button => button.setAttribute('aria-pressed', button.dataset.filter === status));
  let count = 0;
  cards.forEach((card, index) => {
    const item = portfolio[index];
    card.hidden = status !== 'all' && item.status !== status;
    if (!card.hidden) count++;
    const params = new URLSearchParams({project:item.id});
    if (status !== 'all') params.set('status', status);
    card.href = 'project.html?' + params;
  });
  document.querySelector('.sample-note').hidden = !portfolio.some(item => item.sample);
  document.querySelector('#empty').hidden = count > 0;
  document.querySelector('#count').textContent = count + (count === 1 ? ' project' : ' projects');
}
filters.forEach(button => button.addEventListener('click', () => {
  if (button.getAttribute('aria-pressed') === 'true') return;
  const url = new URL(location.href);
  if (button.dataset.filter === 'all') url.searchParams.delete('status');
  else url.searchParams.set('status', button.dataset.filter);
  history.pushState(null, '', url);
  filterProjects();
}));
window.addEventListener('popstate', filterProjects);
filterProjects();
