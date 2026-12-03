# A saved route names a different dimension

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | A saved route dimension compared with the current dimension. The length stays. |
| Result | Switching to Nether names the difference for a route saved in the Overworld. The length stays 3. A route with no saved dimension does not invent a difference. RTE-04 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/App.test.tsx src/routes.test.ts
```

Environment: Windows 10, Vitest 5.1.2.

Expected: the sentence appears only while the current dimension differs, and the stored dimension stays. The suite passes.

Observed: 2 test files passed, 64 tests passed, exit 0. Duration 5.56s.

Browser check at `http://127.0.0.1:5173/`, Infrastructure: Dim check stayed length 3 and showed "This route was saved for a different dimension. The length was not recalculated." Older routes with no saved dimension stayed unmarked. Dim check was deleted, and the dimension was set back to Overworld.
