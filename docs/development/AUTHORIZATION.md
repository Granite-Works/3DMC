# Authorization record

This file records the development phase the user has authorized. It is not a product decision and does not close any open item in `DECISION_LOG.md`.

| Field | Value |
|---|---|
| Record date | 2026-12-01 |
| Authorized phase | Coordination baseline |
| Initialization | Complete |
| Coordination setup | Authorized and recorded in `docs/coordination/` |
| Thread A first task | Proposed in `docs/coordination/CORE_HANDOFF.md`. Not authorized to execute. |
| Thread B first task | Proposed in `docs/coordination/FRONTEND_HANDOFF.md`. Not authorized to execute. |
| M0 prototype implementation | Not authorized |
| Frontend application implementation | Not authorized |
| M1 and later | Not authorized |
| Shared dependency installation | Not authorized |
| Remote repository | Not authorized |
| Deployment and cloud resources | Not authorized |
| Paid infrastructure | Not authorized |
| Minecraft world access | Not authorized |

Update this file only when the user explicitly authorizes a new phase. Do not treat an open decision, a roadmap paragraph, or this initialization as permission to start M0 prototypes.

The coordination baseline may be maintained on `main`. Feature work starts only when the user authorizes that thread's task and this file names the task.

Work that requires a new authorization before it starts:

- Executing the proposed Thread A or Thread B tasks.
- Compiling or writing generation, rendering, planning, account, or companion prototypes.
- Installing dependencies or system-level toolchains.
- Creating reference worlds or reading any Minecraft save.
- Creating accounts, cloud projects, tunnels, or paid services.
- Changing approved requirements or closing `O-01` through `O-19`.
- Connecting a remote or pushing.
