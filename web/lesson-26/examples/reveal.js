const cards = document.querySelectorAll('[data-reveal]');
const threshold = 0.2;

function observeCards() {
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.intersectionRatio < threshold) continue;
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    }
  }, { threshold });
  cards.forEach((card) => observer.observe(card));
}

if ('IntersectionObserver' in window) {
  document.documentElement.classList.add('is-watched');
  observeCards();
}
