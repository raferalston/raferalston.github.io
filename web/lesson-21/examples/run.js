const examples = {
  types: 'Типы и отсутствие значения',
  order: 'Сравнение чисел',
  equality: 'Равенство и типы',
  coercion: 'Приведение типов',
  logic: 'Логические операторы',
  branches: 'Ветвление',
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
  script.onload = () => { status.textContent = 'Пример выполнен. Открой Console, чтобы увидеть результат.'; };
  script.onerror = () => { status.textContent = 'Не удалось открыть файл примера. Проверь, что весь комплект сохранён вместе.'; };
  document.body.append(script);
} else {
  status.textContent = 'Выбери пример из списка.';
}
