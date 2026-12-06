import { createSyntheticView, FIXTURE_HEIGHTS, frameTopDown, panTopDown, replaceColumnDetail, zoomTopDown } from "./scene.mjs";

const cycles = 20;
const before = process.memoryUsage().heapUsed;
const started = performance.now();
for (let cycle = 0; cycle < cycles; cycle += 1) {
  const view = createSyntheticView();
  const columns = view.scene.children.filter((child) => child.name.startsWith("column-"));
  if (columns.length !== 50) throw new Error("Scene lost columns");
  for (const mesh of columns) replaceColumnDetail(mesh, 2);
  const camera = view.scene.getObjectByName("top-down");
  if (!camera) throw new Error("Top-down camera is missing");
  panTopDown(camera, 1, -1);
  const halfHeight = zoomTopDown(camera, 1.1);
  frameTopDown(camera, 16 / 9, halfHeight);
  const heights = columns.map((child) => child.userData.analyticalHeight);
  if (heights.some((height, index) => height !== FIXTURE_HEIGHTS[index])) {
    throw new Error("Analytical height changed");
  }
}
const elapsed = performance.now() - started;
const after = process.memoryUsage().heapUsed;
console.log(`cycles=${cycles}`);
console.log(`elapsed_ms=${elapsed.toFixed(3)}`);
console.log(`heap_before=${before}`);
console.log(`heap_after=${after}`);
