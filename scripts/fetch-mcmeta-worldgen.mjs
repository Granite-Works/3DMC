/**
 * Downloads MIT-attributed misode/mcmeta worldgen tables.
 * Uses Node fetch only. No npm packages.
 *
 * Tags: 1.21.11-data and 26.3-data
 * https://github.com/misode/mcmeta
 */
import { mkdir, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const versions = ["1.21.11", "26.3"];
const prefixes = [
  "data/minecraft/worldgen/noise/",
  "data/minecraft/worldgen/density_function/",
  "data/minecraft/worldgen/noise_settings/",
  "data/minecraft/worldgen/material_rule/",
  "data/minecraft/worldgen/material_condition/",
  "data/minecraft/worldgen/biome/",
  "data/minecraft/tags/worldgen/biome/",
];
const root = join(dirname(fileURLToPath(import.meta.url)), "..", "public", "worldgen");

const license = `misode/mcmeta worldgen tables
Source: https://github.com/misode/mcmeta
Tags: 1.21.11-data and 26.3-data

The product task attributes these generated tables to the MIT-licensed mcmeta publication.
The upstream repository did not ship a LICENSE file on 2026-12-08. Its README disclaimer says:

mcmeta is not an official Minecraft product, and is not endorsed by or associated with Mojang Studios. All data and assets were obtained through Mojang's internal data generator and public API.

This directory stores noise settings, density functions, noises, surface material rules, biome climate, and biome tags. It does not store loot tables, structures, or buried treasure.
`;

async function tree(tag) {
  const response = await fetch(`https://api.github.com/repos/misode/mcmeta/git/trees/${tag}?recursive=1`, {
    headers: {
      accept: "application/vnd.github+json",
      "user-agent": "3dmcworld-worldgen-fetch",
    },
  });
  if (!response.ok) throw new Error(`The ${tag} tree returned ${response.status}.`);
  const body = await response.json();
  if (!Array.isArray(body.tree)) throw new Error(`The ${tag} tree had no file list.`);
  return body.tree
    .filter((entry) => entry.type === "blob" && typeof entry.path === "string" && entry.path.endsWith(".json"))
    .map((entry) => entry.path)
    .filter((file) => prefixes.some((prefix) => file.startsWith(prefix)))
    .filter((file) => !file.includes("buried") && !file.includes("/loot") && !file.includes("/structure"));
}

async function writeVersion(version) {
  const tag = `${version}-data`;
  const files = await tree(tag);
  if (!files.some((file) => file.endsWith("worldgen/noise_settings/overworld.json"))) {
    throw new Error(`${tag} did not include overworld noise settings.`);
  }
  const relative = files.map((file) => file.slice("data/minecraft/".length));
  const destination = join(root, version);
  let cursor = 0;
  const saved = [];
  async function worker() {
    while (cursor < files.length) {
      const index = cursor;
      cursor += 1;
      const remote = files[index];
      const local = relative[index];
      const response = await fetch(`https://raw.githubusercontent.com/misode/mcmeta/${tag}/${remote}`, {
        headers: { "user-agent": "3dmcworld-worldgen-fetch" },
      });
      if (!response.ok) throw new Error(`${remote} returned ${response.status}.`);
      const text = await response.text();
      JSON.parse(text);
      const output = join(destination, local);
      await mkdir(dirname(output), { recursive: true });
      await writeFile(output, text.endsWith("\n") ? text : `${text}\n`);
      saved.push(local);
    }
  }
  await Promise.all(Array.from({ length: 12 }, () => worker()));
  saved.sort();
  await writeFile(join(destination, "manifest.json"), `${JSON.stringify(saved, null, 2)}\n`);
  console.log(`${version}: ${saved.length} worldgen files`);
}

await mkdir(root, { recursive: true });
await writeFile(join(root, "LICENSE-mcmeta.txt"), license);
for (const version of versions) await writeVersion(version);
