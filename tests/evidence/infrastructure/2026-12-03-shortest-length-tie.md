# A shortest-length tie names every route

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | When more than one saved route shares the shortest horizontal length, the panel names each of those routes. A repeated name uses the same number as its controls. The tie is not a preference. |
| Result | Also and Path are both named. Two routes named Direct are Direct 1 and Direct 2. A single shortest route stays unnumbered. RTE-09 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/routes.test.ts src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: both files pass.

Observed: Vitest passed 2 files and 115 tests, exit 0, duration 8.72s.
