import * as THREE from "three";
import { createSyntheticView, frameTopDown } from "./scene.mjs";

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

draw();
