function makeItem(text) {
  const item = document.createElement('li');
  item.classList.add('list-group-item');
  item.textContent = text;
  item.setAttribute('data-origin', 'new');
  return item;
}
