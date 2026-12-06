# Local biome adapter process time, Nether and End

| Field | Value |
|---|---|
| Date | 2026-12-06 |
| Benchmark IDs informed | None. BM-01 through BM-20 stay not started. GEN-02 and GEN-04 stay failed. |
| Workload | Five process runs of `biomegrid.exe` for a 384-cell biome grid, origin 0, 0, step 64 |

The seed is the shell's built-in example seed. It is not a holdout, and it is not printed here. The sampler was not changed. Ground was not requested, because the adapter rejects a ground sample outside the Overworld. Each time is the whole process, including process start. It does not update the ledger.

| Item | Observed |
|---|---|
| CPU | AMD Ryzen 9 7900X 12-Core Processor |
| RAM | 33436553216 bytes |
| OS | Microsoft Windows 10 Home 10.0.19045 |
| 1.21.11 Nether, five elapsed times | 48.006, 41.042, 40.541, 43.570, 41.236 ms |
| 1.21.11 Nether, median | 41.236 ms |
| 1.21.11 Nether, output | 17955 bytes on every run |
| 1.21.11 End, five elapsed times | 44.324, 43.638, 46.962, 44.641, 45.366 ms |
| 1.21.11 End, median | 44.641 ms |
| 1.21.11 End, output | 16683 bytes on every run |
| 26.3 Nether, five elapsed times | 45.446, 40.712, 40.731, 40.995, 42.284 ms |
| 26.3 Nether, median | 40.995 ms |
| 26.3 Nether, output | 17955 bytes on every run |
| 26.3 End, five elapsed times | 44.423, 42.259, 46.051, 42.654, 42.077 ms |
| 26.3 End, median | 42.654 ms |
| 26.3 End, output | 16683 bytes on every run |
| Exit codes | 0 on all 20 runs |

The median is the third value of the five sorted times. The recorded 1.21.11 Nether list shows 43.57, which is 43.570 ms.

`O-07` still blocks treating these times as a release threshold. No graphics preset was added.
