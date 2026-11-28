"use strict";

class Car {
  constructor(x, y) {
    this.x = x;
    this.y = y;
  }
  move(dx, dy) {
    this.x = Math.max(0, Math.min(4, this.x + dx));
    this.y = Math.max(0, Math.min(4, this.y + dy));
  }
}

const car = new Car(2, 2);
const grid = document.querySelector("#car-grid");
const carPosition = document.querySelector("#car-position");

function drawCar() {
  grid.replaceChildren();
  for (let y = 0; y < 5; y++) {
    for (let x = 0; x < 5; x++) {
      const cell = document.createElement("span");
      cell.className = "grid-cell";
      if (x === car.x && y === car.y) {
        cell.textContent = "🚗";
        cell.setAttribute("aria-current", "true");
      }
      grid.append(cell);
    }
  }
  carPosition.textContent = "x: " + car.x + ", y: " + car.y;
}

document.querySelectorAll("[data-dx]").forEach(button => {
  button.addEventListener("click", () => {
    car.move(Number(button.dataset.dx), Number(button.dataset.dy));
    drawCar();
  });
});
drawCar();
