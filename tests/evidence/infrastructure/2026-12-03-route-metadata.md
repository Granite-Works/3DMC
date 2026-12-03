# Copying a route does not copy terrain

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | SEC-11 on route metadata. No terrain is included. |
| Result | The copy is the name, ends, kind, seed, and dimension. SEC-11 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/App.test.tsx src/routes.test.ts
```

Environment: Windows 10, Vitest 5.1.2.

Expected: the notice says the copy has no terrain, and the JSON has no terrain field. The suite passes.

Observed: 2 test files passed, 64 tests passed, exit 0. Duration 5.56s.

Browser check at `http://127.0.0.1:5173/`, Infrastructure: copying Dim check showed "Copied route metadata. It has no terrain."
