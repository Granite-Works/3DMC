# Zoom after the map picture stops

| Field | Value |
|---|---|
| Date | 2026-12-06 |
| Requirement | A stopped drawing context does not keep drawing. REN-12 stays not started. |
| Command | `pnpm exec vitest run src/map/syntheticScene.test.ts` |
| Environment | Windows 10.0.19045, Node v24.13.1, Vitest 5.1.2 |

Expected: a stopped picture leaves the camera frame unchanged and does not call render. A picture that is still drawing zooms once. Fixture heights stay constant.

Observed: 3 passed, 0 failed, duration 757 ms. The live map was not zoomed and its drawing context was not lost.

The help text was checked with:

```text
pnpm exec vitest run src/App.test.tsx -t "explains what can be tested locally"
```

Observed: 1 passed, 289 skipped, duration 1.70 s.

The full suite was:

```text
pnpm test
```

Observed: 26 files, 369 tests passed, duration 47.96 s, exit 0.
