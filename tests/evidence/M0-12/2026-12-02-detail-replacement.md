# Synthetic detail replacement

| Field | Value |
|---|---|
| Date | 2026-12-02 |
| Slice | M0-12 |
| Fixture | The published 5 by 10 height field in `prototypes/render` |
| Result | Analytical height stayed constant. Not a REN pass and not a frame-time sample. |

Column 24 has analytical height 66. The replacement builds the next box before disposing the previous one. After the swap, height segments are 4 and the analytical value is still 66. The visual height of the box is unchanged.

A separate pass replaced all 50 columns with 2 height segments. Heap used before that pass was 6546936 bytes. Heap used after it was 7777048 bytes. The session was that one pass. No frames-per-second number was recorded. `O-07` still blocks treating a frame time as a release result. No graphics preset was added.

Command, from `prototypes/render`:

```text
node --test scene.test.mjs
```

Observed: 3 tests passed, 0 failed, duration 94.1437ms.
