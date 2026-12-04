# A saved marker with no linked project is named when a local project exists

| Field | Value |
|---|---|
| Date | 2026-12-04 |
| Requirement | Saved markers with no linked project say so when a local project exists. The markers are not moved. |
| Result | Camp keeps its point at 12, -4 and has no linked project. Lookout keeps id p. A marker that already names a project does not add the sentence. No saved marker does not add the sentence. No local project does not add the sentence. SEC-09 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/measure.test.ts src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: both files pass.

Observed: Vitest passed 2 files and 213 tests, exit 0, duration 13.03s.
