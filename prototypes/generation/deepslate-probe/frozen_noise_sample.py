"""One declared sample of the 26.3 frozen noise stack.

The coordinate is fixed. This does not read a world and does not change the
temperature sample or the snow check.
"""

import struct

from simplex_sample import LegacyRandom, float32, make_simplex

X = 200000.0
Z = 200000.0
SEED = 3456
LAYERS = (
    (1.0, 0.14285715),
    (0.5, 0.2857143),
    (0.25, 0.5714286),
)


def stack_bits():
    random = LegacyRandom(SEED)
    noises = [make_simplex(random) for _layer in LAYERS]
    total = 0.0
    for noise, (frequency, amplitude) in zip(noises, LAYERS):
        sampled = noise(X * frequency, Z * frequency)
        total = float32(total + float32(float32(amplitude) * sampled))
    return struct.unpack(">I", struct.pack(">f", total))[0]


if __name__ == "__main__":
    print(f"{stack_bits():08x}")
