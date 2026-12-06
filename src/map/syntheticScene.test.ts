import { describe, expect, it } from "vitest";
import * as THREE from "three";
import {
  FIXTURE_HEIGHTS,
  SYNTHETIC_LABEL,
  analyticalHeights,
  createSyntheticView,
  fitDrawingBuffer,
  frameTopDown,
  panTopDown,
  zoomTopDown,
  zoomWhileDrawing,
} from "./syntheticScene";

describe("synthetic map scene", () => {
  it("keeps fixture heights when the camera moves", () => {
    const view = createSyntheticView();
    const camera = view.scene.getObjectByName("top-down");
    expect(camera).toBeInstanceOf(THREE.OrthographicCamera);
    if (!(camera instanceof THREE.OrthographicCamera)) return;
    panTopDown(camera, 2, -1);
    expect(camera.position.x).toBeCloseTo(6.5);
    expect(camera.position.z).toBeCloseTo(1);
    const halfHeight = zoomTopDown(camera, 2);
    frameTopDown(camera, 16 / 9, halfHeight);
    expect(camera.top).toBeLessThan(5);
    expect(analyticalHeights(view.scene)).toEqual(FIXTURE_HEIGHTS);
    expect(view.label).toBe(SYNTHETIC_LABEL);
    expect(view.scene.getObjectByName("topographic")).toBeUndefined();
  });

  it("fits the drawing buffer to the canvas and keeps fixture heights", () => {
    const view = createSyntheticView();
    const camera = view.scene.getObjectByName("top-down");
    if (!(camera instanceof THREE.OrthographicCamera)) throw new Error("Top-down camera is missing");
    const sizes: Array<[number, number, boolean | undefined]> = [];
    fitDrawingBuffer(
      { setSize(width, height, updateStyle) { sizes.push([width, height, updateStyle]); } },
      { clientWidth: 640, clientHeight: 360 },
      camera,
    );
    expect(sizes).toEqual([[640, 360, false]]);
    expect(camera.right).toBeCloseTo(camera.top * (640 / 360));
    fitDrawingBuffer(
      { setSize(width, height, updateStyle) { sizes.push([width, height, updateStyle]); } },
      { clientWidth: 0, clientHeight: 0 },
      camera,
    );
    expect(sizes[1]).toEqual([1, 1, false]);
    expect(analyticalHeights(view.scene)).toEqual(FIXTURE_HEIGHTS);
  });

  it("leaves the frame in place when the picture has stopped", () => {
    const view = createSyntheticView();
    const camera = view.scene.getObjectByName("top-down");
    if (!(camera instanceof THREE.OrthographicCamera)) throw new Error("Top-down camera is missing");
    const before = camera.top;
    let draws = 0;
    expect(zoomWhileDrawing(true, camera, { clientWidth: 640, clientHeight: 360 }, 1.4, () => {
      draws += 1;
    })).toBe(false);
    expect(draws).toBe(0);
    expect(camera.top).toBe(before);
    expect(zoomWhileDrawing(false, camera, { clientWidth: 640, clientHeight: 360 }, 1.4, () => {
      draws += 1;
    })).toBe(true);
    expect(draws).toBe(1);
    expect(camera.top).toBeLessThan(before);
    expect(analyticalHeights(view.scene)).toEqual(FIXTURE_HEIGHTS);
  });
});
