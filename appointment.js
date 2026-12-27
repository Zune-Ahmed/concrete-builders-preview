const request = document.querySelector('#request');
const field = request.elements;
const get = id => document.getElementById(id);
const outcome = get('outcome');
const topicKeys = ['office','viewing','land','plans','quote'];
const prompts = [
  'Tell us what you’d like to discuss at our Jolshiri office.',
  'Include your preferred sector, flat size and number of bedrooms.',
  'Share your sector, plot size and any ideas for the building.',
  'Share your preferred area, number of bedrooms, floor and budget.',
  'Share your plot location, size, floor count and any plans you have.'
];
const topicIndex = topicKeys.indexOf(new URLSearchParams(location.search).get('topic'));
field.topic.selectedIndex = Math.max(topicIndex, 0);
const context = get('project-context');
const select = field.project;
const estimateData = new URLSearchParams(location.hash.slice(1));
const attached = estimate(estimateData);
const chosen = () => portfolio.find(p => p.id === select.selectedOptions[0]?.dataset.id);
const suffix = p => p ? '?mode=buy&project=' + encodeURIComponent(p.id) : '';

select.replaceChildren(new Option('No preference', ''));
[...portfolio].sort((a, b) => projectName(a).localeCompare(projectName(b)))
  .forEach(p => {
    const wantedArea = Number(projectQuery.get('area') || estimateData.get('area'));
    const preferred = p.layouts.find(layout => layout.area === wantedArea) || p.layouts[0];
    for (const layout of p.layouts) {
      const label = projectName(p) + ' · ' + projectArea(layout.area);
      const option = new Option(label, label, false, p === selectedProject && preferred === layout);
      option.dataset.id = p.id;
      option.dataset.area = layout.area;
      select.add(option);
    }
  });

function describeProject() {
  const item = chosen();
  const summary = get('project-summary');
  summary.hidden = !item;
  summary.textContent = item ? item.name + ' · ' + item.location + ' · ' + projectArea(Number(select.selectedOptions[0].dataset.area)) : '';
}
describeProject();

function syncProject() {
  describeProject();
  const url = new URL(location.href);
  if (select.value) url.searchParams.set('project', chosen().id);
  else url.searchParams.delete('project');
  if (select.value) url.searchParams.set('area', select.selectedOptions[0].dataset.area);
  else url.searchParams.delete('area');
  if (location.protocol !== 'file:') history.replaceState(null, '', url);
}
function detachEstimate() {
  if (get('attached').hidden) return;
  get('attached').hidden = true;
  field.estimate.value = '';
  history.replaceState(null, '', location.href.split('#')[0]);
}
function updateProjectVisibility(index) {
  const hidden = index === 2 || index === 4;
  if (attached && attached.build !== hidden) detachEstimate();
  context.hidden = hidden;
  select.disabled = hidden;
  if (hidden && select.value) {
    select.value = '';
    syncProject();
  }
}

select.addEventListener('change', () => {
  detachEstimate();
  syncProject();
  get('edit').href = 'estimator.html' + suffix(chosen()) + '#' + estimateData;
});

if (attached) {
  get('attached').hidden = false;
  get('amount').textContent = 'Your estimate · ' + money(attached.total);
  get('summary').textContent = attached.description;
  field.estimate.value = money(attached.total) + ' · ' + attached.description;
  get('edit').href = 'estimator.html' + suffix(chosen()) + '#' + estimateData;
  get('remove').addEventListener('click', detachEstimate);
}

// Netlify injects this field at deploy time when form detection is enabled.
const connected = !!request.querySelector('input[name="form-name"][value="appointments"]');
if (!connected) {
  get('preview').hidden = false;
  get('submit-label').textContent = 'Review Request';
}

