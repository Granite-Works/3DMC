Candidate: Deepslate
Status: SELECTED as the Java column prototype. It stays out of `src/`. ADR 0008. GEN-04 stays failed.
Role under investigation: JavaScript generation or rendering fallback
Source URL: https://github.com/misode/deepslate
Retrieved revision: ee4a40f06bdaece8657cf8b77fe9a99362da6ac9 on main, committer date 2026-11-16
SPDX: MIT
Redistribution: MIT permits use and redistribution when the copyright and permission notices are kept. This record does not approve adding the npm package.
Versions claimed by upstream: package.json at this revision is version 0.27.3 and describes the package as a library for rendering and emulating parts of Minecraft. The package does not, in that description, claim support for Java 1.21.11 or Java 26.3.
Build system: TypeScript. package.json scripts use tsc, Vite, and Vitest. Runtime dependencies named in the manifest are gl-matrix, md5, and pako.
Browser or native target: JavaScript library intended for a browser or Node.js host. No native compiler is required to evaluate the published package later.
License or maintenance concern: World generation in this library is an emulation layer that the caller supplies with noise settings and related data. It is not, on the evidence retrieved here, a version-pinned structure locator. Seed values in the published example use a JavaScript bigint, which matches the project's rule that seeds are decimal strings rather than JavaScript numbers.
Decision: selected for Java column prototypes on 2026-12-03. ADR 0008. Not imported by the map. GEN-04 stays failed.
Evidence path: tests/evidence/GEN-09/2026-12-02-priority-versions.md

Retrieved 2026-12-02 through the GitHub API. The package was not installed and no chunk was generated.

On 2026-12-02 a second check ran `import("deepslate")` in the workspace Node v24.13.1 process. The result was `ERR_MODULE_NOT_FOUND`. No noise settings were supplied and no chunk was generated. The package stays uninstalled.

A later read of the same revision listed `Aquifer`, `MaterialSystem`, and `NoiseChunkGenerator`. `NoiseGeneratorSettings` names `materialRule` and `aquifers`, which matches the Java 26.3 noise-settings shape and not the Java 1.21.11 `surface_rule` field. The source was not copied into this repository.

On a following run the worldgen subset was compiled with the workspace TypeScript and executed with Node's built-in crypto. `md5`, `gl-matrix`, and `pako` were not installed. Java 26.3 columns were compared with the holdout world. Java 1.21.11 was rejected because its noise files use a different schema. See `tests/evidence/worldgen-data/2026-12-02-deepslate-26.3.md`. The package remains uninstalled and unselected.

Revision `824686762f2591b613a611c594cd5132499d4f82` parses the 1.21.11 noise field names. Clamping the third aquifer similarity at zero made an unused holdout match dry ground and ocean water. Ocean ground still missed 2 of 40. See `tests/evidence/worldgen-data/2026-12-02-deepslate-1.21.11-holdout.md`. The earlier format check is `tests/evidence/worldgen-data/2026-12-02-deepslate-1.21.11-format.md`. Binding the 26.3 aquifer noise samplers is recorded in `tests/evidence/worldgen-data/2026-12-02-deepslate-aquifer-noise.md`.

## Verified from this revision

- GitHub reports the MIT license, and package.json repeats "MIT".
- package.json exports a worldgen entry and the repository contains NoiseChunkGenerator and RandomState sources.
- The chunk-generator example constructs RandomState with BigInt.

## Documented by upstream examples, not measured

The public chunk-generator example fills a chunk from caller-built noise settings. It does not demonstrate a vanilla 1.21.11 or 26.3 terrain result. Whether a complete vanilla datapack for either priority version can be loaded was not checked. A successful density-function fill would not prove structure placement.
