const menu = document.querySelector('.menu');
const links = document.querySelector('.links');

function setMenu(open) {
  links.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', open);
  menu.textContent = open ? 'Close' : 'Menu';
}
menu.addEventListener('click', () => setMenu(!links.classList.contains('open')));
links.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });

document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && links.classList.contains('open')) { setMenu(false); menu.focus(); }
});

// Highlight the link for the section on screen
const spy = new IntersectionObserver(entries => {
  entries.filter(e => e.isIntersecting).forEach(e => {
    links.querySelectorAll('a').forEach(a => {
      if (a.hash === '#' + e.target.id) a.setAttribute('aria-current', 'true');
      else a.removeAttribute('aria-current');
    });
  });
}, { rootMargin: '-40% 0px -55% 0px' });
document.querySelectorAll('main section').forEach(s => spy.observe(s));

// Scroll reveal (content stays visible if JavaScript fails)
const reveal = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('show'); reveal.unobserve(e.target); }
  });
});
document.querySelectorAll('h2, article, .facts').forEach(el => {
  el.classList.add('reveal');
  reveal.observe(el);
});

document.querySelector('#form').addEventListener('submit', e => {
  e.preventDefault();
  const status = document.querySelector('#status');
  const name = e.target.elements.name.value.trim();
  if (!name) {
    status.textContent = 'Please enter your name.';
    e.target.elements.name.focus();
    return;
  }
  status.textContent = `Thanks, ${name}. This is a demo form, so nothing was sent. Please call or WhatsApp us.`;
  e.target.reset();
});

document.querySelector('#year').textContent = new Date().getFullYear();