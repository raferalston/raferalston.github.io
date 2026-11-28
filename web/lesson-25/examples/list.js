const form = document.querySelector('#item-form');
const input = document.querySelector('#item-input');
const items = document.querySelector('#items');

function makeDeleteButton() {
  const button = document.createElement('button');
  button.type = 'button';
  button.classList.add('delete');
  button.textContent = 'Удалить';
  return button;
}

function addItem(event) {
  event.preventDefault();
  const text = input.value.trim();
  if (!text) return;
  const item = makeItem(text);
  item.append(makeDeleteButton());
  items.append(item);
  input.value = '';
}

function removeItem(event) {
  const button = event.target.closest('button.delete');
  if (!button || !items.contains(button)) return;
  const item = button.closest('li');
  if (item && item.parentElement === items) item.remove();
}

items.querySelectorAll('li').forEach((item) => {
  item.append(makeDeleteButton());
});
form.addEventListener('submit', addItem);
items.addEventListener('click', removeItem);
