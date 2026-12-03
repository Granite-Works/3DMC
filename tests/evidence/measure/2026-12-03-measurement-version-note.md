# A saved measurement names a different version

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | A saved measurement names when the version differs. The distance is not recalculated. |
| Result | A measurement saved for 1.21.11 says so after the version becomes 26.3. The distance stays 7. A measurement with no version has no sentence. PLN-08 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/measure.test.ts src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: both files pass.

Observed: Vitest passed 2 files and 141 tests, exit 0, duration 11.04s.
