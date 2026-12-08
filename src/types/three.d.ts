/** Local declarations for the methods this shell uses. Three 0.187.0 does not ship its own types. */
declare module "three" {
  export class Vector2 {
    x: number;
    y: number;
    constructor(x?: number, y?: number);
  }

  export class Vector3 {
    x: number;
    y: number;
    z: number;
    constructor(x?: number, y?: number, z?: number);
    set(x: number, y: number, z: number): this;
    clone(): Vector3;
    sub(vector: Vector3): this;
    unproject(camera: Camera): this;
    addScaledVector(vector: Vector3, scale: number): this;
  }

  export class Object3D {
    name: string;
    userData: Record<string, unknown>;
    position: Vector3;
    up: Vector3;
    children: Object3D[];
    visible: boolean;
    add(...objects: Object3D[]): this;
    remove(...objects: Object3D[]): this;
    lookAt(x: number, y: number, z: number): void;
    traverse(callback: (object: Object3D) => void): void;
    getObjectByName(name: string): Object3D | undefined;
    updateMatrixWorld(force?: boolean): void;
    getWorldDirection(target: Vector3): Vector3;
  }

  export class Scene extends Object3D {}
  export class Group extends Object3D {}
  export class Camera extends Object3D {}

  export class OrthographicCamera extends Camera {
    left: number;
    right: number;
    top: number;
    bottom: number;
    near: number;
    far: number;
    constructor(left: number, right: number, top: number, bottom: number, near?: number, far?: number);
    updateProjectionMatrix(): void;
  }

  export class PerspectiveCamera extends Camera {
    constructor(fov: number, aspect: number, near: number, far: number);
  }

  export class BufferGeometry {
    parameters: { width?: number; height?: number; depth?: number };
    dispose(): void;
  }

  export class BoxGeometry extends BufferGeometry {
    constructor(
      width?: number,
      height?: number,
      depth?: number,
      widthSegments?: number,
      heightSegments?: number,
      depthSegments?: number,
    );
  }

  export class Material {
    dispose(): void;
  }

  export class MeshBasicMaterial extends Material {
    transparent: boolean;
    opacity: number;
    constructor(parameters?: { color?: number });
  }

  export class Raycaster {
    setFromCamera(pointer: Vector2, camera: Camera): void;
    intersectObjects(objects: Object3D[], recursive?: boolean): { object: Object3D }[];
  }

  export class Mesh extends Object3D {
    geometry: BufferGeometry;
    material: Material | Material[];
    constructor(geometry?: BufferGeometry, material?: Material);
  }

  export class WebGLRenderer {
    constructor(parameters?: { canvas?: HTMLCanvasElement; antialias?: boolean });
    setSize(width: number, height: number, updateStyle?: boolean): void;
    render(scene: Object3D, camera: Camera): void;
    dispose(): void;
  }
}
