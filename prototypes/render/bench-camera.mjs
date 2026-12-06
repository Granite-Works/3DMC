import { createSyntheticView, FIXTURE_HEIGHTS, frameTopDown, panTopDown, zoomTopDown } from "./scene.mjs";

const view = createSyntheticView();
const camera = view.scene.getObjectByName("top-down");
if (!camera) throw new Error("Top-down camera is missing");
const columns = view.scene.children.filter((child) => child.name.startsWith("column-"));
if (columns.length !== 50) throw new Error("Scene lost columns");
const samples = 50;
const before = process.memoryUsage().heapUsed;
const started = performance.now();
for (let index = 0; index < samples; index += 1) {
  panTopDown(camera, 1, -1);
  const halfHeight = zoomTopDown(camera, 1.1);
  frameTopDown(camera, 16 / 9, halfHeight);
}
const elapsed = performance.now() - started;
const after = process.memoryUsage().heapUsed;
const heights = columns.map((child) => child.userData.analyticalHeight);
if (heights.some((height, index) => height !== FIXTURE_HEIGHTS[index])) {
  throw new Error("Analytical height changed");
}
console.log(`samples=${samples}`);
console.log(`elapsed_ms=${elapsed.toFixed(3)}`);
console.log(`heap_before=${before}`);
console.log(`heap_after=${after}`);
console.log(`half_height=${camera.userData.halfHeight}`);
