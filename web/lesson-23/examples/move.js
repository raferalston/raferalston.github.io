function describeMove(direction, obstacle) {
  if (obstacle) {
    return `Обойди препятствие и иди ${direction}`;
  }
  return `Иди ${direction}`;
}

console.log(describeMove('вперёд', false));
console.log(describeMove('назад', true));
