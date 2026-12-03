# A project seed outside the decimal range is not saved

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | A project seed must be a decimal string inside the seed range. |
| Result | The project is not saved. A padded decimal seed is stored without the extra zero. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/App.test.tsx src/measure.test.ts src/projects.test.ts src/routes.test.ts
```

Environment: Windows 10, Vitest 5.1.2.

Expected: a seed one past the signed range is refused, and a seed of 01 is kept as 1. The suite passes.

Observed: 4 test files passed, 96 tests passed, exit 0. Duration 6.77s.

Browser check at `http://127.0.0.1:5173/`: saving a local project with that out-of-range seed showed the decimal-string notice. Lookout stayed. The seed field was set back to 847291630, and the stored workspace seed was not changed.
