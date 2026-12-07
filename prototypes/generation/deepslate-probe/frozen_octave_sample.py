"""One declared sample of the 1.21.11 frozen octave noise.

The coordinate is fixed. The offset flag is false. This does not read a world
and does not change the single-octave sample.
"""

import math
import struct

from octave_sample import make_unit
from simplex_sample import LegacyRandom

X = 400000.0
Z = 400000.0
SEED = 3456


def sample_bits():
    random = LegacyRandom(SEED)
    units = [make_unit(random) for _octave in range(3)]
    frequency = math.pow(2.0, 0)
    amplitude = 1.0 / (math.pow(2.0, 3) - 1.0)
    total = 0.0
    for unit in units:
        total += unit(X * frequency, Z * frequency) * amplitude
        frequency /= 2.0
        amplitude *= 2.0
    return struct.unpack(">Q", struct.pack(">d", total))[0]


if __name__ == "__main__":
    print(f"{sample_bits():016x}")
