const itemsByClass = document.getElementsByClassName('list-group-item');
const itemsByTag = document.getElementsByTagName('li');
console.log(itemsByClass, itemsByTag);
itemsByClass[1].textContent = 'Готово';
itemsByClass[1].style.fontWeight = 'bold';
