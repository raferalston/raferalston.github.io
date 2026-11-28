const counterValue = document.querySelector("#counter-value");
const counterStatus = document.querySelector("#counter-status");
const replayButton = document.querySelector("#counter-replay");
let hasStarted = false;

function setCounterPhase(phase, message) {
  counterStatus.dataset.phase = phase;
  counterStatus.textContent = message;
  replayButton.disabled = phase !== "done";
}

function showCounter(value) {
  counterValue.textContent = String(Math.round(value));
}

function animateCount(settings) {
  const current = { value: 0 };
  const message = "Счёт завершён. " + settings.goal + " проектов.";
  showCounter(current.value);
  setCounterPhase("running", "Счётчик считает.");
  anime.animate(current, {
    value: settings.goal, duration: settings.duration, ease: "linear",
    onUpdate: () => showCounter(current.value),
    onComplete: () => setCounterPhase("done", message),
  });
}

function observeEntry(element, start) {
  const observer = new IntersectionObserver(entries => {
    if (entries.some(entry => entry.intersectionRatio >= 0.5)) {
      observer.disconnect();
      start();
    }
  }, { threshold: 0.5 });
  observer.observe(element);
}

function startCounter() {
  if (counterStatus.dataset.phase === "running") return;
  hasStarted = true;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    showCounter(countSettings.goal);
    setCounterPhase("done", "Счёт завершён. " + countSettings.goal + " проектов.");
  } else {
    animateCount(countSettings);
  }
}

if (typeof window.anime?.animate !== "function") {
  showCounter(countSettings.goal);
  setCounterPhase("missing", "Библиотека не загрузилась. Показан итог.");
} else {
  setCounterPhase("ready", "Счёт начнётся, когда блок появится на экране.");
  replayButton.addEventListener("click", startCounter);
  observeEntry(counterValue, () => {
    if (!hasStarted) startCounter();
  });
}
