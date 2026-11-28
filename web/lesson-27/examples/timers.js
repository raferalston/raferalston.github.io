const signal = document.querySelector("#signal");
const countLabel = document.querySelector("#count");
let signalTimeout;
let interval;
let count = 0;

function hideSignal() {
  clearTimeout(signalTimeout);
  signal.classList.remove("is-visible");
  signal.textContent = "Сигнал погашен";
}

function showSignal() {
  clearTimeout(signalTimeout);
  signal.classList.add("is-visible");
  signal.textContent = "Сигнал горит";
  signalTimeout = setTimeout(hideSignal, 1000);
}

function tick() {
  count += 1;
  countLabel.textContent = count;
}

function startCounter() {
  clearInterval(interval);
  interval = setInterval(tick, 500);
}

function stopCounter() {
  clearInterval(interval);
}

document.querySelector("#show-signal").addEventListener("click", showSignal);
document.querySelector("#cancel-signal").addEventListener("click", hideSignal);
document.querySelector("#start-counter").addEventListener("click", startCounter);
document.querySelector("#stop-counter").addEventListener("click", stopCounter);
