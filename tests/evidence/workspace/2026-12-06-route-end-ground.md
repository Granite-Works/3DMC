# A density sample can name ground Y at a route end

| Field | Value |
|---|---|
| Date | 2026-12-06 |
| Requirement | A density sample can name ground Y at a route end. A column outside the sample stays unknown. Hiding view coordinates hides the number. The length stays horizontal. |
| Result | A sample at 0, 0 names start ground Y 64 and leaves the route end unknown. The length sentence says the length was not recalculated. RTE-04 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/App.test.tsx src/measure.test.ts
```

Environment: Windows 10, Vitest 5.1.2.

Expected: both files pass.

Observed: Vitest passed 2 files and 287 tests, exit 0, duration 25.37s.

Localhost check: after Generate, Infrastructure named an approximate sample at the start and left the end unknown. The stored route count stayed 4. Measure was pressed again. Reload restored the illustrative map. This is not a generation pass.