const clock = new Intl.DateTimeFormat('en-GB', {
  timeZone:'Asia/Dhaka', year:'numeric', month:'2-digit', day:'2-digit',
  hour:'2-digit', minute:'2-digit', hourCycle:'h23'
});
function refreshHours() {
  const now = Object.fromEntries(clock.formatToParts(new Date()).map(part => [part.type, part.value]));
  const today = now.year + '-' + now.month + '-' + now.day;
  field.date.min = today;
  const date = field.date.value;
  const selected = field.time.value;
  const isFriday = date && new Date(date + 'T00:00:00Z').getUTCDay() === 5;
  const currentMinute = Number(now.hour) * 60 + Number(now.minute);
  field.time.replaceChildren(new Option('Select a time', ''));
  for (let minutes = 9 * 60; minutes < 17 * 60; minutes += 30) {
    if (date === today && minutes <= currentMinute) continue;
    const hour = Math.floor(minutes / 60);
    const label = (hour % 12 || 12) + (minutes % 60 ? ':30' : ':00') + (hour < 12 ? ' am' : ' pm');
    field.time.add(new Option(label, label));
  }
  field.time.value = selected;
  if (field.time.selectedIndex < 0) field.time.selectedIndex = 0;
  let error = '';
  if (date && date < today) error = 'Choose today or a later date.';
  else if (isFriday) error = 'We are closed on Fridays. Choose another day.';
  else if (field.time.options.length === 1) error = 'No times remain today. Choose a later date.';
  field.date.setCustomValidity(error);
  get('date-error').textContent = error;
  field.time.disabled = !!error || !date || field.date.disabled;
}
function updateRequest() {
  const index = field.topic.selectedIndex;
  const meeting = index < 3;
  updateProjectVisibility(index);
  get('guidance').textContent = prompts[index];
  document.querySelectorAll('.meeting').forEach(element => element.hidden = !meeting);
  field.date.disabled = !meeting;
  field.email.required = !meeting;
  get('optional').hidden = !meeting;
  document.querySelector('h1').innerHTML = meeting ? 'Schedule an <em>Appointment</em>' :
    index === 3 ? 'Request <em>Floor Plans</em>' : 'Request a <em>Quote</em>';
  refreshHours();
}
updateRequest();
field.topic.addEventListener('change', updateRequest);
field.date.addEventListener('input', refreshHours);
field.date.addEventListener('focus', refreshHours);
function validatePhone() {
  const raw = field.phone.value.trim();
  const valid = /^\+?[\d() .-]+$/.test(raw) && /^\d{7,15}$/.test(raw.replace(/\D/g,''));
  const error = raw && valid ? '' : 'Enter a phone number with 7 to 15 digits.';
  field.phone.setCustomValidity(error);
  get('phone-error').textContent = error;
}
field.phone.addEventListener('blur', validatePhone);
field.phone.addEventListener('input', () => {
  field.phone.setCustomValidity('');
  get('phone-error').textContent = '';
});

const send = request.querySelector('button[type="submit"]');
request.addEventListener('submit', async event => {
  event.preventDefault();
  if (send.disabled) return;
  validatePhone();
  refreshHours();
  if (!request.reportValidity()) return;
  const meeting = !field.date.disabled;
  const payload = new FormData(request);
  const summary = [field.topic.value, field.project.value, meeting && (field.date.value + ' · ' + field.time.value + ' (Dhaka)'),
    field.name.value, field.phone.value, field.email.value, field.estimate.value, field.message.value];
  get('failure').textContent = '';
  if (connected) {
    send.disabled = true;
    get('submit-label').textContent = 'Sending…';
    try {
      const response = await fetch('/', {
        method:'POST',
        headers:{'Content-Type':'application/x-www-form-urlencoded'},
        body:new URLSearchParams(payload).toString(),
        signal:AbortSignal.timeout(20000)
      });
      if (!response.ok) throw new Error('Submission failed');
    } catch {
      get('failure').textContent = 'We couldn’t confirm receipt. Please try again or call +880 1769 004 033.';
      return;
    } finally {
      send.disabled = false;
      get('submit-label').textContent = 'Send Request';
    }
  }
  request.hidden = true;
  outcome.hidden = false;
  outcome.querySelector('h2').textContent = connected ? 'Request sent' : 'Review your request';
  get('status').textContent = !connected ? 'Preview only. Your details have not been sent.' :
    meeting ? 'Thank you. Our team will contact you to confirm a meeting time.' :
    'Thank you. Our team will follow up with you about your enquiry.';
  get('review').textContent = summary.filter(Boolean).join('\n');
  outcome.querySelector('button').textContent = connected ? 'Return home' : 'Edit details';
  outcome.focus({preventScroll:true});
  outcome.scrollIntoView({block:'center'});
});
outcome.querySelector('button').addEventListener('click', () => {
  if (connected) location.href = 'index.html';
  else {
    request.hidden = false;
    outcome.hidden = true;
    field.topic.focus();
  }
});
