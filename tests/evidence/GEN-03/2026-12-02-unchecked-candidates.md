# Previously unchecked structure candidates

| Field | Value |
|---|---|
| Date | 2026-12-02 |
| Test | GEN-03 |
| Seed | Preliminary `7483274039274618531` |
| Version | Official Java 26.3 |
| Result | The 29 candidate chunks skipped by the first survey were generated and checked. No false positive. GEN-03 stays not started. |

The first survey left 29 candidate chunks ungenerated: 7 villages, 7 ocean ruins, 8 shipwrecks, and 7 ruined portals. Mineshaft had no skipped attempt in that smaller set. Those 29 chunks were force-loaded on the existing disposable world through local RCON, then the world was saved and the server was stopped.

After that load the overworld had 12376 generated chunks. Every one of the original 29 candidate chunks was present. None of them remained unchecked.

| Kind | Starts | Regions queried | Confirmed | Rejected | False positive | Unchecked | Missed start |
|---|---:|---:|---:|---:|---:|---:|---:|
| village | 2 | 30 | 2 | 6 | 0 | 22 | 0 |
| ocean ruin | 9 | 60 | 9 | 22 | 0 | 29 | 0 |
| shipwreck | 10 | 44 | 10 | 13 | 0 | 21 | 0 |
| mineshaft | 42 | 12376 | 42 | 0 | 0 | 0 | 0 |
| ruined portal | 9 | 22 | 9 | 0 | 0 | 13 | 0 |

Confirmed means the candidate chunk was generated, the viable return was non-zero, and an allowlisted start was in that chunk. Rejected means the chunk was generated, the viable return was 0, and it had no matching start. The new unchecked rows are regions that became visible because the extra chunks were generated; their candidate chunks were not loaded. They are not counted as false positives.

No buried-treasure, chest, or ore query was made. The engine is not selected. This is not an inventory of the world, so GEN-03 stays not started.

Command: `structure_starts.py` on the 26.3 overworld region directory, then `falsepos.exe 26.3 7483274039274618531`. Environment: Windows 10, UCRT64 GCC 16.2.0, pinned Xpple Cubiomes `c4d818d`, Temurin 25.0.5. The server exited after the stop command.
