# Two saved routes of the same horizontal length say so

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | Two saved routes with the same horizontal length say so, and that is not a construction cost. |
| Result | Path and Also are both length 3. The panel says they have the same horizontal length and that construction effort is unknown. RTE-09 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: the file passes.

Observed: Vitest passed 1 file and 95 tests, exit 0, duration 7.34s.
