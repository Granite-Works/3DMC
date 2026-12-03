# A hand-written tunnel names its length

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | FR-ROUTE-02 on a hand-written tunnel length. Excavation is not known. |
| Result | The length from 0, 0 to 8, 0 is 8. Excavation stays unknown. RTE-08 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/App.test.tsx src/measure.test.ts
```

Environment: Windows 10, Vitest 5.1.2.

Expected: the infrastructure panel states length 8 and unknown excavation. The suite passes.

Observed: 2 test files passed, 56 tests passed, exit 0. Duration 4.70s.

Browser check at `http://127.0.0.1:5173/`, Infrastructure: the panel showed "Hand-written tunnel from 0, 0 to 8, 0. Length 8. Excavation is unknown. Not a built route." The bridge span stayed 16 beside it.
