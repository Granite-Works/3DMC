import { describe, expect, it, vi } from "vitest";
import { fitDrawingBuffer } from "./map/syntheticScene";
import { EXPERIMENTAL_ZOOM_LADDER } from "./experimentalTerrain";
import { runColumnSamples } from "./terrainSession";
import { resetTerrainWorkerForTests, sampleVisibleTerrain } from "./browserColumn";
import { terrainViewFor } from "./terrainCoverage";
import * as THREE from "three";

describe("REN-08 resize refit", () => {
  it("covers the pitched frustum at every zoom and aspect", () => {
    for (const zoom of EXPERIMENTAL_ZOOM_LADDER) {
      for (const aspect of [0.7, 1, 1.6, 3]) {
        const view = terrainViewFor(120, -80, aspect, zoom);
        const covered = view.coverage;
        const endX = covered.originX + covered.columns * covered.step;
        const endZ = covered.originZ + covered.rows * covered.step;
        expect(covered.originX).toBeLessThanOrEqual(view.bounds.minX);
        expect(covered.originZ).toBeLessThanOrEqual(view.bounds.minZ);
        expect(endX).toBeGreaterThanOrEqual(view.bounds.maxX);
        expect(endZ).toBeGreaterThanOrEqual(view.bounds.maxZ);
        expect(covered.columns).toBeLessThanOrEqual(32);
        expect(covered.rows).toBeLessThanOrEqual(32);
        expect(covered.columns * covered.rows).toBeLessThanOrEqual(384);
        expect(view.biome.columns).toBeLessThanOrEqual(32);
        expect(view.biome.rows).toBeLessThanOrEqual(32);
        expect([4, 8, 16, 32, 64]).toContain(view.biome.step);
      }
    }
  });

  it("refits the orthographic frame when the canvas size changes", () => {
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 10);
    const renderer = { setSize: vi.fn() };
    fitDrawingBuffer(renderer, { clientWidth: 800, clientHeight: 400 }, camera);
    const wide = camera.right;
    fitDrawingBuffer(renderer, { clientWidth: 400, clientHeight: 800 }, camera);
    expect(camera.right).toBeLessThan(wide);
    expect(camera.top).toBeGreaterThan(camera.right);
    expect(renderer.setSize).toHaveBeenCalledTimes(2);
  });
});

describe("REN-11 worker cancellation", () => {
  it("stops before the next column and returns on the main thread", async () => {
    const seen: string[] = [];
    const controller = new AbortController();
    let release: () => void = () => undefined;
    const gate = new Promise<void>((resolve) => {
      release = resolve;
    });
    const job = runColumnSamples({
      columns: [
        { x: "0", z: "0", biome: "minecraft:plains" },
        { x: "1", z: "0", biome: "minecraft:plains" },
      ],
      signal: controller.signal,
      sample: (column) => {
        seen.push(column.x);
        if (seen.length === 1) controller.abort();
        return { x: column.x, z: column.z, groundY: "41", waterY: null, surface: "minecraft:grass_block" };
      },
      onColumn: () => undefined,
    });
    const started = performance.now();
    controller.abort();
    expect(performance.now() - started).toBeLessThan(16);
    release();
    expect(await job).toBe("cancelled");
    expect(seen).toEqual(["0"]);
  });

  it("posts cancel without waiting for a column result", async () => {
    const sent: { type?: string }[] = [];
    class FakeWorker extends EventTarget {
      constructor() {
        super();
      }
      postMessage(data: { type?: string }) {
        sent.push(data);
      }
      terminate() {}
    }
    vi.stubGlobal("Worker", FakeWorker);
    resetTerrainWorkerForTests();
    const controller = new AbortController();
    const pending = sampleVisibleTerrain(
      { version: "26.3", dimension: "overworld", seed: "1" },
      [{ x: "0", z: "0", biome: "minecraft:plains" }],
      16,
      controller.signal,
      () => undefined,
    );
    const started = performance.now();
    controller.abort();
    await expect(pending).resolves.toMatchObject({ cancelled: true });
    expect(performance.now() - started).toBeLessThan(16);
    expect(sent.some((message) => message.type === "cancel")).toBe(true);
    resetTerrainWorkerForTests();
    vi.unstubAllGlobals();
  });
});
