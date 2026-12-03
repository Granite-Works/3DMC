# Copying a project omits terrain

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | O-16 on local project metadata. Terrain is not included. |
| Result | The copied record is name, seed, dimension, origin, and placement Y when one is saved. There is no terrain field. SEC-11 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/App.test.tsx src/foundation.test.ts src/projects.test.ts
```

Environment: Windows 10, Vitest 5.1.2.

Expected: the copy control writes that record and says it has no terrain. The suite passes.

Observed: 3 test files passed, 73 tests passed, exit 0. Duration 4.88s.

Browser check at `http://127.0.0.1:5173/`, My Worlds: copying Lookout showed "Copied project metadata. It has no terrain." The clipboard could not be read back in the browser. The unit test checked the record keys.
