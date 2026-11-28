function moveGallery(direction) {
  const gallery = document.querySelector('#gallery');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  gallery.scrollBy({
    left: direction * gallery.clientWidth * 0.8,
    behavior: reduced.matches ? 'instant' : 'smooth',
  });
}

document.querySelectorAll('[data-direction]').forEach((button) => {
  button.addEventListener('click', () => {
    moveGallery(Number(button.dataset.direction));
  });
});

document.querySelector('.controls').hidden = false;
