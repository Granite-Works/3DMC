# Thread A handoff

Historical record. Parallel work stopped on 2026-12-02. Continue from [ACTIVE_TASKS.md](ACTIVE_TASKS.md) on `main`.

| Field | Value |
|---|---|
| Working directory | `F:\3DMCWorld-core` |
| Branch | `core` |
| Open in Cursor | File → Open Folder → `F:\3DMCWorld-core` |
| Contract | 0.1 |
| Phase | `CORE-001` authorized. No other core task is authorized. |
| Handoff owner | Thread A appends notes under Progress. |

## Ownership

Generation, terrain processing, registries, descriptive and geographical search, construction calculations, schematics, routing, backend services, and generation evidence. Paths are listed in `OWNERSHIP.md`.

Do not edit frontend paths, theme assets, the integration contract, root manifests, the specification, or the ledger.

## Design references

Thread A does not restyle the interface. Read approved references only to learn which registry ids the interface expects. Buried treasure is excluded from any registry Thread A exposes.

## Restrictions

No production implementation, no prototype code, no dependency installation, no remote, no deployment, no paid infrastructure, and no Minecraft world access until a later authorization says otherwise. Do not promise a minimum Minecraft version. Java 1.21.11 and 26.3 are validation priorities, not a completed compatibility claim. Simulated or catalog data is not generation evidence.

## Pending dependencies

JDK 25 is installed on the setup machine. JDK 21 is not. Rust, a C compiler, and WebAssembly tools were absent at initialization and were not installed by CORE-001. `M0-03` later installed MSYS2 UCRT64 GCC 16.2.0 at `C:\msys64\ucrt64\bin\gcc.exe`. That task did not compile the pinned Xpple revision.

## CORE-001 — Generation dependency research

Authorized on 2026-12-02. Do not select an engine, install a dependency, access a Minecraft installation, or create a generation prototype.

1. M0-01. Record official identifiers for Java 1.21.11 and Java 26.3: build, data version, data-pack format, and minimum Java, with source URLs and the retrieval date. Separate verified repository or publisher facts from unverified claims. State that Bedrock version strings are not assumed to match. Requirements: `FR-WORLD-01`, `FR-WORLD-03`, `D-002`, `CORE-12`. Tests informed: none passed. Prepares `GEN-01` and `GEN-09`.
2. M0-02. Identify the current source, revision, SPDX license, documented capabilities, and claimed version range for Cubiomes, an Xpple fork when it is distinct and identifiable, Chunker-worldgen, Deepslate, and Helix. Write one evaluation file per candidate under `docs/development/dependency-evaluations/`. Label capability claims that were not checked against the repository. Select nothing. `O-01` stays open.

Evidence belongs in `tests/evidence/` only after a command or a cited source check is actually performed. The ledger stays `NOT STARTED` for both steps.

## Progress

CORE-001 source check completed on 2026-12-02. No engine was selected, no dependency was installed, and no prototype was created.

- M0-01. `tests/evidence/GEN-09/2026-12-02-priority-versions.md` maps Java 1.21.11 and Java 26.3 from published pages. Bedrock Wilderness Bound is 26.50 in the publisher changelog, not Java 26.3. GEN-01 and GEN-09 stay NOT STARTED. The ledger was not edited.
- M0-02. Evaluation files for Cubiomes, the distinct Xpple fork, Chunker-worldgen, Deepslate, and Helix worldgen are in `docs/development/dependency-evaluations/`. `CORE-001-summary.md` recommends the next experiments. O-01 stays open.
