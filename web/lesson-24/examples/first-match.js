const input = document.querySelector('input');
const submit = document.querySelector('input[type="submit"]');
const item = document.querySelector('#items li:nth-child(2)');

input.value = 'Черновик';
submit.value = 'Добавить';
item.style.backgroundColor = '#fff4cf';
