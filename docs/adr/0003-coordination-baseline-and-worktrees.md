# ADR 0003 — Coordination baseline and worktrees

- Status: Superseded on 2026-12-02 by sequential work on `main`
- Date: 2026-12-01
- Product decisions closed: none

## Context

Two threads will work in parallel after separate task authorization. The checkout had no commits, so additional worktrees could not exist yet. A second instruction set in the handover contradicted the Phase 3 specification.

## Decision

- One repository. `main` at `F:\3DMCWorld` is the integration branch.
- `core` and `frontend` are sibling worktrees. They do not merge into each other.
- `docs/coordination/CONFLICT_RESOLUTIONS.md` records documentation authority. The original specification and handover package text are not rewritten.
- The handover Cursor rule is preserved as a historical copy and removed from `.cursor/rules` so it is not an active instruction.
- Shared manifests, the integration contract, the ledger, and the specification change on `main` only.
- React, TypeScript, and Vite stay candidates. PostgreSQL is not approved. pnpm is the preferred package manager when a manifest is later approved.

## Consequences

Untracked local scaffold files on the main worktree are not part of this baseline. Reference HTML and screenshots that embed terrain rasters stay on disk and out of Git until redistribution rights are resolved.

## Non-decisions

This record does not select an engine, a UI framework, a Minecraft version floor, or a release matrix.
