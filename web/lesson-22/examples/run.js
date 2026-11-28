const examples = {
  'corridor': 'Коридор до выхода',
  'countdown': 'Обратный отсчёт',
  'counter': 'Счёт от 0 до 2',
  'inventory': 'Предметы и их индексы',
  'values': 'Перебор значений',
  'find-key': 'Поиск ключа',
};

const name = new URLSearchParams(window.location.search).get('demo');
const status = document.getElementById('demo-status');

if (Object.hasOwn(examples, name)) {
  const filename = `${name}.js`;
  document.title = `${examples[name]} · КИДКОД`;
  document.getElementById('demo-title').textContent = examples[name];
  const link = document.getElementById('demo-source');
  link.href = filename;
  link.textContent = filename;
  document.getElementById('source-container').hidden = false;

  const script = document.createElement('script');
  script.src = filename;
  script.onload = () => { status.textContent = 'Файл примера загружен. Проверь вывод и ошибки в Console.'; };
  script.onerror = () => { status.textContent = 'Не удалось открыть файл примера. Проверь, что весь комплект сохранён вместе.'; };
  document.body.append(script);
} else {
  status.textContent = 'Выбери пример из списка.';
}
