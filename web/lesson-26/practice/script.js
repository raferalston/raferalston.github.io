// Измени порог и посмотри, когда карточки появляются на экране.
const threshold = 0.25;
const cards = document.querySelectorAll('.stop');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

if ('IntersectionObserver' in window && !reduceMotion.matches) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting && entry.intersectionRatio >= threshold) {
        entry.target.classList.remove('is-waiting');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold });

  cards.forEach((card) => {
    card.classList.add('is-waiting');
    observer.observe(card);
  });
}
