import assert from "node:assert/strict";
import test from "node:test";
import { FIXTURE_HEIGHTS, SYNTHETIC_LABEL, createSyntheticView, frameTopDown, panTopDown, replaceColumnDetail, zoomTopDown } from "./scene.mjs";
import * as THREE from "three";

test("one scene switches between top-down and inspection", () => {
  const view = createSyntheticView();
  const scene = view.scene;
  assert.equal(scene.name, "synthetic-height-field");
  assert.equal(view.show("inspection"), scene);
  assert.equal(view.camera.name, "inspection");
  assert.equal(view.show("top-down"), scene);
  assert.equal(view.camera.name, "top-down");
  assert.equal(view.scene.getObjectByName("topographic"), undefined);
  const topDown = view.scene.getObjectByName("top-down");
  assert.ok(topDown instanceof THREE.OrthographicCamera);
  assert.deepEqual(topDown.up.toArray(), [0, 0, -1]);
  const down = new THREE.Vector3();
  topDown.getWorldDirection(down);
  assert.ok(down.y < -0.9);
});

test("column values stay on the published fixture", () => {
  const view = createSyntheticView();
  const columns = view.scene.children.filter((child) => child.name.startsWith("column-"));
  assert.equal(columns.length, 50);
  assert.deepEqual(
    columns.map((child) => child.userData.analyticalHeight),
    FIXTURE_HEIGHTS,
  );
  assert.match(SYNTHETIC_LABEL, /Synthetic height field/);
  assert.match(view.label, /Not a generated Minecraft world/);
});

test("coarser detail keeps the analytical fixture height", () => {
  const view = createSyntheticView();
  const column = view.scene.getObjectByName("column-24");
  const previous = column.geometry;
  const kept = replaceColumnDetail(column, 4);
  assert.equal(kept, 66);
  assert.equal(column.userData.analyticalHeight, 66);
  assert.notEqual(column.geometry, previous);
  assert.equal(column.geometry.parameters.heightSegments, 4);
  assert.equal(previous.parameters.height, column.geometry.parameters.height);
});

test("panning and zooming keep the analytical fixture", () => {
  const view = createSyntheticView();
  const camera = view.scene.getObjectByName("top-down");
  panTopDown(camera, 2, -1);
  assert.equal(camera.position.x, 6.5);
  assert.equal(camera.position.z, 1);
  const halfHeight = zoomTopDown(camera, 2);
  frameTopDown(camera, 16 / 9, halfHeight);
  assert.ok(camera.top < 5);
  assert.deepEqual(camera.up.toArray(), [0, 0, -1]);
  const columns = view.scene.children.filter((child) => child.name.startsWith("column-"));
  assert.deepEqual(
    columns.map((child) => child.userData.analyticalHeight),
    FIXTURE_HEIGHTS,
  );
});
