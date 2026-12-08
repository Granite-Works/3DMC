import { readFileSync } from "node:fs";
import { createElement } from "react";
import { describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { fitDrawingBuffer } from "./map/syntheticScene";
import { EXPERIMENTAL_ZOOM_LADDER } from "./experimentalTerrain";
import { runColumnSamples } from "./terrainSession";
import { resetTerrainWorkerForTests, sampleVisibleTerrain } from "./browserColumn";
import { panTarget, terrainViewFor } from "./terrainCoverage";
import { App } from "./App";
import * as THREE from "three";

const shellCss = readFileSync("src/shell.css", "utf8");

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
        expect(covered.columns * covered.rows).toBeLessThanOrEqual(1024);
        expect(view.biome.columns).toBeLessThanOrEqual(32);
        expect(view.biome.rows).toBeLessThanOrEqual(32);
        expect(view.biome.step >= 1 && view.biome.step <= 8192 && (view.biome.step & (view.biome.step - 1)) === 0).toBe(true);
      }
    }
  });

  it("keeps the lower-edge span when the canvas widens", () => {
    const narrow = terrainViewFor(12, -4, 1.1, 4, 640);
    const wide = terrainViewFor(12, -4, 2.2, 4, 640);
    const edge = (view: typeof narrow) => view.frame.halfHeight * view.frame.aspect * 2;
    expect(edge(wide)).toBeCloseTo(edge(narrow), 4);
    expect(wide.frame.halfHeight).toBeLessThan(narrow.frame.halfHeight);
    expect(wide.coverage.columns * wide.coverage.rows).toBeLessThanOrEqual(1024);
    expect(narrow.coverage.columns * narrow.coverage.rows).toBeLessThanOrEqual(1024);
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

describe("shell layout and panning", () => {
  it("drags the viewed column with the pointer", () => {
    const right = panTarget(12, -4, 100, 80, 140, 80, 2);
    const down = panTarget(12, -4, 100, 80, 100, 120, 2);
    expect(right.x).toBeLessThan(12);
    expect(right.z).toBe(-4);
    expect(down.z).toBeLessThan(-4);
    expect(down.x).toBe(12);
    const again = panTarget(12, -4, 100, 80, 140, 120, 2);
    expect(again).toEqual(panTarget(12, -4, 100, 80, 140, 120, 2));
  });

  it("uses matching sidebar icons and a full-viewport shell", () => {
    localStorage.clear();
    expect(shellCss).toContain("height: 100dvh");
    expect(shellCss).toContain("html body main.workspace");
    expect(shellCss).toContain("width 200ms cubic-bezier(0.2, 0, 0, 1)");
    expect(shellCss).toContain("prefers-reduced-motion: reduce");
    expect(shellCss).toContain("footer.status");
    render(createElement(App));
    const tools = screen.getByRole("button", { name: "Collapse sidebar" });
    const search = screen.getByRole("button", { name: "Collapse search" });
    expect(tools.querySelector(".lucide-panel-left-close")).toBeTruthy();
    expect(search.querySelector(".lucide-panel-right-close")).toBeTruthy();
    expect(tools.textContent).not.toContain("«");
    fireEvent.click(tools);
    expect(screen.getByRole("button", { name: "Expand sidebar" }).querySelector(".lucide-panel-left-open")).toBeTruthy();
    fireEvent.click(search);
    expect(screen.getByRole("button", { name: "Expand search" }).querySelector(".lucide-panel-right-open")).toBeTruthy();
    expect(document.querySelector("main.workspace")).toBeTruthy();
    expect(document.querySelector("footer.status")).toBeTruthy();
    cleanup();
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
