# A saved measurement with one waypoint says so

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | A saved measurement that includes one waypoint says so beside its distance. The distance stays horizontal. A half-filled waypoint leaves that sentence in place. |
| Result | Distance 7 says it includes one waypoint. Clearing one waypoint field leaves that sentence. Distance 5 has no waypoint sentence. PLN-08 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/measure.test.ts src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: both files pass.

Observed: Vitest passed 2 files and 124 tests, exit 0, duration 9.28s.
