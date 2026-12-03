# Copying a marker does not copy terrain

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | SEC-11 on marker metadata. No terrain is included. |
| Result | The copy is the name, coordinates, and dimension. SEC-11 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/App.test.tsx src/measure.test.ts
```

Environment: Windows 10, Vitest 5.1.2.

Expected: the notice says the copy has no terrain, and the JSON has no terrain field. The suite passes.

Observed: 2 test files passed, 72 tests passed, exit 0. Duration 5.64s.

Browser check at `http://127.0.0.1:5173/`, Markers: copying Dim mark showed "Copied marker metadata. It has no terrain."
