import { useEffect, useImperativeHandle, useRef, type Ref } from "react";
import * as THREE from "three";
import { GRID_COLUMNS, GRID_ROWS } from "../biomeGrid";
import { createSyntheticView, fitDrawingBuffer, frameTopDown, panTopDown, zoomTopDown, zoomWhileDrawing, type SyntheticView } from "./syntheticScene";

export type MapCameraHandle = {
  zoomBy(multiplier: number): void;
};

export type MapTile = {
  column: number;
  row: number;
  color: number;
  registryId: string;
  groundY: number | null;
  waterY: number | null;
  surface: string | null;
  experimental: boolean;
};

export function createPredictedGroup(tiles: MapTile[]) {
  const group = new THREE.Group();
  group.name = "predicted-biomes";
  for (const tile of tiles) {
    const height = tile.groundY === null ? 0.05 : Math.max(0.2, (tile.groundY - 48) / 12);
    const mesh = new THREE.Mesh(
      new THREE.BoxGeometry(0.92, height, 0.92),
      new THREE.MeshBasicMaterial({ color: tile.color }),
    );
    mesh.name = "biome-tile";
    mesh.userData.origin = "predicted";
    mesh.userData.accuracy = tile.experimental ? "unknown" : tile.groundY === null ? "unsupported" : "approximate";
    mesh.userData.component = tile.groundY === null ? "biome" : "ground";
    mesh.userData.registryId = tile.registryId;
    mesh.userData.groundY = tile.groundY;
    mesh.userData.waterY = tile.waterY;
    mesh.userData.surface = tile.surface;
    mesh.userData.experimental = tile.experimental;
    mesh.position.set(tile.column, height / 2, tile.row);
    group.add(mesh);
    if (tile.experimental && tile.waterY !== null) {
      const waterHeight = Math.max(0.08, (tile.waterY - 48) / 12);
      const waterMaterial = new THREE.MeshBasicMaterial({ color: 0x2f6fad });
      waterMaterial.transparent = true;
      waterMaterial.opacity = 0.55;
      const water = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.08, 0.92), waterMaterial);
      water.name = "experimental-water";
      water.userData.waterY = tile.waterY;
      water.userData.experimental = true;
      water.userData.accuracy = "unknown";
      water.position.set(tile.column, waterHeight, tile.row);
      group.add(water);
    }
  }
  return group;
}

type MapCanvasProps = {
  ref?: Ref<MapCameraHandle>;
  tiles?: MapTile[] | null;
  onStepZoom?: (direction: 1 | -1) => void;
  onPictureLost?: () => void;
};

export function MapCanvas({ ref, tiles = null, onStepZoom, onPictureLost }: MapCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const viewRef = useRef<SyntheticView | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const tilesRef = useRef(tiles);
  const zoomRef = useRef(onStepZoom);
  const pictureLostRef = useRef(onPictureLost);
  const lostRef = useRef(false);
  tilesRef.current = tiles;
  zoomRef.current = onStepZoom;
  pictureLostRef.current = onPictureLost;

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

    const draw = () => {
      if (lostRef.current) return;
      if (view.camera instanceof THREE.OrthographicCamera) fitDrawingBuffer(renderer, canvas, view.camera);
      renderer.render(view.scene, view.camera);
    };

    const onDown = (event: PointerEvent) => {
      if (tilesRef.current) return;
      event.stopPropagation();
      drag = { x: event.clientX, y: event.clientY };
    };
    const onMove = (event: PointerEvent) => {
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
    try {
      draw();
    } catch {
      // Keep the labelled fallback when the browser cannot draw.
    }

    return () => {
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
    if (tiles === null) {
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
  }, [tiles]);

  return <canvas ref={canvasRef} className="map-canvas" aria-hidden="true" />;
}
