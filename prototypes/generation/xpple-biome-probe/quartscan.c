#include "generator.h"
#include "util.h"

#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/*
 * Compares the stored-cell convention, scale 4 at (x>>2, y>>2, z>>2),
 * with names read from an official chunk. Scale 1 is the voronoi sample
 * and is not the stored cell. This is a measurement.
 */

static int version_from(const char *text) {
    if (strcmp(text, "1.21.11") == 0) return MC_1_21_11;
    if (strcmp(text, "26.3") == 0) return MC_26_3;
    return -1;
}

static int dimension_from(const char *text, int *dimension) {
    if (strcmp(text, "nether") == 0) *dimension = DIM_NETHER;
    else if (strcmp(text, "end") == 0) *dimension = DIM_END;
    else if (strcmp(text, "overworld") == 0) *dimension = DIM_OVERWORLD;
    else return 0;
    return 1;
}

int main(int argc, char **argv) {
    if (argc < 3 || argc > 5) {
        fprintf(stderr, "usage: quartscan <26.3|1.21.11> <seed> [overworld|nether|end] [all|voronoi]\n");
        return 2;
    }
    int dimension = DIM_OVERWORLD;
    int print_all = 0;
    int print_scale1 = 0;
    for (int arg = 3; arg < argc; arg++) {
        if (strcmp(argv[arg], "all") == 0) print_all = 1;
        else if (strcmp(argv[arg], "voronoi") == 0) print_scale1 = 1;
        else if (!dimension_from(argv[arg], &dimension)) {
            return 2;
        }
    }
    int mc = version_from(argv[1]);
    if (mc < 0) return 2;
    uint64_t seed = strtoull(argv[2], NULL, 10);
    Generator generator;
    setupGenerator(&generator, mc, 0);
    applySeed(&generator, dimension, seed);

    char expected[64];
    int x = 0;
    int y = 0;
    int z = 0;
    long compared = 0;
    long scale4_match = 0;
    long scale1_match = 0;
    while (scanf("%d %d %d %63s", &x, &y, &z, expected) == 4) {
        int stored = getBiomeAt(&generator, 4, x >> 2, y >> 2, z >> 2);
        int block = getBiomeAt(&generator, 1, x, y, z);
        const char *stored_name = biome2str(mc, stored);
        const char *block_name = biome2str(mc, block);
        if (stored_name == NULL) stored_name = "unknown";
        if (block_name == NULL) block_name = "unknown";
        compared++;
        if (strcmp(stored_name, expected) == 0) scale4_match++;
        if (strcmp(block_name, expected) == 0) scale1_match++;
        if (print_all || strcmp(stored_name, expected) != 0
            || (print_scale1 && strcmp(block_name, expected) != 0)) {
            printf("x=%d y=%d z=%d game=%s scale4=%s scale1=%s\n",
                x, y, z, expected, stored_name, block_name);
        }
    }
    printf("compared=%ld scale4_match=%ld scale1_match=%ld origin=library accuracy=diagnostic\n",
        compared, scale4_match, scale1_match);
    return 0;
}
