Candidate: Xpple Cubiomes fork
Status: SELECTED for Java biomes and the approximate Overworld density ground. ADR 0008. GEN-02 and GEN-04 stay failed.
Role under investigation: Java biome and structure mapping when upstream does not name the priority versions
Source URL: https://github.com/xpple/cubiomes
Retrieved revision: c4d818d3f29e0a3c920e27f6e64b6f159ecdc679 on master, committer date 2026-11-29
SPDX: MIT
Redistribution: MIT permits use and redistribution when the copyright and permission notices are kept. This record does not approve redistribution. Ore, loot, and buried-treasure entry points in this fork are outside product scope even if the license allows the code.
Versions claimed by upstream: biomes.h at this revision contains MC_1_21_11, MC_26_1, MC_26_2, and MC_26_3. MC_NEWEST is aliased to MC_26_3. The README claims current biome generation, terrain generation from 1.14, carvers from 1.13, and abandoned-camp generation from 26.3.
Build system: C sources and CMakeLists.txt, plus Python files. The README says MSVC is not supported and names MinGW, UCRT64, Clang, or GCC.
Browser or native target: Native C library. No WebAssembly project was present in the repository root. A browser build would be a later experiment, not a property of this checkout.
License or maintenance concern: This is a distinct active fork of Cubitect/cubiomes. Its README also claims ore generation, ore-vein generation, and structure loot, including buried treasure. Those capabilities conflict with EX-01 and EX-02 if called. The fork is maintained by one principal contributor beyond the upstream history.
Decision: selected for Java biomes and approximate Overworld density ground on 2026-12-03. ADR 0008. Not selected for structures, ore, loot, or buried treasure. GEN-02 and GEN-04 stay failed.
Evidence path: tests/evidence/GEN-09/2026-12-02-priority-versions.md

Retrieved 2026-12-02 through the GitHub API. Later the same day the revision was cloned into a gitignored directory, built with UCRT64 GCC, and exercised by a biome-only probe. See `tests/evidence/M0-05/2026-12-02-xpple-compile.md`. That run is not a reference-world comparison.

## Verified from this revision

- GitHub reports the repository as a fork and reports the MIT license. The root contains LICENSE.
- The version header names both priority Java strings, unlike Cubitect/cubiomes at e61f905.
- The tree adds carver, terrainnoise, features, and loot paths that are absent from the inspected upstream root.

## Documented by the README, not measured

The README lists up-to-date biomes, strongholds, mineshafts, abandoned camps, carvers, and terrain generation. None of those claims was compared with a Minecraft world. A structure API, including an abandoned-camp API, does not prove placement.

The README also says Java bindings are generated from master. Those bindings were not retrieved as a pinned artifact. deps.dev showed an older Maven snapshot from May 2026; that snapshot is not this revision.

## Product boundary

An experiment may compile the library only after a later task approves a C compiler. That experiment must not call ore, chest-loot, or buried-treasure functions, and it must not present their results. O-01 stays open.
