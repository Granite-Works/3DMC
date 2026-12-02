import { createSyntheticView } from "./scene.mjs";

const samples = 50;
const before = process.memoryUsage().heapUsed;
const started = performance.now();
for (let index = 0; index < samples; index += 1) {
  const view = createSyntheticView();
  if (view.scene.children.length < 50) throw new Error("Scene lost columns");
}
const elapsed = performance.now() - started;
const after = process.memoryUsage().heapUsed;
console.log(`samples=${samples}`);
console.log(`elapsed_ms=${elapsed.toFixed(3)}`);
console.log(`heap_before=${before}`);
console.log(`heap_after=${after}`);
