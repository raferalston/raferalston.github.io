"use strict";

function reflectAxis(ball, axis, speed, limit) {
  const coordinate = ball[axis];
  if (coordinate > ball.r && coordinate < limit - ball.r) return false;
  ball[axis] = Math.max(ball.r, Math.min(limit - ball.r, coordinate));
  ball[speed] = -ball[speed];
  return true;
}

function moveBall(ball, width, height) {
  ball.x += ball.vx;
  ball.y += ball.vy;
  const hitX = reflectAxis(ball, "x", "vx", width);
  const hitY = reflectAxis(ball, "y", "vy", height);
  return hitX || hitY;
}

function touching(first, second) {
  const dx = first.x - second.x;
  const dy = first.y - second.y;
  return Math.hypot(dx, dy) <= first.r + second.r;
}

function drawFrame(ctx, canvas, ball) {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.beginPath();
  ctx.arc(ball.x, ball.y, ball.r, 0, Math.PI * 2);
  ctx.fillStyle = ball.color;
  ctx.fill();
}

const scene = document.querySelector("#scene");
const context = scene.getContext("2d");
const motionStatus = document.querySelector("#motion-status");
const contactStatus = document.querySelector("#contact-status");
const contactScene = document.querySelector("#contact-scene");
const contactContext = contactScene.getContext("2d");
let ball;
let frameId = null;
let lastTick = null;
let contact = false;

function renderBall(hit) {
  drawFrame(context, scene, ball);
  Object.assign(motionStatus.dataset, {
    x: ball.x, y: ball.y, vx: ball.vx, vy: ball.vy,
    color: ball.color, hit: String(hit),
  });
  motionStatus.textContent = `x: ${ball.x}, y: ${ball.y}, скорость x: ${ball.vx}, цвет: ${ball.color}.`
    + (hit ? " Отражение от стенки." : "");
}

function stepBall() {
  const hit = moveBall(ball, scene.width, scene.height);
  if (hit && wallColor !== null) ball.color = wallColor;
  renderBall(hit);
}

function stopAnimation() {
  if (frameId !== null) cancelAnimationFrame(frameId);
  frameId = null;
  lastTick = null;
}

function animate(timestamp) {
  if (lastTick === null) lastTick = timestamp;
  if (timestamp - lastTick >= 500) {
    stepBall();
    lastTick = timestamp;
  }
  frameId = requestAnimationFrame(animate);
}

function resetBall() {
  stopAnimation();
  ball = { x: 280, y: 90, vx: 12, vy: 0, r: 10, color: "#245da9" };
  renderBall(false);
}

document.querySelector("#motion-step").addEventListener("click", () => {
  if (frameId === null) stepBall();
});
document.querySelector("#motion-start").addEventListener("click", () => {
  if (frameId === null) frameId = requestAnimationFrame(animate);
});
document.querySelector("#motion-pause").addEventListener("click", stopAnimation);
document.querySelector("#motion-reset").addEventListener("click", resetBall);
function renderContact() {
  const first = { x: 100, y: 80, r: 20 };
  const second = { x: contact ? 140 : 170, y: 80, r: 20 };
  contactContext.clearRect(0, 0, contactScene.width, contactScene.height);
  for (const [circle, color] of [[first, "#245da9"], [second, "#b45309"]]) {
    contactContext.beginPath();
    contactContext.arc(circle.x, circle.y, circle.r, 0, Math.PI * 2);
    contactContext.fillStyle = color;
    contactContext.fill();
  }
  const touches = touching(first, second);
  Object.assign(contactStatus.dataset, {
    touching: String(touches), firstX: first.x, secondX: second.x, radiusSum: first.r + second.r,
  });
  contactStatus.textContent = touches ? "Круги касаются." : "Между кругами есть расстояние.";
}

document.querySelector("#contact-step").addEventListener("click", () => {
  contact = !contact;
  renderContact();
});
resetBall();
renderContact();
