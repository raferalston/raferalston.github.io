const items = document.querySelector('#items');
const item = makeItem('Новый пункт');
item.classList.add('highlight');
item.setAttribute('title', 'Добавлен в начале');
items.insertBefore(item, items.firstElementChild);
