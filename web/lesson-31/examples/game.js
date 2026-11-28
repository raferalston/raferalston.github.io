const canvas = document.querySelector("#game-canvas");
const ctx = canvas.getContext("2d");
const status = document.querySelector("#game-status");
const directions = document.querySelectorAll("button[data-direction]");
const cellSize = 40;
const columns = 8;
const rows = 6;
let state;

function sameCell(a, b) {
  return a[0] === b[0] && a[1] === b[1];
}

function collisionAt(head, retained) {
  return retained.some(cell => sameCell(head, cell));
}

function isOnBoard(cell, columns, rows) {
  return cell[0] >= 0 && cell[0] < columns &&
    cell[1] >= 0 && cell[1] < rows;
}

function isReverse(state, direction) {
  const head = state.body[0];
  const next = [head[0] + direction[0], head[1] + direction[1]];
  return state.body.length > 1 && sameCell(next, state.body[1]);
}

function acceptMove(state, head, retained, delivered) {
  state.body = [head, ...retained];
  if (delivered) {
    state.score += 1;
    state.target = state.route[state.score] || null;
    if (!state.target) state.phase = "won";
  }
}

function stepGame(state) {
  if (state.phase !== "playing") return;
  const [x, y] = state.body[0];
  const head = [x + state.direction[0], y + state.direction[1]];
  const delivered = sameCell(head, state.target);
  const retained = delivered ? state.body : state.body.slice(0, -1);
  if (!isOnBoard(head, state.columns, state.rows)) state.phase = "wall";
  else if (collisionAt(head, retained)) state.phase = "trailer";
  else acceptMove(state, head, retained, delivered);
}

function drawBody(ctx, body, cellSize) {
  for (let index = body.length - 1; index >= 0; index -= 1) {
    const [x, y] = body[index];
    ctx.fillStyle = index === 0 ? "#165ca4" : "#d36d25";
    ctx.fillRect(x * cellSize + 6, y * cellSize + 6,
      cellSize - 12, cellSize - 12);
    if (index === 0) {
      ctx.fillStyle = "#fff";
      ctx.fillRect(x * cellSize + 10, y * cellSize + 10, 6, 6);
    }
  }
}

function drawBoard() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.strokeStyle = "#c7dafa";
  for (let x = 0; x <= columns; x += 1) {
    ctx.beginPath();
    ctx.moveTo(x * cellSize, 0);
    ctx.lineTo(x * cellSize, canvas.height);
    ctx.stroke();
  }
  for (let y = 0; y <= rows; y += 1) {
    ctx.beginPath();
    ctx.moveTo(0, y * cellSize);
    ctx.lineTo(canvas.width, y * cellSize);
    ctx.stroke();
  }
  drawBody(ctx, state.body, cellSize);
  if (state.target) {
    const [x, y] = state.target;
    ctx.fillStyle = "#25804b";
    ctx.beginPath();
    ctx.arc(x * cellSize + 20, y * cellSize + 20, 10, 0, 2 * Math.PI);
    ctx.fill();
  }
}

function render(message) {
  drawBoard();
  status.dataset.body = JSON.stringify(state.body);
  status.dataset.direction = JSON.stringify(state.direction);
  status.dataset.target = JSON.stringify(state.target);
  status.dataset.score = String(state.score);
  status.dataset.phase = state.phase;
  const [x, y] = state.body[0];
  const trailers = state.body.slice(1).map(cell => "(" + cell.join(", ") + ")").join(", ");
  const target = state.target ? "(" + state.target.join(", ") + ")" : "маршрут завершён";
  status.textContent = message + " Курьер (" + x + ", " + y + "). Прицепы " + trailers +
    ". Доставка " + target + ". Очки " + state.score +
    ". Направление (" + state.direction.join(", ") + ").";
  directions.forEach(button => {
    button.setAttribute("aria-pressed", String(button.dataset.direction === state.direction.join(",")));
  });
}

function resetGame() {
  const route = initialSetup.route.map(cell => [...cell]);
  state = {
    body: initialSetup.body.map(cell => [...cell]),
    direction: [...initialSetup.direction],
    route,
    target: route[0],
    score: 0,
    phase: "playing",
    columns,
    rows,
  };
  render("Начало.");
}

function setDirection(direction) {
  if (state.phase !== "playing") return;
  if (isReverse(state, direction)) {
    render("Нельзя развернуться в ближайший прицеп.");
    return;
  }
  state.direction = direction;
  render("Направление выбрано.");
}

directions.forEach(button => {
  button.addEventListener("click", () => {
    setDirection(button.dataset.direction.split(",").map(Number));
  });
});
canvas.addEventListener("keydown", event => {
  const keys = {
    ArrowRight: [1, 0], ArrowLeft: [-1, 0],
    ArrowUp: [0, -1], ArrowDown: [0, 1],
  };
  if (keys[event.key]) {
    event.preventDefault();
    setDirection(keys[event.key]);
  }
});
document.querySelector("#game-step").addEventListener("click", () => {
  if (state.phase !== "playing") return;
  const before = state.score;
  stepGame(state);
  const messages = {
    won: "Маршрут завершён!",
    wall: "Край поля. Маршрут завершён.",
    trailer: "Столкновение с прицепом. Маршрут завершён.",
  };
  render(messages[state.phase] || (state.score > before ? "Доставка выполнена!" : "Сделан шаг."));
});
document.querySelector("#game-reset").addEventListener("click", resetGame);
resetGame();
