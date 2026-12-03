# A malformed hand-written transform is discarded

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | FR-SCH-01 on a malformed saved transform. No schematic file is parsed. |
| Result | Invalid JSON and a turn outside 0–3 are discarded. The default transform is kept. A missing record is not treated as malformed. A missing mirror field stays off. SCH-12 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/App.test.tsx src/schematicTransform.test.ts
```

Environment: Windows 10, Vitest 5.1.2.

Expected: the panel says the transform was discarded and shows placement 0, 0, 0. A valid record does not say that. The suite passes.

Observed: 2 test files passed, 48 tests passed, exit 0. Duration 4.64s.

Browser check at `http://127.0.0.1:5173/`: a stored value of `not json` showed "A malformed transform was discarded. The schematic file is still missing." and placement 0, 0, 0. The previous valid transform was written back afterward. Reopening Build planning then showed explicit clearance 3 and did not repeat the discard sentence.
