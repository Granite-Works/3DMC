import * as THREE from "three";
import { createSyntheticView, frameTopDown, panTopDown, zoomTopDown } from "./scene.mjs";

const view = createSyntheticView();
const canvas = document.querySelector("#scene");
const renderer = new THREE.WebGLRenderer({ canvas, antialias: false });

function draw() {
  const width = canvas.clientWidth;
  const height = Math.max(canvas.clientHeight, 1);
  renderer.setSize(width, height, false);
  if (view.camera instanceof THREE.PerspectiveCamera) {
    view.camera.aspect = width / height;
    view.camera.updateProjectionMatrix();
  } else {
    frameTopDown(view.camera, width / height);
  }
  renderer.render(view.scene, view.camera);
}

document.querySelector("#label").textContent = view.label;
document.querySelector("#top-down").addEventListener("click", () => {
  view.show("top-down");
  draw();
});
document.querySelector("#inspection").addEventListener("click", () => {
  view.show("inspection");
  draw();
});

let drag = null;
canvas.addEventListener("pointerdown", (event) => {
  if (view.camera.name !== "top-down") return;
  drag = { x: event.clientX, y: event.clientY };
});
canvas.addEventListener("pointermove", (event) => {
  if (!drag || view.camera.name !== "top-down") return;
  panTopDown(view.camera, (drag.x - event.clientX) * 0.02, (event.clientY - drag.y) * 0.02);
  drag = { x: event.clientX, y: event.clientY };
  draw();
});
canvas.addEventListener("pointerup", () => {
  drag = null;
});
canvas.addEventListener("pointerleave", () => {
  drag = null;
});
canvas.addEventListener("wheel", (event) => {
  if (view.camera.name !== "top-down") return;
  event.preventDefault();
  zoomTopDown(view.camera, event.deltaY > 0 ? 1 / 1.1 : 1.1);
  draw();
}, { passive: false });

draw();
