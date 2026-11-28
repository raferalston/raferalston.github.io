"use strict";

class Boat {
  constructor(name, step) {
    this.name = name;
    this.step = step;
    this.position = 0;
  }
  move() {
    this.position = Math.min(12, this.position + this.step);
  }
}

function advanceRace(boats) {
  for (const boat of boats) {
    boat.move();
  }
  return boats.filter(boat => boat.position >= 12);
}
