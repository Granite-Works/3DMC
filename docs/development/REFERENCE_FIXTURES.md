# Reference-world fixtures

Acceptance testing requires Minecraft-generated references for supported editions and versions. Initialization creates the place to store manifests. It does not create worlds, download the game, or read a save.

## Authorization boundary

`CORE-06` and `EX-06` forbid scanning for a Minecraft installation and importing world folders or archives. The privacy rule forbids opening world files the user has not authorized.

Personal worlds are not a source. Competitor maps are not a substitute. Disposable worlds stay in the gitignored directory the user named.

The user accepted the Minecraft EULA on 2026-12-02 and authorized official Java server jars in `tests/fixtures/reference-worlds/disposable`. Java 26.3 has been generated there. The procedure used:

1. The user creates a disposable world with a stated seed, edition, and version, or supplies an official server jar and asks for a dedicated fixture directory.
2. The agent reads only that directory.
3. Observed samples (coordinates, biome, surface height, and permitted structure identity) are copied into a manifest.
4. Region files stay under `tests/fixtures/reference-worlds/worlds/`, which is gitignored.
5. The manifest records checksums of the files used. The world itself is not committed.

Official server jars are subject to the Minecraft EULA. This repository does not vendor them.

## Priority versions

Public pages retrieved on 2026-12-01 identify both priority strings as Java Edition releases:

- Java 1.21.11, published by Minecraft.net as the 9 December 2025 release. The Minecraft Wiki reports data version 4671, data pack format 94.1, and a Java 21 minimum.
- Java 26.3, published by Minecraft.net as the 15 September 2026 release. The Minecraft Wiki reports data version 5023, data pack format 121.0, and a Java 25 minimum.

Those wiki figures were not confirmed by running the game. They are not `GEN-09` evidence. Bedrock version rows remain unspecified in the compatibility matrix. The Wilderness Bound article's Bedrock build numbers are not the same string as Java 26.3 and are not adopted here.

## Two generation eras

1.21.11 is reported as the last Java release on the old version numbering and the last to require Java 21. 26.3 is a later year-based drop with new biomes and structures, including dappled forest and abandoned camps. An adapter that matches one era does not establish the other. M0 has to show both or document the gap before any broad-support claim.

The discovery catalogue does not name dappled forest, poplar trees, or abandoned camps. That is an unresolved coverage gap for a priority version. It is not permission to extend the catalogue.

## Manifest fields

Each committed fixture manifest is a text file under `tests/fixtures/reference-worlds/manifests/`. Required fields:

| Field | Rule |
|---|---|
| Fixture ID | Stable string. Prefix `tune-` or `hold-`. |
| Edition | `java` or `bedrock` |
| Version | Official version string |
| Build and data version | From the game or server that produced the world, once observed |
| Seed | Decimal string, never a JavaScript number |
| Dimension | Overworld, Nether, End, or a named custom dimension |
| Profile fingerprint | Vanilla or a named datapack hash. Unknown is not vanilla. |
| Generator settings | World type and any preset |
| Samples | Coordinates with expected biome, surface height, or permitted structure |
| Split | `tuning` or `holdout` |
| Restricted data | Must be `none` for a committed manifest |
| Observed by | Command or manual method and date |
| Evidence path | Where the raw observation log lives |

Separate tuning fixtures from holdout fixtures. Do not tune thresholds on the holdout set.

Negative coordinates and chunk edges must appear in the Java priority set before `GEN-08` can be considered. Ordinary terrain alone is not enough.

## Synthetic fixtures

Geometry that does not claim to be Minecraft generation belongs in `tests/fixtures/synthetic/`. The earthworks oracle is already specified: a 5 by 10 footprint whose column heights are 64, 65, 66, 67, 68 each repeated ten times, with cut and fill defined for desired top-ground Y. That table is the supporting-ground definition. The user-facing elevation is the first placement block, one block above that ground. The conversion is tested in `src/foundation.test.ts`. It does not close PLN-07.

Schematic fixtures, when a parse test is authorized, go in `tests/fixtures/schematics/`. Author or select them explicitly. Do not unpack them from a world save.

## Exclusions inside fixtures

Committed fixtures and evidence must not contain ore coordinates, ancient debris, buried treasure, hidden chests, or loot. Dungeon and spawner identity may be recorded only when a test of those permitted features is in scope. Cave and geode samples may be recorded only when the representation cannot reveal ore, ancient debris, hidden chests, buried treasure, or loot. Until then they stay uncollected.
