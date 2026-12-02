# ADR 0007 — Terrain components

- Status: Accepted for localhost development
- Date: 2026-12-02
- Deciders: delegated technical decision under B-01
- Related: ADR 0006, contract 0.3, GEN-04

## Context

The biome adapter sampled stored cells and marked elevation unsupported. A new comparison split official columns into ground, water, and vegetation. The density call tracked non-water, non-vegetation ground within one block on most of a 40-column sample, and it did not track water or canopy.

## Decision

The shell keeps biome, ground, water, and vegetation as separate components. Overworld ground from the existing density function is shown as column height and labelled approximate. Water and vegetation stay unsupported and are not drawn. The version control lists only `1.21.11` and `26.3`.

This does not select an engine and does not pass GEN-04.

## Consequences

A later component can replace ground without replacing the biome sample. Nether and End keep the flat biome cells. Deepslate was not added: the current Node environment cannot import it, and it still needs caller-supplied noise settings.
