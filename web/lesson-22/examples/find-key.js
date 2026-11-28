const items = ['фонарь', 'ключ', 'карта'];

for (const item of items) {
  console.log('Проверяем:', item);
  if (item === 'ключ') {
    console.log('Ключ найден');
    break;
  }
}
console.log('Поиск завершён');
