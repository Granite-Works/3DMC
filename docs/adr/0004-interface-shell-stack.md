# ADR 0004 — Interface shell stack

- Status: Accepted for the interface shell
- Date: 2026-12-02
- Deciders: standing development mandate
- Related: `UX-01`, `D-004`, `EX-02`, `EX-09`, ADR 0002

## Context

The exploration workspace layout and interaction are already approved. The shell can be built with simulated data while world generation remains unvalidated. ADR 0002 deferred a package manifest until the first prototype needed a test runner. A hosted CI runner is still not authorized.

## Decision

The interface shell uses React 19.3.1, React DOM 19.3.1, TypeScript 7.0.2, Vite 8.4.0, and pnpm. Vitest 5.1.2 and happy-dom 21.0.4 run the local tests. Lucide React 0.456.0 supplies the approved icon names at stroke width 2. Licenses are recorded in `docs/development/DEPENDENCIES.md`.

This selection does not choose a generation engine, a Three.js scene, an account library, or a hosted CI workflow. The map slot states that its picture is simulated.

## Consequences

One theme stylesheet is applied at a time. All six approved themes are listed without an account. Production search omits buried treasure. Catalog matches have no world coordinate. Example village rows stay labelled as examples.

`color-scheme` follows each theme's page background. Living Atlas V2 remains the default light theme even though its page background is dark.
