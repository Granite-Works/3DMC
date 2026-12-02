import { useEffect, useImperativeHandle, useRef, type Ref } from "react";
import * as THREE from "three";
import { createSyntheticView, frameTopDown, panTopDown, zoomTopDown, type SyntheticView } from "./syntheticScene";

export type MapCameraHandle = {
  zoomBy(multiplier: number): void;
};

type MapCanvasProps = {
  ref?: Ref<MapCameraHandle>;
};

export function MapCanvas({ ref }: MapCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const viewRef = useRef<SyntheticView | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);

  useImperativeHandle(ref, () => ({
    zoomBy(multiplier: number) {
      const view = viewRef.current;
      const camera = view?.camera;
      const canvas = canvasRef.current;
      if (!view || !canvas || !(camera instanceof THREE.OrthographicCamera)) return;
      const halfHeight = zoomTopDown(camera, multiplier);
      frameTopDown(camera, canvas.clientWidth / Math.max(canvas.clientHeight, 1), halfHeight);
      rendererRef.current?.render(view.scene, camera);
    },
  }));

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    let renderer: THREE.WebGLRenderer;
    let view: SyntheticView;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, antialias: false });
      view = createSyntheticView();
    } catch {
      return undefined;
    }
    viewRef.current = view;
    rendererRef.current = renderer;
    let drag: { x: number; y: number } | null = null;

    const draw = () => {
      const width = Math.max(canvas.clientWidth, 1);
      const height = Math.max(canvas.clientHeight, 1);
      renderer.setSize(width, height, false);
      if (view.camera instanceof THREE.OrthographicCamera) frameTopDown(view.camera, width / height);
      renderer.render(view.scene, view.camera);
    };

    const onDown = (event: PointerEvent) => {
      event.stopPropagation();
      drag = { x: event.clientX, y: event.clientY };
    };
    const onMove = (event: PointerEvent) => {
      if (!drag || !(view.camera instanceof THREE.OrthographicCamera)) return;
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
    try {
      draw();
    } catch {
      // Keep the labelled fallback when the browser cannot draw.
    }

    return () => {
      canvas.removeEventListener("pointerdown", onDown);
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerup", onUp);
      canvas.removeEventListener("pointerleave", onUp);
      canvas.removeEventListener("wheel", onWheel);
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

  return <canvas ref={canvasRef} className="map-canvas" aria-hidden="true" />;
}
