# Unknown surface is counted apart from water, trees, and structures

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | A labelled sample reports unknown instead of dropping it. This is not a world site. |
| Result | The labelled sample reports Unknown 1. The fifty ground columns report Unknown 0. PLN-14 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/foundation.test.ts src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: both files pass, and the sentences include the unknown count.

Observed: Vitest passed 2 files and 102 tests, exit 0, duration 6.80s.
