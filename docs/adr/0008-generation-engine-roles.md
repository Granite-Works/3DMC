# ADR 0008 — Generation engine roles

- Status: Accepted as the Java generation combination
- Date: 2026-12-03
- Deciders: explicit request to select the engine, under B-01
- Related: ADR 0006, ADR 0007, O-01, GEN-02, GEN-04, GEN-08

## Context

B-01 allows a legally compatible combination. The accuracy rows stay as written. Cubitect Cubiomes cannot name Java 1.21.11 or 26.3. Chunker-worldgen was not run, writes region files, and claims 26.3 only. Helix is PolyForm Noncommercial and is a Bedrock generator. Xpple Cubiomes `c4d818d` is MIT, names both Java versions, and is the library behind the local biome adapter. Deepslate is MIT and is the only candidate that has been run as Java columns for both versions. Those columns do not meet GEN-04.

## Decision

Java biomes use Xpple Cubiomes `c4d818d`. The local adapter remains the browser path. Results stay origin `predicted` and accuracy `approximate`. GEN-02 stays failed. GEN-08 stays passed on its existing evidence. Ore, loot, and buried-treasure entry points stay uncalled.

The map's Overworld ground height stays the existing Cubiomes density sample from ADR 0007. It stays labelled approximate. GEN-04 stays failed.

Java column work uses Deepslate. It stays under `prototypes/` and is not imported by `src/`. A further correction needs a new holdout chosen before the corrected code runs. The used holdouts are not retuned. Proprietary game logic is not copied.

Cubitect Cubiomes, Chunker-worldgen, and Helix are not selected. Bedrock has no engine. Water, vegetation, and structure placement have no production provider. Nether and End ground stay unsupported.

## Consequences

Selecting these roles does not pass GEN-02, GEN-04, GEN-05, GEN-06, or GEN-07. The integration contract does not gain a terrain payload. The shell does not draw Deepslate output. A production build still has no biome adapter.
