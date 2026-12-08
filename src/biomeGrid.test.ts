import { describe, expect, it } from "vitest";
import {
  alignedOrigin,
  biomeGridArguments,
  libraryVersion,
  parseBiomeGrid,
  parseGroundGrid,
  sampleStep,
  signedSeed,
} from "./biomeGrid";

describe("biome grid adapter", () => {
  it("keeps the seed as a signed decimal string", () => {
    expect(signedSeed("7483274039274618531")).toBe("7483274039274618531");
    expect(signedSeed("-12")).toBe("-12");
    expect(signedSeed("12.5")).toBeNull();
    expect(signedSeed("9223372036854775808")).toBeNull();
  });

  it("maps the two priority Java labels and rejects the others", () => {
    expect(libraryVersion("1.21.11")).toBe("1.21.11");
    expect(libraryVersion("26.3")).toBe("26.3");
    expect(libraryVersion("1.21.x")).toBeNull();
    expect(libraryVersion("26.x (preview selection)")).toBeNull();
    expect(libraryVersion("1.20.x")).toBeNull();
  });

  it("aligns a view to the sample step", () => {
    expect(sampleStep(1)).toBeGreaterThanOrEqual(64);
    expect(sampleStep(8)).toBeGreaterThanOrEqual(4);
    expect(alignedOrigin(1000, 24, 64)).toBe(192);
    expect(alignedOrigin(-100, 24, 64)).toBe(-896);
  });

  it("rejects a sample that claims terrain and keeps predicted cells", () => {
    expect(biomeGridArguments(new URLSearchParams("version=1.20.2&seed=1&dimension=overworld&x=0&z=0&columns=1&rows=1&step=64")))
      .toEqual({ error: "The requested profile is unsupported." });
    expect(biomeGridArguments(new URLSearchParams("version=1.21.11&seed=1&dimension=overworld&x=30000001&z=0&columns=1&rows=1&step=64")))
      .toEqual({ error: "The requested coordinates are unsupported." });
    const grid = parseBiomeGrid([
      "origin=predicted accuracy=approximate elevation=unsupported water=unsupported vegetation=unsupported sample_y=64 scale=4",
      "x=-64 z=32 biome=snowy_plains color=ffffff",
    ].join("\n"), { version: "26.3", seed: "1", dimension: "overworld", step: 64 });
    expect(grid.cells[0]).toMatchObject({
      x: "-64",
      z: "32",
      registryId: "snowy-plains",
      origin: "predicted",
      accuracy: "approximate",
    });
    expect(grid.elevation).toBe("unsupported");
    const ground = parseGroundGrid([
      "origin=predicted accuracy=approximate component=ground water=unsupported vegetation=unsupported",
      "x=0 z=0 ground_y=69",
    ].join("\n"));
    expect(ground.samples[0]).toEqual({ x: "0", z: "0", y: "69" });
    expect(ground.water).toBe("unsupported");
    expect(() => parseGroundGrid("origin=predicted accuracy=approximate component=ground water=exact vegetation=unsupported\n")).toThrow(/water or vegetation/);
    expect(biomeGridArguments(new URLSearchParams("version=1.21.11&seed=1&dimension=nether&x=0&z=0&columns=8&rows=8&step=64&ground=1")))
      .toEqual({ error: "The ground sample is unsupported for this request." });
    expect(() => parseBiomeGrid("origin=predicted accuracy=approximate elevation=64 water=unsupported vegetation=unsupported\n", {
      version: "1.21.11",
      seed: "1",
      dimension: "overworld",
      step: 64,
    })).toThrow(/unsupported terrain/);
  });
});
