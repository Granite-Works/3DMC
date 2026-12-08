import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

function filesUnder(root: string): string[] {
  let entries: string[];
  try {
    entries = readdirSync(root);
  } catch {
    return [];
  }
  const found: string[] = [];
  for (const name of entries) {
    const path = join(root, name);
    if (statSync(path).isDirectory()) found.push(...filesUnder(path));
    else found.push(path.replaceAll("\\", "/"));
  }
  return found;
}

function forbidden(path: string): boolean {
  const name = path.slice(path.lastIndexOf("/") + 1).toLowerCase();
  return name.endsWith(".jar") || name === "preview.html" || name.includes("buried-treasure");
}

describe("production asset hygiene", () => {
  it("keeps jars, preview sheets, and buried treasure out of src and public", () => {
    const hits = ["src", "public"].flatMap(filesUnder).filter(forbidden);
    expect(hits).toEqual([]);
  });

  it("keeps public worldgen to JSON tables and the mcmeta notice", () => {
    const files = filesUnder("public/worldgen");
    expect(files.length).toBeGreaterThan(0);
    const license = files.find((path) => path.endsWith("/LICENSE-mcmeta.txt"));
    expect(license).toBeTruthy();
    const notice = readFileSync(license ?? "", "utf8");
    expect(notice).toContain("misode/mcmeta");
    expect(notice).toContain("not an official Minecraft product");
    for (const path of files) {
      const name = path.slice(path.lastIndexOf("/") + 1);
      expect(name.endsWith(".jar") || name.includes("buried")).toBe(false);
      if (name === "LICENSE-mcmeta.txt") continue;
      expect(name.endsWith(".json")).toBe(true);
      JSON.parse(readFileSync(path, "utf8"));
    }
    const manifest = JSON.parse(readFileSync("public/worldgen/26.3/manifest.json", "utf8")) as string[];
    expect(manifest).toContain("worldgen/noise_settings/overworld.json");
    expect(manifest.some((path) => path.startsWith("worldgen/density_function/"))).toBe(true);
    expect(manifest.some((path) => path.startsWith("worldgen/noise/"))).toBe(true);
    expect(manifest.some((path) => path.startsWith("worldgen/material_rule/"))).toBe(true);
  });
});
