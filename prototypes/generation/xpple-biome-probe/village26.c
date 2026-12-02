#include "finders.h"
#include "generator.h"

#include <stdio.h>
#include <stdlib.h>

/* Candidate position only. Placement is decided from the official world. */

int main(void) {
    const char *seed_text = "7483274039274618531";
    uint64_t seed = strtoull(seed_text, NULL, 10);
    StructureConfig config;
    if (!getStructureConfig(Village, MC_26_3, &config)) {
        printf("village config unsupported\n");
        return 1;
    }
    printf("region_chunks=%d chunk_range=%d\n", config.regionSize, config.chunkRange);
    Generator generator;
    setupGenerator(&generator, MC_26_3, 0);
    applySeed(&generator, DIM_OVERWORLD, seed);
    for (int region_x = -2; region_x <= 2; region_x++) {
        for (int region_z = -2; region_z <= 2; region_z++) {
            Pos pos;
            if (!getStructurePos(Village, MC_26_3, seed, region_x, region_z, &pos)) continue;
            int viable = isViableStructurePos(Village, &generator, pos.x, pos.z, 0);
            printf("region=%d,%d attempt_block=%d,%d attempt_chunk=%d,%d viable=%d origin=library label=candidate\n",
                region_x, region_z, pos.x, pos.z, pos.x >> 4, pos.z >> 4, viable);
        }
    }
    return 0;
}
