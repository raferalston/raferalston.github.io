const header = document.querySelector('.site-header');
const button = header.querySelector('.menu-button');
const nav = header.querySelector('#site-nav');
const mobile = window.matchMedia('(max-width: 600px)');

function setMenu(open) {
  button.setAttribute('aria-expanded', String(open));
  nav.hidden = mobile.matches && !open;
}

button.addEventListener('click', () => {
  setMenu(button.getAttribute('aria-expanded') !== 'true');
});

header.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && button.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    button.focus();
  }
});

nav.addEventListener('click', (event) => {
  const link = event.target.closest('a[href^="#"]');
  if (!link || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
    return;
  }

  const target = document.getElementById(link.hash.slice(1));
  if (target) {
    setMenu(false);
    target.focus({ preventScroll: true });
  }
});

function updateLayout() {
  const focusWasInNav = nav.contains(document.activeElement);
  const focusWasOnButton = document.activeElement === button;
  button.hidden = !mobile.matches;
  setMenu(false);

  if (mobile.matches && focusWasInNav) {
    button.focus();
  } else if (!mobile.matches && focusWasOnButton) {
    nav.querySelector('a').focus();
  }
}

mobile.addEventListener('change', updateLayout);
updateLayout();
