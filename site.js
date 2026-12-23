const slides = [
  ['Our community', 'Indiana Swahili Muslim Community', 'In Indianapolis, Swahili-speaking Muslim families come together to share their faith, language, and traditions.', 'images/p4.JPG'],
  ['Our mission', 'Faith in everyday life', 'Gatherings give children a place to learn from elders and families a place to build friendships. Compassion and service guide how we care for one another.', 'images/p2.JPG'],
  ['Our current project', 'A place for burial close to home', 'In December 2026, ISM bought plots at West Newton Cemetery. We plan to purchase more plots at the same cemetery.', 'images/indianapolis-map.webp'],
  ['Working together', 'Who can help us take the next step?', 'We welcome introductions to local cemeteries and groups that have purchased burial plots. Members and partners can reach us through the community website.', 'images/p3.JPG']
];
const byId = id => document.getElementById(id);
const deck = byId('deck');
let index = 0;
function showSlide(position) {
  index = Math.min(slides.length - 1, Math.max(0, position));
  const [topic, title, copy, image] = slides[index];
  byId('topic').textContent = topic;
  byId('title').textContent = title;
  byId('copy').textContent = copy;
  byId('slideimg').src = image;
  const mapLink = byId('deckmap');
  mapLink.hidden = index !== 2;
  byId('mapcredits').hidden = index !== 2;
  byId('slideimg').style.objectFit = index === 2 ? 'contain' : '';
  byId('slideimg').style.borderRadius = index === 2 ? '0' : '';
  byId('count').textContent = (index + 1) + ' of ' + slides.length;
  byId('prev').disabled = index === 0;
  byId('next').textContent = index === slides.length - 1 ? 'Finish' : 'Next';
}
byId('present').onclick = () => { showSlide(0); deck.showModal(); };
byId('close').onclick = () => deck.close();
byId('prev').onclick = () => showSlide(index - 1);
byId('next').onclick = () => index === slides.length - 1 ? deck.close() : showSlide(index + 1);
deck.addEventListener('keydown', event => {
  if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
    event.preventDefault();
    showSlide(index + (event.key === 'ArrowRight' ? 1 : -1));
  }
});
