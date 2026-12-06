# Local biome adapter process time

| Field | Value |
|---|---|
| Date | 2026-12-06 |
| Benchmark IDs informed | None. BM-01 through BM-20 stay not started. GEN-02 and GEN-04 stay failed. |
| Workload | Five process runs of `biomegrid.exe` for Java 1.21.11, Overworld, origin 0, 0, step 64 |

The seed is the shell's built-in example seed. It is not a holdout, and it is not printed here. The sampler was not changed. Each time is the whole process, including process start. It is not a pure cell rate and it does not update the ledger.

| Item | Observed |
|---|---|
| CPU | AMD Ryzen 9 7900X 12-Core Processor |
| RAM | 33436553216 bytes |
| OS | Microsoft Windows 10 Home 10.0.19045 |
| Adapter binary | 965285 bytes |
| One biome cell, five elapsed times | 47.098, 41.316, 40.321, 40.853, 41.523 ms |
| One biome cell, median | 41.316 ms |
| One biome cell, output | 163 bytes on every run |
| 384 biome cells, five elapsed times | 45.145, 42.147, 42.444, 48.208, 41.086 ms |
| 384 biome cells, median | 42.444 ms |
| 384 biome cells, output | 15836 bytes on every run |
| 384 ground columns, five elapsed times | 626.672, 615.910, 613.502, 620.118, 619.762 ms |
| 384 ground columns, median | 619.762 ms |
| 384 ground columns, output | 9733 bytes on every run |
| Exit codes | 0 on all 15 runs |

The median is the third value of the five sorted times. The recorded ground list shows 615.91, which is 615.910 ms.

A separate ground run was still alive about 100 ms after start. Its working set then was 3686400 bytes and its private bytes were 643072. That run also exited 0. It is not the peak of the five timed runs, and those five runs did not report a working set.

`O-07` still blocks treating these times as a release threshold. No graphics preset was added.
