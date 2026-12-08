import { beforeEach, describe, expect, it, vi } from "vitest";
import { biomeGridQuery, loadBiomeGrid, loadGroundGrid } from "./biomeGrid";
import { resetCubiomesModuleForTests, sampleCubiomesText, useCubiomesModuleForTests } from "./cubiomesWasm";
import { emptyWorkspace } from "./workspace";
import { loadWorldgenRecords, worldgenManifestUrl, worldgenRecordUrl } from "./worldgenPaths";

const biomeText = [
  "origin=predicted accuracy=approximate elevation=unsupported water=unsupported vegetation=unsupported sample_y=64 scale=4",
  "x=0 z=0 biome=plains color=80b497",
].join("\n");

const groundText = [
  "origin=predicted accuracy=approximate component=ground water=unsupported vegetation=unsupported",
  "x=0 z=0 ground_y=41",
].join("\n");

const query = biomeGridQuery({ version: "26.3", seed: "1", dimension: "overworld", x: 0, z: 0, zoom: 1 });

beforeEach(() => {
  resetCubiomesModuleForTests();
  vi.unstubAllGlobals();
});

describe("browser generation pipeline", () => {
  it("starts a fresh workspace on Java 26.3", () => {
    expect(emptyWorkspace().versionLabel).toBe("26.3");
  });

  it("reads a Cubiomes sample from the browser module", async () => {
    const text = await sampleCubiomesText(query, { ccall: () => biomeText });
    expect(text).toContain("biome=plains");
  });

  it("uses the browser module for biomes and skips the local adapter", async () => {
    useCubiomesModuleForTests({ ccall: () => biomeText });
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);
    const grid = await loadBiomeGrid(query, { version: "26.3", seed: "1", dimension: "overworld", step: 64 }, new AbortController().signal);
    expect(grid.cells[0]?.registryId).toBe("plains");
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("falls back to the local adapter when the wasm build is absent", async () => {
    vi.stubGlobal("fetch", vi.fn(async (url: RequestInfo | URL) => {
      if (String(url).includes("/wasm/cubiomes.wasm")) return new Response("", { status: 404 });
      return new Response(biomeText, { status: 200 });
    }));
    const grid = await loadBiomeGrid(query, { version: "26.3", seed: "1", dimension: "overworld", step: 64 }, new AbortController().signal);
    expect(grid.versionLabel).toBe("26.3");
    expect(grid.cells[0]?.registryId).toBe("plains");
  });

  it("falls back to the local adapter for approximate ground", async () => {
    vi.stubGlobal("fetch", vi.fn(async (url: RequestInfo | URL) => {
      if (String(url).includes("/wasm/cubiomes.wasm")) return new Response("", { status: 404 });
      return new Response(groundText, { status: 200 });
    }));
    const grid = await loadGroundGrid(query, new AbortController().signal);
    expect(grid.samples[0]).toEqual({ x: "0", z: "0", y: "41" });
  });

  it("resolves static worldgen tables for the requested version", async () => {
    expect(worldgenManifestUrl("26.3")).toBe("/worldgen/26.3/manifest.json");
    expect(worldgenRecordUrl("1.21.11", "worldgen/noise_settings/overworld.json")).toBe("/worldgen/1.21.11/worldgen/noise_settings/overworld.json");
    const records = await loadWorldgenRecords("26.3", async (url) => {
      const path = String(url);
      if (path.endsWith("/manifest.json")) return Response.json(["worldgen/noise_settings/overworld.json"]);
      if (path === "/worldgen/26.3/worldgen/noise_settings/overworld.json") return Response.json({ sea_level: 63 });
      return new Response("", { status: 404 });
    });
    expect(records["worldgen/noise_settings/overworld.json"]).toEqual({ sea_level: 63 });
  });
});
