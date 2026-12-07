"""One declared sample of the 26.3 temperature simplex noise.

The coordinate is fixed. This does not read a world and does not change the
snow check.
"""

import math
import struct

X = 100000.0
Z = -100000.0
SEED = 1234

GRADIENTS = (
    (1, 1, 0),
    (-1, 1, 0),
    (1, -1, 0),
    (-1, -1, 0),
    (1, 0, 1),
    (-1, 0, 1),
    (1, 0, -1),
    (-1, 0, -1),
    (0, 1, 1),
    (0, -1, 1),
    (0, 1, -1),
    (0, -1, -1),
    (1, 1, 0),
    (0, -1, 1),
    (-1, 1, 0),
    (0, -1, -1),
)

MULTIPLIER = 25214903917
MASK = 281474976710655
SQRT3 = math.sqrt(3.0)
F2 = 0.5 * (SQRT3 - 1.0)
G2 = (3.0 - SQRT3) / 6.0


class LegacyRandom:
    def __init__(self, seed):
        self.seed = (seed ^ MULTIPLIER) & MASK

    def next(self, bits):
        updated = (self.seed * MULTIPLIER + 11) & MASK
        self.seed = updated
        return (updated >> (48 - bits)) & 0xFFFFFFFF

    def next_int(self, bound):
        if bound <= 0:
            raise ValueError("bound")
        if bound & (bound - 1) == 0:
            return (bound * self.next(31)) >> 31
        while True:
            bits = self.next(31)
            value = bits % bound
            if bits - value + (bound - 1) >= 0:
                return value

    def next_double(self):
        first = self.next(26)
        second = self.next(27)
        return ((first << 27) + second) * 1.1102230246251565e-16


def corner(index, x, y):
    weight = 0.5 - x * x - y * y
    if weight < 0.0:
        return 0.0
    weight *= weight
    gx, gy, _gz = GRADIENTS[index]
    return weight * weight * (gx * x + gy * y)


def float32(value):
    return struct.unpack(">f", struct.pack(">f", value))[0]


def make_simplex(random):
    offset_x = random.next_double() * 0.0
    offset_z = random.next_double() * 0.0
    random.next_double()
    perm = list(range(256))
    for index in range(256):
        swap = random.next_int(256 - index)
        perm[index], perm[index + swap] = perm[index + swap], perm[index]

    def get(x, z):
        x += offset_x
        z += offset_z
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
            return perm[value & 255] & 255

        g0 = permute(ii + permute(jj)) % 12
        g1 = permute(ii + i1 + permute(jj + j1)) % 12
        g2 = permute(ii + 1 + permute(jj + 1)) % 12
        total = 70.0 * (corner(g0, x0, y0) + corner(g1, x1, y1) + corner(g2, x2, y2))
        return float32(total)

    return get


def sample(x, z):
    value = make_simplex(LegacyRandom(SEED))(x, z)
    return struct.unpack(">I", struct.pack(">f", value))[0]


if __name__ == "__main__":
    print(f"{sample(X, Z):08x}")
