# Xpple Cubiomes compile

| Field | Value |
|---|---|
| Date | 2026-12-02 |
| Source | `https://github.com/xpple/cubiomes` revision `c4d818d3f29e0a3c920e27f6e64b6f159ecdc679` |
| License | MIT, read from the checkout `LICENSE` |
| Compiler | MSYS2 UCRT64 GCC 16.2.0, CMake 4.5.1, Ninja 1.13.2 |
| Result | Library builds. Biome probe runs. Engine is not selected. |

The checkout and build tree stay in gitignored `prototypes/generation/vendor/`. The probe source is `prototypes/generation/xpple-biome-probe/probe.c`. It calls `setupGenerator`, `applySeed`, `getBiomeAt`, and `biome2str` only.

## Commands

```text
cmake -S prototypes/generation/vendor/xpple-cubiomes -B prototypes/generation/vendor/xpple-cubiomes/build -G Ninja -DCMAKE_BUILD_TYPE=Release -DCMAKE_C_COMPILER=C:/msys64/ucrt64/bin/gcc.exe
cmake --build prototypes/generation/vendor/xpple-cubiomes/build
gcc -std=c11 -Wall -Wextra -Werror -I prototypes/generation/vendor/xpple-cubiomes -o prototypes/generation/xpple-biome-probe/probe.exe prototypes/generation/xpple-biome-probe/probe.c prototypes/generation/vendor/xpple-cubiomes/build/libcubiomes_static.a
```

## Expected

The pinned revision configures with UCRT64 GCC and the probe prints a biome id for Java 1.21.11 and Java 26.3. That id is library output, not a reference-world comparison.

## Observed

Configure and build exited 0. One upstream warning remained in `loot/loot_functions.c` (`unused variable 'enchantment'`). The probe compiled with `-Werror` and printed:

```text
version=1.21.11 seed=1 x=0 y=64 z=0 biome_id=24 biome_name=deep_ocean origin=library accuracy=unverified
version=26.3 seed=1 x=0 y=64 z=0 biome_id=24 biome_name=deep_ocean origin=library accuracy=unverified
```

The upstream `tests/test_biomes.exe` exited `-1073741515` when `cubiomes.dll` was not on `PATH`. With the build directory on `PATH`, the same executable exited 0. Loot, ore, and buried-treasure tests were not run. The static library still contains those upstream objects because the upstream target compiles them.

No acceptance row moves. `O-01` stays open.
