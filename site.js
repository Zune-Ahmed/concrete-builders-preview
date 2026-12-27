const hero = document.querySelector('.hero');
const slides = [...document.querySelectorAll('.slides img')];
const gallery = document.querySelector('#gallery');
const largeImage = document.querySelector('#large-image');
const enquiry = document.querySelector('#enquiry');
const thumbnails = slides.map((slide, index) => {
  const button = document.createElement('button');
  button.setAttribute('aria-label', slide.dataset.name);
  button.addEventListener('click', () => displaySlide(index, true));
  const image = new Image();
  image.alt = '';
  image.src = slide.src;
  button.append(image);
  document.querySelector('.thumbnails').append(button);
  return button;
});
let coverIndex = 0;
let galleryIndex = 0;
const pad = value => String(value).padStart(2, '0');

function displaySlide(index, enlarged) {
  const next = (index + slides.length) % slides.length;
  const slide = slides[next];
  if (enlarged) {
    galleryIndex = next;
    thumbnails.forEach((button, i) => button.setAttribute('aria-pressed', String(i === next)));
    largeImage.src = slide.src;
    largeImage.alt = slide.alt;
    document.querySelector('#image-name').textContent = pad(next + 1) + '  /  ' + slide.dataset.name;
  } else {
    slides[coverIndex].classList.remove('current');
    coverIndex = next;
    slide.classList.add('current');
    document.querySelector('#slide-caption').textContent = slide.dataset.name;
    document.querySelector('#index').textContent = pad(next + 1);
    document.querySelector('.track').style.setProperty('--offset', next * 100 + '%');
    document.querySelector('#slide-status').textContent =
      slide.dataset.name + ', ' + (next + 1) + ' of ' + slides.length;
  }
}

function moveSlide(delta) {
  const index = gallery.open ? galleryIndex : coverIndex;
  displaySlide(index + delta, gallery.open);
}
for (const area of [hero, gallery]) {
  area.querySelector('.prev').addEventListener('click', () => moveSlide(-1));
  area.querySelector('.next').addEventListener('click', () => moveSlide(1));
  let start;
  area.addEventListener('touchstart', event => {
    start = event.touches.length === 1 ? event.touches[0] : null;
  }, {passive:true});
  area.addEventListener('touchend', event => {
    if (!start) return;
    const dx = event.changedTouches[0].clientX - start.clientX;
    const dy = event.changedTouches[0].clientY - start.clientY;
    if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 2) moveSlide(dx < 0 ? 1 : -1);
    start = null;
  });
}
document.querySelectorAll('[data-gallery]').forEach(button => {
  button.addEventListener('click', () => {
    const requested = button.dataset.gallery;
    displaySlide(requested === 'current' ? coverIndex : Number(requested), true);
    gallery.showModal();
  });
});

document.addEventListener('keydown', event => {
  if (event.altKey || event.metaKey || event.ctrlKey || enquiry.open) return;
  if (gallery.open || (active === 0 && !header.classList.contains('expanded'))) {
    if (event.key === 'ArrowLeft') moveSlide(-1);
    if (event.key === 'ArrowRight') moveSlide(1);
  }
});

const topics = {
  buyer: {
    title: 'Find a flat in Jolshiri',
    copy: 'Call or email our sales team for floor plans, prices and viewing times. Include your preferred size, budget and move-in date if you know them.',
    subject: 'Apartment enquiry in Jolshiri',
    body: 'I am interested in buying an apartment in Jolshiri. Could you share your available flats, floor plans and prices?'
  },
  owner: {
    title: 'Tell us about your plot',
    copy: 'Call or email us about developing your land in Jolshiri. Your sector, plot size and plans for the building are a good starting point.',
    subject: 'Building on my plot in Jolshiri',
    body: 'I own a plot in Jolshiri and would like to discuss building on it. Could we arrange a meeting?'
  }
};

document.querySelectorAll('[data-enquiry]').forEach(button => {
  button.addEventListener('click', () => {
    const topic = topics[button.dataset.enquiry];
    document.querySelector('#enquiry-title').textContent = topic.title;
    document.querySelector('#enquiry-copy').textContent = topic.copy;
    document.querySelector('#meet').href = 'appointment.html?topic=' + (button.dataset.enquiry === 'buyer' ? 'viewing' : 'land');
    enquiry.querySelector('.email').href = 'mailto:info@concretebuildersbd.com?subject=' +
      encodeURIComponent(topic.subject) + '&body=' + encodeURIComponent('Hello Concrete Builders,\n\n' + topic.body + '\n\n');
    enquiry.showModal();
  });
});
document.querySelectorAll('dialog').forEach(dialog => {
  dialog.querySelector('.dismiss').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const bounds = dialog.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right ||
        event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
  });
});
