# Synthetic scene session

| Field | Value |
|---|---|
| Date | 2026-12-06 |
| Benchmark IDs informed | None. BM-01 through BM-20 stay not started. REN-07 stays not started. |
| Workload | 20 cycles. Each cycle builds the 50-column fixture, replaces every column with 2 height segments, pans, zooms, and reframes. |

The session length is defined here. The specification does not define one. Garbage collection was not forced, so the heap change includes objects that had not been collected. Analytical height was checked after every cycle. This is not a displayed frame and it does not update the ledger.

| Item | Observed |
|---|---|
| CPU | AMD Ryzen 9 7900X 12-Core Processor |
| RAM | 33436553216 bytes |
| OS | Windows 10.0.19045 |
| Node | v24.13.1 |
| Cycles | 20 |
| Elapsed | 29.176 ms |
| Heap before | 6573848 bytes |
| Heap after | 12048608 bytes |
| Analytical heights | Unchanged |

Command, from `prototypes/render`:

```text
node bench-session.mjs
```

Observed: the process printed `cycles=20`, `elapsed_ms=29.176`, `heap_before=6573848`, and `heap_after=12048608`, then exited 0. `O-07` still blocks treating this session as a release threshold. No graphics preset was added.

The existing scene checks were run from the same directory:

```text
node --test scene.test.mjs
```

Observed: 4 passed, 0 failed, duration 97.0049 ms.
