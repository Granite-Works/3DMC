# Hand-written integer placement

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | FR-SCH-02. Place the hand-written layer on integer coordinates and reset that transform. |
| Result | Placement 16, 5, -1 moves the view to 16, -1. An invalid coordinate leaves that placement. Reset restores quarter turns and 0, 0, 0 and leaves an explicit unknown-air choice. SCH-04 stays not started. No schematic file was parsed. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/foundation.test.ts src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: the sentence names X, Y, Z and the chunk. Show placement moves the view and does not change Y in the sentence. Reset does not move the view back and does not clear the unknown-air choice. The suite passes.

Observed: 2 test files passed, 52 tests passed, exit 0. Duration 4.59s.

Browser check at `http://127.0.0.1:5173/`, Build planning: applying 16, 5, -1 showed "Hand-written placement X 16, Y 5, Z -1. Chunk 1, -1. Not a generated chunk. Not a schematic file." Show placement set the view to X 16, Z -1. After one quarter turn and counting unknown air, reset showed the written layer, placement 0, 0, 0, explicit clearance 3, and left the view at 16, -1.
