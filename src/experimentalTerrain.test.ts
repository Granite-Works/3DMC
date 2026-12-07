import { createHash } from "node:crypto";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { spawn } from "node:child_process";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { sampleRecordedColumns } from "../prototypes/generation/deepslate-probe/browserWorld.ts";
import md5 from "../prototypes/generation/deepslate-probe/md5Browser.ts";
import { createPredictedGroup } from "./map/MapCanvas";
import {
  experimentalBiome,
  overlayExperimental,
  parseExperimentalTerrain,
  publicSurface,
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
