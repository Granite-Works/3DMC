/** Camera coverage for every Java version. Samples stay on the real lattice. */

import * as THREE from "three";
import { cameraPitch, experimentalSampleStep, SAMPLE_AXIS_LIMIT, SAMPLE_CELL_LIMIT, viewportSpan } from "./experimentalTerrain";
import type { ExperimentalColumn } from "./experimentalTerrain";
import { frameTopDown } from "./map/syntheticScene";
import { clampHorizontal } from "./worldBounds";

export const TERRAIN_BUFFER_CELLS = 2;
export const TERRAIN_AXIS_LIMIT = 32;
export const TERRAIN_CELL_LIMIT = 384;
const overworldFloor = -64;

export type TerrainFrame = {
  centerX: number;
  centerZ: number;
  halfHeight: number;
  aspect: number;
  zoom: number;
  yaw: number;
  pitch: number;
};

export type TerrainCoverage = {
  originX: number;
  originZ: number;
  columns: number;
  rows: number;
  step: number;
};

export type TerrainBounds = { minX: number; maxX: number; minZ: number; maxZ: number };

export type RetainedColumn = ExperimentalColumn & { step: number };

export type FallbackCell = {
  x: string;
  z: string;
  step: number;
  groundY: string | null;
  color: string;
  registryId: string;
};

export type TerrainDisplayTile = {
  blockX: number;
  blockZ: number;
  step: number;
  groundY: number | null;
  waterY: number | null;
  surface: string | null;
  experimental: boolean;
  color: number;
  registryId: string;
};

export function biomeSampleStep(terrainStep: number): number {
  return terrainStep >= 4 ? terrainStep : 4;
}

export function applyTerrainCamera(camera: THREE.OrthographicCamera, frame: TerrainFrame) {
  const pitch = frame.pitch ?? Math.PI / 2;
  const yaw = frame.yaw ?? 0;
  const targetY = 64;
  const distance = Math.max(frame.halfHeight * 2.2, 32);
  const horizontal = Math.cos(pitch) * distance;
  camera.position.set(
    frame.centerX + Math.sin(yaw) * horizontal,
    targetY + Math.sin(pitch) * distance,
    frame.centerZ + Math.cos(yaw) * horizontal,
  );
  if (pitch < Math.PI / 2 - 0.08) camera.up.set(0, 1, 0);
  else camera.up.set(-Math.sin(yaw), 0, -Math.cos(yaw));
  camera.lookAt(frame.centerX, targetY, frame.centerZ);
  camera.near = 0.1;
  camera.far = Math.max(200_000, distance * 8, frame.halfHeight * 12);
  frameTopDown(camera, frame.aspect, frame.halfHeight);
}

export function groundBounds(camera: THREE.OrthographicCamera, planeY = 64): TerrainBounds {
  camera.updateMatrixWorld();
  camera.updateProjectionMatrix();
  const corners = [
    new THREE.Vector3(-1, -1, -1),
    new THREE.Vector3(1, -1, -1),
    new THREE.Vector3(-1, 1, -1),
    new THREE.Vector3(1, 1, -1),
  ];
  const points = corners.map((corner) => {
    const near = corner.clone().unproject(camera);
    const far = new THREE.Vector3(corner.x, corner.y, 1).unproject(camera);
    const direction = far.clone().sub(near);
    if (Math.abs(direction.y) < 1e-6) return near;
    const distance = (planeY - near.y) / direction.y;
    return near.clone().addScaledVector(direction, distance);
  });
  return {
    minX: Math.min(...points.map((point) => point.x)),
    maxX: Math.max(...points.map((point) => point.x)),
    minZ: Math.min(...points.map((point) => point.z)),
    maxZ: Math.max(...points.map((point) => point.z)),
  };
}

/** Screen scale shared by panning and the viewport span. */
export function blocksPerPixel(zoom: number, viewportWidth = 960): number {
  return viewportSpan(zoom) / Math.max(viewportWidth, 1);
}

