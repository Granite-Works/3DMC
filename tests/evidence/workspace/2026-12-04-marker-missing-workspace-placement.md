# A saved marker with no project placement is named when an elevation is applied

| Field | Value |
|---|---|
| Date | 2026-12-04 |
| Requirement | Saved markers with no project placement say so when an elevation is applied. The markers are not moved. |
| Result | Camp keeps its point at 12, -4, its link to project p, and a null placement. The applied elevation stays 70. A placement of 0 does not add the sentence. A marker with no linked project does not add the sentence. No applied elevation does not add the sentence. SEC-09 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/measure.test.ts src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: both files pass.

Observed: Vitest passed 2 files and 229 tests, exit 0, duration 14.97s.
