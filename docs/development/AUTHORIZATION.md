# Authorization record

This file records the development phase the user has authorized. It is not a product decision and does not close any open item in `DECISION_LOG.md`.

| Field | Value |
|---|---|
| Record date | 2026-12-02 |
| Authorized phase | CORE-001 and FRONTEND-001 only |
| Initialization | Complete |
| Coordination setup | Complete |
| Thread A | `CORE-001` generation dependency research. See `docs/coordination/CORE_HANDOFF.md`. |
| Thread B | `FRONTEND-001` design reference reconciliation. See `docs/coordination/FRONTEND_HANDOFF.md`. |
| M0 prototype implementation | Not authorized |
| Frontend application scaffold | Not authorized |
| M1 and later | Not authorized |
| Shared dependency installation | Not authorized |
| Remote repository | Not authorized |
| Deployment and cloud resources | Not authorized |
| Paid infrastructure | Not authorized |
| Minecraft world access | Not authorized |

Update this file only when the user explicitly authorizes a new phase. Do not treat an open decision, a roadmap paragraph, or this initialization as permission to start M0 prototypes.

`CORE-001` and `FRONTEND-001` are the only implementation tasks authorized. Each thread works only in its own worktree and only inside the scope named in its handoff.

Work that requires a new authorization before it starts:

- Any task other than `CORE-001` or `FRONTEND-001`.
- Selecting a generation engine or a frontend framework.
- Compiling or writing generation, rendering, planning, account, or companion prototypes.
- Installing dependencies or system-level toolchains.
- Creating reference worlds or reading any Minecraft save.
- Creating accounts, cloud projects, tunnels, or paid services.
- Changing approved requirements or closing `O-01` through `O-19`.
- Connecting a remote or pushing.
