# A saved marker with no seed is named when the workspace has a seed

| Field | Value |
|---|---|
| Date | 2026-12-04 |
| Requirement | Saved markers with no seed say so when the workspace has a seed. The markers are not moved. |
| Result | Camp keeps its point at 12, -4 and has no saved seed. The workspace seed field is the decimal string 1, and the workspace is not saved from that field. A marker that already has a seed does not add the sentence. No saved marker does not add the sentence. An empty workspace seed does not add the sentence. SEC-09 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/measure.test.ts src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: both files pass.

Observed: Vitest passed 2 files and 214 tests, exit 0, duration 14.20s.
