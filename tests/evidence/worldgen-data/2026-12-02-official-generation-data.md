# Official generation data

| Field | Value |
|---|---|
| Date | 2026-12-02 |
| Jars | Disposable `java-1.21.11` and `java-26.3` version jars, read in memory |
| Result | Formats differ. A sea-level water fill is not accurate. The map was not changed. |

No Mojang JSON, class file, or jar was written into Git. Ore-vein files were counted and not opened.

## Inventory

`inventory_worldgen.py` counted entries whose path contains `worldgen`.

| Group | 1.21.11 | 26.3 |
|---|---:|---:|
| Biome files | 65 | 68 |
| Noise settings | 7 | 8 |
| Noise files | 60 | 66, including a nether folder |
| Placed features | 258 | 274 |
| Configured features | 224 | The 26.3 jar uses `feature` (235) instead |
| Surface material | Inline `surface_rule` | `material_rule` reference, plus condition and rule folders |
| Aquifers | `aquifers_enabled=true` | Object keys `barrier`, `exclusion`, `fluid_level_floodedness`, `fluid_level_spread`, `lava`, `surface_level` |

Both overworld noise settings use `sea_level=63`. 1.21.11 names the default block `minecraft:stone` and the default fluid `minecraft:water`. 26.3 stores those two fields as references. The 1.21.11 noise router still carries fluid and vein fields. The 26.3 router uses `chunk_surface_level` and does not list those fields.

The 26.3 jar also contains compiled classes under `net/minecraft/data/worldgen`. They were not extracted. `java -jar server.jar --help` lists no registry-report option, so the supported server command does not export a data-generator report. The JSON already in the version jar is the local inventory.

## Sea-level prototype

`compare_sea_level.py` predicts a fluid top at Y=62 when the Cubiomes ground is below 63. Holdout seed `5901847263319052847`.

| Sample | Predicted water | Fluid top matched | False water |
|---|---:|---:|---:|
| 26.3 holdout, first 40 columns | 40 | 40 | 0 |
| 26.3 holdout, 40 dry columns | 18 | 0 | 18 |
| 1.21.11 holdout, first 40 columns | 40 | 40 | 0 |
| 1.21.11 holdout, 40 dry columns | 18 | 0 | 18 |

On the dry holdout columns, official ground is already below Y=63 for 17 Java 26.3 columns and 18 Java 1.21.11 columns, and those columns have no water above that ground. Filling to sea level floods dry land. The rule was not connected to the map. GEN-04 stays failed.

## What stays with Cubiomes

Stored biome cells and density ground stay the approximate components already on the map. Aquifers, material rules, and placed vegetation are not provided by those two calls. They need a complementary evaluator. Deepslate at `ee4a40f` exposes `Aquifer`, `MaterialSystem`, and `NoiseChunkGenerator`, and its settings type names `materialRule` and `aquifers`, which matches the 26.3 shape rather than the 1.21.11 `surface_rule` field. `import("deepslate")` still returns `ERR_MODULE_NOT_FOUND`. The package was not installed, and no vanilla datapack was loaded.

## Mojang download check

`version_manifest_v2.json` lists both versions. The bootstrap `server.jar` SHA-1 matches the published server download: `64bb6d763bed0a9f1d632ec347938594144943ed` for 1.21.11 and `33680f5f2ac32864d6d7cf5e56a705fdb3e05f4c` for 26.3. The host is `piston-data.mojang.com`. The nested game jar is a different file and does not use that digest. A browser build must not redistribute either jar. No downloader was added.
