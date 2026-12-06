# A saved plan stays on the map

| Field | Value |
|---|---|
| Date | 2026-12-06 |
| Requirement | A saved measurement and a saved route stay on the map when another tool is open. The line being placed stays in its tool. |
| Result | Explore shows the saved measurement and the saved road. Markers leaves both in place. The dashed line is absent until its tool is placing one. PLN-08 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/App.test.tsx src/measure.test.ts
```

Environment: Windows 10, Vitest 5.1.2.

Expected: both files pass.

Observed: Vitest passed 2 files and 273 tests, exit 0, duration 23.34s.
