const map = document.querySelector("#map");
const restart = document.querySelector("#restart");
const hint = document.querySelector("#hint");
const cells = [];
const treasure = { x: 2, y: 3 };

function finishRound(message) {
  hint.textContent = message;
  if (map.contains(document.activeElement)) restart.focus();
  for (const cell of cells) cell.disabled = true;
}

function chooseCell(event) {
  const cell = event.currentTarget;
  const x = Number(cell.dataset.x);
  const y = Number(cell.dataset.y);
  if (x === treasure.x && y === treasure.y) {
    cell.dataset.result = "hit";
    finishRound("Клад найден!");
    return;
  }
  // Здесь добавь расход попытки и подсказку о расстоянии.
  hint.textContent = "Промах. Попробуй ещё.";
}

function startRound() {
  for (const cell of cells) {
    cell.disabled = false;
    delete cell.dataset.result;
  }
  // Здесь восстанови попытки.
  hint.textContent = "Выбери клетку.";
}

for (let y = 1; y <= 3; y += 1) {
  for (let x = 1; x <= 3; x += 1) {
    const cell = document.createElement("button");
    cell.type = "button";
    cell.textContent = `${x}, ${y}`;
    cell.dataset.x = x;
    cell.dataset.y = y;
    cell.addEventListener("click", chooseCell);
    cells.push(cell);
    map.append(cell);
  }
}

restart.addEventListener("click", () => {
  startRound();
  cells[0].focus();
});
startRound();
