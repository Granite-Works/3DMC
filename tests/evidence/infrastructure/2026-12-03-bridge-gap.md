# A hand-written gap does not count air as required fill

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | Air in a hand-written gap is not required fill. Unknown stays unknown. |
| Result | Required fill is 0 and unknown is 1. SCH-09 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/App.test.tsx src/foundation.test.ts
```

Environment: Windows 10, Vitest 5.1.2.

Expected: the infrastructure panel names the hand-written gap. The suite passes.

Observed: 2 test files passed, 99 tests passed, exit 0. Duration 6.67s.

Browser check at `http://127.0.0.1:5173/`, Infrastructure: the gap sentence was shown. The saved routes were not changed.
