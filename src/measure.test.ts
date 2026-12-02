import { describe, expect, it } from "vitest";
import { readMarkers, writeMarkers, type SimulatedMarker } from "./markers";
import { horizontalDistance } from "./measure";

describe("simulated measure and markers", () => {
  it("measures a horizontal 3-4-5 plan", () => {
    expect(horizontalDistance(0, 0, 3, 4)).toBe(5);
    expect(horizontalDistance(3, 4, 0, 0)).toBe(5);
  });

  it("keeps only simulated integer markers", () => {
    const storage = new Map<string, string>();
    const memory = {
      get length() {
        return storage.size;
      },
      clear() {
        storage.clear();
      },
      getItem(key: string) {
        return storage.get(key) ?? null;
      },
      key() {
        return null;
      },
      removeItem(key: string) {
        storage.delete(key);
      },
      setItem(key: string, value: string) {
        storage.set(key, value);
      },
    } satisfies Storage;
    const marker: SimulatedMarker = { id: "a", name: "Camp", x: 12, z: -4, origin: "simulated" };
    writeMarkers(memory, [marker]);
    expect(readMarkers(memory)).toEqual([marker]);
    memory.setItem("3dmc.markers.v1", JSON.stringify([{ id: "b", name: "Ore", x: 1.5, z: 2, origin: "actual" }]));
    expect(readMarkers(memory)).toEqual([]);
  });
});
