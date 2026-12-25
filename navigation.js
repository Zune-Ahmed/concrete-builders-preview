const header = document.querySelector('.header');
const toggle = document.querySelector('.menu-toggle');
const navLinks = [...document.querySelectorAll('#navigation a')];
const localLinks = navLinks.filter(link => link.getAttribute("href").startsWith("#"));
const sections = localLinks.map(link => document.querySelector(link.hash));

function setMenu(open) {
  header.classList.toggle('expanded', open);
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
}

toggle.addEventListener('click', event => {
  const opening = !header.classList.contains('expanded');
  setMenu(opening);
  if (opening && event.detail === 0) navLinks[0].focus();
});
document.addEventListener('click', event => {
  if (!toggle.contains(event.target)) setMenu(false);
});
document.addEventListener('focusin', event => {
  if (!header.contains(event.target)) setMenu(false);
});
matchMedia('(max-width:1050px)').addEventListener('change', () => setMenu(false));

let active = 0;
function updateHeader() {
  if (!sections.length) return;
  header.classList.toggle('solid', window.scrollY > 40);
  const bottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
  const current = bottom ? sections.length - 1 :
    sections.findLastIndex(section => section.getBoundingClientRect().top <= window.innerHeight * .35);
  if (current >= 0 && current !== active) {
    localLinks[active].removeAttribute('aria-current');
    localLinks[current].setAttribute('aria-current', 'location');
    active = current;
  }
}
window.addEventListener('scroll', updateHeader, {passive:true});
window.addEventListener('resize', updateHeader);
updateHeader();

document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && header.classList.contains('expanded')) {
    setMenu(false);
    toggle.focus();
  }
});
document.querySelector('#year').textContent = new Date().getFullYear();
