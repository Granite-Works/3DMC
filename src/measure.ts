/** Horizontal distance on a simulated plan. This is not a path through a world. */
export function horizontalDistance(fromX: number, fromZ: number, toX: number, toZ: number): number {
  return Math.hypot(toX - fromX, toZ - fromZ);
}

const chunkSize = 16;

/** Minecraft chunk index. Negative blocks use the floor, so -1 is chunk -1. */
export function chunkIndex(block: number): number {
  return Math.floor(block / chunkSize);
}

export function chunkLabel(x: number, z: number): string {
  return `Chunk ${chunkIndex(x)}, ${chunkIndex(z)}. Not a generated chunk.`;
}
