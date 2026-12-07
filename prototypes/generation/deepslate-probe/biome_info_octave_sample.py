"""One declared sample of the 1.21.11 biome-info octave noise.

The coordinate is fixed. The offset flag is false. This does not read a world
and does not change the other octave samples.
"""

import struct

from octave_sample import make_unit
from simplex_sample import LegacyRandom

X = -400000.0
Z = -400000.0
SEED = 2345


def sample_bits():
    value = make_unit(LegacyRandom(SEED))(X, Z)
    return struct.unpack(">Q", struct.pack(">d", value))[0]


if __name__ == "__main__":
    print(f"{sample_bits():016x}")
