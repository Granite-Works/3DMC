# Synthetic detail replacement, CPU time

| Field | Value |
|---|---|
| Date | 2026-12-06 |
| Benchmark IDs informed | None. BM-01 through BM-20 stay not started. REN-02 stays not started. |
| Workload | Replace detail on all 50 fixture columns with 2 height segments, once |

This is a CPU timing of the prototype replacement pass. It is not a displayed frame, not a frames-per-second number, and it does not update the ledger.

| Item | Observed |
|---|---|
| CPU | AMD Ryzen 9 7900X 12-Core Processor |
| RAM | 33436553216 bytes |
| OS | Windows 10.0.19045 |
| Node | v24.13.1 |
| Columns | 50 |
| Height segments | 2 |
| Elapsed | 1.090 ms |
| Heap before | 8532280 bytes |
| Heap after | 7933144 bytes |
| Analytical heights | Unchanged |

Command, from `prototypes/render`:

```text
node bench-detail.mjs
```

Observed: the process printed `elapsed_ms=1.090`, `heap_before=8532280`, and `heap_after=7933144`, then exited 0. `O-07` still blocks treating this time as a release threshold. No graphics preset was added.

The existing scene checks were run from the same directory:

```text
node --test scene.test.mjs
```

Observed: 4 passed, 0 failed, duration 93.2795 ms.
