# Synthetic placement stored on a local project

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | O-08. The fixture override is kept with the local project. A real site is still not implemented. |
| Result | Saving a project stores an integer first-placement override. Opening that project restores it. A fractional value is not stored. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/projects.test.ts src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: placement Y 70 round-trips, a fractional stored value is dropped, and the shell restores the override after the recommendation is put back. The suite passes.

Observed: 2 test files passed, 25 tests passed, exit 0. Duration 3.14s.

Browser check at `http://127.0.0.1:5173/`: applying first-placement Y 70, saving Camp, and restoring the recommendation showed the recommendation again. Opening Camp showed "Opened a local project. The saved placement is the synthetic fixture override." and the foundation panel returned to the manual override.
