# Copying a measurement does not copy terrain

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | SEC-11 on measurement metadata. No terrain is included. |
| Result | The copy is the ends, waypoint when present, seed, and dimension. SEC-11 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/App.test.tsx src/measure.test.ts
```

Environment: Windows 10, Vitest 5.1.2.

Expected: the notice says the copy has no terrain, and the JSON has no terrain field. The suite passes.

Observed: 2 test files passed, 70 tests passed, exit 0. Duration 5.57s.

Browser check at `http://127.0.0.1:5173/`, Measure: copying the saved measurement showed "Copied measurement metadata. It has no terrain."
