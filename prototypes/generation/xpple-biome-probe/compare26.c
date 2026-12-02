#include "generator.h"
#include "terrainnoise.h"
#include "util.h"

#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/*
 * Reads "split x z surface_y" lines and prints library output.
 * The surface Y is only the height at which the biome is sampled.
 * Terrain Y comes from the library. This is not a reference-world result.
 */

int main(void) {
    const char *seed_text = "7483274039274618531";
    uint64_t seed = strtoull(seed_text, NULL, 10);
    Generator generator;
    TerrainNoise terrain;
    setupGenerator(&generator, MC_26_3, 0);
    applySeed(&generator, DIM_OVERWORLD, seed);
    memset(&terrain, 0, sizeof terrain);
    setupTerrainNoise(&terrain, MC_26_3, 0);
    initTerrainNoise(&terrain, seed, DIM_OVERWORLD);

    char split[32];
    int x = 0;
    int z = 0;
    int surface_y = 0;
    while (scanf("%31s %d %d %d", split, &x, &z, &surface_y) == 4) {
        int biome = getBiomeAt(&generator, 1, x, surface_y, z);
        const char *name = biome2str(MC_26_3, biome);
        int chunk_x = x < 0 ? (x - 15) / 16 : x / 16;
        int chunk_z = z < 0 ? (z - 15) / 16 : z / 16;
        int heights[256];
        generateRegion(&terrain, chunk_x, chunk_z, 1, 1, NULL, 0, 48, heights, 1);
        int local_x = x < 0 ? (x % 16 + 16) % 16 : x % 16;
        int local_z = z < 0 ? (z % 16 + 16) % 16 : z % 16;
        int terrain_y = heights[local_x * 16 + local_z];
        printf("split=%s x=%d z=%d sample_y=%d biome=%s terrain_air_y=%d origin=library accuracy=unverified\n",
            split, x, z, surface_y, name != NULL ? name : "unknown", terrain_y);
    }
    return 0;
}
