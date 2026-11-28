(() => {
  // HEX, rgb() and hsl() from the lesson should compute to opaque rgb().
  function rgb(value) {
    const match = value.match(/^rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)(?:\s*[,/]\s*([\d.]+%?))?\s*\)$/);
    if (!match || (match[4] && match[4] !== '1' && match[4] !== '100%')) return null;
    return match.slice(1, 4).map(Number);
  }
  function luminance(color) {
    const channels = rgb(color);
    if (!channels) return null;
    const linear = channels.map(channel => {
      const c = channel / 255;
      return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * linear[0] + 0.7152 * linear[1] + 0.0722 * linear[2];
  }
  function ratio(first, second) {
    const a = luminance(first), b = luminance(second);
    if (a === null || b === null) return null;
    return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
  }
  function report(name, label, value, minimum) {
    const target = document.querySelector(`[data-result="${name}"]`);
    if (!target) return;
    if (value === null) {
      target.textContent = `${label}: используй непрозрачные HEX, rgb() или hsl() из урока.`;
      return;
    }
    const passes = value >= minimum;
    const rounded = value.toFixed(2);
    const limit = String(minimum).replace('.', ',');
    const display = !passes && Number(rounded) >= minimum ? `< ${limit}` : rounded.replace('.', ',');
    const status = passes ? 'проходит' : 'не проходит';
    target.textContent = `${label}: ${display}:1 — ${status} (нужно ≥ ${limit}:1).`;
  }
  function update() {
    const card = document.querySelector('.workshop');
    const action = document.querySelector('.workshop-action');
    if (!card || !action) return;
    const cardStyle = getComputedStyle(card), actionStyle = getComputedStyle(action);
    report('text', 'Текст карточки', ratio(cardStyle.color, cardStyle.backgroundColor), 4.5);
    report('action', 'Надпись действия', ratio(actionStyle.color, actionStyle.backgroundColor), 4.5);
    report('focus', 'Индикатор фокуса и фон карточки', ratio(actionStyle.outlineColor, cardStyle.backgroundColor), 3);
    for (const [name, selector] of [['low', '.sample-low'], ['good', '.sample-good']]) {
      const sample = document.querySelector(selector);
      if (sample) {
        const style = getComputedStyle(sample);
        report(name, name === 'low' ? 'Светлый текст' : 'Тёмный текст', ratio(style.color, style.backgroundColor), 4.5);
      }
    }
  }
  document.querySelectorAll('input[name="scheme"]').forEach(input => {
    input.addEventListener('change', () => {
      document.body.dataset.scheme = input.value;
      update();
    });
  });
  const selectedScheme = document.querySelector('input[name="scheme"]:checked');
  if (selectedScheme) document.body.dataset.scheme = selectedScheme.value;
  update();
})();
