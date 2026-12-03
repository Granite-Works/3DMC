# A completed measurement stays in this browser

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | A horizontal measurement is kept locally. It is not a Minecraft path or an elevation profile. |
| Result | Measuring 0, 0 to 3, 4 stores that plan. Reload restores distance 5 and the chunk sentence. A half-filled waypoint is not written over the previous plan. RTE-04 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/App.test.tsx src/measure.test.ts
```

Environment: Windows 10, Vitest 5.1.2.

Expected: the default plan measures 5. A waypoint of 0, 4 measures 7 and survives a remount. Clearing only one waypoint coordinate leaves the saved plan in place. A malformed record is dropped. The suite passes.

Observed: 2 test files passed, 51 tests passed, exit 0. Duration 5.17s.

Browser check at `http://127.0.0.1:5173/`, Measure: the default plan showed "Distance 5" and stored `{"fromX":0,"fromZ":0,"toX":3,"toZ":4}`. Reload restored "Distance 5" and "From chunk 0, 0 to chunk 0, 0. Not a generated chunk."
