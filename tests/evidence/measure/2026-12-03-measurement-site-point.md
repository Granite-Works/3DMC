# A saved site point at a measured end is named

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | A saved site point at a measured end is named. The site point was not moved. |
| Result | Path keeps its site point at 0, 0. The measurement stays from 0, 0 to 3, 0 and the distance stays 3. A site point off both ends has no sentence. RTE-10 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/routes.test.ts src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: both files pass.

Observed: Vitest passed 2 files and 165 tests, exit 0, duration 12.37s.
