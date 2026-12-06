# Demo map frame intervals

| Field | Value |
|---|---|
| Date | 2026-12-06 |
| Benchmark IDs informed | None. BM-01 through BM-20 stay not started. REN rows stay not started. |
| Workload | 120 `requestAnimationFrame` intervals on the already open demo map |

This is a displayed-frame sample of the shell's illustrative picture. It is not a generated Minecraft world, not a release threshold, and it does not update the ledger. The first timing attempt mixed `performance.now()` with the frame clock and is not recorded.

| Item | Observed |
|---|---|
| Browser | Cursor 3.32.25, Chrome 150.0.7871.250, Electron 43.8.9 |
| Screen | 1920x1080, device pixel ratio 1 |
| Hardware concurrency | 24 |
| Document visibility | visible |
| Canvas | present |
| Map label | Demo terrain |
| Saved measurement | Distance 5 |
| Saved marker | Camp |
| Intervals | 120 |
| Minimum | 5.900 ms |
| Median | 6.100 ms |
| Mean | 6.066 ms |
| 95th percentile | 6.100 ms |
| Maximum | 6.500 ms |
| Negative intervals | 0 |

The percentiles use index `floor((count - 1) * p)` on the sorted intervals. The millisecond values are those returned timestamps rounded to 3 decimal places. Returned raw values were minimum 5.899999999965075, median 6.099999999976717, mean 6.0658333333330425, 95th percentile 6.100000000034925, and maximum 6.5.

Command: Chrome DevTools `Runtime.evaluate` on the open tab `http://127.0.0.1:5173/`, with `awaitPromise`. No Generate, Save, Delete, or map click was sent. `O-07` still blocks treating this sample as a release threshold. No graphics preset was added.
