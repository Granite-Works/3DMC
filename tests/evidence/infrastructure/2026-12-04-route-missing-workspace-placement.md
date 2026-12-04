# A saved route with no project placement is named when an elevation is applied

| Field | Value |
|---|---|
| Date | 2026-12-04 |
| Requirement | Saved routes with no project placement say so when an elevation is applied. The routes are not changed. |
| Result | Path keeps its end at 3, 0, its link to project p, and a null placement. The applied elevation stays 70. A placement of 0 does not add the sentence. A route with no linked project does not add the sentence. No applied elevation does not add the sentence. RTE-10 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/routes.test.ts src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: both files pass.

Observed: Vitest passed 2 files and 224 tests, exit 0, duration 14.66s.
