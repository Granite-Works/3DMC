import { describe, expect, it } from "vitest";
import { defaultSiteChoices, readSiteChoices, writeSiteChoices } from "./siteChoices";

function memoryStorage(): Storage {
  const values = new Map<string, string>();
  return {
    get length() {
      return values.size;
    },
    clear: () => values.clear(),
    getItem: (key) => values.get(key) ?? null,
    key: (index) => [...values.keys()][index] ?? null,
    removeItem: (key) => values.delete(key),
    setItem: (key, value) => values.set(key, value),
  };
}

describe("saved site choices", () => {
  it("restores a limit, an avoid choice, and a preference", () => {
    const storage = memoryStorage();
    writeSiteChoices(storage, { limit: 0, avoided: ["ground-66", "other"], preferredId: "ground-64", requireClassifiedSlope: false });
    expect(readSiteChoices(storage)).toEqual({ limit: 0, avoided: ["ground-66"], preferredId: "ground-64", requireClassifiedSlope: false });
    storage.setItem("3dmc.site-choices.v1", "{\"limit\":0,\"avoided\":[],\"preferredId\":null,\"requireClassifiedSlope\":true}");
    expect(readSiteChoices(storage).requireClassifiedSlope).toBe(true);
    storage.setItem("3dmc.site-choices.v1", "not json");
    expect(readSiteChoices(storage)).toEqual(defaultSiteChoices());
  });
});
