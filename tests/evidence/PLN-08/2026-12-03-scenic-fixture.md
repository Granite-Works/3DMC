# Synthetic scenic line

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | PLN-08. Clear/obstructed fixture correct, approximate obstacles labelled. |
| Result | The synthetic fixture reports those three cases. PLN-08 stays NOT STARTED because the row also covers a world view, and this fixture is not one. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/scenic.test.ts src/App.test.tsx src/measure.test.ts
```

Environment: Windows 10, Vitest 5.1.2.

Expected: flat ground is clear with no obstacle, a raised middle is obstructed with no obstacle, and a marked obstacle stays clear and is labelled approximate. The suite passes.

Observed: 3 test files passed, 24 tests passed, exit 0. Duration 3.12s.

Browser check at `http://127.0.0.1:5173/`, Measure tool: the panel reads "Synthetic scenic fixture. Not a world view.", then the three results above.
