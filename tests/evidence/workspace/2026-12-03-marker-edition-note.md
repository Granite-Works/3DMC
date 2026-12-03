# A saved marker names a different edition

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | A saved marker names when the edition differs. The coordinates are not moved. |
| Result | A marker saved as Java says so after the edition becomes Bedrock. Its stored edition stays Java. A marker with no edition has no sentence. SEC-09 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/measure.test.ts src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: both files pass.

Observed: Vitest passed 2 files and 140 tests, exit 0, duration 10.29s.
