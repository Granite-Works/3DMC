# Ownership

Threads edit only their paths, and only inside their worktree. Integration paths change on `main`.

## Thread A — `F:\3DMCWorld-core`, branch `core`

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

Thread A does not edit themes, layout components, or frontend fixtures.

## Thread B — `F:\3DMCWorld-frontend`, branch `frontend`

- Application shell and interface components.
- Visual assets and semantic design tokens.
- Themes.
- Map scene presentation.
- Camera and navigation interactions.
- Adaptive rendering.
- Planning interfaces.
- Responsive desktop layout and accessibility.
- Frontend fixtures and frontend test evidence.

Expected paths once a task is authorized: `prototypes/render/` and a later frontend application directory named by the integration contract. Frontend evidence goes under `tests/evidence/` with a `frontend-` prefix.

Thread B does not implement generators, ranking formulas, or schematic parsers. Thread B does not install or pin shared dependencies.

## Integration — `F:\3DMCWorld`, branch `main`

- Shared dependencies, root package manifests, and lockfiles.
- `docs/coordination/INTEGRATION_CONTRACT.md` and the other shared coordination documents except each thread's own handoff append.
- The Phase 3 specification, completion ledger, and compatibility matrix.
- `.cursor/rules/`.
- `docs/adr/`.
- Release authorization.

## Historical and local

`3DMC-Cursor-Handover/` is reference material. Do not rewrite it. Reference rasters listed in `CONFLICT_RESOLUTIONS.md` stay untracked on the main checkout.

Neither feature branch merges into the other. Both reach `main` only through an integration commit.
