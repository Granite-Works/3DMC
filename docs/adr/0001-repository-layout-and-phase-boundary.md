# ADR 0001 — Repository layout and phase boundary

- Status: Accepted as a process decision
- Date: 2026-12-01
- Deciders: development initialization
- Related product decisions: none closed

## Context

The checkout contained only the Phase 3 specification. Production architecture, the generation engine, and the UI framework are not selected. `D-004` approves Three.js as the continuous-scene direction. `D-026` approves a later Cloudflare metadata direction. `O-01` leaves the generation engine open.

## Decision

- Keep the specification directory unchanged.
- Put future production code in `src/` and feasibility experiments in `prototypes/`.
- Put fixture inputs in `tests/fixtures/`, run outputs in `tests/evidence/`, and benchmark measurements in `tests/benchmarks/results/`.
- Record process and architecture choices in `docs/adr/`.
- Record the authorized phase in `docs/development/AUTHORIZATION.md`.
- Do not add a remote, a deployment, or a cloud resource as part of initialization.

## Consequences

Prototype code is allowed to be disposable. Production code is not started by creating placeholders. A later milestone must choose what, if anything, moves from `prototypes/` to `src/`, and must record that choice.

## Non-decisions

This record does not select an engine, a UI framework, a companion loader, a project license, or a release matrix.
