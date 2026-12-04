# A saved marker with no edition is named when the workspace has an edition

| Field | Value |
|---|---|
| Date | 2026-12-04 |
| Requirement | Saved markers with no edition say so when the workspace has an edition. The markers are not moved. |
| Result | Camp keeps its point at 12, -4 and has no saved edition. The workspace edition stays Java. A marker that already has an edition does not add the sentence. No saved marker does not add the sentence. An empty workspace edition does not add the sentence. SEC-09 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/measure.test.ts src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: both files pass.

Observed: Vitest passed 2 files and 218 tests, exit 0, duration 14.13s.
