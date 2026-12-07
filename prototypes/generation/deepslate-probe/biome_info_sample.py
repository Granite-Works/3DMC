"""One declared sample of the 26.3 biome-info simplex noise.

The coordinate is fixed. This does not read a world and does not change the
other noise samples or the snow check.
"""

import struct

from simplex_sample import LegacyRandom, make_simplex

X = -200000.0
Z = 100000.0
SEED = 2345


def sample_bits():
    value = make_simplex(LegacyRandom(SEED))(X, Z)
    return struct.unpack(">I", struct.pack(">f", value))[0]


if __name__ == "__main__":
    print(f"{sample_bits():08x}")
