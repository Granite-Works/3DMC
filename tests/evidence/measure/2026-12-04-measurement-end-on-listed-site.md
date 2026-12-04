# A saved measurement with an end at a listed site is named

| Field | Value |
|---|---|
| Date | 2026-12-04 |
| Requirement | A saved measurement with an end at a listed site says so when a site is listed. The distance is not recalculated. |
| Result | The measurement keeps its start at 0, 0 and its end at 3, 0 while ground-66 stays listed at 0, 0. An end at 12, -4 does not add the sentence. An empty site list does not add the sentence. No saved measurement does not add the sentence. PLN-08 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/measure.test.ts src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: both files pass.

Observed: Vitest passed 2 files and 240 tests, exit 0, duration 15.41s.
