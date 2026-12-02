#include "finders.h"
#include "generator.h"

#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int floor_div(int n, int d) {
    int q = n / d;
    if (n % d != 0 && ((n < 0) != (d < 0))) q -= 1;
    return q;
}

static int type_from(const char *text) {
    if (strcmp(text, "village") == 0) return Village;
    if (strcmp(text, "ocean_ruin") == 0) return Ocean_Ruin;
    if (strcmp(text, "shipwreck") == 0) return Shipwreck;
    if (strcmp(text, "mineshaft") == 0) return Mineshaft;
    if (strcmp(text, "ruined_portal") == 0) return Ruined_Portal;
    return -1;
}

int main(int argc, char **argv) {
    if (argc != 6) return 2;
    int mc = strcmp(argv[1], "1.21.11") == 0 ? MC_1_21_11 : MC_26_3;
    uint64_t seed = strtoull(argv[2], NULL, 10);
    int type = type_from(argv[3]);
    int chunk_x = atoi(argv[4]);
    int chunk_z = atoi(argv[5]);
    if (type < 0) return 2;
    StructureConfig config;
    if (!getStructureConfig(type, mc, &config)) {
        printf("unsupported\n");
        return 0;
    }
    Generator generator;
    setupGenerator(&generator, mc, 0);
    applySeed(&generator, DIM_OVERWORLD, seed);
    int region_x = floor_div(chunk_x, config.regionSize);
    int region_z = floor_div(chunk_z, config.regionSize);
    Pos pos;
    int found = getStructurePos(type, mc, seed, region_x, region_z, &pos);
    int viable = found ? isViableStructurePos(type, &generator, pos.x, pos.z, 0) : 0;
    printf("placed=%d,%d candidate_found=%d candidate_chunk=%d,%d same=%d viable=%d\n",
        chunk_x, chunk_z, found, found ? pos.x >> 4 : 0, found ? pos.z >> 4 : 0,
        found && (pos.x >> 4) == chunk_x && (pos.z >> 4) == chunk_z, viable);
    return 0;
}
