const canvas = document.querySelector("#game-canvas");
const ctx = canvas.getContext("2d");
const status = document.querySelector("#game-status");
const directions = document.querySelectorAll("button[data-direction]");
const cellSize = 40;
const columns = 8;
const rows = 6;
let state;

function moveBody(body, direction) {
  const head = body[0];
  const next = [head[0] + direction[0], head[1] + direction[1]];
  return [next, ...body.slice(0, -1)];
}

function isOnBoard(cell, columns, rows) {
  return cell[0] >= 0 && cell[0] < columns &&
    cell[1] >= 0 && cell[1] < rows;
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

function stepGame(state) {
  const nextBody = moveBody(state.body, state.direction);
  if (!isOnBoard(nextBody[0], state.columns, state.rows)) {
    return false;
  }
  state.body = nextBody;
  return true;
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
  const [x, y] = state.target;
  ctx.fillStyle = "#25804b";
  ctx.beginPath();
  ctx.arc(x * cellSize + 20, y * cellSize + 20, 10, 0, 2 * Math.PI);
  ctx.fill();
  drawBody(ctx, state.body, cellSize);
}

function render(message) {
  drawBoard();
  status.dataset.body = JSON.stringify(state.body);
  status.dataset.direction = JSON.stringify(state.direction);
  status.dataset.target = JSON.stringify(state.target);
  const [x, y] = state.body[0];
  const trailers = state.body.slice(1).map(cell => "(" + cell.join(", ") + ")").join(", ");
  status.textContent = message + " Курьер в клетке (" + x + ", " + y +
    "). Прицепы " + trailers + ". Доставка (" + state.target.join(", ") +
    "). Направление (" + state.direction.join(", ") + ").";
  directions.forEach(button => {
    button.setAttribute("aria-pressed", String(button.dataset.direction === state.direction.join(",")));
  });
}

function resetGame() {
  state = {
    body: initialSetup.body.map(cell => [...cell]),
    direction: [...initialSetup.direction],
    target: [...initialSetup.target],
    columns,
    rows,
  };
  render("Начало.");
}

function setDirection(direction) {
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
  render(stepGame(state) ? "Сделан шаг." : "Край поля. Положение сохранено.");
});
document.querySelector("#game-reset").addEventListener("click", resetGame);
resetGame();
