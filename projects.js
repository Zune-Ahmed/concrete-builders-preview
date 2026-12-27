const grid = document.querySelector('.project-grid');
const statusButtons = [...document.querySelectorAll('[data-filter]')];
const searchInput = document.querySelector('#project-search');
const sectorSelect = document.querySelector('#sector');
const clearButton = document.querySelector('#clear-filters');
const emptyNote = document.querySelector('#empty');
const countNote = document.querySelector('#count');

const sectors = [...new Set(portfolio.map(item => item.sector).filter(Boolean))].sort();
const state = { status: 'all', sector: '', q: '' };

function bedroomRange(item) {
  const beds = item.layouts.map(layout => layout.bedrooms);
  const min = Math.min(...beds);
  const max = Math.max(...beds);
  return (min === max ? String(min) : min + '–' + max) + (max === 1 ? ' bedroom' : ' bedrooms');
}

const cards = portfolio.map((item, index) => {
  const card = document.querySelector('#card').content.firstElementChild.cloneNode(true);
  const image = card.querySelector('img');
  if (index > 2) image.loading = 'lazy';
  image.src = item.image;
  image.alt = item.alt;
  card.querySelector('.concept-label').textContent = item.imageType;
  if (!item.gallery.length) card.classList.add('plan-only');
  image.style.objectPosition = item.position || 'center';
  card.querySelector('.stage').textContent = item.status;
  card.querySelector('h2').textContent = item.name;
  card.querySelector('.location').textContent = item.location;
  card.querySelector('.card-spec').textContent = projectRange(item) + '  ·  ' + bedroomRange(item);
  grid.append(card);
  return card;
});

if (sectorSelect) {
  sectors.forEach(sector => {
    const option = document.createElement('option');
    option.value = sector;
    option.textContent = 'Sector ' + sector;
    sectorSelect.append(option);
  });
}

function readUrl() {
  const params = new URLSearchParams(location.search);
  const status = params.get('status');
  const sector = params.get('sector');
  state.status = categories.includes(status) ? status : 'all';
  state.sector = sectors.includes(sector) ? sector : '';
  state.q = (params.get('q') || '').trim();
}

function writeUrl(push) {
  const params = new URLSearchParams();
  if (state.status !== 'all') params.set('status', state.status);
  if (state.sector) params.set('sector', state.sector);
  if (state.q) params.set('q', state.q);
  const query = params.toString();
  const url = location.pathname + (query ? '?' + query : '') + location.hash;
  try {
    history[push ? 'pushState' : 'replaceState'](state, '', url);
  } catch (error) {
    /* file: URLs block the History API; filters still work */
  }
}

function render() {
  statusButtons.forEach(button => {
    button.setAttribute('aria-pressed', String(button.dataset.filter === state.status));
  });
  if (sectorSelect && sectorSelect.value !== state.sector) sectorSelect.value = state.sector;
  if (searchInput && searchInput.value !== state.q) searchInput.value = state.q;

  let count = 0;
  cards.forEach((card, index) => {
    const item = portfolio[index];
    card.hidden = !matchesProject(item, state.status, state.sector, state.q);
    if (!card.hidden) count++;
    const params = new URLSearchParams({ project: item.id });
    if (state.status !== 'all') params.set('status', state.status);
    if (state.sector) params.set('sector', state.sector);
    if (state.q) params.set('q', state.q);
    card.href = 'project.html?' + params;
  });

  emptyNote.hidden = count > 0;
  if (!count) emptyNote.querySelector('span').textContent = state.status === 'upcoming' && !portfolio.some(item => item.status === 'upcoming')
    ? 'No upcoming projects have been announced yet.' : 'No projects match those filters.';
  if (countNote) countNote.textContent = count + (count === 1 ? ' project' : ' projects');
}

function update(push) {
  render();
  writeUrl(push);
}

searchInput.addEventListener('input', () => {
  state.q = searchInput.value;
  update(false);
});

if (sectorSelect) {
  sectorSelect.addEventListener('change', () => {
    state.sector = sectorSelect.value;
    update(true);
  });
}

statusButtons.forEach(button => {
  button.addEventListener('click', () => {
    if (button.dataset.filter === state.status) return;
    state.status = button.dataset.filter;
    update(true);
  });
});

if (clearButton) {
  clearButton.addEventListener('click', () => {
    state.status = 'all';
    state.sector = '';
    state.q = '';
    update(true);
    if (searchInput) searchInput.focus();
  });
}

window.addEventListener('popstate', () => {
  readUrl();
  render();
});

readUrl();
render();
