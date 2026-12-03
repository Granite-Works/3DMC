# A saved site point at a route end is named

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | A saved site point at a route end is named. The site point was not moved. |
| Result | Path keeps its site point at 3, 0, which is its end. A site point off both ends has no sentence. A route with no saved point has no sentence. RTE-10 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/routes.test.ts src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: both files pass.

Observed: Vitest passed 2 files and 166 tests, exit 0, duration 12.84s.
