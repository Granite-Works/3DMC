import { describe, expect, it } from "vitest";
import {
  approximateScenicColumns,
  clearScenicColumns,
  obstructedScenicColumns,
  scenicView,
} from "./scenic";

describe("scenic fixture", () => {
  it("reports a clear line, a blocked line, and an approximate obstacle", () => {
    expect(scenicView(clearScenicColumns)).toEqual({ state: "clear", obstacle: "none" });
    expect(scenicView(obstructedScenicColumns)).toEqual({ state: "obstructed", obstacle: "none" });
    expect(scenicView(approximateScenicColumns)).toEqual({ state: "clear", obstacle: "approximate" });
    expect(() => scenicView([{ groundY: 1 }])).toThrow(/two ends/);
  });
});
