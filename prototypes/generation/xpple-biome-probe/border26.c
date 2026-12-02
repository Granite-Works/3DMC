#include "generator.h"
#include "layers.h"
#include "util.h"

#include <stdio.h>
#include <stdlib.h>

/*
 * Diagnostic only. Prints the scale-1 biome and the voronoi source quart
 * for block positions. It does not change the reference comparison.
 */

static void print_point(const Generator *generator, uint64_t sha, int x, int y, int z) {
    int biome = getBiomeAt(generator, 1, x, y, z);
    const char *name = biome2str(MC_26_3, biome);
    int x4 = 0;
    int y4 = 0;
    int z4 = 0;
    voronoiAccess3D(sha, x, y, z, &x4, &y4, &z4);
    int quart = getBiomeAt(generator, 4, x >> 2, y >> 2, z >> 2);
    const char *quart_name = biome2str(MC_26_3, quart);
    printf("block=%d,%d,%d scale1=%s voronoi_quart=%d,%d,%d scale4_cell=%s\n",
        x, y, z,
        name != NULL ? name : "unknown",
        x4, y4, z4,
        quart_name != NULL ? quart_name : "unknown");
}

int main(void) {
    const char *seed_text = "7483274039274618531";
    uint64_t seed = strtoull(seed_text, NULL, 10);
    Generator generator;
    setupGenerator(&generator, MC_26_3, 0);
    applySeed(&generator, DIM_OVERWORLD, seed);
    uint64_t sha = getVoronoiSHA(seed);

    printf("seed=%s sha=%llu origin=library accuracy=diagnostic\n", seed_text, (unsigned long long)sha);
    int ys[] = {64, 68, 69, 72};
    for (int i = 0; i < 4; i++) {
        for (int z = 0; z <= 12; z += 4) {
            for (int x = 0; x <= 12; x += 4) {
                print_point(&generator, sha, x, ys[i], z);
            }
        }
    }
    print_point(&generator, sha, 0, 69, 0);
    print_point(&generator, sha, 8, 8, 8);
    print_point(&generator, sha, 7, 69, 0);
    print_point(&generator, sha, 8, 69, 0);
    return 0;
}
