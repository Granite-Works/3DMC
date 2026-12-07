# M0-16 single-player consent sketch

Written 2026-12-07. No mod was compiled. Gradle is not installed. No loader was added to the project. `O-11` stays open. `INT-03` stays not started.

## The path

Single-player pairing is optional. The user installs it on purpose, and either side can disconnect.

It is scoped to the game that is running. It reads that game. It does not read a world folder, a ZIP, or a `.mcworld` file, and it does not scan the computer for an installation.

It is read-only. It does not generate chunks, change the world, run an arbitrary command, or administer a server.

The multiplayer path is a one-time console code. That code is not the single-player path. A console step is not assumed to work for a local game until a test shows that it does. Single-player consent is a confirmation inside the running game that this world may be paired.

A Java companion does not serve Bedrock. Bedrock stays a separate question.

## Loader options

None of these is selected. None is a dependency.

| Option | What was read | Version constraint |
|---|---|---|
| Fabric Loader | The `LICENSE` file on `master` is the Apache License, Version 2.0. https://github.com/FabricMC/fabric-loader/blob/master/LICENSE | That file is not a Minecraft version. Support for 1.21.11 and 26.3 was not checked. |
| Minecraft Forge | `LICENSE.txt` on branch `1.21.11` says Forge is licensed under LGPL 2.1. https://github.com/MinecraftForge/MinecraftForge/blob/1.21.11/LICENSE.txt | The branch name is `1.21.11`. That is not a build. Support for 26.3 was not checked. |
| NeoForge | `README-LICENSE.md` on branch `26.1.x` says `SPDX-License-Identifier: LGPL-2.1-only`. https://github.com/neoforged/NeoForge/blob/26.1.x/README-LICENSE.md | The branch that was read is `26.1.x`, not `26.3`. Support for 26.3 was not checked. The same file says a NeoForge mod is bound by the Minecraft EULA. This note does not accept that agreement and does not claim compliance. |

## Toolchain on this machine

The Minecraft Wiki page for Java Edition 1.21.11 lists a minimum of Java SE 21. The page for Java Edition 26.3 lists a minimum of Java SE 25. Both pages were read on 2026-12-07.

`java -version` printed OpenJDK Temurin `25.0.5` (build `25.0.5+8-LTS`). That matches the published 26.3 minimum. It is newer than the published 1.21.11 minimum. Whether a 1.21.11 mod toolchain accepts Java 25 was not tested. Gradle is absent, and it was not installed.
