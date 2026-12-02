# Synthetic scene startup

| Field | Value |
|---|---|
| Date | 2026-12-02 |
| Benchmark IDs informed | None. BM-01 through BM-20 stay not started. |
| Workload | Create the labelled 50-column fixture 50 times |

This is an M0 startup measurement of the prototype scene. It is not a competitor comparison and it does not update the ledger.

| Item | Observed |
|---|---|
| CPU | AMD Ryzen 9 7900X 12-Core Processor |
| RAM | 33436553216 bytes |
| OS | Windows 10 |
| Node | v24.13.1 |
| Browser used for the separate visual check | Cursor 3.32.25, Chrome 150.0.7871.250 |
| Samples | 50 |
| Elapsed | 26.167 ms |
| Heap before | 6538104 bytes |
| Heap after | 11593984 bytes |

Command, from `prototypes/render`: `node bench-startup.mjs`. No percentile was defined. No second tool was timed. `O-07` still blocks treating a frame time as a release threshold. No frame time was recorded.
