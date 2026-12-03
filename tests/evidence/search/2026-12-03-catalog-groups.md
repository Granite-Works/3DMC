# A hidden catalog group leaves search and stays in storage

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | FR-DISC-10. A user can hide an eligible catalog group. |
| Result | Hiding Structures and features removes that heading from search. The Village selection and the example results stay. Showing the group again restores the heading. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/catalogGroups.test.ts src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: an unknown stored name is ignored. Hiding Structures and features removes its heading, leaves Biomes, leaves the Village selection, and stores that group. Showing it again restores the heading. The suite passes.

Observed: 2 test files passed, 32 tests passed, exit 0. Duration 4.05s.

Browser check at `http://127.0.0.1:5173/`: unchecking Show Structures and features left the Village button and the Plains Village example result. The open search list had Biomes and Structure variants, and no Structures and features heading. Stored value was `["Structures and features"]`. Checking the box again stored `[]`.
