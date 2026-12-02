/** Horizontal distance on a simulated plan. This is not a path through a world. */
export function horizontalDistance(fromX: number, fromZ: number, toX: number, toZ: number): number {
  return Math.hypot(toX - fromX, toZ - fromZ);
}
