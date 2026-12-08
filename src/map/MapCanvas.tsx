import { useEffect, useImperativeHandle, useRef, type Ref } from "react";
import * as THREE from "three";
import { GRID_COLUMNS, GRID_ROWS } from "../biomeGrid";
import { applyTerrainCamera, columnBase, solidTop, type TerrainFrame } from "../terrainCoverage";
import { createSyntheticView, fitDrawingBuffer, frameTopDown, panTopDown, zoomTopDown, zoomWhileDrawing, type SyntheticView } from "./syntheticScene";

export type MapCameraHandle = {
  zoomBy(multiplier: number): void;
};

export type MapTile = {
  column: number;
  row: number;
  blockX?: number;
  blockZ?: number;
  step?: number;
  color: number;
  registryId: string;
  groundY: number | null;
  waterY: number | null;
  surface: string | null;
  experimental: boolean;
};

const surfaceColors: Record<string, number> = {
  "minecraft:grass_block": 0x7cbd6b,
  "minecraft:gravel": 0x8a8076,
  "minecraft:sand": 0xdbd3a0,
  "minecraft:stone": 0x7d7d7d,
  "minecraft:dirt": 0x8a6a45,
  "minecraft:snow_block": 0xf0f4f8,
  "minecraft:snow": 0xf0f4f8,
  "minecraft:ice": 0xa5d8e8,
  "minecraft:sandstone": 0xd8c48a,
  "minecraft:podzol": 0x6b5334,
  "minecraft:mud": 0x3c3834,
  "minecraft:clay": 0x9aa3b0,
};

function tileColor(tile: MapTile): number {
  if (!tile.experimental || !tile.surface) return tile.color;
  return surfaceColors[tile.surface] ?? tile.color;
}

export function createPredictedGroup(tiles: MapTile[]) {
  const group = new THREE.Group();
  group.name = "predicted-biomes";
  for (const tile of tiles) {
    const blockUnits = tile.blockX !== undefined && tile.blockZ !== undefined && tile.step !== undefined;
    const height = blockUnits
      ? tile.groundY === null ? 0.2 : Math.max(1, solidTop(tile.groundY) - columnBase())
      : tile.groundY === null ? 0.05 : Math.max(0.2, (tile.groundY - 48) / 12);
    const width = blockUnits ? tile.step ?? 1 : 0.92;
    const mesh = new THREE.Mesh(
      new THREE.BoxGeometry(width, height, width),
      new THREE.MeshBasicMaterial({ color: tileColor(tile) }),
    );
    mesh.name = "biome-tile";
    mesh.userData.origin = "predicted";
    mesh.userData.accuracy = tile.experimental ? "unknown" : tile.groundY === null ? "unsupported" : "approximate";
    mesh.userData.component = tile.groundY === null ? "biome" : "ground";
    mesh.userData.registryId = tile.registryId;
    mesh.userData.blockX = tile.blockX ?? tile.column;
    mesh.userData.blockZ = tile.blockZ ?? tile.row;
    mesh.userData.groundY = tile.groundY;
    mesh.userData.waterY = tile.waterY;
    mesh.userData.surface = tile.surface;
    mesh.userData.experimental = tile.experimental;
    mesh.userData.step = tile.step ?? null;
    if (blockUnits) {
      const base = tile.groundY === null ? 64 : columnBase();
      mesh.position.set((tile.blockX ?? 0) + width / 2, base + height / 2, (tile.blockZ ?? 0) + width / 2);
    } else {
      mesh.position.set(tile.column, height / 2, tile.row);
    }
    group.add(mesh);
    if (blockUnits && tile.experimental && tile.groundY !== null && tile.waterY !== null && tile.waterY > solidTop(tile.groundY)) {
      const groundTop = solidTop(tile.groundY);
      const waterHeight = tile.waterY - groundTop;
      const waterMaterial = new THREE.MeshBasicMaterial({ color: 0x2f6fad });
      waterMaterial.transparent = true;
      waterMaterial.opacity = 0.55;
      const water = new THREE.Mesh(new THREE.BoxGeometry(width, waterHeight, width), waterMaterial);
      water.name = "experimental-water";
      water.userData.waterY = tile.waterY;
      water.userData.experimental = true;
      water.userData.accuracy = "unknown";
      water.position.set((tile.blockX ?? 0) + width / 2, groundTop + waterHeight / 2, (tile.blockZ ?? 0) + width / 2);
      group.add(water);
    } else if (!blockUnits && tile.experimental && tile.waterY !== null) {
      const waterLevel = Math.max(0.08, (tile.waterY - 48) / 12);
      const waterMaterial = new THREE.MeshBasicMaterial({ color: 0x2f6fad });
      waterMaterial.transparent = true;
      waterMaterial.opacity = 0.55;
      const water = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.08, 0.92), waterMaterial);
      water.name = "experimental-water";
      water.userData.waterY = tile.waterY;
      water.userData.experimental = true;
      water.userData.accuracy = "unknown";
      water.position.set(tile.column, waterLevel, tile.row);
      group.add(water);
    }
  }
  return group;
}

