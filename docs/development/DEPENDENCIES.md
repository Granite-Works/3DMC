# Dependencies and licenses

No third-party package is approved for production or for an M0 prototype by this file. Initialization installed nothing and added no package manifest.

The project license is not chosen. Do not add a `LICENSE` file that asserts one. Branding and legal review remain `O-14`, `O-04`, and `SEC-18`.

## Rules when a dependency is later introduced

1. Pin an exact version in a lockfile. Record the package manager major version in the prototype or production manifest.
2. Add a file under `dependency-evaluations/` using the template below before the library is compiled into a prototype or shipped.
3. Record the SPDX identifier, the source URL, the retrieved revision, and whether redistribution is allowed.
4. Confirm the license is compatible with a free product that does not redistribute unauthorized Minecraft assets.
5. Prefer the smallest dependency that can answer the current feasibility question.
6. A candidate named in `TECHNICAL_ARCHITECTURE.md` is an investigation target, not a selection.

Approved directions that are not yet dependencies: Three.js for the continuous scene (`D-004`), and Cloudflare Workers, static assets, and D1 for later cloud metadata (`D-026`). Do not add those packages during initialization. Do not create Cloudflare resources.

## Package manager recommendation

When the first JavaScript prototype is authorized, use pnpm 10.30.0, which is already installed, and commit `pnpm-lock.yaml`. Set `packageManager` in that prototype manifest. Do not introduce npm and pnpm in the same prototype. Node.js v24.13.1 was observed locally and is sufficient to start that prototype. TypeScript, if used, is a dev dependency of that prototype, not a global install.

Python comparison scripts, if a task needs them, run with `py -3` (CPython 3.13.12 observed). Do not call the `python` executable that currently points at an unrelated virtualenv.

## System tools not required yet

`M0-03` installed one C toolchain. It is not a production dependency and it does not select an engine.

| Tool | Version | Path | License observed |
|---|---|---|---|
| MSYS2 installer | 2026-11-20 | `C:\msys64` | BSD-3-Clause, from the tag `LICENSE` |
| UCRT64 GCC | 16.2.0-7 | `C:\msys64\ucrt64\bin\gcc.exe` | `GPL-3.0-or-later WITH GCC-exception-3.1 AND GFDL-1.3-or-later` |
| UCRT64 CMake | 4.5.1-1 | `C:\msys64\ucrt64\bin\cmake.exe` | MIT |
| UCRT64 Ninja | 1.13.2-1 | `C:\msys64\ucrt64\bin\ninja.exe` | Apache-2.0 |

The installer did not change the user or machine `PATH`. Evidence is `tests/evidence/M0-03/2026-12-02-ucrt64-gcc.md`. Rust, Cargo, Emscripten, `wasm-pack`, Gradle, JDK 21, Playwright, and Microsoft Edge remain absent. JDK 25.0.5 is present. Minecraft Java 1.21.11's published minimum is Java 21; this checkout has not proven that JDK 25 can run that server.

## Evaluation template

Copy this structure into `dependency-evaluations/<candidate>.md` when investigation starts. Leave the status as `NOT EVALUATED` until the notes are filled from the upstream source.

```text
Candidate:
Status: NOT EVALUATED
Role under investigation:
Source URL:
Retrieved revision:
SPDX:
Redistribution:
Versions claimed by upstream:
Build system:
Browser or native target:
License or maintenance concern:
Decision: not selected
Evidence path:
```

## Investigation register

| Candidate | Role to investigate | Status |
|---|---|---|
| Cubiomes | Java biome and structure mapping, possible WebAssembly build | NOT SELECTED. It cannot name 1.21.11 or 26.3. ADR 0008. See `dependency-evaluations/cubiomes.md`. |
| Xpple Cubiomes fork, if it is a distinct current tree | Java biomes and approximate Overworld density ground | SELECTED for that role. Revision `c4d818d`, MIT. ADR 0008. GEN-02 and GEN-04 stay failed. See `dependency-evaluations/xpple-cubiomes.md`. |
| Chunker-worldgen | Detailed Java generation, identity and browser viability | NOT SELECTED. ADR 0008. See `dependency-evaluations/chunker-worldgen.md`. |
| Deepslate | Java column prototype | SELECTED for `prototypes/` only. MIT. Not imported by `src/`. ADR 0008. GEN-04 stays failed. See `dependency-evaluations/deepslate.md`. |
| Helix | Bedrock generation, exact project and license | NOT SELECTED. PolyForm Noncommercial and Bedrock-only. ADR 0008. See `dependency-evaluations/helix-worldgen.md`. |
| UCRT64 GCC | Local C compiler for a later Xpple compile | INSTALLED FOR M0-03. Not an engine. See `dependency-evaluations/ucrt64-gcc.md`. |
| Three.js | Map presentation for the shell and the rendering prototype | MIT, npm `three` 0.187.0. ADR 0005. Not a generation engine. See `dependency-evaluations/three.md`. |
| Better Auth | Proposed account library only, not an M0 generation dependency | NOT EVALUATED |

No generation row above is a selection. `O-01` stays open until measured accuracy, license, and resource evidence exist.

## Interface shell

Selected by [../adr/0004-interface-shell-stack.md](../adr/0004-interface-shell-stack.md). Versions were read from the npm registry on 2026-12-02 before installation. This table is not an engine selection.

| Package | Version | SPDX | Source |
|---|---|---|---|
| react | 19.3.1 | MIT | npm registry |
| react-dom | 19.3.1 | MIT | npm registry |
| @types/react | 19.3.3 | MIT | npm registry |
| @types/react-dom | 19.3.0 | MIT | npm registry |
| vite | 8.4.0 | MIT | npm registry |
| @vitejs/plugin-react | 6.3.1 | MIT | npm registry |
| typescript | 7.0.2 | Apache-2.0 | npm registry |
| vitest | 5.1.2 | MIT | npm registry |
| happy-dom | 21.0.4 | MIT | npm registry |
| @testing-library/react | 16.3.3 | MIT | npm registry |
| lucide-react | 0.456.0 | ISC | npm registry |

pnpm is the package manager. The lockfile pins these versions. Better Auth remains unevaluated. Three.js 0.187.0 draws the labelled shell fixture. It is not a generation engine.
