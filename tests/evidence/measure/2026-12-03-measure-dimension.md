# A saved measurement names a different dimension

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | A saved measurement dimension compared with the current dimension. The distance stays. |
| Result | Switching to Nether names the difference. The distance stays 5. A measurement with no saved dimension does not invent a difference. PLN-08 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/App.test.tsx src/measure.test.ts
```

Environment: Windows 10, Vitest 5.1.2.

Expected: the sentence appears only while the current dimension differs, and the stored distance stays. The suite passes.

Observed: 2 test files passed, 70 tests passed, exit 0. Duration 5.57s.

Browser check at `http://127.0.0.1:5173/`, Measure: the saved measurement stayed Distance 5 and showed "This measurement was saved for a different dimension. The distance was not recalculated." The stored dimension stayed Overworld. The dimension was set back to Overworld.
