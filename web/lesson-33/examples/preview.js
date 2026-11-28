const frameButtons = document.querySelectorAll("button[data-frame]");
const modeButton = document.querySelector("#mockup-wireframe");
const status = document.querySelector("#mockup-status");
const windowElement = document.querySelector(".preview-window");
const board = document.querySelector("#mockup-board");
const design = structuredClone(portfolioDesign);
const practice = typeof portfolioPractice === "undefined" ? null : portfolioPractice;
let frameId = window.matchMedia("(max-width: 600px)").matches ? "phone" : "desktop";
let mode = "design";

if (practice) {
  design.palette.accent = practice.accent;
}

function applyGeometry(node, item) {
  node.style.left = item.x + "px";
  node.style.top = item.y + "px";
  node.style.width = item.width + "px";
  node.style.height = item.height + "px";
}

function createShape(item) {
  const node = document.createElement("div");
  node.className = "mockup-shape";
  applyGeometry(node, item);
  if (item.kind === "rect") {
    node.dataset.fill = item.fill;
    node.style.backgroundColor = design.palette[item.fill];
  } else {
    node.classList.add("mockup-text");
    node.textContent = practice && item.key === "headline" ? practice.headline : item.text;
    node.style.color = design.palette[item.color];
    node.style.fontSize = item.size + "px";
    node.style.fontWeight = String(item.weight);
    node.style.lineHeight = item.lineHeight + "px";
    if (item.key) node.dataset.key = item.key;
  }
  return node;
}

function createRegion(region) {
  const node = document.createElement("div");
  node.className = "mockup-shape mockup-region";
  node.textContent = region.label;
  applyGeometry(node, region);
  return node;
}

function render() {
  const frame = design.frames.find(item => item.id === frameId);
  board.replaceChildren();
  board.style.width = frame.width + "px";
  board.style.height = frame.height + "px";
  board.style.backgroundColor = design.palette.canvas;
  const shapes = mode === "wireframe" ? frame.regions : frame.elements;
  shapes.forEach(item => board.append(mode === "wireframe" ? createRegion(item) : createShape(item)));
  const scale = Math.min(1, windowElement.clientWidth / frame.width);
  board.style.transform = "scale(" + scale + ")";
  windowElement.style.height = Math.ceil(frame.height * scale) + "px";
  status.dataset.frame = frame.id;
  status.dataset.width = String(frame.width);
  status.dataset.mode = mode;
  status.textContent = frame.label + " · " + frame.width + " × " + frame.height +
    " · " + (mode === "design" ? "макет" : "эскиз");
  frameButtons.forEach(button => button.setAttribute("aria-pressed", String(button.dataset.frame === frameId)));
  modeButton.setAttribute("aria-pressed", String(mode === "wireframe"));
}

frameButtons.forEach(button => button.addEventListener("click", () => {
  frameId = button.dataset.frame;
  render();
}));
modeButton.addEventListener("click", () => {
  mode = mode === "design" ? "wireframe" : "design";
  render();
});
window.addEventListener("resize", render);
render();
