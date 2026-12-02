"""Print density and surface type names used by a noise-settings file."""

from __future__ import annotations

import json
import sys
from pathlib import Path

DENSITY = {
    "blend_alpha", "blend_offset", "beardifier", "old_blended_noise", "flat_cache",
    "interpolated", "cache_2d", "cache", "cache_once", "cache_all_in_cell", "noise",
    "shifted_noise", "end_islands", "end_outer_islands", "find_top_surface",
    "weird_scaled_sampler", "range_choice", "shift_a", "shift_b", "shift",
    "blend_density", "clamp", "interval_select", "abs", "square", "cube", "sqrt",
    "half_negative", "quarter_negative", "squeeze", "invert", "reciprocal", "negate",
    "log", "sign", "add", "sub", "mul", "div", "min", "max", "spline", "constant",
    "y_clamped_gradient", "gradient", "lerp", "floor", "round", "ceil", "truncate",
    "pow", "distance_to_point", "slice",
}
SURFACE_RULE = {"block", "sequence", "condition"}
SURFACE_CONDITION = {
    "above_preliminary_surface", "biome", "not", "stone_depth", "vertical_gradient",
    "water", "y_above",
}


def walk(value, density: set[str], rules: set[str], conditions: set[str]) -> None:
    if isinstance(value, dict):
        kind = value.get("type")
        if isinstance(kind, str):
            name = kind.split(":")[-1]
            if name in DENSITY or "argument" in value or "input" in value or name in {"noise", "spline"}:
                density.add(name)
            if name in SURFACE_RULE or name in {"block", "sequence", "condition"}:
                rules.add(name)
            if "if_true" in value or name in SURFACE_CONDITION or name not in DENSITY and name not in SURFACE_RULE:
                if name not in DENSITY and name not in SURFACE_RULE:
                    conditions.add(name)
        for child in value.values():
            walk(child, density, rules, conditions)
    elif isinstance(value, list):
        for child in value:
            walk(child, density, rules, conditions)


def main() -> None:
    root = json.loads(Path(sys.argv[1]).read_text(encoding="utf-8"))
    cache = Path(sys.argv[1]).parents[2]
    density: set[str] = set()
    rules: set[str] = set()
    conditions: set[str] = set()

    def load_ref(value):
        if isinstance(value, str) and value.startswith("minecraft:"):
            name = value.split(":", 1)[1]
            for folder in ("density_function", "worldgen/density_function"):
                path = cache / "worldgen" / "density_function" / f"{name}.json"
                if path.exists():
                    return json.loads(path.read_text(encoding="utf-8"))
        return value

    def expand(value):
        loaded = load_ref(value)
        if loaded is not value:
            walk(loaded, density, rules, conditions)
            expand(loaded)
            return
        if isinstance(value, dict):
            for child in value.values():
                expand(child)
        elif isinstance(value, list):
            for child in value:
                expand(child)

    walk(root, density, rules, conditions)
    expand(root["noise_router"])
    expand(root["surface_rule"])
    unknown_density = sorted(name for name in density if name not in DENSITY)
    unknown_conditions = sorted(name for name in conditions if name not in SURFACE_CONDITION and name not in SURFACE_RULE and name not in DENSITY)
    print("density", " ".join(sorted(density)))
    print("unknown_density", " ".join(unknown_density) or "none")
    print("unknown_surface", " ".join(unknown_conditions) or "none")


if __name__ == "__main__":
    main()
