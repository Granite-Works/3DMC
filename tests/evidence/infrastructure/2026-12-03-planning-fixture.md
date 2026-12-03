# A planning fixture stays in this browser

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | The search mode, the clearance label, and the covered cells stay in this browser. |
| Result | Viewport mode, a match label, and a fully covered grid return on the next render. A malformed record returns to the written start. PLN-03 stays not started. This is not a world search. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/planningFixture.test.ts src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: both files pass.

Observed: Vitest passed 2 files and 87 tests, exit 0, duration 6.85s.
