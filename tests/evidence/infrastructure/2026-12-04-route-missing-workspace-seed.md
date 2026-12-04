# A saved route with no seed is named when the workspace has a seed

| Field | Value |
|---|---|
| Date | 2026-12-04 |
| Requirement | Saved routes with no seed say so when the workspace has a seed. The routes are not changed. |
| Result | Path keeps its end at 3, 0 and has no saved seed. The workspace seed field is the decimal string 1, and the workspace is not saved from that field. A route that already has a seed does not add the sentence. No saved route does not add the sentence. An empty workspace seed does not add the sentence. RTE-10 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/routes.test.ts src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: both files pass.

Observed: Vitest passed 2 files and 219 tests, exit 0, duration 14.33s.
