"""One declared sample of the 1.21.11 temperature octave noise.

The coordinate is fixed. The offset flag is false. This does not read a world
and does not change the 26.3 noise samples.
"""

import math
import struct

from simplex_sample import GRADIENTS, G2, F2, LegacyRandom, corner

X = 300000.0
Z = -300000.0
SEED = 1234


def make_unit(random):
    random.next_double()
    random.next_double()
    random.next_double()
    perm = list(range(256))
    for index in range(256):
        swap = random.next_int(256 - index)
        perm[index], perm[index + swap] = perm[index + swap], perm[index]

    def get(x, z):
        skew = (x + z) * F2
        i = math.floor(x + skew)
        j = math.floor(z + skew)
        unskew = (i + j) * G2
        x0 = x - (i - unskew)
        y0 = z - (j - unskew)
        if x0 > y0:
            i1, j1 = 1, 0
        else:
            i1, j1 = 0, 1
        x1 = x0 - i1 + G2
        y1 = y0 - j1 + G2
        x2 = x0 - 1.0 + 2.0 * G2
        y2 = y0 - 1.0 + 2.0 * G2
        ii = i & 255
        jj = j & 255

        def permute(value):
            return perm[value & 255]

        g0 = permute(ii + permute(jj)) % 12
        g1 = permute(ii + i1 + permute(jj + j1)) % 12
        g2 = permute(ii + 1 + permute(jj + 1)) % 12
        return 70.0 * (corner(g0, x0, y0) + corner(g1, x1, y1) + corner(g2, x2, y2))

    return get


def sample_bits():
    unit = make_unit(LegacyRandom(SEED))
    value = unit(X, Z)
    return struct.unpack(">Q", struct.pack(">d", value))[0]


if __name__ == "__main__":
    print(f"{sample_bits():016x}")
