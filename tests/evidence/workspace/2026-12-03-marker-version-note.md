# A saved marker names a different version

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | A saved marker names when the version differs. The coordinates are not moved. |
| Result | A marker saved for 1.21.11 says so after the version becomes 26.3. Its stored version stays 1.21.11. A marker with no version has no sentence. SEC-09 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/measure.test.ts src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: both files pass.

Observed: Vitest passed 2 files and 141 tests, exit 0, duration 10.32s.
