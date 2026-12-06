# Headless Firefox demo map frame intervals

| Field | Value |
|---|---|
| Date | 2026-12-06 |
| Benchmark IDs informed | None. BM-01 through BM-20 stay not started. |
| Workload | 60 `requestAnimationFrame` intervals on the demo map in headless Firefox |

This is a headless sample. It is not a displayed window, not a release threshold, and it does not update the ledger. The Firefox log included `RenderCompositorSWGL failed mapping default framebuffer, no dt`. A WebGL context was still created.

| Item | Observed |
|---|---|
| Browser | Firefox 161.0.1, build 20261130185826, headless |
| User agent | Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:161.0) Gecko/20100101 Firefox/161.0 |
| Profile | A new temporary profile. The existing Firefox profile was not used. |
| Page | `http://127.0.0.1:5173/` |
| Document visibility | visible |
| Canvas | present |
| WebGL context | created |
| Map label | Demo terrain |
| Intervals | 60 |
| Negative intervals | 0 |
| Minimum | 0.080 ms |
| Median | 6.060 ms |
| Maximum | 6.080 ms |

The percentiles use index `floor((count - 1) * p)` on the sorted intervals. The millisecond values are those returned timestamps rounded to 3 decimal places. Returned raw values were minimum 0.07999999999992724, median 6.059999999999945, and maximum 6.079999999999927.

Command: Firefox 161.0.1 started headless with `--remote-debugging-port 9333`, then one WebDriver BiDi `script.evaluate` on `ws://127.0.0.1:9333/session`. No Generate, Save, Delete, or map click was sent. `O-07` still blocks treating this sample as a release threshold. No graphics preset was added.