/** Block offset to pixels. Screen Y grows downward. Yaw 0 keeps north (-Z) toward the top. */
export function groundToScreen(
  deltaX: number,
  deltaZ: number,
  zoom: number,
  viewportWidth = 960,
  yaw = 0,
): { x: number; y: number } {
  const scale = blocksPerPixel(zoom, viewportWidth);
  const rightX = Math.cos(yaw);
  const rightZ = Math.sin(yaw);
  const upX = Math.sin(yaw);
  const upZ = -Math.cos(yaw);
  const det = rightX * upZ - upX * rightZ;
  const screenX = (deltaX * upZ - upX * deltaZ) / det;
  const screenUp = (rightX * deltaZ - deltaX * rightZ) / det;
  return { x: screenX / scale, y: -screenUp / scale };
}

/**
 * Dragging moves the viewed column with the pointer.
 * Horizontal and vertical both use the pointer-down origin, so rounding does not accumulate.
 */
export function panTarget(
  originX: number,
  originZ: number,
  startX: number,
  startY: number,
  clientX: number,
  clientY: number,
  zoom: number,
  viewportWidth = 960,
  yaw = 0,
): { x: number; z: number } {
  const scale = blocksPerPixel(zoom, viewportWidth);
  const pointerRight = clientX - startX;
  const pointerUp = startY - clientY;
  const rightX = Math.cos(yaw);
  const rightZ = Math.sin(yaw);
  const upX = Math.sin(yaw);
  const upZ = -Math.cos(yaw);
  return {
    x: clampHorizontal(originX - Math.round(pointerRight * scale * rightX + pointerUp * scale * upX)),
    z: clampHorizontal(originZ - Math.round(pointerRight * scale * rightZ + pointerUp * scale * upZ)),
  };
}

/** Half of the vertical world span for this zoom and aspect. The lower edge stays the zoom span. */
export function verticalHalfHeight(zoom: number, _canvasHeight = 0, aspect = 1.6): number {
  const safeAspect = Math.min(4, Math.max(0.25, aspect || 1));
  return viewportSpan(zoom) / (2 * safeAspect);
}

function rectangleCoverage(centerX: number, centerZ: number, width: number, height: number, step: number): TerrainCoverage {
  const minX = centerX - width / 2;
  const minZ = centerZ - height / 2;
  const maxX = centerX + width / 2;
  const maxZ = centerZ + height / 2;
  const originX = Math.floor(minX / step) * step;
  const originZ = Math.floor(minZ / step) * step;
  const columns = Math.max(1, Math.ceil((maxX - originX) / step));
  const rows = Math.max(1, Math.ceil((maxZ - originZ) / step));
  if ((columns > SAMPLE_AXIS_LIMIT || rows > SAMPLE_AXIS_LIMIT || columns * rows > SAMPLE_CELL_LIMIT) && step < 8192) {
    return rectangleCoverage(centerX, centerZ, width, height, step * 2);
  }
  return {
    originX,
    originZ,
    columns: Math.min(SAMPLE_AXIS_LIMIT, columns),
    rows: Math.min(SAMPLE_AXIS_LIMIT, rows),
    step,
  };
}

export function terrainViewFor(centerX: number, centerZ: number, aspect: number, zoom: number, _canvasHeight = 0): {
  frame: TerrainFrame;
  bounds: TerrainBounds;
  coverage: TerrainCoverage;
  biome: TerrainCoverage;
} {
  const safeAspect = Math.min(4, Math.max(0.25, aspect || 1));
  const span = viewportSpan(zoom);
  const height = span / safeAspect;
  const step = experimentalSampleStep(zoom, safeAspect);
  const frame: TerrainFrame = {
    centerX,
    centerZ,
    halfHeight: span / (2 * safeAspect),
    aspect: safeAspect,
    zoom,
    yaw: 0,
    pitch: cameraPitch(span),
  };
  const coverage = rectangleCoverage(centerX, centerZ, span, height, step);
  return {
    frame,
    bounds: {
      minX: centerX - span / 2,
      maxX: centerX + span / 2,
      minZ: centerZ - height / 2,
      maxZ: centerZ + height / 2,
    },
    coverage,
    biome: biomeCoverage(coverage),
  };
}

export function biomeCoverage(coverage: TerrainCoverage): TerrainCoverage {
  const step = biomeSampleStep(coverage.step);
  if (step === coverage.step) return coverage;
  const maxX = coverage.originX + coverage.columns * coverage.step;
  const maxZ = coverage.originZ + coverage.rows * coverage.step;
  const originX = Math.floor(coverage.originX / step) * step;
  const originZ = Math.floor(coverage.originZ / step) * step;
  return {
    originX,
    originZ,
    columns: Math.min(TERRAIN_AXIS_LIMIT, Math.max(1, Math.ceil((maxX - originX) / step))),
    rows: Math.min(TERRAIN_AXIS_LIMIT, Math.max(1, Math.ceil((maxZ - originZ) / step))),
    step,
  };
}

