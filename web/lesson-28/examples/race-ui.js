"use strict";

const race = document.querySelector("#race");
const result = document.querySelector("#race-result");
const startButton = document.querySelector("#race-start");
const stepButton = document.querySelector("#race-step");
const stopButton = document.querySelector("#race-stop");
const resetButton = document.querySelector("#race-reset");
let timer = null;
let finished = false;

function renderRace() {
  race.replaceChildren();
  for (const boat of participants) {
    const row = document.createElement("div");
    row.className = "race-row";
    const name = document.createElement("strong");
    name.textContent = boat.name;
    const progress = document.createElement("progress");
    progress.max = 12;
    progress.value = boat.position;
    progress.setAttribute("aria-label", boat.name + ", положение");
    const position = document.createElement("span");
    position.dataset.position = "";
    position.textContent = String(boat.position);
    row.append(name, progress, position);
    race.append(row);
  }
}

function stopTimer() {
  clearInterval(timer);
  timer = null;
}

function stepRace() {
  if (finished) return;
  const winners = advanceRace(participants);
  renderRace();
  if (winners.length) {
    stopTimer();
    finished = true;
    result.textContent = winners.length === 1
      ? "Победитель: " + winners[0].name + "!"
      : "Победители: " + winners.map(boat => boat.name).join(", ") + "!";
  }
}

startButton.addEventListener("click", () => {
  if (timer !== null || finished) return;
  result.textContent = "Гонка идёт.";
  timer = setInterval(stepRace, 1000);
});
stepButton.addEventListener("click", () => {
  if (timer === null && !finished) {
    result.textContent = "Сделан шаг.";
    stepRace();
  }
});
stopButton.addEventListener("click", () => {
  if (finished) return;
  stopTimer();
  result.textContent = "Гонка остановлена.";
});
resetButton.addEventListener("click", () => {
  stopTimer();
  finished = false;
  participants.forEach(boat => { boat.position = 0; });
  result.textContent = "Готовы к старту.";
  renderRace();
});
renderRace();
