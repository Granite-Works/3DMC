# Local development

This directory is development process documentation. Product requirements remain in `docs/3DMC_Phase_3_Specification/3DMC-specification/`.

## Current state

- Phase: the standing mandate authorizes ordinary roadmap work. `M0-04` is blocked on the Minecraft EULA. See [AUTHORIZATION.md](AUTHORIZATION.md) and [../coordination/PROJECT_STATUS.md](../coordination/PROJECT_STATUS.md).
- Committed tree: research notes, a design outline, a biome probe source, and the interface shell. The compiled library stays gitignored. Terrain in the shell is simulated.
- Acceptance ledger: every test is `NOT STARTED`. Do not edit that status without a real run.
- Git remote: private `https://github.com/Discount152/3DMC`. Push completed reviewed work on `main`. Do not force-push or change visibility.

## Read before editing

1. `AUTHORIZATION.md`
2. The specification documents, in the order given by the specification `README.md`
3. The task section in [M0_EXECUTION_PLAN.md](M0_EXECUTION_PLAN.md) if the user has authorized M0
4. [DEPENDENCIES.md](DEPENDENCIES.md) before adding a library

## Layout

| Path | Role |
|---|---|
| `src/` | Future production code. Empty until an approved milestone puts it there. |
| `prototypes/` | Future M0 experiments. Not production, not a supported API. |
| `tests/fixtures/` | Inputs: manifests, synthetic cases, and later explicitly authorized schematic fixtures. |
| `tests/evidence/` | Outputs of commands that were actually run. |
| `tests/benchmarks/results/` | Measured benchmark rows. Empty until a benchmark is run. |
| `docs/adr/` | Architecture and process decision records. |
| `docs/development/dependency-evaluations/` | One record per investigated library. None are approvals. |

## Tools on this machine

Versions were observed on 2026-12-01. They are not project dependencies until a task pins them.

| Tool | Observed | Use for 3DMC |
|---|---|---|
| Git | 2.54.0.windows.1 | Repository. Local only. |
| Node.js | v24.13.1 | Available for a future Three.js prototype. No `package.json` yet. |
| npm | 11.8.0 | Available. Not selected. |
| pnpm | 10.30.0 | Preferred package manager when the first JavaScript prototype is authorized. Not used yet. |
| Java | Temurin 25.0.5 | Matches the published Java 25 minimum reported for Minecraft Java 26.3. Not proven to run the 1.21.11 server. |
| Python | `py -3` is CPython 3.13.12 | Use this launcher if a later task needs Python. |
| `python` on `PATH` | Unrelated Hermes virtualenv | Do not use it for this repository. |

UCRT64 GCC 16.2.0, CMake 4.5.1, and Ninja 1.13.2 were installed by `M0-03` under `C:\msys64\ucrt64\bin`. Rust, Cargo, Emscripten, `wasm-pack`, Gradle, a global TypeScript compiler, Playwright, and Microsoft Edge were not found. Safari cannot be executed on this Windows host. Do not install another toolchain until the task that needs it is authorized.

## Integrity of the specification

`SPEC_BASELINE_SHA256.txt` lists SHA-256 hashes of the eleven specification files at initialization. Recompute from `docs/3DMC_Phase_3_Specification/3DMC-specification/` before trusting a later edit. Initialization must not change those files.

## Evidence

Follow [TEST_EVIDENCE.md](TEST_EVIDENCE.md). A result that was not produced by a recorded command stays out of the ledger.

## What this checkout does not do

It does not build, test, generate terrain, open a browser app, or contact a cloud provider. Those steps begin only after M0 implementation is authorized.
