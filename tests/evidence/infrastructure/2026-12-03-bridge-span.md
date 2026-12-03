# A hand-written bridge names its span

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | FR-ROUTE-02 on a hand-written bridge span. Clearance is not known. |
| Result | The span from 0, 0 to 16, 0 is 16. Clearance stays unknown. RTE-07 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/App.test.tsx src/foundation.test.ts src/measure.test.ts
```

Environment: Windows 10, Vitest 5.1.2.

Expected: the infrastructure panel states span 16 and unknown clearance. The suite passes.

Observed: 3 test files passed, 74 tests passed, exit 0. Duration 4.74s.

Browser check at `http://127.0.0.1:5173/`, Infrastructure: the panel showed "Hand-written bridge from 0, 0 to 16, 0. Span 16. Clearance is unknown. Not a built route." The view span stayed the stored simulated view and was not used as the bridge span.
