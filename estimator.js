const calculator = document.querySelector('#calculator');
const fields = calculator.elements;
const get = id => document.getElementById(id);
const initial = new URLSearchParams(location.hash.slice(1));
const mode = initial.get('mode') || new URLSearchParams(location.search).get('mode');
const defaults = {area: '', other: '0'};
const values = {
  buy: {...defaults, rate: rates.buy ?? ''},
  build: {...defaults, rate: rates.build ?? ''}
};
let currentMode;

function updateEstimate() {
  const building = currentMode === 'build';
  get('ask-rate').href = 'appointment.html?topic=' + (building ? 'quote' : 'plans' + projectSuffix + (selectedProject ? '&area=' + encodeURIComponent(fields.area.value) : ''));
  const data = new FormData(calculator);
  const result = estimate(data);
  const floors = Number(data.get('floors') ?? 1);
  const size = fields.area.valueAsNumber * floors;
  get('size').textContent = size > 0 && fields.area.validity.valid && fields.floors.validity.valid
    ? number.format(size) + ' sq ft' : '—';
  get('base').textContent = result ? money(result.base) : '—';
  get('total').textContent = result ? money(result.total) : 'BDT —';
  for (const name of ['parking','other']) {
    get(name).textContent = fields[name].validity.valid ? money(Number(data.get(name))) : '—';
  }
  get('print').hidden = !result;
  get('estimate-help').textContent = result
    ? 'Planning estimate only. Our team can confirm the scope, rates and final price in writing.'
    : 'Enter an area and a rate, and check the amounts above to see your estimate.';
}

function changeMode() {
  const next = fields.mode.value;
  if (currentMode) {
    for (const name of Object.keys(values[currentMode])) values[currentMode][name] = fields[name].value;
  }
  currentMode = next;
  const building = next === 'build';
  document.querySelectorAll('[data-mode]').forEach(block => {
    block.hidden = block.dataset.mode !== next;
    block.querySelectorAll('input, select').forEach(field => field.disabled = block.hidden);
  });
  for (const [name, value] of Object.entries(values[next])) fields[name].value = value;
  get('area-label').textContent = building ? 'Built-up area per floor (sq ft)' : 'Apartment size (sq ft)';
  get('base-label').textContent = building ? 'Construction cost' : 'Apartment price';
  get('rate-note').textContent = rates[next] == null
    ? 'Enter your own rate in BDT per sq ft or use a quote from our team. Final rates and charges are agreed individually.'
    : 'Adjust the starting rate for your project. All amounts are in Bangladeshi taka.';
  get('extras-note').textContent = building
    ? 'Use the average floor area if floors differ. Add only costs outside the construction rate. Land value is excluded.'
    : 'Enter parking and other charges only if they are separate from the apartment rate.';
  get('project-reference').hidden = building || !selectedProject;
  if (selectedProject) get('project-reference').textContent = projectName(selectedProject);
  get('ask-rate').textContent = building ? 'Request a construction quote' : 'Request plans and pricing';
  updateEstimate();
}

fields.mode.value = mode === 'build' ? 'build' : 'buy';
changeMode();
for (const key of ['area','rate','floors','parking','other','bedrooms','floor','facing']) {
  if (initial.has(key) && !fields[key].disabled) fields[key].value = initial.get(key);
}
updateEstimate();

calculator.addEventListener('input', event => {
  if (event.target.name === 'mode') changeMode();
  else updateEstimate();
});
calculator.addEventListener('reset', event => {
  event.preventDefault();
  values[currentMode] = {...defaults, rate: rates[currentMode] ?? ''};
  for (const [name,value] of Object.entries(values[currentMode])) fields[name].value = value;
  for (const input of calculator.querySelectorAll('[data-mode]:not([hidden]) input')) input.value = input.defaultValue;
  if (currentMode === 'buy') fields.bedrooms.value = fields.facing.value = '';
  updateEstimate();
});
calculator.addEventListener('submit', event => {
  event.preventDefault();
  const data = new FormData(calculator);
  if (!estimate(data)) return;
  const topic = currentMode === 'build' ? 'land' : 'office';
  const project = currentMode === 'buy' ? projectSuffix : '';
  location.href = 'appointment.html?topic=' + topic + project + '#' + new URLSearchParams(data);
});
get('print').addEventListener('click', () => window.print());
