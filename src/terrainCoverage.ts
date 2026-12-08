/** Camera coverage for every Java version. Samples stay on the real lattice. */

import * as THREE from "three";
import { experimentalSampleStep } from "./experimentalTerrain";
import type { ExperimentalColumn } from "./experimentalTerrain";
import { frameTopDown } from "./map/syntheticScene";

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
  const pitchBack = frame.halfHeight * 0.35;
  const pitchUp = frame.halfHeight * 0.9;
  camera.up.set(0, 1, 0);
  camera.position.set(frame.centerX, 64 + pitchUp, frame.centerZ + pitchBack);
  camera.lookAt(frame.centerX, 64, frame.centerZ);
  camera.near = 0.1;
  camera.far = Math.max(8000, frame.halfHeight * 12);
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

function frameFor(zoom: number, aspect: number): { step: number; halfHeight: number } {
  const step = experimentalSampleStep(zoom);
  const safeAspect = Math.min(4, Math.max(0.25, aspect));
  const stretch = 1.25;
  const maxSpan = TERRAIN_AXIS_LIMIT - TERRAIN_BUFFER_CELLS * 2;
  let shortSamples = 10;
  const longFactor = safeAspect * stretch;
  if (shortSamples * longFactor > maxSpan) shortSamples = maxSpan / longFactor;
  const halfHeight = safeAspect >= 1 ? (shortSamples / 2) * step : ((shortSamples / safeAspect) / 2) * step;
  return { step, halfHeight };
}

function snappedCoverage(bounds: TerrainBounds, step: number, buffer: number): TerrainCoverage {
  const minX = bounds.minX - buffer * step;
  const maxX = bounds.maxX + buffer * step;
  const minZ = bounds.minZ - buffer * step;
  const maxZ = bounds.maxZ + buffer * step;
  const originX = Math.floor(minX / step) * step;
  const originZ = Math.floor(minZ / step) * step;
  return {
    originX,
    originZ,
    columns: Math.max(1, Math.ceil((maxX - originX) / step)),
    rows: Math.max(1, Math.ceil((maxZ - originZ) / step)),
    step,
  };
}

function withinLimits(coverage: TerrainCoverage): boolean {
  return coverage.columns <= TERRAIN_AXIS_LIMIT
    && coverage.rows <= TERRAIN_AXIS_LIMIT
    && coverage.columns * coverage.rows <= TERRAIN_CELL_LIMIT;
}

export function terrainViewFor(centerX: number, centerZ: number, aspect: number, zoom: number): {
  frame: TerrainFrame;
  bounds: TerrainBounds;
  coverage: TerrainCoverage;
  biome: TerrainCoverage;
} {
  const safeAspect = Math.min(4, Math.max(0.25, aspect || 1));
  const sized = frameFor(zoom, safeAspect);
  let frame: TerrainFrame = {
    centerX,
    centerZ,
    halfHeight: sized.halfHeight,
    aspect: safeAspect,
    zoom,
  };
  let bounds = boundsFor(frame);
  let coverage = snappedCoverage(bounds, sized.step, TERRAIN_BUFFER_CELLS);
  for (let attempt = 0; attempt < 10 && !withinLimits(coverage); attempt += 1) {
    const scale = Math.min(
      TERRAIN_AXIS_LIMIT / coverage.columns,
      TERRAIN_AXIS_LIMIT / coverage.rows,
      Math.sqrt(TERRAIN_CELL_LIMIT / Math.max(1, coverage.columns * coverage.rows)),
    );
    frame = { ...frame, halfHeight: Math.max(sized.step, frame.halfHeight * scale * 0.9) };
    bounds = boundsFor(frame);
    coverage = snappedCoverage(bounds, sized.step, TERRAIN_BUFFER_CELLS);
  }
  while (!withinLimits(coverage) && frame.halfHeight > sized.step) {
    frame = { ...frame, halfHeight: Math.max(sized.step, frame.halfHeight * 0.75) };
    bounds = boundsFor(frame);
    coverage = snappedCoverage(bounds, sized.step, TERRAIN_BUFFER_CELLS);
  }
  return { frame, bounds, coverage, biome: biomeCoverage(coverage) };
}

function boundsFor(frame: TerrainFrame): TerrainBounds {
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 10);
  applyTerrainCamera(camera, frame);
  return groundBounds(camera);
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
