# Synthetic camera pan and zoom, CPU time

| Field | Value |
|---|---|
| Date | 2026-12-06 |
| Benchmark IDs informed | None. BM-01 through BM-20 stay not started. REN-05 stays not started. |
| Workload | Pan, zoom, and reframe the top-down camera 50 times |

This is a CPU timing of the prototype camera. It is not a displayed frame, not a frames-per-second number, and it does not update the ledger.

| Item | Observed |
|---|---|
| CPU | AMD Ryzen 9 7900X 12-Core Processor |
| RAM | 33436553216 bytes |
| OS | Windows 10.0.19045 |
| Node | v24.13.1 |
| Samples | 50 |
| Elapsed | 1.042 ms |
| Heap before | 7841008 bytes |
| Heap after | 7896096 bytes |
| Half height after the zooms | 1.5 |
| Analytical heights | Unchanged |

Command, from `prototypes/render`:

```text
node bench-camera.mjs
```

Observed: the process printed `elapsed_ms=1.042`, `heap_before=7841008`, `heap_after=7896096`, and `half_height=1.5`, then exited 0. The half height is the zoom floor. `O-07` still blocks treating this time as a release threshold. No graphics preset was added.

The existing scene checks were run from the same directory:

```text
node --test scene.test.mjs
```

Observed: 4 passed, 0 failed, duration 92.4799 ms.
