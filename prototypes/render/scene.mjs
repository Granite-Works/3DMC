import * as THREE from "three";

/** Published 5 by 10 fixture. Supporting-ground heights, not a Minecraft sample. */
export const FIXTURE_HEIGHTS = [64, 65, 66, 67, 68].flatMap((height) =>
  Array.from({ length: 10 }, () => height),
);

export const SYNTHETIC_LABEL =
  "Synthetic height field. Not a generated Minecraft world.";

const COLUMNS = 10;
const VISUAL_SCALE = 1 / 32;

/**
 * One scene, two cameras. View changes replace the active camera only.
 * Mesh height is a presentation scale. analyticalHeight keeps the fixture value.
 */
export function createSyntheticView() {
  const scene = new THREE.Scene();
  scene.name = "synthetic-height-field";

  FIXTURE_HEIGHTS.forEach((analyticalHeight, index) => {
    const visualHeight = analyticalHeight * VISUAL_SCALE;
    const mesh = new THREE.Mesh(
      new THREE.BoxGeometry(0.9, visualHeight, 0.9),
      new THREE.MeshBasicMaterial({ color: presentationColor(analyticalHeight) }),
    );
    mesh.name = `column-${index}`;
    mesh.userData.analyticalHeight = analyticalHeight;
    mesh.position.set(
      index % COLUMNS,
      visualHeight / 2,
      Math.floor(index / COLUMNS),
    );
    scene.add(mesh);
  });

  const topDown = new THREE.OrthographicCamera(-8, 8, 5, -5, 0.1, 50);
  topDown.name = "top-down";
  topDown.up.set(0, 0, -1);
  topDown.position.set(4.5, 20, 2);
  topDown.lookAt(4.5, 0, 2);
  frameTopDown(topDown, 16 / 9);

  const inspection = new THREE.PerspectiveCamera(45, 16 / 9, 0.1, 100);
  inspection.name = "inspection";
  inspection.position.set(16, 8, 12);
  inspection.lookAt(4.5, 1, 2);

  scene.add(topDown, inspection);

  const view = {
    scene,
    label: SYNTHETIC_LABEL,
    camera: topDown,
    show(name) {
      const next = scene.getObjectByName(name);
      if (!(next instanceof THREE.Camera)) {
        throw new Error(`Unknown view: ${name}`);
      }
      view.camera = next;
      return scene;
    },
  };
  return view;
}

/**
 * Build the replacement mesh first, then swap. Analytical height is unchanged.
 * This is presentation detail, not a graphics preset.
 */
export function replaceColumnDetail(mesh, heightSegments) {
  const analyticalHeight = mesh.userData.analyticalHeight;
  if (typeof analyticalHeight !== "number") {
    throw new Error("Column has no analytical height");
  }
  const visualHeight = analyticalHeight * VISUAL_SCALE;
  const next = new THREE.BoxGeometry(0.9, visualHeight, 0.9, 1, heightSegments, 1);
  const previous = mesh.geometry;
  mesh.geometry = next;
  previous.dispose();
  mesh.position.y = visualHeight / 2;
  return mesh.userData.analyticalHeight;
}

export function panTopDown(camera, east, south) {
  camera.position.x += east;
  camera.position.z += south;
  camera.lookAt(camera.position.x, 0, camera.position.z);
  camera.up.set(0, 0, -1);
}

export function zoomTopDown(camera, multiplier) {
  const current = camera.userData.halfHeight ?? 5;
  const next = Math.min(20, Math.max(1.5, current / multiplier));
  camera.userData.halfHeight = next;
  return next;
}

export function frameTopDown(camera, aspect, halfHeight = camera.userData.halfHeight ?? 5) {
  camera.userData.halfHeight = halfHeight;
  const halfWidth = halfHeight * aspect;
  camera.left = -halfWidth;
  camera.right = halfWidth;
  camera.top = halfHeight;
  camera.bottom = -halfHeight;
  camera.updateProjectionMatrix();
}

function presentationColor(height) {
  if (height <= 64) return 0x8d6e63;
  if (height === 65) return 0xa1887f;
  if (height === 66) return 0xbcaaa4;
  if (height === 67) return 0xd7ccc8;
  return 0xefebe9;
}
