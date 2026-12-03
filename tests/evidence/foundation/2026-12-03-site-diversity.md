# The two listed sites say how they differ

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | PLN-12 on the fixture. The remaining sites are different, and the reason is measurable. There is no percentage. |
| Result | ground-64 is 80 blocks from ground-66, and cut and fill differ. A site four blocks away is still dropped. PLN-12 stays not started. O-09 stays open. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/App.test.tsx src/routes.test.ts
```

Environment: Windows 10, Vitest 5.1.2.

Expected: the listed pair says "ground-64 is 80 blocks from ground-66. Cut and fill differ. No suitability percentage." The suite passes.

Observed: 2 test files passed, 51 tests passed, exit 0. Duration 5.49s.

Browser check at `http://127.0.0.1:5173/`, Build planning: the site list showed that sentence.
