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

Rust, Cargo, a C or C++ compiler, CMake, Emscripten, `wasm-pack`, Gradle, JDK 21, Playwright, and Microsoft Edge are absent. Install one only after the M0 task that needs it is authorized, and only after the absence is reported. JDK 25.0.5 is present. Minecraft Java 1.21.11's published minimum is Java 21; this checkout has not proven that JDK 25 can run that server.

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
| Cubiomes | Java biome and structure mapping, possible WebAssembly build | INVESTIGATED, NOT SELECTED. See `dependency-evaluations/cubiomes.md`. |
| Xpple Cubiomes fork, if it is a distinct current tree | Same, where upstream identity requires it | INVESTIGATED, NOT SELECTED. Distinct fork. See `dependency-evaluations/xpple-cubiomes.md`. |
| Chunker-worldgen | Detailed Java generation, identity and browser viability | INVESTIGATED, NOT SELECTED. See `dependency-evaluations/chunker-worldgen.md`. |
| Deepslate | JavaScript generation or rendering fallback | INVESTIGATED, NOT SELECTED. See `dependency-evaluations/deepslate.md`. |
| Helix | Bedrock generation, exact project and license | INVESTIGATED, NOT SELECTED. Identified as `helix-bedrock/worldgen`. See `dependency-evaluations/helix-worldgen.md`. |
| Three.js | Approved scene direction for the rendering prototype | NOT EVALUATED |
| Better Auth | Proposed account library only, not an M0 generation dependency | NOT EVALUATED |

No row above is a selection. `O-01` stays open until measured accuracy, license, and resource evidence exist.
