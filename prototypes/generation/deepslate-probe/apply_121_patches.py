"""Make the pre-26.3 Deepslate subset compile without new packages.

Ore-vein placement is not enabled by these patches. The vendor tree stays gitignored.
"""

from __future__ import annotations

from pathlib import Path

ROOT = Path(__file__).resolve().parents[1] / "vendor" / "deepslate-121"


def replace(path: Path, old: str, new: str) -> None:
    text = path.read_text(encoding="utf-8")
    if old not in text:
        raise SystemExit(f"missing target in {path.name}")
    path.write_text(text.replace(old, new, 1), encoding="utf-8")


def main() -> None:
    shim = ROOT / "shims" / "md5.ts"
    shim.parent.mkdir(parents=True, exist_ok=True)
    shim.write_text(
        """import { createHash } from 'node:crypto'

function bytes(value: string): number[] {
	return [...createHash('md5').update(value).digest()]
}

export default function md5(value: string, options: { asBytes: true }): number[]
export default function md5(value: string, options?: { asBytes?: false }): string
export default function md5(value: string, options?: { asBytes?: boolean }): number[] | string {
	const digest = bytes(value)
	if (options?.asBytes) {
		return digest
	}
	return digest.map((byte) => byte.toString(16).padStart(2, '0')).join('')
}
""",
        encoding="utf-8",
    )
    for name in ("LegacyRandom.ts", "XoroshiroRandom.ts"):
        replace(
            ROOT / "src/math/random" / name,
            "import md5 from 'md5'\n",
            "import md5 from '../../../shims/md5.js'\n",
        )
    math_index = ROOT / "src/math/index.ts"
    math_text = math_index.read_text(encoding="utf-8")
    for line in ("./Matrix3.js", "./Matrix4.js"):
        math_text = math_text.replace(f"export * from '{line}'\n", "")
    math_index.write_text(math_text, encoding="utf-8")
    nbt_index = ROOT / "src/nbt/index.ts"
    nbt_text = nbt_index.read_text(encoding="utf-8")
    for line in ("./NbtChunk.js", "./NbtFile.js", "./NbtRegion.js"):
        nbt_text = nbt_text.replace(f"export * from '{line}'\n", "")
    nbt_index.write_text(nbt_text, encoding="utf-8")
    replace(
        ROOT / "src/core/Rotation.ts",
        "import type { Random } from '../index.js'\n",
        "import type { Random } from '../math/random/Random.js'\n",
    )
    replace(
        ROOT / "src/worldgen/RandomState.ts",
        "import { BlendedNoise, computeIfAbsent, DensityFunction, Identifier, LegacyRandom, NoiseParameters, NoiseSettings, NormalNoise, XoroshiroRandom } from '../index.js'\n",
        "import { Identifier } from '../core/index.js'\n"
        "import { BlendedNoise, NoiseParameters, NormalNoise } from '../math/index.js'\n"
        "import { LegacyRandom, XoroshiroRandom } from '../math/random/index.js'\n"
        "import { computeIfAbsent } from '../util/index.js'\n"
        "import { DensityFunction } from './DensityFunction.js'\n"
        "import { NoiseSettings } from './NoiseSettings.js'\n",
    )
    data_input = ROOT / "src/nbt/io/DataInput.ts"
    data_text = data_input.read_text(encoding="utf-8")
    if not data_text.startswith("// @ts-nocheck"):
        data_input.write_text("// @ts-nocheck\n" + data_text, encoding="utf-8")
    print("patched", ROOT)


if __name__ == "__main__":
    main()
