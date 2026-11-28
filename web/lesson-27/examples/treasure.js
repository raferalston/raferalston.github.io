const map = document.querySelector('#map');
const startButton = document.querySelector('#start-game');
const message = document.querySelector('#game-message');
const pirateProgress = document.querySelector('#pirate-progress');
const pirateTrack = document.querySelector('#pirate-track');

let treasureX;
let treasureY;
let pirateStep = 0;
let pirateTimer;

function createMap() {
  for (let y = 0; y < 5; y += 1) {
    for (let x = 0; x < 5; x += 1) {
      map.append(createCell(x, y));
    }
  }
}

function createCell(x, y) {
  const cell = document.createElement('button');
  cell.type = 'button';
  cell.dataset.x = x;
  cell.dataset.y = y;
  cell.textContent = `${x + 1}, ${y + 1}`;
  cell.setAttribute('aria-label', `Столбец ${x + 1}, строка ${y + 1}`);
  cell.disabled = true;
  return cell;
}

function distanceToTreasure(x, y) {
  const horizontal = x - treasureX;
  const vertical = y - treasureY;
  return Math.sqrt(horizontal ** 2 + vertical ** 2);
}

function finishGame(text) {
  clearInterval(pirateTimer);
  pirateTimer = null;
  if (map.contains(document.activeElement)) startButton.focus();
  map.querySelectorAll('button').forEach((cell) => {
    cell.disabled = true;
  });
  message.textContent = text;
}

function chooseCell(event) {
  const cell = event.target.closest('button');
  if (!cell || !map.contains(cell) || !pirateTimer) return;
  const x = Number(cell.dataset.x);
  const y = Number(cell.dataset.y);
  const distance = distanceToTreasure(x, y);
  if (distance === 0) {
    finishGame('Вы нашли клад раньше пирата!');
    return;
  }
  message.textContent = `Мимо! До клада: ${distance.toFixed(1)} кл.`;
}

function showPirateProgress() {
  pirateTrack.value = pirateStep;
  pirateProgress.textContent = `Пират прошёл ${pirateStep} из 10 шагов.`;
}

function movePirate() {
  pirateStep += 1;
  showPirateProgress();
  if (pirateStep >= 10) {
    finishGame('Пират добрался до края. Начните новый поиск!');
  }
}

function startGame() {
  clearInterval(pirateTimer);
  treasureX = Math.floor(Math.random() * 5);
  treasureY = Math.floor(Math.random() * 5);
  pirateStep = 0;
  showPirateProgress();
  message.textContent = 'Выберите клетку на карте.';
  map.querySelectorAll('button').forEach((cell) => {
    cell.disabled = false;
  });
  pirateTimer = setInterval(movePirate, 1000);
}

createMap();
map.addEventListener('click', chooseCell);
startButton.addEventListener('click', startGame);
