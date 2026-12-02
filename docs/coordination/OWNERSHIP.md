# Module paths

All of these paths live in `F:\3DMCWorld` on `main`.

## Generation and planning

- World generation and terrain data processing.
- Registry data and validation.
- Descriptive search algorithms.
- Geographical search and candidate ranking.
- Construction calculations.
- Schematic processing.
- Infrastructure routing.
- Backend services.
- Generation fixtures and accuracy evidence.

Expected paths once a task is authorized: `prototypes/generation/`, `prototypes/planning/`, `tests/fixtures/reference-worlds/`, `tests/fixtures/synthetic/`, `tests/evidence/` for generation and calculation runs, and `docs/development/dependency-evaluations/`.

## Interface

- Application shell and interface components.
- Visual assets and semantic design tokens.
- Themes.
- Map scene presentation.
- Camera and navigation interactions.
- Adaptive rendering.
- Planning interfaces.
- Responsive desktop layout and accessibility.
- Frontend fixtures and frontend test evidence.

Expected paths once a task is authorized: `prototypes/render/` and a later application directory named by the integration contract. Frontend evidence goes under `tests/evidence/` with a `frontend-` prefix.

The interface does not implement generators, ranking formulas, or schematic parsers.

## Shared records

- Shared dependencies, root package manifests, and lockfiles.
- `docs/coordination/INTEGRATION_CONTRACT.md`, [PROJECT_STATUS.md](PROJECT_STATUS.md), and [ACTIVE_TASKS.md](ACTIVE_TASKS.md).
- The Phase 3 specification, completion ledger, and compatibility matrix.
- `.cursor/rules/`.
- `docs/adr/`.
- Release authorization.

## Historical and local

`3DMC-Cursor-Handover/` is reference material. Do not rewrite it. Reference rasters listed in `CONFLICT_RESOLUTIONS.md` stay untracked.

`CORE_HANDOFF.md` and `FRONTEND_HANDOFF.md` are the completed parallel-work records. Do not continue them as live instructions.
