import { describe, expect, it } from "vitest";
import { filterCatalog, productionCatalog } from "./catalog";
import { themes } from "./themes";

describe("production catalog", () => {
  const entries = productionCatalog();

  it("omits buried treasure", () => {
    expect(entries.some((entry) => entry.id === "buried-treasure" || entry.name === "Buried Treasure")).toBe(false);
  });

  it("keeps the bastion treasure room variant", () => {
    expect(entries.some((entry) => entry.id === "bastion-remnant-treasure-room")).toBe(true);
  });

  it("filters by dimension and query", () => {
    expect(filterCatalog(entries, "Nether", "fortress").map((entry) => entry.id)).toContain("nether-fortress");
    expect(filterCatalog(entries, "Overworld", "fortress").map((entry) => entry.id)).not.toContain("nether-fortress");
  });
});

describe("themes", () => {
  it("lists all six approved themes and defaults to Living Atlas V2", () => {
    expect(themes.map((theme) => theme.id)).toEqual([
      "living-atlas-v1",
      "living-atlas-v2",
      "worldcraft-v1",
      "worldcraft-v2",
      "creative-explorer-v1",
      "creative-explorer-v2",
    ]);
    expect(themes[1]?.label).toBe("Light · Living Atlas V2");
  });
});
