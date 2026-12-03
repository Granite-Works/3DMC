# A stored name stops at 80 characters

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | SEC-09 on a bounded stored name. The previous record stays. |
| Result | 80 characters is accepted by the check. 81 characters is refused for a project, a route, or a marker. A stored project or route with a longer name is dropped on read. SEC-09 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/App.test.tsx src/foundation.test.ts src/projects.test.ts src/routes.test.ts
```

Environment: Windows 10, Vitest 5.1.2.

Expected: a longer name is not saved and the previous project stays. The suite passes.

Observed: 4 test files passed, 81 tests passed, exit 0. Duration 4.82s.

Browser check at `http://127.0.0.1:5173/`, My Worlds: updating Lookout with 81 characters showed "A name can be at most 80 characters." The Lookout project stayed. The name field was then set back to Lookout.
