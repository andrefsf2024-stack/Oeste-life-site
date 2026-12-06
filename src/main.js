import './style.css';

// Menu móvel
const toggle = document.getElementById('navToggle');
const menu = document.getElementById('menu');
const setMenu = (open) => {
  toggle.setAttribute('aria-expanded', String(open));
  menu.classList.toggle('is-open', open);
};
toggle.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
menu.addEventListener('click', (e) => e.target.closest('a') && setMenu(false));

// Barra de navegação com fundo após sair do hero
const nav = document.getElementById('nav');
const onScroll = () => nav.classList.toggle('is-solid', window.scrollY > 40);
onScroll();
window.addEventListener('scroll', onScroll, { passive: true });

// Galeria: espaços reservados. Para adicionar conteúdo real, preencher a lista.
// Exemplo: { type: 'image', src: '/galeria/01.webp', alt: 'Descrição' }
const items = [];
const SLOTS = 6;
const gallery = document.getElementById('gallery');
for (let i = 0; i < SLOTS; i++) {
  const item = items[i];
  const el = document.createElement('figure');
  el.className = 'slot' + (i === 0 ? ' slot--wide' : '');
  if (item?.type === 'image') {
    el.innerHTML = `<img src="${item.src}" alt="${item.alt ?? ''}" loading="lazy" />`;
  } else {
    el.innerHTML = `<figcaption>${i === 0 ? 'Vídeo' : 'Imagem'} em breve</figcaption>`;
  }
  gallery.appendChild(el);
}

document.getElementById('year').textContent = new Date().getFullYear();
