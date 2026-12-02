import { describe, expect, it } from "vitest";
import { catalogIcon, filterCatalog, productionCatalog, searchCatalog } from "./catalog";
import { themes } from "./themes";

describe("production catalog", () => {
  const entries = productionCatalog();

  it("uses original icons and omits buried treasure", () => {
    expect(catalogIcon("village")).toContain("M5%2014H27");
    expect(catalogIcon("compass")).toMatch(/^data:image\/svg/);
    expect(catalogIcon("buried-treasure")).toBeNull();
  });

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

  it("names the catalog match and does not attach a coordinate", () => {
    const byName = searchCatalog(entries, "Overworld", "plains");
    expect(byName.some((hit) => hit.entry.id === "plains" && hit.matchReason === "Name match")).toBe(true);
    const byId = searchCatalog(entries, "Nether", "nether-fortress");
    expect(byId.some((hit) => hit.entry.id === "nether-fortress" && hit.matchReason === "Identifier match")).toBe(true);
    expect(byId.every((hit) => !("x" in hit) && !("coord" in hit))).toBe(true);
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
