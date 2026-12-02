# ADR 0006 — Local biome adapter

- Status: Accepted for localhost development
- Date: 2026-12-02
- Deciders: delegated technical decision under B-01
- Related: ADR 0005, contract 0.2, GEN-02, GEN-04

## Context

The shell could draw only the synthetic height fixture. A compiled Xpple Cubiomes library already samples stored biome cells for Java 1.21.11 and 26.3. GEN-02 remains failed, and the density call does not return water or vegetation.

## Decision

`pnpm dev` exposes a loopback adapter that runs `biomegrid.exe`. Generate requests a stored-cell biome grid for the current seed, one of the two library profiles, and the current view. The map draws those cells with the library biome colors. Pan, zoom, and Go load another grid for the new view.

The result is origin `predicted` and accuracy `approximate`. Elevation, water, and vegetation are `unsupported` and are not drawn. The adapter is not a selected generation engine.

## Consequences

Java 1.20.x and Bedrock stay unsupported. The executable is built locally and is not committed. A production build has no adapter, and the shell reports that it is not running. GEN-02 and GEN-04 stay failed.
