# Coordination

This directory is the authoritative coordination layer. It does not replace the Phase 3 specification or the completion ledger.

| Document | Purpose |
|---|---|
| [CONFLICT_RESOLUTIONS.md](CONFLICT_RESOLUTIONS.md) | Documentation authority and the decisions applied for parallel work |
| [OWNERSHIP.md](OWNERSHIP.md) | File and module ownership |
| [INTEGRATION_CONTRACT.md](INTEGRATION_CONTRACT.md) | Versioned data boundary |
| [PROJECT_STATUS.md](PROJECT_STATUS.md) | Repository and phase status |
| [ACTIVE_TASKS.md](ACTIVE_TASKS.md) | Proposed tasks and their authorization |
| [CHANGELOG.md](CHANGELOG.md) | Coordination changelog |
| [CORE_HANDOFF.md](CORE_HANDOFF.md) | Thread A working instructions |
| [FRONTEND_HANDOFF.md](FRONTEND_HANDOFF.md) | Thread B working instructions |

Integration on `main` updates shared documents. Thread A appends core notes only in `CORE_HANDOFF.md`. Thread B appends frontend notes only in `FRONTEND_HANDOFF.md`.

The completion ledger and compatibility matrix stay in the Phase 3 specification. Do not copy them here.
