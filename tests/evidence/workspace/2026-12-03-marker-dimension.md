# A saved marker names a different dimension

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | A saved marker dimension compared with the current dimension. The coordinates stay. |
| Result | Switching to Nether names the difference for a marker saved in the Overworld. The coordinates stay. A marker with no saved dimension does not invent a difference. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/App.test.tsx src/measure.test.ts
```

Environment: Windows 10, Vitest 5.1.2.

Expected: the sentence appears only for a marker that stored a different dimension. The suite passes.

Observed: 2 test files passed, 72 tests passed, exit 0. Duration 5.64s.

Browser check at `http://127.0.0.1:5173/`, Markers: Dim mark stayed at 12, -4 and showed the dimension note once. Camp, which has no saved dimension, did not. Dim mark was deleted, and the dimension was set back to Overworld.
