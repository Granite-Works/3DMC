import { describe, expect, it } from "vitest";
import { clampHorizontal, horizontalWorldBound, withinHorizontalWorld } from "./worldBounds";

describe("horizontal world", () => {
  it("keeps the edge and refuses one block past it", () => {
    expect(withinHorizontalWorld(horizontalWorldBound, -horizontalWorldBound)).toBe(true);
    expect(withinHorizontalWorld(horizontalWorldBound + 1, 0)).toBe(false);
    expect(clampHorizontal(horizontalWorldBound + 40)).toBe(horizontalWorldBound);
    expect(clampHorizontal(-horizontalWorldBound - 1)).toBe(-horizontalWorldBound);
    expect(clampHorizontal(12)).toBe(12);
  });
});
