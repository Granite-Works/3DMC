# A listed site that a saved marker uses is named

| Field | Value |
|---|---|
| Date | 2026-12-04 |
| Requirement | A listed site that a saved marker uses says so when a marker is saved. The markers are not moved. |
| Result | Camp stays at 0, 0 while ground-66 stays listed at 0, 0. A marker at 12, -4 does not add the sentence. No saved marker does not add the sentence. An empty site list does not add the sentence. SEC-09 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/measure.test.ts src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: both files pass.

Observed: Vitest passed 2 files and 250 tests, exit 0, duration 17.04s.
