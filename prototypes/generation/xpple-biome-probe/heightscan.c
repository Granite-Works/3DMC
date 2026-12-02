#include "generator.h"
#include "terrainnoise.h"

#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Library density height for columns. Not a water or vegetation height. */

static int version_from(const char *text) {
    if (strcmp(text, "1.21.11") == 0) return MC_1_21_11;
    if (strcmp(text, "26.3") == 0) return MC_26_3;
    return -1;
}

int main(int argc, char **argv) {
    if (argc != 3) return 2;
    int mc = version_from(argv[1]);
    if (mc < 0) return 2;
    uint64_t seed = strtoull(argv[2], NULL, 10);
    TerrainNoise terrain;
    memset(&terrain, 0, sizeof terrain);
    setupTerrainNoise(&terrain, mc, 0);
    initTerrainNoise(&terrain, seed, DIM_OVERWORLD);
    int x = 0;
    int z = 0;
    int chunk_x = 0x7fffffff;
    int chunk_z = 0x7fffffff;
    int heights[256];
    while (scanf("%d %d", &x, &z) == 2) {
        int next_x = x < 0 ? (x - 15) / 16 : x / 16;
        int next_z = z < 0 ? (z - 15) / 16 : z / 16;
        if (next_x != chunk_x || next_z != chunk_z) {
            generateRegion(&terrain, next_x, next_z, 1, 1, NULL, 0, 48, heights, 1);
            chunk_x = next_x;
            chunk_z = next_z;
        }
        int local_x = x < 0 ? (x % 16 + 16) % 16 : x % 16;
        int local_z = z < 0 ? (z % 16 + 16) % 16 : z % 16;
        printf("x=%d z=%d terrain_air_y=%d origin=library accuracy=approximate\n",
            x, z, heights[local_x * 16 + local_z]);
    }
    return 0;
}
