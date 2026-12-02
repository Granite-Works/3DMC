#include "generator.h"
#include "util.h"

#include <inttypes.h>
#include <stdio.h>
#include <stdlib.h>

/*
 * Library smoke probe. The biome id is Xpple Cubiomes output.
 * It is not a Minecraft reference-world result.
 * This file does not call ore, chest, or buried-treasure entry points.
 */

static void sample(int version, const char *version_label, const char *seed_text) {
    uint64_t seed = strtoull(seed_text, NULL, 10);
    Generator generator;
    setupGenerator(&generator, version, 0);
    applySeed(&generator, DIM_OVERWORLD, seed);
    int biome = getBiomeAt(&generator, 1, 0, 64, 0);
    const char *name = biome2str(version, biome);
    printf("version=%s seed=%s x=0 y=64 z=0 biome_id=%d biome_name=%s origin=library accuracy=unverified\n",
        version_label, seed_text, biome, name != NULL ? name : "unknown");
}

int main(void) {
    sample(MC_1_21_11, "1.21.11", "1");
    sample(MC_26_3, "26.3", "1");
    return 0;
}
