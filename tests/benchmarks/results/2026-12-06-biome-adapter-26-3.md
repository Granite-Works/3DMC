# Local biome adapter process time, Java 26.3

| Field | Value |
|---|---|
| Date | 2026-12-06 |
| Benchmark IDs informed | None. BM-01 through BM-20 stay not started. GEN-02 and GEN-04 stay failed. |
| Workload | Five process runs of `biomegrid.exe` for Java 26.3, Overworld, origin 0, 0, step 64 |

The seed is the shell's built-in example seed. It is not a holdout, and it is not printed here. The sampler was not changed. Each time is the whole process, including process start. It is not a pure cell rate and it does not update the ledger.

| Item | Observed |
|---|---|
| CPU | AMD Ryzen 9 7900X 12-Core Processor |
| RAM | 33436553216 bytes |
| OS | Microsoft Windows 10 Home 10.0.19045 |
| One biome cell, five elapsed times | 46.418, 40.369, 40.329, 40.046, 39.988 ms |
| One biome cell, median | 40.329 ms |
| One biome cell, output | 163 bytes on every run |
| 384 biome cells, five elapsed times | 43.586, 44.056, 43.080, 41.672, 43.052 ms |
| 384 biome cells, median | 43.080 ms |
| 384 biome cells, output | 15860 bytes on every run |
| 384 ground columns, five elapsed times | 619.361, 627.458, 619.258, 646.624, 650.476 ms |
| 384 ground columns, median | 627.458 ms |
| 384 ground columns, output | 9733 bytes on every run |
| Exit codes | 0 on all 15 runs |

The median is the third value of the five sorted times. The recorded 384-cell list shows 43.08, which is 43.080 ms.

A separate ground run was still alive about 100 ms after start. Its working set then was 3686400 bytes and its private bytes were 643072. That run also exited 0. It is not the peak of the five timed runs.

`O-07` still blocks treating these times as a release threshold. No graphics preset was added.
