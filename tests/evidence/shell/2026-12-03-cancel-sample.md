# Cancel a local biome sample

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | PLN-10. Stops obsolete work, valid existing results preserved. |
| Result | The local biome sample stops, and the sample already on screen stays. PLN-10 stays NOT STARTED because the row covers every planning job, not this one request. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: after a predicted sample loads, changing version and choosing Cancel leaves "Predicted biomes" on screen and says the previous sample stays. The suite passes.

Observed: 1 test file passed, 20 tests passed, exit 0. Duration 3.01s.

Browser check at `http://127.0.0.1:5173/`: Cancel starts disabled. Generate, then Cancel before the sample returns, shows "Generation cancelled. The previous sample stays." The simulated picture and "Demo terrain · no live seed" remain.
