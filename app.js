const menu = document.querySelector('.menu');
const navigation = document.querySelector('#nav');

function setMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  navigation.classList.toggle('open', open);
}

menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') === 'false'));
navigation.addEventListener('click', (event) => {
  if (event.target.closest('a')) setMenu(false);
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    menu.focus();
  }
});

const filters = Array.from(document.querySelectorAll('[data-filter]'));
const cards = Array.from(document.querySelectorAll('[data-kind]'));
const count = document.querySelector('.count');

function filterProjects(active) {
  filters.forEach((button) => button.setAttribute('aria-pressed', String(button === active)));
  cards.forEach((card) => {
    card.hidden = active.dataset.filter !== 'all' && active.dataset.filter !== card.dataset.kind;
  });
  count.textContent = '프로젝트 ' + cards.filter((card) => !card.hidden).length + '개';
}

filters.forEach((button) => button.addEventListener('click', () => filterProjects(button)));
filterProjects(filters[0]);
