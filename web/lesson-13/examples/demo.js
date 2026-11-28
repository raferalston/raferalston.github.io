const slider = document.querySelector('#circle-cx');
const circle = document.querySelector('#editable-circle');
const value = document.querySelector('#cx-value');
const toggle = document.querySelector('#motion-toggle');
const status = document.querySelector('#motion-status');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

function updateCircle() {
  circle.setAttribute('cx', slider.value);
  value.value = slider.value;
}

slider.value = circle.getAttribute('cx');
updateCircle();
slider.addEventListener('input', updateCircle);

function stopMotion() {
  document.body.classList.remove('is-playing');
  toggle.setAttribute('aria-pressed', 'false');
  toggle.textContent = 'Запустить анимацию';
}

function updateMotionPreference() {
  if (reducedMotion.matches) {
    stopMotion();
    toggle.disabled = true;
    status.textContent = 'В настройках устройства выбрано уменьшение движения. Кораблик неподвижен.';
  } else {
    toggle.disabled = false;
    status.textContent = 'Анимация остановлена.';
  }
}

toggle.addEventListener('click', () => {
  const playing = document.body.classList.toggle('is-playing');
  toggle.setAttribute('aria-pressed', String(playing));
  toggle.textContent = playing ? 'Остановить анимацию' : 'Запустить анимацию';
  status.textContent = playing ? 'Анимация запущена.' : 'Анимация остановлена.';
});
reducedMotion.addEventListener('change', updateMotionPreference);
updateMotionPreference();
