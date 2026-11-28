const menu = document.querySelector('.menu-button');
const navigation = document.querySelector('#navigation');
menu.addEventListener('click', () => {
  const open = menu.getAttribute('aria-expanded') === 'true';
  menu.setAttribute('aria-expanded', String(!open));
  menu.setAttribute('aria-label', open ? 'Open menu' : 'Close menu');
  navigation.classList.toggle('is-open', !open);
});
navigation.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  menu.setAttribute('aria-expanded', 'false');
  menu.setAttribute('aria-label', 'Open menu');
  navigation.classList.remove('is-open');
}));

const dialog = document.querySelector('#image-dialog');
document.querySelectorAll('button[data-image]').forEach(button => button.addEventListener('click', () => {
  const source = button.querySelector('img');
  const large = dialog.querySelector('img');
  large.src = button.dataset.image;
  large.alt = source?.alt ?? button.dataset.alt ?? button.textContent.trim();
  dialog.showModal();
}));
dialog.querySelector('.close-dialog').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
