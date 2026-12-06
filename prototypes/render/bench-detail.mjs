import { createSyntheticView, FIXTURE_HEIGHTS, replaceColumnDetail } from "./scene.mjs";

const view = createSyntheticView();
const columns = view.scene.children.filter((child) => child.name.startsWith("column-"));
if (columns.length !== 50) throw new Error("Scene lost columns");
const before = process.memoryUsage().heapUsed;
const started = performance.now();
for (const mesh of columns) replaceColumnDetail(mesh, 2);
const elapsed = performance.now() - started;
const after = process.memoryUsage().heapUsed;
const heights = columns.map((child) => child.userData.analyticalHeight);
if (heights.some((height, index) => height !== FIXTURE_HEIGHTS[index])) {
  throw new Error("Analytical height changed");
}
console.log("columns=50");
console.log("segments=2");
console.log(`elapsed_ms=${elapsed.toFixed(3)}`);
console.log(`heap_before=${before}`);
console.log(`heap_after=${after}`);
