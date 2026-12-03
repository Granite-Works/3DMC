# Keyboard focus and persistent notices

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Surface | Local shell at `http://127.0.0.1:5173/` |
| Result | A keyboard focus ring is visible. A notice stays until a later action replaces it. Not an accessibility acceptance pass. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: an invalid coordinate notice is still present after Zoom in. The suite passes.

Observed: 1 test file passed, 19 tests passed, exit 0. Duration 3.54s.

Browser check: Tab focused the Explore button. Its computed outline was `2px solid rgb(233, 218, 181)`. Entering X `1.5` and choosing Go showed "Enter valid integer X and Z coordinates." Zoom in left that notice in place.
