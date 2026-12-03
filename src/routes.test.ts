import { describe, expect, it } from "vitest";
import { readRoutes, replaceRoute, routeLength, shortestHorizontal, writeRoutes, type SimulatedRoute } from "./routes";

function memoryStorage(): Storage {
  const values = new Map<string, string>();
  return {
    get length() {
      return values.size;
    },
    clear() {
      values.clear();
    },
    getItem(key: string) {
      return values.get(key) ?? null;
    },
    key(index: number) {
      return [...values.keys()][index] ?? null;
    },
    removeItem(key: string) {
      values.delete(key);
    },
    setItem(key: string, value: string) {
      values.set(key, value);
    },
  };
}

describe("simulated routes", () => {
  it("adds a waypoint to the horizontal length", () => {
    expect(routeLength({ fromX: 0, fromZ: 0, toX: 3, toZ: 0 })).toBe(3);
    expect(routeLength({ fromX: 0, fromZ: 0, toX: 3, toZ: 0, waypointX: 0, waypointZ: 4 })).toBe(9);
  });

  it("picks the shorter horizontal route and keeps stored integers", () => {
    const direct: SimulatedRoute = {
      id: "a", name: "Direct", fromX: 0, fromZ: 0, toX: 3, toZ: 0, origin: "simulated",
    };
    const bent: SimulatedRoute = {
      id: "b", name: "Bent", fromX: 0, fromZ: 0, toX: 3, toZ: 0, waypointX: 0, waypointZ: 4, origin: "simulated",
    };
    expect(shortestHorizontal([bent, direct])?.name).toBe("Direct");
    const storage = memoryStorage();
    writeRoutes(storage, [direct]);
    storage.setItem("3dmc.routes.v1", JSON.stringify([
      direct,
      { id: "bad", name: "Bad", fromX: 1.5, fromZ: 0, toX: 2, toZ: 0, origin: "actual" },
      { id: "half", name: "Half", fromX: 0, fromZ: 0, toX: 1, toZ: 0, waypointX: 1, origin: "simulated" },
    ]));
    expect(readRoutes(storage)).toEqual([direct]);
  });

  it("replaces one route and leaves an unknown id untouched", () => {
    const direct: SimulatedRoute = {
      id: "a", name: "Direct", fromX: 0, fromZ: 0, toX: 3, toZ: 0, origin: "simulated",
    };
    const longer: SimulatedRoute = { ...direct, toX: 6 };
    expect(replaceRoute([direct], longer)).toEqual([longer]);
    expect(replaceRoute([direct], { ...longer, id: "missing" })).toEqual([direct]);
  });
});