export function coverageLattice(coverage: TerrainCoverage): { x: number; z: number }[] {
  const points: { x: number; z: number }[] = [];
  for (let row = 0; row < coverage.rows; row += 1) {
    for (let column = 0; column < coverage.columns; column += 1) {
      points.push({
        x: coverage.originX + column * coverage.step,
        z: coverage.originZ + row * coverage.step,
      });
    }
  }
  return points;
}

export function sampleIntersectsCoverage(x: number, z: number, step: number, coverage: TerrainCoverage): boolean {
  const maxX = coverage.originX + coverage.columns * coverage.step;
  const maxZ = coverage.originZ + coverage.rows * coverage.step;
  return x < maxX && x + step > coverage.originX && z < maxZ && z + step > coverage.originZ;
}

function covers(x: number, z: number, originX: number, originZ: number, step: number): boolean {
  return x >= originX && z >= originZ && x < originX + step && z < originZ + step;
}

function columnTile(column: ExperimentalColumn, step: number): TerrainDisplayTile {
  return {
    blockX: Number(column.x),
    blockZ: Number(column.z),
    step,
    groundY: Number(column.groundY),
    waterY: column.waterY === null ? null : Number(column.waterY),
    surface: column.surface,
    experimental: true,
    color: 0x8db360,
    registryId: "experimental",
  };
}

export function terrainTilesForCoverage(input: {
  coverage: TerrainCoverage;
  ready: ExperimentalColumn[];
  held: RetainedColumn[];
  fallback: FallbackCell[];
}): TerrainDisplayTile[] {
  const lattice = coverageLattice(input.coverage);
  const ready = new Map(input.ready.map((column) => [`${column.x}:${column.z}`, column]));
  const tiles: TerrainDisplayTile[] = [];
  const covered = new Set<string>();
  const heldDrawn = new Set<string>();
  for (const held of input.held) {
    if (held.step === input.coverage.step) continue;
    if (!sampleIntersectsCoverage(Number(held.x), Number(held.z), held.step, input.coverage)) continue;
    const points = lattice.filter((point) => covers(point.x, point.z, Number(held.x), Number(held.z), held.step));
    if (points.length === 0 || points.every((point) => ready.has(`${point.x}:${point.z}`))) continue;
    const key = `${held.x}:${held.z}:${held.step}`;
    if (!heldDrawn.has(key)) {
      tiles.push(columnTile(held, held.step));
      heldDrawn.add(key);
    }
    for (const point of points) covered.add(`${point.x}:${point.z}`);
  }
  for (const cell of input.fallback) {
    const originX = Number(cell.x);
    const originZ = Number(cell.z);
    const points = lattice.filter((point) => covers(point.x, point.z, originX, originZ, cell.step));
    if (points.length === 0 || points.every((point) => covered.has(`${point.x}:${point.z}`))) continue;
    if (points.every((point) => ready.has(`${point.x}:${point.z}`))) {
      for (const point of points) {
        const column = ready.get(`${point.x}:${point.z}`);
        if (!column) continue;
        tiles.push({
          ...columnTile(column, input.coverage.step),
          color: Number.parseInt(cell.color, 16),
          registryId: cell.registryId,
        });
        covered.add(`${point.x}:${point.z}`);
      }
      continue;
    }
    tiles.push({
      blockX: originX,
      blockZ: originZ,
      step: cell.step,
      groundY: cell.groundY === null ? null : Number(cell.groundY),
      waterY: null,
      surface: null,
      experimental: false,
      color: Number.parseInt(cell.color, 16),
      registryId: cell.registryId,
    });
    for (const point of points) covered.add(`${point.x}:${point.z}`);
  }
  for (const point of lattice) {
    const key = `${point.x}:${point.z}`;
    if (covered.has(key)) continue;
    const column = ready.get(key);
    if (!column) continue;
    tiles.push(columnTile(column, input.coverage.step));
  }
  return tiles;
}

export function solidTop(groundY: number): number {
  return groundY + 1;
}

export function columnBase(): number {
  return overworldFloor;
}
