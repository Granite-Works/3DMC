#include "finders.h"
#include "generator.h"

#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Compare library candidates with structures already placed by the server. */

static int floor_div(int n, int d) {
    int q = n / d;
    if (n % d != 0 && ((n < 0) != (d < 0))) q -= 1;
    return q;
}

static void check(int mc, uint64_t seed, Generator *generator, int type, int chunk_x, int chunk_z) {
    StructureConfig config;
    if (!getStructureConfig(type, mc, &config)) {
        printf("type=%d unsupported\n", type);
        return;
    }
    int region_x = floor_div(chunk_x, config.regionSize);
    int region_z = floor_div(chunk_z, config.regionSize);
    Pos pos;
    int found = getStructurePos(type, mc, seed, region_x, region_z, &pos);
    int candidate_x = pos.x >> 4;
    int candidate_z = pos.z >> 4;
    int viable = found ? isViableStructurePos(type, generator, pos.x, pos.z, 0) : 0;
    printf("placed_chunk=%d,%d region=%d,%d candidate_found=%d candidate_chunk=%d,%d same_chunk=%d viable=%d\n",
        chunk_x, chunk_z, region_x, region_z, found, candidate_x, candidate_z,
        found && candidate_x == chunk_x && candidate_z == chunk_z, viable);
}

int main(int argc, char **argv) {
    if (argc != 2) return 2;
    int mc = strcmp(argv[1], "1.21.11") == 0 ? MC_1_21_11 : MC_26_3;
    uint64_t seed = strtoull("7483274039274618531", NULL, 10);
    Generator generator;
    setupGenerator(&generator, mc, 0);
    applySeed(&generator, DIM_OVERWORLD, seed);
    printf("version=%s origin=library label=candidate\n", argv[1]);
    printf("village ");
    check(mc, seed, &generator, Village, 6, 1);
    printf("ocean_ruin ");
    check(mc, seed, &generator, Ocean_Ruin, 60, 63);
    printf("ruined_portal ");
    check(mc, seed, &generator, Ruined_Portal, -32, 9);
    return 0;
}
