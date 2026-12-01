# Tests

No tests are implemented and none have been run. The status register is the specification completion ledger. All rows are `NOT STARTED`.

| Path | Contents |
|---|---|
| `fixtures/reference-worlds/` | Manifests for Minecraft-generated references. World saves are local and gitignored. |
| `fixtures/synthetic/` | Hand-specified geometry, including the earthworks oracle when a planning prototype is authorized. |
| `fixtures/schematics/` | Explicitly selected schematic fixtures for a later parse test. Empty now. |
| `evidence/` | Reports of runs that actually happened. |
| `benchmarks/results/` | Benchmark measurements that actually happened. |

Procedures: `docs/development/TEST_EVIDENCE.md`, `docs/development/REFERENCE_FIXTURES.md`, and `docs/development/BENCHMARK_METHODOLOGY.md`.

There is no test runner and no CI workflow. That deferral is `docs/adr/0002-defer-executable-toolchain-and-ci.md`.
