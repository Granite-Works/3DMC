# A hand-written half and waterlogged value stay

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | A half and a waterlogged value stay through a mirror and a quarter turn. Reset leaves both. |
| Result | Top and waterlogged stay while the facing moves to north, then stay after reset returns the facing to east. An old record without those fields reads bottom and false. SCH-02 stays not started. This is not a block state from a file. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/foundation.test.ts src/schematicTransform.test.ts src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: all three files pass.

Observed: Vitest passed 3 files and 110 tests, exit 0, duration 6.92s.
