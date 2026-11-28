const mode = document.querySelector("#mode");
const width = document.querySelector("#width");
const widthInfo = document.querySelector("#width-info");
const cards = document.querySelector(".cards");

function reportWidth() {
  const actualWidth = Math.round(cards.getBoundingClientRect().width);
  widthInfo.textContent = `Задано ${width.value} px. Ширина рамки ${actualWidth} px.`;
}

function setWidth() {
  cards.style.setProperty("--lab-width", `${width.value}px`);
  reportWidth();
}

mode.addEventListener("change", () => {
  cards.dataset.mode = mode.value;
});
width.addEventListener("input", setWidth);
new ResizeObserver(reportWidth).observe(cards);
cards.dataset.mode = mode.value;
setWidth();
