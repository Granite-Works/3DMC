# A saved measurement names a different edition

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | A saved measurement names when the edition differs. The distance is not recalculated. |
| Result | A measurement saved as Java says so after the edition becomes Bedrock. The distance stays 7. A measurement with no edition has no sentence. PLN-08 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/measure.test.ts src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: both files pass.

Observed: Vitest passed 2 files and 141 tests, exit 0, duration 10.94s.
