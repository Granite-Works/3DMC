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

/** Inclusive block heights from the 1.21.11 and 26.3 noise settings. Both versions match. */
const verticalSpans = {
  Overworld: { minimum: -64, maximum: 319 },
  Nether: { minimum: 0, maximum: 127 },
  End: { minimum: 0, maximum: 127 },
} as const;

export function withinVerticalWorld(y: number, dimension: string): boolean {
  const span = verticalSpans[dimension as keyof typeof verticalSpans];
  if (!span) return false;
  return Number.isInteger(y) && y >= span.minimum && y <= span.maximum;
}

/** A stored height is kept when it fits at least one dimension. */
export function withinAnyVerticalWorld(y: number): boolean {
  return Object.keys(verticalSpans).some((dimension) => withinVerticalWorld(y, dimension));
}
