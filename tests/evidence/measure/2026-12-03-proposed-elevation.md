# A measurement can name a proposed elevation

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | A saved measurement can name a proposed elevation without treating it as ground or changing the horizontal distance. |
| Result | Proposed Y 200 keeps distance 5. A height of 400 is not saved. Clearing the measurement returns elevation to unknown. PLN-08 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/measure.test.ts src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: both files pass.

Observed: Vitest passed 2 files and 94 tests, exit 0, duration 6.80s. After the copy sentence, the app file passed 84 tests, exit 0, duration 6.87s.
