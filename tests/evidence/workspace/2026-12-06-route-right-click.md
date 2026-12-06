# A right-click starts a route

| Field | Value |
|---|---|
| Date | 2026-12-06 |
| Requirement | A right-click while Infrastructure is selected sets the start and the next right-click sets the end. The dialog asks for a road, a bridge, or a tunnel. The length stays horizontal. |
| Result | The dialog stays closed until the second right-click. Saving it stores a bridge from 0, 0 to 16, 0 and leaves out a proposed elevation, a linked project, and a linked site. RTE-04 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/App.test.tsx src/measure.test.ts
```

Environment: Windows 10, Vitest 5.1.2.

Expected: both files pass.

Observed: Vitest passed 2 files and 269 tests, exit 0, duration 21.73s.
