const filters = [...document.querySelectorAll('.filter')];
const cards = [...document.querySelectorAll('.catalog-card')];
const search = document.querySelector('#search');
const count = document.querySelector('#result-count');
let activeFilter = 'all';
function updateCards() {
  const query = search.value.trim().toLocaleLowerCase('pt-BR');
  let visible = 0;
  for (const card of cards) {
    const matches = (activeFilter === 'all' || card.dataset.category === activeFilter) && (!query || `${card.dataset.search} ${card.innerText}`.toLocaleLowerCase('pt-BR').includes(query));
    card.hidden = !matches;
    if (matches) visible++;
  }
  count.textContent = `${visible} ${visible === 1 ? 'referência' : 'referências'}`;
}
filters.forEach(button => button.addEventListener('click', () => {
  activeFilter = button.dataset.filter;
  filters.forEach(item => { const selected = item === button; item.classList.toggle('is-active', selected); item.setAttribute('aria-pressed', String(selected)); });
  updateCards();
}));
search.addEventListener('input', updateCards);
const dialog = document.querySelector('.image-dialog');
const dialogImage = dialog.querySelector('img');
document.querySelectorAll('.card-image').forEach(button => button.addEventListener('click', () => {
  dialogImage.src = button.dataset.image;
  dialogImage.alt = button.getAttribute('aria-label').replace('Ampliar ', '');
  dialog.showModal();
}));
dialog.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
const menu = document.querySelector('.menu-toggle');
const nav = document.querySelector('.site-header nav');
menu.addEventListener('click', () => { const open = menu.getAttribute('aria-expanded') !== 'true'; menu.setAttribute('aria-expanded', String(open)); menu.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu'); nav.classList.toggle('is-open', open); });
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => { menu.setAttribute('aria-expanded', 'false'); menu.setAttribute('aria-label', 'Abrir menu'); nav.classList.remove('is-open'); }));
