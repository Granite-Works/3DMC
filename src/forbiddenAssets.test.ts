import { readdirSync, statSync } from "node:fs";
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
});
