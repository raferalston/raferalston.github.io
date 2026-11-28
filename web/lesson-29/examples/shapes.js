"use strict";

function drawRectangles(ctx) {
  ctx.fillStyle = "#245da9";
  ctx.fillRect(40, 50, 70, 45);
  ctx.strokeStyle = "#193457";
  ctx.strokeRect(125, 50, 55, 45);
}

function drawTriangle(ctx) {
  ctx.beginPath();
  ctx.moveTo(200, 95);
  ctx.lineTo(225, 50);
  ctx.lineTo(250, 95);
  ctx.closePath();
  ctx.fillStyle = "#b45309";
  ctx.fill();
}

function drawCircle(ctx) {
  ctx.beginPath();
  ctx.arc(275, 72, 20, 0, Math.PI * 2);
  ctx.strokeStyle = "#193457";
  ctx.stroke();
}

const shapes = document.querySelector("#shapes");
const shapeContext = shapes.getContext("2d");
const shapeStatus = document.querySelector("#shape-status");

document.querySelector("#draw-shapes").addEventListener("click", () => {
  shapeContext.clearRect(0, 0, shapes.width, shapes.height);
  drawRectangles(shapeContext);
  drawTriangle(shapeContext);
  drawCircle(shapeContext);
  shapeContext.fillStyle = "#193457";
  shapeContext.font = "16px sans-serif";
  shapeContext.fillText("Canvas", 40, 135);
  shapeStatus.textContent = "Фигуры нарисованы.";
});

document.querySelector("#clear-shapes").addEventListener("click", () => {
  shapeContext.clearRect(0, 0, shapes.width, shapes.height);
  shapeStatus.textContent = "Холст очищен.";
});
