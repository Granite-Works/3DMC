/** Horizontal Minecraft world edge used by the local biome request. */
export const horizontalWorldBound = 30_000_000;

export function withinHorizontalWorld(x: number, z: number): boolean {
  return Number.isInteger(x) && Number.isInteger(z)
    && Math.abs(x) <= horizontalWorldBound
    && Math.abs(z) <= horizontalWorldBound;
}

/** Keeps a block coordinate on the horizontal world edge. */
export function clampHorizontal(value: number): number {
  if (!Number.isInteger(value)) return 0;
  return Math.min(horizontalWorldBound, Math.max(-horizontalWorldBound, value));
}
