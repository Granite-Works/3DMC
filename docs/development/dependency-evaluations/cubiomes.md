Candidate: Cubiomes
Status: INVESTIGATED, NOT SELECTED
Role under investigation: Java biome and structure mapping, possible WebAssembly build
Source URL: https://github.com/Cubitect/cubiomes
Retrieved revision: e61f90580cbdd883214a8054670dacae655e59c0 on master, committer date 2024-11-10
SPDX: MIT
Redistribution: MIT permits use and redistribution when the copyright and permission notices are kept. This record does not approve redistribution.
Versions claimed by upstream: The version enum in biomes.h at this revision ends at MC_1_21_WD, with MC_1_21 and MC_NEWEST aliased to that entry. The header contains MC_1_21_1 and MC_1_21_3. It does not contain MC_1_21_11, MC_26_1, MC_26_2, or MC_26_3.
Build system: C sources, CMakeLists.txt, and a makefile. The repository root has no WebAssembly or Emscripten project.
Browser or native target: Native C library. A browser build is not part of this tree. Other projects claim to compile Cubiomes with Emscripten; those claims were not checked by building anything.
License or maintenance concern: The default branch was last pushed on 2024-11-10. This revision cannot name the two priority versions as distinct generation targets.
Decision: not selected. ADR 0008 rejects this revision because it cannot name Java 1.21.11 or 26.3.
Evidence path: tests/evidence/GEN-09/2026-12-02-priority-versions.md

Retrieved 2026-12-02 through the GitHub API. The repository was not cloned and no compiler was installed.

## Verified from this revision

- GitHub reports the MIT license. The root contains LICENSE.
- The project is a C library. Languages reported by GitHub are C, CMake, and Makefile.
- biomes.h defines historical version constants through the 1.21 Winter Drop alias and no 2026 version constant.

## Documented by the README, not measured

The README describes Cubiomes as a standalone C library that mimics Minecraft Java Edition biome and feature generation for seed finding and map viewing. Its getting-started sample calls setupGenerator for MC_1_18. It states that cubiomes does not provide block-level world generation, and that some 1.18 structures can be reported where surface height would prevent them from generating. That is a capability limit, not a measurement against 1.21.11 or 26.3.

A structure-start result from this library would not prove that a structure was placed.
