import { specificationFootprint } from "../foundation";
import * as THREE from "three";

/** The published footprint, drawn as a height field. Not a Minecraft sample. */
export const FIXTURE_HEIGHTS = specificationFootprint();

export const SYNTHETIC_LABEL = "Synthetic height field. Not a generated Minecraft world.";

const COLUMNS = 10;
const VISUAL_SCALE = 1 / 32;

export type SyntheticView = {
  scene: THREE.Scene;
  label: string;
  camera: THREE.Camera;
  show(name: "top-down" | "inspection"): THREE.Scene;
};

export function createSyntheticView(): SyntheticView {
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
    mesh.position.set(index % COLUMNS, visualHeight / 2, Math.floor(index / COLUMNS));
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

  const view: SyntheticView = {
    scene,
    label: SYNTHETIC_LABEL,
    camera: topDown,
    show(name) {
      const next = scene.getObjectByName(name);
      if (!(next instanceof THREE.Camera)) throw new Error(`Unknown view: ${name}`);
      view.camera = next;
      return scene;
    },
  };
  return view;
}

export function panTopDown(camera: THREE.OrthographicCamera, east: number, south: number) {
  camera.position.x += east;
  camera.position.z += south;
  camera.lookAt(camera.position.x, 0, camera.position.z);
  camera.up.set(0, 0, -1);
}

export function zoomTopDown(camera: THREE.OrthographicCamera, multiplier: number) {
  const current = typeof camera.userData.halfHeight === "number" ? camera.userData.halfHeight : 5;
  const next = Math.min(20, Math.max(1.5, current / multiplier));
  camera.userData.halfHeight = next;
  return next;
}

/** A stopped picture keeps the current frame. The next zoom waits for a reload. */
export function zoomWhileDrawing(
  lost: boolean,
  camera: THREE.OrthographicCamera,
  canvas: { clientWidth: number; clientHeight: number },
  multiplier: number,
  render: () => void,
): boolean {
  if (lost) return false;
  const halfHeight = zoomTopDown(camera, multiplier);
  frameTopDown(camera, canvas.clientWidth / Math.max(canvas.clientHeight, 1), halfHeight);
  render();
  return true;
}

export function fitDrawingBuffer(
  renderer: { setSize(width: number, height: number, updateStyle?: boolean): void },
  canvas: { clientWidth: number; clientHeight: number },
  camera: THREE.OrthographicCamera,
) {
  const width = Math.max(canvas.clientWidth, 1);
  const height = Math.max(canvas.clientHeight, 1);
  renderer.setSize(width, height, false);
  frameTopDown(camera, width / height);
}

export function frameTopDown(camera: THREE.OrthographicCamera, aspect: number, halfHeight = cameraHalfHeight(camera)) {
  camera.userData.halfHeight = halfHeight;
  const halfWidth = halfHeight * aspect;
  camera.left = -halfWidth;
  camera.right = halfWidth;
  camera.top = halfHeight;
  camera.bottom = -halfHeight;
  camera.updateProjectionMatrix();
}

export function analyticalHeights(scene: THREE.Scene): number[] {
  return scene.children
    .filter((child) => child.name.startsWith("column-"))
    .map((child) => child.userData.analyticalHeight as number);
}

function cameraHalfHeight(camera: THREE.OrthographicCamera): number {
  return typeof camera.userData.halfHeight === "number" ? camera.userData.halfHeight : 5;
}

function presentationColor(height: number): number {
  if (height <= 64) return 0x8d6e63;
  if (height === 65) return 0xa1887f;
  if (height === 66) return 0xbcaaa4;
  if (height === 67) return 0xd7ccc8;
  return 0xefebe9;
}
