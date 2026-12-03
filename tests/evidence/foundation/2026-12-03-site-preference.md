# A preferred synthetic site sorts first

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | FR-PLN-03. A preference can change site order. The reason names the preference. There is no percentage. |
| Result | Preferring ground-64 puts that site ahead of ground-66 and appends preferred. Clearing the preference restores the cut-and-fill order. PLN-03 stays not started. O-09 stays open. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: the default list is ground-66 then ground-64. Preferring ground-64 reverses that order and keeps "No suitability percentage." Switching tools and returning keeps the preference. Clearing it restores the default. The suite passes.

Observed: 1 test file passed, 41 tests passed, exit 0. Duration 5.06s.

Browser check at `http://127.0.0.1:5173/`, Build planning: checking Prefer ground-64 showed "ground-64: cut 100, fill 0, preferred. ground-66: cut 30, fill 30. No suitability percentage." Clearing the checkbox restored "ground-66: cut 30, fill 30. ground-64: cut 100, fill 0. No suitability percentage."
