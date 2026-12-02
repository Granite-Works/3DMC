# CORE-001 recommendation

Date: 2026-12-02. This note recommends the next feasibility experiments. It does not select a production engine and it does not close O-01.

## What was established

Java 1.21.11 and Java 26.3 are published Java Edition releases. Bedrock Wilderness Bound begins at version 26.50 in the publisher changelog, so the Java string 26.3 must not be sent to a Bedrock generator. Details and source classes are in `tests/evidence/GEN-09/2026-12-02-priority-versions.md`. GEN-01 and GEN-09 stay NOT STARTED.

| Candidate | Retrieved revision | License found | Priority-version coverage in the source | Suitable as the next compile? |
|---|---|---|---|---|
| Cubitect/cubiomes | e61f905, 2024-11-10 | MIT | Header stops at the 1.21 Winter Drop alias | No. It cannot name 1.21.11 or 26.3. |
| xpple/cubiomes | c4d818d, 2026-11-29 | MIT | Header names MC_1_21_11 and MC_26_3 | Yes, after a C compiler is approved. Do not call ore, loot, or buried-treasure entry points. |
| mochensky/chunker-worldgen | f9296e3, 2026-10-12 | MIT OR Apache-2.0 | Claims Java 26.3 only | Not next. It needs Rust 1.90, a Mojang server-jar download, and region-file writes. |
| misode/deepslate | ee4a40f, 2026-11-16, package 0.27.3 | MIT | No version claim for either priority string | Later browser fallback, after a vanilla datapack for one priority version is identified. |
| helix-bedrock/worldgen | 79cccac, 2026-11-28 | PolyForm Noncommercial 1.0.0 | Claims Bedrock 1.26.60 | Not a Java experiment. License review is required before any Bedrock prototype. |

## Recommended experiments

These are proposals for a later authorization. CORE-001 does not install tools or create the prototypes.

1. M0-03. Approve one C compiler that the Xpple README accepts: MinGW, UCRT64, Clang, or GCC. Do not install Rust, Go, Emscripten, or a JDK for this first experiment. JDK 25 is already installed and was not tested against either Minecraft server.
2. M0-04. Authorize one disposable fixture directory by explicit path before any comparison. Do not search for a Minecraft installation.
3. First Java comparison, still not an engine selection: build the pinned Xpple revision and compare only biome samples and structure positions for Java 1.21.11 and Java 26.3 against that authorized fixture. Keep ore, chest contents, and buried treasure out of the output. A structure-start match still has to be checked against placed structures before GEN-07 can move.
4. Hold Chunker-worldgen until the project separately approves a Rust toolchain, a Mojang jar download, and writing region files into a disposable directory. Its 26.3 block-level claim is the reason to keep it on the list, and that claim is unverified.
5. Hold Deepslate until the C comparison says whether a browser-native fallback is still needed. The first Deepslate check should load one named vanilla datapack and compare a small terrain sample. It should not be treated as a structure finder.
6. Hold Helix for the Bedrock record, M0-09, and only after the noncommercial license is reviewed. Do not use a Bedrock 1.26.60 result as evidence for Java 26.3.

No production adapter, package manifest, or submodule was added.
