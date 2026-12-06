# Demo map GPU

| Field | Value |
|---|---|
| Date | 2026-12-06 |
| Benchmark IDs informed | None. BM-10 stays not started. |
| Workload | Read the WebGL renderer string from the already open demo map |

This is a hardware reading. It is not a frames-per-second number, not a VRAM measurement, and it does not update the ledger.

| Item | Observed |
|---|---|
| Context | webgl2 |
| Vendor | Google Inc. (AMD) |
| Renderer | ANGLE (AMD, AMD Radeon RX 6900 XT (0x000073BF) Direct3D11 vs_5_0 ps_5_0, D3D11) |
| Screen | 1920x1080 |
| Device pixel ratio | 1 |
| Hardware concurrency | 24 |
| VRAM | Not exposed by this context |

Command: Chrome DevTools `Runtime.evaluate` on the open tab `http://127.0.0.1:5173/`. No Generate, Save, Delete, or map click was sent. `O-07` still blocks treating this reading as a release threshold. No graphics preset was added.
