# Fewer than two routes leave effort unknown

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | Construction effort and scenic value stay unknown when the route list cannot compare two lengths. |
| Result | The infrastructure panel says so with no saved route and after one route remains. RTE-09 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: the app tests pass, including the empty route list and the list after one route is deleted.

Observed: Vitest passed 1 file and 81 tests, exit 0, duration 6.72s. The new sentences are assertions inside the existing infrastructure tests.
