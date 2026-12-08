import { describe, expect, it } from "vitest";
import {
  CLOSE_VIEW_BLOCKS,
  MACRO_VIEW_BLOCKS,
  ZOOM_STEP_COUNT,
  cameraPitch,
  orbitAim,
  viewportSpan,
} from "./experimentalTerrain";
import { blocksPerPixel, panTarget, terrainViewFor } from "./terrainCoverage";

function lowerEdge(zoom: number, aspect = 1.6): number {
  const view = terrainViewFor(0, 0, aspect, zoom, 900);
  return view.frame.halfHeight * view.frame.aspect * 2;
}

describe("zoom ladder and camera", () => {
  it("spans about 58,000 blocks at minimum zoom and about 16 at the close lower edge", () => {
    expect(viewportSpan(1)).toBe(MACRO_VIEW_BLOCKS);
    expect(viewportSpan(ZOOM_STEP_COUNT)).toBe(CLOSE_VIEW_BLOCKS);
    expect(lowerEdge(1)).toBeCloseTo(58_000, -2);
    expect(lowerEdge(ZOOM_STEP_COUNT)).toBeCloseTo(16, 0);
    for (let zoom = 1; zoom <= ZOOM_STEP_COUNT; zoom += 1) {
      const view = terrainViewFor(40, -20, 1.7, zoom, 800);
      expect(view.coverage.columns * view.coverage.rows).toBeLessThanOrEqual(1024);
      expect(view.coverage.columns).toBeLessThanOrEqual(32);
      expect(view.coverage.rows).toBeLessThanOrEqual(32);
      expect(view.biome.columns * view.biome.rows).toBeLessThanOrEqual(1024);
      const endX = view.coverage.originX + view.coverage.columns * view.coverage.step;
      const endZ = view.coverage.originZ + view.coverage.rows * view.coverage.step;
      expect(view.coverage.originX).toBeLessThanOrEqual(view.bounds.minX);
      expect(endX).toBeGreaterThanOrEqual(view.bounds.maxX);
      expect(view.coverage.originZ).toBeLessThanOrEqual(view.bounds.minZ);
      expect(endZ).toBeGreaterThanOrEqual(view.bounds.maxZ);
    }
  });

  it("tilts from top-down at the macro view to isometric at the close view", () => {
    expect(cameraPitch(viewportSpan(1))).toBeCloseTo(Math.PI / 2, 5);
    const closePitch = cameraPitch(viewportSpan(ZOOM_STEP_COUNT));
    expect(closePitch).toBeGreaterThan(0.4);
    expect(closePitch).toBeLessThan(0.8);
    const macro = terrainViewFor(0, 0, 1.5, 1, 900);
    const close = terrainViewFor(0, 0, 1.5, ZOOM_STEP_COUNT, 900);
    expect(macro.frame.pitch).toBeCloseTo(Math.PI / 2, 5);
    expect(close.frame.pitch).toBeCloseTo(closePitch, 5);
    expect(close.frame.pitch).toBeLessThan(macro.frame.pitch);
  });

  it("turns with a drag and keeps ground panning pointed with the camera", () => {
    const turned = orbitAim(0, Math.PI / 2, 40, 0);
    expect(turned.yaw).toBeLessThan(0);
    expect(turned.pitch).toBeLessThanOrEqual(Math.PI / 2);
    expect(turned.pitch).toBeGreaterThan(0.5);
    const flat = panTarget(0, 0, 100, 100, 140, 160, ZOOM_STEP_COUNT, 800, 0);
    expect(flat.x).toBeLessThan(0);
    expect(flat.z).toBeLessThan(0);
    const yaw = Math.PI / 2;
    const rotated = panTarget(0, 0, 100, 100, 140, 100, ZOOM_STEP_COUNT, 800, yaw);
    const same = panTarget(0, 0, 100, 100, 140, 100, ZOOM_STEP_COUNT, 800, yaw);
    expect(rotated).toEqual(same);
    expect(rotated.z).not.toBe(0);
    expect(blocksPerPixel(ZOOM_STEP_COUNT, 800)).toBeCloseTo(16 / 800, 6);
  });
});
