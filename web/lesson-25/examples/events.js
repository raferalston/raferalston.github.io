const input = document.querySelector('#event-input');
const output = document.querySelector('#input-output');
const keyOutput = document.querySelector('#key-output');
const box = document.querySelector('#box');
const coordinates = document.querySelector('#coordinates');

function showInput(event) {
  output.textContent = event.target.value;
}

function showKey(event) {
  keyOutput.textContent = event.key;
}

function showPosition(event) {
  coordinates.textContent = `x: ${event.offsetX}, y: ${event.offsetY}`;
  box.style.backgroundColor = `hsl(${event.offsetX % 360} 65% 80%)`;
}

input.addEventListener('input', showInput);
input.addEventListener('keydown', showKey);
box.addEventListener('mousemove', showPosition);
