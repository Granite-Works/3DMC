#include "finders.h"
#include "generator.h"

#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/*
 * Compare library candidates with structure starts in generated chunks.
 * Buried treasure, chests, and ore are not queried.
 */

#define MAX_GEN 65536
#define MAX_START 8192
#define MAX_REGION 8192
#define MAX_EXAMPLES 12

static int floor_div(int n, int d) {
    int q = n / d;
    if (n % d != 0 && ((n < 0) != (d < 0))) q -= 1;
    return q;
}

static int kind_from(const char *text) {
    if (strcmp(text, "village") == 0) return 0;
    if (strcmp(text, "ocean_ruin") == 0) return 1;
    if (strcmp(text, "shipwreck") == 0) return 2;
    if (strcmp(text, "mineshaft") == 0) return 3;
    if (strcmp(text, "ruined_portal") == 0) return 4;
    return -1;
}

static const int REGION_SIZE[] = {34, 20, 24, 1, 40};
static const int STRUCTURE[] = {Village, Ocean_Ruin, Shipwreck, Mineshaft, Ruined_Portal};
static const char *NAME[] = {
    "village", "ocean_ruin", "shipwreck", "mineshaft", "ruined_portal"
};

static int generated[MAX_GEN][2];
static int generated_count = 0;
static int starts[5][MAX_START][2];
static int start_count[5];

static int cmp_pair(const void *left, const void *right) {
    const int *a = left;
    const int *b = right;
    if (a[0] != b[0]) return a[0] < b[0] ? -1 : 1;
    if (a[1] != b[1]) return a[1] < b[1] ? -1 : 1;
    return 0;
}

static int contains(int pairs[][2], int count, int x, int z) {
    int key[2] = {x, z};
    return bsearch(key, pairs, (size_t)count, sizeof key, cmp_pair) != NULL;
}

static int has_start(int kind, int x, int z) {
    for (int i = 0; i < start_count[kind]; i++) {
        if (starts[kind][i][0] == x && starts[kind][i][1] == z) return 1;
    }
    return 0;
}

static void survey_region(Generator *generator, int mc, uint64_t seed, int kind,
    int region_x, int region_z, int *confirmed, int *rejected, int *false_positive,
    int *unchecked, int *examples) {
    Pos pos;
    int found = getStructurePos(STRUCTURE[kind], mc, seed, region_x, region_z, &pos);
    if (!found) return;
    int chunk_x = pos.x >> 4;
    int chunk_z = pos.z >> 4;
    if (!contains(generated, generated_count, chunk_x, chunk_z)) {
        (*unchecked)++;
        if (*unchecked <= 40) {
            printf("unchecked kind=%s chunk=%d,%d\n", NAME[kind], chunk_x, chunk_z);
        }
        return;
    }
    int viable = isViableStructurePos(STRUCTURE[kind], generator, pos.x, pos.z, 0);
    if (has_start(kind, chunk_x, chunk_z)) {
        (*confirmed)++;
        return;
    }
    if (viable == 0) {
        (*rejected)++;
        return;
    }
    (*false_positive)++;
    if (*examples < MAX_EXAMPLES) {
        printf("false_positive kind=%s chunk=%d,%d viable=%d origin=library\n",
            NAME[kind], chunk_x, chunk_z, viable);
        (*examples)++;
    }
}

int main(int argc, char **argv) {
    if (argc != 3) return 2;
    int mc = strcmp(argv[1], "1.21.11") == 0 ? MC_1_21_11 : MC_26_3;
    if (strcmp(argv[1], "26.3") != 0 && strcmp(argv[1], "1.21.11") != 0) return 2;
    uint64_t seed = strtoull(argv[2], NULL, 10);
    char word[32];
    int x = 0;
    int z = 0;
    while (scanf("%31s %d %d", word, &x, &z) == 3) {
        if (strcmp(word, "gen") == 0) {
            if (generated_count >= MAX_GEN) continue;
            generated[generated_count][0] = x;
            generated[generated_count][1] = z;
            generated_count++;
        } else {
            int kind = kind_from(word);
            if (kind < 0 || start_count[kind] >= MAX_START) continue;
            starts[kind][start_count[kind]][0] = x;
            starts[kind][start_count[kind]][1] = z;
            start_count[kind]++;
        }
    }
    qsort(generated, (size_t)generated_count, sizeof generated[0], cmp_pair);

    Generator generator;
    setupGenerator(&generator, mc, 0);
    applySeed(&generator, DIM_OVERWORLD, seed);
    printf("version=%s generated=%d origin=official-starts label=candidate-survey\n",
        argv[1], generated_count);

    for (int kind = 0; kind < 5; kind++) {
        int confirmed = 0;
        int rejected = 0;
        int false_positive = 0;
        int unchecked = 0;
        int missed = 0;
        int examples = 0;
        int regions = 0;
        if (kind == 3) {
            regions = generated_count;
            for (int i = 0; i < generated_count; i++) {
                survey_region(&generator, mc, seed, kind,
                    generated[i][0], generated[i][1],
                    &confirmed, &rejected, &false_positive, &unchecked, &examples);
            }
        } else {
            int seen[MAX_REGION][2];
            int seen_count = 0;
            int size = REGION_SIZE[kind];
            for (int i = 0; i < generated_count && seen_count < MAX_REGION; i++) {
                int region_x = floor_div(generated[i][0], size);
                int region_z = floor_div(generated[i][1], size);
                int known = 0;
                for (int j = 0; j < seen_count; j++) {
                    if (seen[j][0] == region_x && seen[j][1] == region_z) known = 1;
                }
                if (known) continue;
                seen[seen_count][0] = region_x;
                seen[seen_count][1] = region_z;
                seen_count++;
            }
            regions = seen_count;
            for (int i = 0; i < seen_count; i++) {
                survey_region(&generator, mc, seed, kind, seen[i][0], seen[i][1],
                    &confirmed, &rejected, &false_positive, &unchecked, &examples);
            }
        }
        for (int i = 0; i < start_count[kind]; i++) {
            if (!contains(generated, generated_count, starts[kind][i][0], starts[kind][i][1])) {
                continue;
            }
            int size = REGION_SIZE[kind];
            int region_x = floor_div(starts[kind][i][0], size);
            int region_z = floor_div(starts[kind][i][1], size);
            Pos pos;
            int found = getStructurePos(STRUCTURE[kind], mc, seed, region_x, region_z, &pos);
            int same = found && (pos.x >> 4) == starts[kind][i][0] && (pos.z >> 4) == starts[kind][i][1];
            if (!same) {
                missed++;
                if (examples < MAX_EXAMPLES) {
                    printf("missed_start kind=%s chunk=%d,%d candidate=%d,%d origin=library\n",
                        NAME[kind], starts[kind][i][0], starts[kind][i][1],
                        found ? pos.x >> 4 : 0, found ? pos.z >> 4 : 0);
                    examples++;
                }
            }
        }
        printf("summary kind=%s starts=%d regions=%d confirmed=%d rejected=%d false_positive=%d unchecked=%d missed_start=%d\n",
            NAME[kind], start_count[kind], regions, confirmed, rejected,
            false_positive, unchecked, missed);
    }
    return 0;
}
