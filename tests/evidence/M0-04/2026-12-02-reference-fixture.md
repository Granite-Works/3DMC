# M0-04 reference fixture

| Field | Value |
|---|---|
| Date | 2026-12-02 |
| Requirement | `CORE-06`, `EX-06`, `EX-01`, `EX-02`, `EX-13` |
| Result | Blocked before any world is created |

## Commands

```text
curl.exe -fsSL https://piston-meta.mojang.com/mc/game/version_manifest_v2.json
curl.exe -fsSL https://www.minecraft.net/en-us/download/server
```

Environment: Windows 10, PowerShell. No Minecraft directory was searched. No server jar was downloaded.

## Expected

The public version manifest names Java 1.21.11 and Java 26.3. The official server page states that a download agrees to the Minecraft EULA.

## Observed

| Id | Type | Release time | Manifest SHA-1 |
|---|---|---|---|
| 1.21.11 | release | 2025-12-09T12:23:30+00:00 | 2988a8ff8246ef562daea6e39ab74a3f6c9b798e |
| 26.3 | release | 2026-09-15T11:23:02+00:00 | 754b6bcf687e94523b96959bb4b55345144b4c70 |

The manifest's latest release is 26.3. The server page says that downloading software on that page agrees to the Minecraft EULA at `/en-us/eula`.

Local Java is Temurin 25.0.5. JDK 21 is not installed. JDK 25 has not been shown to launch the 1.21.11 server.

## Not done

No tuning manifest and no holdout manifest exist. No region file was created. No ledger row moves. `GEN-01` through `GEN-11` stay `NOT STARTED`.

## User action

Accept the Minecraft EULA, then allow one official server jar for Java 1.21.11 or Java 26.3 to be downloaded into `tests/fixtures/reference-worlds/disposable`. That directory is gitignored.
