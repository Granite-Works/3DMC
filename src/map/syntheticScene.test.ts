import { describe, expect, it } from "vitest";
import * as THREE from "three";
import {
  FIXTURE_HEIGHTS,
  SYNTHETIC_LABEL,
  analyticalHeights,
  createSyntheticView,
  frameTopDown,
  panTopDown,
  zoomTopDown,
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
});
