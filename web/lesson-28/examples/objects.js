"use strict";

function Animal(name, sound) {
  this.name = name;
  this.sound = sound;
  this.speak = speak;
}

function speak() {
  return this.name + " говорит: " + this.sound + "!";
}

const animals = [
  new Animal("Мурка", "мяу"),
  new Animal("Бобик", "гав"),
];
const animalResult = document.querySelector("#animal-result");
document.querySelectorAll("[data-animal]").forEach(button => {
  button.addEventListener("click", () => {
    animalResult.textContent = animals[Number(button.dataset.animal)].speak();
  });
});
