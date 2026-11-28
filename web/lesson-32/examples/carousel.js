const carouselRoot = document.querySelector("#carousel");
const viewport = carouselRoot.querySelector(".embla__viewport");
const previous = document.querySelector("#carousel-prev");
const next = document.querySelector("#carousel-next");
const carouselStatus = document.querySelector("#carousel-status");

function updateCarousel(api) {
  const index = api.selectedScrollSnap();
  const count = api.scrollSnapList().length;
  carouselStatus.dataset.index = String(index);
  carouselStatus.textContent = "Карточка " + (index + 1) + " из " + count;
  previous.disabled = !api.canScrollPrev();
  next.disabled = !api.canScrollNext();
}

function createCarousel(viewport) {
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const duration = reduced ? 0 : 25;
  const api = EmblaCarousel(viewport, { loop: false, duration });
  previous.addEventListener("click", () => api.scrollPrev());
  next.addEventListener("click", () => api.scrollNext());
  api.on("select", updateCarousel);
  api.on("reInit", updateCarousel);
  updateCarousel(api);
  return api;
}

if (typeof EmblaCarousel === "function") {
  carouselRoot.classList.add("is-ready");
  createCarousel(viewport);
} else {
  carouselStatus.textContent = "Библиотека не загрузилась. Все проекты показаны ниже.";
  carouselStatus.dataset.state = "missing";
}
