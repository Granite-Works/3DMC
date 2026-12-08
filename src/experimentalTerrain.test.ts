import { createHash } from "node:crypto";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { spawn } from "node:child_process";
import path from "node:path";
import * as THREE from "three";
import { describe, expect, it } from "vitest";
import { sampleRecordedColumns } from "../prototypes/generation/deepslate-probe/browserWorld.ts";
import md5 from "../prototypes/generation/deepslate-probe/md5Browser.ts";
import { createPredictedGroup } from "./map/MapCanvas";
import { sampleIntersectsCoverage, terrainTilesForCoverage, terrainViewFor } from "./terrainCoverage";
import {
  experimentalBiome,
  experimentalProgressLabel,
  generateVisibleColumns,
  overlayExperimental,
  parseExperimentalTerrain,
  publicSurface,
  terrainCacheKey,
  visibleExperimentalColumns,
} from "./experimentalTerrain";

const columnLine = "x=0 z=0 ground_y=41 water_y=62 surface=minecraft:gravel biome_origin=provided ore_placement=unsupported bandlands=not_invoked accuracy=unmeasured";

describe("experimental Java 26.3 terrain", () => {
  it("keeps ground, water, and surface on the rendered tile", () => {
    const [column] = parseExperimentalTerrain(columnLine);
    const [cell] = overlayExperimental(
      [{ x: "0", z: "0", groundY: "70" }, { x: "16", z: "0", groundY: "64" }],
      column ? [column] : null,
    );
    expect(cell?.experimental).toBe(true);
    expect(cell?.displayGroundY).toBe("41");
    expect(cell?.waterY).toBe("62");
    expect(cell?.surface).toBe("minecraft:gravel");
    const group = createPredictedGroup([
      {
        column: 0,
        row: 0,
        color: 0x8db360,
        registryId: "plains",
        groundY: 41,
        waterY: 62,
        surface: "minecraft:gravel",
        experimental: true,
      },
    ]);
    const ground = group.getObjectByName("biome-tile");
    const water = group.getObjectByName("experimental-water");
    expect(ground?.userData.groundY).toBe(41);
    expect(ground?.userData.waterY).toBe(62);
    expect(ground?.userData.surface).toBe("minecraft:gravel");
    expect(ground?.userData.accuracy).toBe("unknown");
    expect(water?.userData.waterY).toBe(62);
  });

  it("orders every visible column from the view and samples new columns in bounded batches", async () => {
    const cells = Array.from({ length: 20 }, (_, index) => ({
      x: String((index - 2) * 16),
      z: "0",
      registryId: index === 2 ? "forest" : "plains",
    }));
    const ordered = visibleExperimentalColumns(cells, 0, 0);
    expect(ordered).toHaveLength(20);
    expect(ordered[0]).toEqual({ x: "0", z: "0", biome: "minecraft:forest" });
    const stored = new Map<string, { x: string; z: string; groundY: string; waterY: string | null; surface: string }>();
    stored.set("16", { x: "16", z: "0", groundY: "64", waterY: null, surface: "minecraft:grass_block" });
    const sizes: number[] = [];
    const completed: number[] = [];
    const sampleColumn = (batch: { x: string; z: string }[]) => {
      sizes.push(batch.length);
      expect(batch.some((column) => column.x === "16")).toBe(false);
      return batch.map((column) => {
        const produced = { x: column.x, z: column.z, groundY: "41", waterY: "62" as string | null, surface: "minecraft:gravel" };
        stored.set(column.x, produced);
        return produced;
      });
    };
    const result = await generateVisibleColumns({
      columns: ordered,
      signal: new AbortController().signal,
      batchSize: 8,
      cached: (column) => stored.get(column.x),
      sample: sampleColumn,
      yieldFrame: async () => {},
      onBatch: (update) => completed.push(update.completed),
    });
    expect(sizes).toEqual([8, 8, 3]);
    expect(sizes.every((size) => size <= 8)).toBe(true);
    expect(completed[0]).toBe(1);
    expect(result.cancelled).toBe(false);
    expect(result.reused).toBe(1);
    expect(result.sampled).toBe(19);
    expect(result.completed).toBe(20);
    expect(result.maxBatchMs).toBeGreaterThanOrEqual(0);
    sizes.length = 0;
    const reused = await generateVisibleColumns({
      columns: ordered,
      signal: new AbortController().signal,
      batchSize: 8,
      cached: (column) => stored.get(column.x),
      sample: sampleColumn,
      yieldFrame: async () => {},
      onBatch: () => {},
    });
    expect(sizes).toEqual([]);
    expect(reused.sampled).toBe(0);
    expect(reused.reused).toBe(20);
    const cancelController = new AbortController();
    for (const column of ordered.filter((item) => item.x !== "16").slice(0, 10)) stored.delete(column.x);
    const cancelled = await generateVisibleColumns({
      columns: ordered,
      signal: cancelController.signal,
      batchSize: 8,
      cached: (column) => stored.get(column.x),
      sample: (batch) => {
        cancelController.abort();
        return sampleColumn(batch);
      },
      yieldFrame: async () => {},
      onBatch: () => {},
    });
    expect(cancelled.cancelled).toBe(true);
    expect(cancelled.sampled).toBe(8);
    const cellsAfterCancel = overlayExperimental(
      [{ x: "16", z: "0", groundY: "70" }, { x: "32", z: "0", groundY: "70" }],
      [stored.get("16") ?? null].filter((column) => column !== null),
    );
    expect(cellsAfterCancel[0]?.experimental).toBe(true);
    expect(cellsAfterCancel[1]?.experimental).toBe(false);
    expect(cellsAfterCancel[1]?.displayGroundY).toBe("70");
    expect(experimentalProgressLabel(result)).toContain("Unvalidated.");
    expect(experimentalProgressLabel(result)).toContain("Experimental visible columns");
  });

  it("covers the camera bounds with a bounded buffer and keeps block proportions", () => {
    const overview = terrainViewFor(1000, 2000, 1.4, 1);
    expect(overview.coverage.step).toBe(64);
    expect(overview.coverage.columns).toBeLessThanOrEqual(32);
    expect(overview.coverage.rows).toBeLessThanOrEqual(32);
    expect(overview.coverage.columns * overview.coverage.rows).toBeLessThanOrEqual(384);
    expect(overview.coverage.originX).toBeLessThan(overview.bounds.minX);
    expect(overview.coverage.originZ).toBeLessThan(overview.bounds.minZ);
    expect(overview.coverage.originX + overview.coverage.columns * overview.coverage.step).toBeGreaterThan(overview.bounds.maxX);
    expect(overview.coverage.originZ + overview.coverage.rows * overview.coverage.step).toBeGreaterThan(overview.bounds.maxZ);
    const shifted = terrainViewFor(1600, 2000, 1.4, 1);
    expect(shifted.coverage.originX).toBeGreaterThan(overview.coverage.originX);
    expect(sampleIntersectsCoverage(overview.coverage.originX - overview.coverage.step, overview.coverage.originZ, overview.coverage.step, overview.coverage)).toBe(false);
    const close = terrainViewFor(12, -4, 1.4, 64);
    expect(close.coverage.step).toBe(1);
    expect(close.biome.step).toBe(4);
    const wide = terrainViewFor(0, 0, 3.2, 8);
    expect(wide.coverage.columns * wide.coverage.rows).toBeLessThanOrEqual(384);
    expect(terrainCacheKey({ version: "26.3", dimension: "overworld", seed: "1" }, { x: "0", z: "0", biome: "minecraft:plains" }))
      .not.toBe(terrainCacheKey({ version: "1.21.11", dimension: "overworld", seed: "1" }, { x: "0", z: "0", biome: "minecraft:plains" }));
    expect(terrainCacheKey({ version: "26.3", dimension: "overworld", seed: "1" }, { x: "0", z: "0", biome: "minecraft:plains" }))
      .not.toBe(terrainCacheKey({ version: "26.3", dimension: "nether", seed: "1" }, { x: "0", z: "0", biome: "minecraft:plains" }));
    expect(terrainCacheKey({ version: "26.3", dimension: "overworld", seed: "1" }, { x: "0", z: "0", biome: "minecraft:plains" }))
      .not.toBe(terrainCacheKey({ version: "26.3", dimension: "overworld", seed: "2" }, { x: "0", z: "0", biome: "minecraft:plains" }));
    const coverage = { originX: 0, originZ: 0, columns: 2, rows: 2, step: 16 };
    const fallback = [{ x: "0", z: "0", step: 32, groundY: "70", color: "8db360", registryId: "plains" }];
    const held = [{ x: "0", z: "0", step: 32, groundY: "41", waterY: "62", surface: "minecraft:gravel" }];
    const waiting = terrainTilesForCoverage({
      coverage,
      ready: [{ x: "0", z: "0", groundY: "41", waterY: "62", surface: "minecraft:gravel" }],
      held,
      fallback,
    });
    expect(waiting.map((tile) => tile.step)).toEqual([32]);
    const ready = [0, 16].flatMap((x) => [0, 16].map((z) => ({ x: String(x), z: String(z), groundY: "41", waterY: "62" as string | null, surface: "minecraft:gravel" })));
    const replaced = terrainTilesForCoverage({ coverage, ready, held, fallback });
    expect(replaced).toHaveLength(4);
    expect(replaced.every((tile) => tile.step === 16 && tile.experimental)).toBe(true);
    const cubiomes = terrainTilesForCoverage({ coverage, ready: [], held: [], fallback });
    expect(cubiomes).toEqual([expect.objectContaining({ experimental: false, groundY: 70, step: 32 })]);
    const group = createPredictedGroup([{
      column: 0,
      row: 0,
      blockX: 0,
      blockZ: 0,
      step: 16,
      color: 0x8db360,
      registryId: "plains",
      groundY: 41,
      waterY: 62,
      surface: "minecraft:gravel",
      experimental: true,
    }]);
    const ground = group.getObjectByName("biome-tile");
    const water = group.getObjectByName("experimental-water");
    if (!(ground instanceof THREE.Mesh) || !(water instanceof THREE.Mesh)) throw new Error("The terrain meshes were not created.");
    const groundHeight = ground.geometry.parameters.height ?? 0;
    const waterHeight = water.geometry.parameters.height ?? 0;
    expect(ground.geometry.parameters.width).toBe(16);
    expect(ground.position.y + groundHeight / 2).toBe(42);
    expect(water.position.y + waterHeight / 2).toBe(62);
    expect(ground.userData.accuracy).toBe("unknown");
  });

  it("leaves Cubiomes ground in place outside the experimental patch and hides ore names", () => {
    expect(experimentalBiome("snowy-plains")).toBe("minecraft:snowy_plains");
    expect(publicSurface("minecraft:coal_ore")).toBe("unsupported");
    const cells = overlayExperimental([{ x: "16", z: "0", groundY: "64" }], []);
    expect(cells[0]?.experimental).toBe(false);
    expect(cells[0]?.displayGroundY).toBe("64");
  });

  it("matches the Node sampler for one column inside the browser bundle", async () => {
    expect(md5("terrain", { asBytes: true })).toEqual([...createHash("md5").update("terrain").digest()]);
    const cache = path.resolve("tests/fixtures/reference-worlds/disposable/java-26.3/datapack-cache/data/minecraft");
    const records: Record<string, unknown> = {};
    const walk = (directory: string) => {
      for (const name of readdirSync(directory)) {
        const full = path.join(directory, name);
        if (statSync(full).isDirectory()) walk(full);
        else if (name.endsWith(".json")) records[path.relative(cache, full).replaceAll("\\", "/")] = JSON.parse(readFileSync(full, "utf8"));
      }
    };
    walk(cache);
    const browser = parseExperimentalTerrain(sampleRecordedColumns("1", [{ x: "0", z: "0", biome: "minecraft:plains" }], records));
    const runner = path.resolve("prototypes/generation/deepslate-probe/dist/deepslate-probe/column.js");
    const nodeText = await new Promise<string>((resolve, reject) => {
      const child = spawn(process.execPath, [runner, path.resolve("tests/fixtures/reference-worlds/disposable/java-26.3/datapack-cache"), "1", "26.3"], { windowsHide: true });
      let stdout = "";
      child.stdout.setEncoding("utf8");
      child.stdout.on("data", (chunk: string) => {
        stdout += chunk;
      });
      child.on("error", reject);
      child.on("close", (code) => (code === 0 ? resolve(stdout) : reject(new Error(`column sampler exited ${code}`))));
      child.stdin.end("0 0 minecraft:plains");
    });
    const node = parseExperimentalTerrain(nodeText);
    expect(browser[0]).toEqual(node[0]);
    expect(browser[0]?.groundY).toBe("41");
    expect(browser[0]?.waterY).toBe("62");
    expect(browser[0]?.surface).toBe("minecraft:gravel");
  }, 20000);

  it("changes the column when the seed changes", async () => {
    const root = path.resolve(".");
    const runner = path.join(root, "prototypes", "generation", "deepslate-probe", "dist", "deepslate-probe", "column.js");
    const cache = path.join(root, "tests", "fixtures", "reference-worlds", "disposable", "java-26.3", "datapack-cache");
    const sample = (seed: string) => new Promise<string>((resolve, reject) => {
      const child = spawn(process.execPath, [runner, cache, seed, "26.3"], { windowsHide: true });
      let stdout = "";
      child.stdout.setEncoding("utf8");
      child.stdout.on("data", (chunk: string) => {
        stdout += chunk;
      });
      child.on("error", reject);
      child.on("close", (code) => {
        if (code === 0) resolve(stdout);
        else reject(new Error(`column sampler exited ${code}`));
      });
      child.stdin.end("0 0 minecraft:plains");
    });
    const first = parseExperimentalTerrain(await sample("1"));
    const second = parseExperimentalTerrain(await sample("2"));
    expect(first[0]?.groundY).toBe("41");
    expect(first[0]?.waterY).toBe("62");
    expect(first[0]?.surface).toBe("minecraft:gravel");
    expect(`${second[0]?.groundY}:${second[0]?.waterY}:${second[0]?.surface}`).not.toBe("41:62:minecraft:gravel");
  }, 20000);
});