type MapCanvasProps = {
  ref?: Ref<MapCameraHandle>;
  tiles?: MapTile[] | null;
  terrainFrame?: TerrainFrame | null;
  onStepZoom?: (direction: 1 | -1) => void;
  onPictureLost?: () => void;
  onViewport?: (size: { width: number; height: number }) => void;
  onInspect?: (column: { x: number; z: number; groundY: number | null } | null) => void;
};

export function MapCanvas({ ref, tiles = null, terrainFrame = null, onStepZoom, onPictureLost, onViewport, onInspect }: MapCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const viewRef = useRef<SyntheticView | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const tilesRef = useRef(tiles);
  const frameRef = useRef(terrainFrame);
  const zoomRef = useRef(onStepZoom);
  const pictureLostRef = useRef(onPictureLost);
  const viewportRef = useRef(onViewport);
  const inspectRef = useRef(onInspect);
  const lostRef = useRef(false);
  tilesRef.current = tiles;
  frameRef.current = terrainFrame;
  zoomRef.current = onStepZoom;
  pictureLostRef.current = onPictureLost;
  viewportRef.current = onViewport;
  inspectRef.current = onInspect;

  useImperativeHandle(ref, () => ({
    zoomBy(multiplier: number) {
      const view = viewRef.current;
      const camera = view?.camera;
      const canvas = canvasRef.current;
      if (!view || !canvas || !(camera instanceof THREE.OrthographicCamera)) return;
      zoomWhileDrawing(lostRef.current, camera, canvas, multiplier, () => {
        rendererRef.current?.render(view.scene, camera);
      });
    },
  }));

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    let drag: { x: number; y: number } | null = null;
    const onLost = () => {
      lostRef.current = true;
      drag = null;
      pictureLostRef.current?.();
    };
    canvas.addEventListener("webglcontextlost", onLost);
    let renderer: THREE.WebGLRenderer;
    let view: SyntheticView;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, antialias: false });
      view = createSyntheticView();
    } catch {
      return () => canvas.removeEventListener("webglcontextlost", onLost);
    }
    viewRef.current = view;
    rendererRef.current = renderer;

    let announced = false;
    let reportTimer = 0;
    const publishViewport = () => {
      viewportRef.current?.({
        width: Math.max(canvas.clientWidth, 1),
        height: Math.max(canvas.clientHeight, 1),
      });
    };
    const scheduleViewport = () => {
      if (!announced) {
        announced = true;
        publishViewport();
        return;
      }
      window.clearTimeout(reportTimer);
      reportTimer = window.setTimeout(publishViewport, 200);
    };
    const draw = () => {
      if (lostRef.current) return;
      const width = Math.max(canvas.clientWidth, 1);
      const height = Math.max(canvas.clientHeight, 1);
      if (view.camera instanceof THREE.OrthographicCamera) {
        const frame = frameRef.current;
        if (frame) {
          applyTerrainCamera(view.camera, frame);
          frameTopDown(view.camera, width / height, frame.halfHeight);
          renderer.setSize(width, height, false);
        } else {
          fitDrawingBuffer(renderer, canvas, view.camera);
        }
      }
      renderer.render(view.scene, view.camera);
      scheduleViewport();
    };

    const onDown = (event: PointerEvent) => {
      if (tilesRef.current) return;
      event.stopPropagation();
      drag = { x: event.clientX, y: event.clientY };
    };
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    const inspectColumn = (event: PointerEvent) => {
      if (lostRef.current || !(view.camera instanceof THREE.OrthographicCamera)) return;
      const rect = canvas.getBoundingClientRect();
      if (rect.width < 1 || rect.height < 1) return;
      pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, view.camera);
      const hit = raycaster.intersectObjects(view.scene.children, true).find((item) => item.object.name === "biome-tile");
      if (!hit) {
        inspectRef.current?.(null);
        return;
      }
      const data = hit.object.userData;
      if (typeof data.blockX !== "number" || typeof data.blockZ !== "number") return;
      inspectRef.current?.({
        x: data.blockX,
        z: data.blockZ,
        groundY: typeof data.groundY === "number" ? data.groundY : null,
      });
    };
    const onMove = (event: PointerEvent) => {
      inspectColumn(event);
      if (tilesRef.current || !drag || lostRef.current || !(view.camera instanceof THREE.OrthographicCamera)) return;
      event.stopPropagation();
      panTopDown(view.camera, (drag.x - event.clientX) * 0.02, (event.clientY - drag.y) * 0.02);
      drag = { x: event.clientX, y: event.clientY };
      try {
        draw();
      } catch {
        drag = null;
      }
    };
    const onUp = () => {
      drag = null;
    };
    const onWheel = (event: WheelEvent) => {
      if (!(view.camera instanceof THREE.OrthographicCamera)) return;
      event.preventDefault();
      event.stopPropagation();
      if (tilesRef.current) {
        zoomRef.current?.(event.deltaY > 0 ? -1 : 1);
        return;
      }
      if (lostRef.current) return;
      zoomTopDown(view.camera, event.deltaY > 0 ? 1 / 1.1 : 1.1);
      try {
        draw();
      } catch {
        // The test environment has no WebGL surface.
      }
    };

    canvas.addEventListener("pointerdown", onDown);
    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerup", onUp);
    canvas.addEventListener("pointerleave", onUp);
    canvas.addEventListener("wheel", onWheel, { passive: false });
    let observer: ResizeObserver | null = null;
    if (typeof ResizeObserver === "function") {
      try {
        observer = new ResizeObserver(() => {
          try {
            draw();
          } catch {
            // The test environment has no WebGL surface.
          }
        });
        observer.observe(canvas);
      } catch {
        observer = null;
      }
    }
    const shell = canvas.closest("main");
    const onTransitionEnd = (event: Event) => {
      if (!(event instanceof TransitionEvent) || event.propertyName !== "width") return;
      window.clearTimeout(reportTimer);
      try {
        draw();
      } catch {
        // The test environment has no WebGL surface.
      }
      publishViewport();
    };
    shell?.addEventListener("transitionend", onTransitionEnd);
    try {
      draw();
    } catch {
      // Keep the labelled fallback when the browser cannot draw.
    }

    return () => {
      window.clearTimeout(reportTimer);
      shell?.removeEventListener("transitionend", onTransitionEnd);
      canvas.removeEventListener("webglcontextlost", onLost);
      canvas.removeEventListener("pointerdown", onDown);
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerup", onUp);
      canvas.removeEventListener("pointerleave", onUp);
      canvas.removeEventListener("wheel", onWheel);
      observer?.disconnect();
      renderer.dispose();
      view.scene.traverse((object) => {
        if (!(object instanceof THREE.Mesh)) return;
        object.geometry.dispose();
        const material = object.material;
        if (Array.isArray(material)) material.forEach((item) => item.dispose());
        else material.dispose();
      });
      viewRef.current = null;
      rendererRef.current = null;
    };
  }, []);

  useEffect(() => {
    const view = viewRef.current;
    const renderer = rendererRef.current;
    const canvas = canvasRef.current;
    if (!view || !renderer || !canvas || lostRef.current || !(view.camera instanceof THREE.OrthographicCamera)) return;
    const camera = view.camera;
    const existing = view.scene.getObjectByName("predicted-biomes");
    if (existing) {
      existing.traverse((object) => {
        if (!(object instanceof THREE.Mesh)) return;
        object.geometry.dispose();
        const material = object.material;
        if (!Array.isArray(material)) material.dispose();
      });
      view.scene.remove(existing);
    }
    for (const child of view.scene.children) {
      if (child.name.startsWith("column-")) child.visible = tiles === null;
    }
    if (terrainFrame) {
      for (const child of view.scene.children) {
        if (child.name.startsWith("column-")) child.visible = false;
      }
      if (tiles) view.scene.add(createPredictedGroup(tiles));
      applyTerrainCamera(camera, terrainFrame);
      frameTopDown(camera, canvas.clientWidth / Math.max(canvas.clientHeight, 1), terrainFrame.halfHeight);
    } else if (tiles === null) {
      camera.position.set(4.5, 20, 2);
      camera.lookAt(4.5, 0, 2);
      camera.up.set(0, 0, -1);
      frameTopDown(camera, canvas.clientWidth / Math.max(canvas.clientHeight, 1), 5);
    } else {
      view.scene.add(createPredictedGroup(tiles));
      const centerX = (GRID_COLUMNS - 1) / 2;
      const centerZ = (GRID_ROWS - 1) / 2;
      const showsGround = tiles.some((tile) => tile.groundY !== null);
      if (showsGround) {
        camera.position.set(centerX + 14, 18, centerZ + 18);
        camera.up.set(0, 1, 0);
        camera.lookAt(centerX, 0, centerZ);
      } else {
        camera.position.set(centerX, 20, centerZ);
        camera.up.set(0, 0, -1);
        camera.lookAt(centerX, 0, centerZ);
      }
      frameTopDown(camera, canvas.clientWidth / Math.max(canvas.clientHeight, 1), showsGround ? 18 : Math.max(GRID_COLUMNS, GRID_ROWS) / 2);
    }
    renderer.setSize(Math.max(canvas.clientWidth, 1), Math.max(canvas.clientHeight, 1), false);
    renderer.render(view.scene, camera);
  }, [tiles, terrainFrame]);

  return <canvas ref={canvasRef} className="map-canvas" aria-hidden="true" />;
}
