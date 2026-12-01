# Benchmark methodology

This procedure prepares M0 and later measurements. It does not record results. Every benchmark in `COMPLETION_LEDGER.md` is `NOT STARTED`. Provisional frame-time and map-time numbers in `ACCEPTANCE_CRITERIA.md` are not release thresholds until `O-07` is decided from measured hardware.

## Ground truth

Use Minecraft-generated reference worlds for accuracy metrics. Competitor sites are comparison subjects, not ground truth. Chunkbase and WKD World Explorer are the primary comparison subjects named by the specification. Other named tools are in scope only where the acceptance criteria says they apply. A missing competitor feature is `N/A`, not a failure.

Do not treat a library's own sample output as the reference.

## Fair comparison

For `BM-01` through `BM-20`, record all of the following before comparing two tools:

- Edition, official version, build, and data version
- Seed as a decimal string, dimension, and generation-profile fingerprint
- Viewport size, device pixel ratio, and cache state (`cold` or `warm`)
- Hardware, GPU, driver, OS, browser, and browser version
- The command or the manual steps
- What was not available in the other tool

Accuracy metrics (`BM-04`, `BM-05`, `BM-06`, `BM-13`, `BM-15`) use the reference fixture, not the competitor. Speed and task metrics may use the competitor on the same machine and the same seed.

3DMC does not need to win every metric. Correctness of supported features and a reliable planning path are the release concerns. Do not score a feature this project has not implemented.

## What a results file contains

Write one file per executed benchmark under `tests/benchmarks/results/`. Include:

- Benchmark ID and date
- Requirement or test IDs the number informs
- Environment block from `TEST_EVIDENCE.md`
- Sample size and whether a percentile was defined
- Expected comparison rule
- Observed value
- Evidence path for logs or captures
- Explicit statement that the ledger row was or was not updated

A file in that directory is not a pass. The ledger changes only after the acceptance rule for that ID is met. Competitor benchmarks do not by themselves pass `GEN-*` tests.

## M0 limits

M0 may measure an adapter's startup, throughput, memory, and artifact size. Those numbers inform `O-01` and `O-07`. They are not `BM-*` passes unless the full comparison protocol above was actually run. Initialization stored no measurements.

## Hardware available for a later local run

This Windows host has Chrome 158.0.8127.88 and Firefox 161.0. Edge is not installed. Native Safari cannot run here. A desktop matrix that requires Edge or Safari cannot be completed on this machine alone. CPU, RAM, and GPU for performance claims must be read from the machine at measurement time and written into the evidence file. They were not recorded during initialization because no workload ran.

## Restricted data

Benchmark fixtures and screenshots must not publish ore positions, chest contents, buried treasure, loot, player locations, or an unauthorized seed. Follow `REFERENCE_FIXTURES.md`.
