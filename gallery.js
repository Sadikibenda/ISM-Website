const events = [...document.querySelectorAll('section[data-year]')];
const filters = document.querySelector('#years');
const years = [...new Set(events.map(event => event.dataset.year))];
years.sort((a, b) => Number(b) - Number(a));

for (const year of ['All years', ...years]) {
  const button = document.createElement('button');
  button.textContent = year;
  button.setAttribute('aria-pressed', year === 'All years');
  button.onclick = () => {
    for (const item of filters.children) item.setAttribute('aria-pressed', item === button);
    for (const event of events) {
      event.hidden = year !== 'All years' && event.dataset.year !== year;
    }
  };
  filters.append(button);
}

const viewer = document.querySelector('dialog');
const photo = viewer.querySelector('#photo');
const previous = viewer.querySelector('#prev');
const next = viewer.querySelector('#next');
let photos = [];
let current = 0;

function showPhoto(index) {
  current = (index + photos.length) % photos.length;
  const image = photos[current];
  photo.src = image.src;
  photo.alt = image.alt;
  const title = image.closest('section').querySelector('h2').textContent;
  viewer.querySelector('#position').textContent = title + ' · ' + (current + 1) + ' of ' + photos.length;
  previous.disabled = next.disabled = photos.length === 1;
}

for (const image of document.querySelectorAll('.grid img')) {
  const button = document.createElement('button');
  image.replaceWith(button);
  button.append(image);
  button.onclick = () => {
    photos = [...document.querySelectorAll('section:not([hidden]) .grid img')];
    showPhoto(photos.indexOf(image));
    viewer.showModal();
  };
}

viewer.querySelector('#close').onclick = () => viewer.close();
previous.onclick = () => showPhoto(current - 1);
next.onclick = () => showPhoto(current + 1);
viewer.addEventListener('keydown', event => {
  if (event.key === 'ArrowLeft') previous.click();
  if (event.key === 'ArrowRight') next.click();
});
