# Project status

Date: 2026-12-01.

| Item | Status |
|---|---|
| Phase | Coordination baseline established |
| Branch `main` | Integration checkout at `F:\3DMCWorld` |
| Branch `core` | Worktree `F:\3DMCWorld-core` after the baseline commit |
| Branch `frontend` | Worktree `F:\3DMCWorld-frontend` after the baseline commit |
| Remote | None |
| Contract | 0.1 |
| Acceptance ledger | All rows `NOT STARTED`. Passed 0. Verified 0. |
| M0 prototypes | Not started |
| Production application in Git | None |
| Dependencies installed by this setup | None |
| Cloud resources | None |

## Local files excluded from the baseline

These remain on disk in `F:\3DMCWorld` only. They are not the approved stack and they are not copied into the worktrees.

- `package.json`, `pnpm-lock.yaml`, `vite.config.ts`, `tsconfig.json`, and `index.html` describe an unapproved React, TypeScript, and Vite scaffold. `node_modules/` is present and gitignored. This setup did not create or install that scaffold.
- Untracked files under `src\` besides `src/README.md` are that scaffold, including a terrain adapter that always returns unavailable and demonstration samples marked `demonstration-sample`.
- `public\approved\` copies icons into a production-style path and includes `buried-treasure.svg` plus `demonstration-terrain.png`. That copy is not the production registry and is not in the baseline.
- `HEAD` had been moved to an unborn branch name `feat/interface-bootstrap` with no commits. The baseline commit is created on `main`. The untracked scaffold files were left in place.
- `3DMC-Cursor-Handover.zip` and `tmp-*.mjs`, `tmp-extract-v3.txt`, and `tmp-scale.svg` are untracked archives and scratch files.
- Reference HTML and PNG files under the handover `reference\` directory are gitignored because they embed illustrative terrain rasters.

Do not treat the scaffold as authorized implementation. Do not mark tests from it.
