const menuButton = document.querySelector('.menu-button');
const navLinks = document.querySelector('.nav-links');

menuButton.addEventListener('click', () => {
  const open = navLinks.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(open));
});

navLinks.addEventListener('click', () => {
  navLinks.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
});

document.querySelector('.contact-form').addEventListener('submit', (event) => {
  event.preventEvent ? event.preventEvent() : event.preventDefault();
  alert('Mensagem enviada com sucesso!');
  event.currentTarget.reset();
});
