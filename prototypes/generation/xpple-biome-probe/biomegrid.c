#include "generator.h"
#include "terrainnoise.h"
#include "util.h"

#include <errno.h>
#include <stdint.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/*
 * Stored-cell biome sample for the local development adapter.
 * Scale 4 is the quart convention. The default sample is Y=64, not surface height.
 * This file does not read terrain, water, vegetation, ore, chests, or buried treasure.
 */

static int version_from(const char *text) {
    if (strcmp(text, "1.21.11") == 0) return MC_1_21_11;
    if (strcmp(text, "26.3") == 0) return MC_26_3;
    return -1;
}

static int dimension_from(const char *text, int *dimension) {
    if (strcmp(text, "overworld") == 0) *dimension = DIM_OVERWORLD;
    else if (strcmp(text, "nether") == 0) *dimension = DIM_NETHER;
    else if (strcmp(text, "end") == 0) *dimension = DIM_END;
    else return 0;
    return 1;
}

static int parse_i64(const char *text, int64_t *out) {
    errno = 0;
    char *end = NULL;
    long long value = strtoll(text, &end, 10);
    if (text[0] == '\0' || end == text || *end != '\0' || errno != 0) return 0;
    *out = (int64_t)value;
    return 1;
}

static int parse_i32(const char *text, int *out) {
    int64_t value = 0;
    if (!parse_i64(text, &value) || value < -30000000 || value > 30000000) return 0;
    *out = (int)value;
    return 1;
}

int main(int argc, char **argv) {
    if (argc != 9 && argc != 10) {
        fprintf(stderr, "usage: biomegrid <26.3|1.21.11> <seed> <overworld|nether|end> <x> <z> <columns> <rows> <step> [ground|sample_y]\n");
        return 2;
    }
    int sample_y = 64;
    int ground_mode = argc == 10 && strcmp(argv[9], "ground") == 0;
    if (argc == 10 && !ground_mode && !parse_i32(argv[9], &sample_y)) return 2;
    int mc = version_from(argv[1]);
    int dimension = 0;
    int64_t seed = 0;
    int origin_x = 0;
    int origin_z = 0;
    int columns = 0;
    int rows = 0;
    int step = 0;
    if (mc < 0 || !parse_i64(argv[2], &seed) || !dimension_from(argv[3], &dimension)) return 2;
    if (!parse_i32(argv[4], &origin_x) || !parse_i32(argv[5], &origin_z)) return 2;
    if (!parse_i32(argv[6], &columns) || !parse_i32(argv[7], &rows) || !parse_i32(argv[8], &step)) return 2;
    if (columns < 1 || columns > 32 || rows < 1 || rows > 32) return 2;
    if (ground_mode && (dimension != DIM_OVERWORLD || columns * rows > 384)) return 2;
    if (step != 4 && step != 8 && step != 16 && step != 32 && step != 64) return 2;

    Generator generator;
    setupGenerator(&generator, mc, 0);
    applySeed(&generator, dimension, (uint64_t)seed);
    unsigned char colors[256][3];
    initBiomeColors(colors);

    TerrainNoise terrain;
    int heights[256];
    int cached_x = 0x7fffffff;
    int cached_z = 0x7fffffff;
    if (ground_mode) {
        memset(&terrain, 0, sizeof terrain);
        setupTerrainNoise(&terrain, mc, 0);
        initTerrainNoise(&terrain, (uint64_t)seed, DIM_OVERWORLD);
        printf("origin=predicted accuracy=approximate component=ground water=unsupported vegetation=unsupported\n");
    } else {
        printf("origin=predicted accuracy=approximate elevation=unsupported water=unsupported vegetation=unsupported sample_y=%d scale=4\n", sample_y);
    }
    for (int row = 0; row < rows; row++) {
        for (int column = 0; column < columns; column++) {
            int x = origin_x + column * step;
            int z = origin_z + row * step;
            if (ground_mode) {
                int chunk_x = x < 0 ? (x - 15) / 16 : x / 16;
                int chunk_z = z < 0 ? (z - 15) / 16 : z / 16;
                if (chunk_x != cached_x || chunk_z != cached_z) {
                    generateRegion(&terrain, chunk_x, chunk_z, 1, 1, NULL, 0, 48, heights, 1);
                    cached_x = chunk_x;
                    cached_z = chunk_z;
                }
                int local_x = x < 0 ? (x % 16 + 16) % 16 : x % 16;
                int local_z = z < 0 ? (z % 16 + 16) % 16 : z % 16;
                printf("x=%d z=%d ground_y=%d\n", x, z, heights[local_x * 16 + local_z]);
                continue;
            }
            int biome = getBiomeAt(&generator, 4, x >> 2, sample_y >> 2, z >> 2);
            const char *name = biome2str(mc, biome);
            if (name == NULL) name = "unknown";
            unsigned char red = biome >= 0 && biome < 256 ? colors[biome][0] : 0;
            unsigned char green = biome >= 0 && biome < 256 ? colors[biome][1] : 0;
            unsigned char blue = biome >= 0 && biome < 256 ? colors[biome][2] : 0;
            printf("x=%d z=%d biome=%s color=%02x%02x%02x\n", x, z, name, red, green, blue);
        }
    }
    return 0;
}
