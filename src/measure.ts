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

export function chunkSpan(
  fromX: number,
  fromZ: number,
  toX: number,
  toZ: number,
  waypointX?: number,
  waypointZ?: number,
): string {
  const ends = `From chunk ${chunkIndex(fromX)}, ${chunkIndex(fromZ)} to chunk ${chunkIndex(toX)}, ${chunkIndex(toZ)}.`;
  const through = waypointX === undefined || waypointZ === undefined
    ? ""
    : ` Through chunk ${chunkIndex(waypointX)}, ${chunkIndex(waypointZ)}.`;
  return `${ends}${through} Not a generated chunk.`;
}

/** Neither a proposed profile nor the ground under it is known on this fixture. */
export const elevationDistinction = "Proposed elevation is unknown. Ground elevation is unknown.";

/** Sum of horizontal segments. Elevation is not included. */
export function planLength(points: readonly { x: number; z: number }[]): number {
  let total = 0;
  for (let index = 1; index < points.length; index += 1) {
    const previous = points[index - 1];
    const next = points[index];
    if (!previous || !next) continue;
    total += horizontalDistance(previous.x, previous.z, next.x, next.z);
  }
  return total;
}
