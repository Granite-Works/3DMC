import { describe, expect, it } from "vitest";
import { attachGround, groundComponent, unsupportedComponent } from "./terrainProvider";

describe("terrain components", () => {
  it("keeps water and vegetation unsupported and attaches only approximate ground", () => {
    const water = unsupportedComponent("water", "The density sample does not return a water surface.");
    const vegetation = unsupportedComponent("vegetation", "The density sample does not return a canopy.");
    expect(water.values).toBeNull();
    expect(vegetation.accuracy).toBe("unsupported");
    const cells = [{ x: "0", z: "0", registryId: "plains" }, { x: "64", z: "0", registryId: "forest" }];
    const withGround = attachGround(cells, groundComponent([{ x: "0", z: "0", y: "69" }]));
    expect(withGround[0]?.groundY).toBe("69");
    expect(withGround[1]?.groundY).toBeNull();
    expect(attachGround(cells, groundComponent(null)).every((cell) => cell.groundY === null)).toBe(true);
  });
});
