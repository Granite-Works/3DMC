# A saved marker with no version is named when the workspace has a version

| Field | Value |
|---|---|
| Date | 2026-12-04 |
| Requirement | Saved markers with no version say so when the workspace has a version. The markers are not moved. |
| Result | Camp keeps its point at 12, -4 and has no saved version. The workspace version stays 1.21.11. A marker that already has a version does not add the sentence. No saved marker does not add the sentence. An empty workspace version does not add the sentence. SEC-09 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/measure.test.ts src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: both files pass.

Observed: Vitest passed 2 files and 217 tests, exit 0, duration 14.23s.
