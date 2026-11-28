const motion = matchMedia('(prefers-reduced-motion: reduce)');

function updateLayers() {
  document.querySelectorAll('[data-speed]').forEach((layer) => {
    const speed = Number(layer.dataset.speed);
    const shift = motion.matches ? 0 : window.scrollY * speed;
    layer.style.setProperty('--shift', `${shift}px`);
  });
}

window.addEventListener('scroll', updateLayers, { passive: true });
motion.addEventListener('change', updateLayers);
updateLayers();
