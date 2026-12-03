import { describe, expect, it } from "vitest";
import { clampHorizontal, horizontalWorldBound, withinAnyVerticalWorld, withinHorizontalWorld, withinVerticalWorld } from "./worldBounds";

describe("horizontal world", () => {
  it("keeps the edge and refuses one block past it", () => {
    expect(withinHorizontalWorld(horizontalWorldBound, -horizontalWorldBound)).toBe(true);
    expect(withinHorizontalWorld(horizontalWorldBound + 1, 0)).toBe(false);
    expect(clampHorizontal(horizontalWorldBound + 40)).toBe(horizontalWorldBound);
    expect(clampHorizontal(-horizontalWorldBound - 1)).toBe(-horizontalWorldBound);
    expect(clampHorizontal(12)).toBe(12);
  });

  it("keeps a height inside the current dimension", () => {
    expect(withinVerticalWorld(-64, "Overworld")).toBe(true);
    expect(withinVerticalWorld(319, "Overworld")).toBe(true);
    expect(withinVerticalWorld(320, "Overworld")).toBe(false);
    expect(withinVerticalWorld(-1, "Nether")).toBe(false);
    expect(withinVerticalWorld(127, "End")).toBe(true);
    expect(withinVerticalWorld(128, "End")).toBe(false);
    expect(withinAnyVerticalWorld(200)).toBe(true);
    expect(withinAnyVerticalWorld(400)).toBe(false);
  });
});
