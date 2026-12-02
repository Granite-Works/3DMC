# ADR 0005 — Map presentation

- Status: Accepted for the interface shell
- Date: 2026-12-02
- Deciders: delegated technical decision
- Related: `FR-MAP-01`, ADR 0004, `O-01`, `EX-09`

## Context

The approved map requirement is one continuous Three.js scene. ADR 0004 left that scene unselected while the shell showed a text placeholder. Three.js 0.187.0, SPDX MIT, was already recorded and exercised on the synthetic fixture. Generation accuracy is still failed, so the scene cannot show a validated world.

## Decision

The shell map uses Three.js 0.187.0 to draw the published height fixture. Pan and zoom change the camera only. Analytical heights stay on the fixture. The picture is labelled synthetic and is not terrain at the simulated coordinate.

This decision does not select a generation engine, a graphics preset, a render-distance control, or a topographic view.

## Consequences

A later validated terrain provider can replace the fixture meshes without replacing the camera controls. Until that provider exists, the overlay states that the picture is not a generated Minecraft world. REN acceptance rows stay not started.
