"""Sorted feature-seed index for the 26.3 overworld preset.

The biome order is the first-seen order of OverworldBiomeBuilder.addBiomes.
The sort is FeatureSorter: step, then first-seen index, then the depth-first
finish order reversed. This prints the step position of two named features.
It does not try a second index.
"""

from __future__ import annotations

import json
import re
import subprocess
import sys
import zipfile
from pathlib import Path

PROBE = Path(__file__).resolve().parent
sys.path.insert(0, str(PROBE))
sys.path.insert(0, str(PROBE.parent / "reference-sample"))

from disk_positions import disk_sand_positions
from forest_tree_positions import forest_tree_positions
from read_chunk import block_at, iter_chunks

ROOT = Path(__file__).resolve().parents[3]
JAR = (
    ROOT
    / "tests/fixtures/reference-worlds/disposable/java-26.3/versions/26.3/server-26.3.jar"
)
JAVAP = Path(r"C:\Program Files\Eclipse Adoptium\jdk-25.0.5.8-hotspot\bin\javap.exe")
INSTRUCTION = re.compile(r"^\s+(\d+):\s+(\w+)\s*(.*?)\s*$")
METHOD = re.compile(r"^  \S.*\b([\w$]+)\(.*\);\s*$")
TARGETS = ("minecraft:disk_sand", "minecraft:trees_birch_and_oak_leaf_litter")


class Param:
    def __init__(self, lo: int, hi: int) -> None:
        self.lo = lo
        self.hi = hi

    def max(self) -> int:
        return self.hi

    def min(self) -> int:
        return self.lo


def quantize(value: float) -> int:
    return int(value * 10000.0)


def arg_count(descriptor: str) -> int:
    inner = descriptor[descriptor.index("(") + 1 : descriptor.index(")")]
    count = 0
    index = 0
    while index < len(inner):
        char = inner[index]
        if char == "[":
            index += 1
            continue
        if char == "L":
            index = inner.index(";", index) + 1
        else:
            index += 1
        count += 1
    return count


def parse_methods(text: str) -> dict[str, list[tuple[int, str, str]]]:
    lines = text.splitlines()
    methods: dict[str, list[tuple[int, str, str]]] = {}
    index = 0
    while index < len(lines):
        match = METHOD.match(lines[index])
        if not match:
            index += 1
            continue
        name = match.group(1).split(".")[-1]
        index += 1
        while index < len(lines) and lines[index].strip() != "Code:":
            if METHOD.match(lines[index]):
                break
            index += 1
        if index >= len(lines) or lines[index].strip() != "Code:":
            continue
        index += 1
        body: list[tuple[int, str, str]] = []
        while index < len(lines):
            found = INSTRUCTION.match(lines[index])
            if found:
                body.append((int(found.group(1)), found.group(2), found.group(3)))
                index += 1
                continue
            if lines[index].startswith("  ") and not lines[index].startswith("   "):
                break
            index += 1
        methods[name] = body
    return methods


def literal(operand: str) -> object:
    if "//" not in operand:
        return None
    comment = operand.split("//", 1)[1].strip()
    if comment.startswith("float "):
        return float(comment.split()[1].removesuffix("f"))
    if comment.startswith("String "):
        return comment.split(" ", 1)[1]
    if comment.startswith("int "):
        return int(comment.split()[1])
    return None


def biome_name(operand: str) -> str | None:
    marker = "Biomes."
    if marker not in operand:
        return None
    name = operand.split(marker, 1)[1].split(":", 1)[0]
    return name.lower()


def jump_target(operand: str) -> int:
    return int(operand.split()[-1])


class Builder:
    def __init__(self, methods: dict[str, list[tuple[int, str, str]]]) -> None:
        self.methods = methods
        self.fields: dict[str, object] = {}
        self.emitted: list[str] = []
        self.steps = 0
        self.calling: list[str] = []

    def run(self, name: str, locals_: list[object]) -> object:
        self.calling.append(name)
        try:
            return self._run(name, locals_)
        finally:
            self.calling.pop()

    def _run(self, name: str, locals_: list[object]) -> object:
        code = self.methods[name]
        by_offset = {offset: index for index, (offset, _, _) in enumerate(code)}
        stack: list[object] = []
        program = 0
        returned: object = None
        while program < len(code):
            self.steps += 1
            if self.steps > 2_000_000:
                raise RuntimeError(f"too many steps in {name}")
            offset, op, operand = code[program]
            program += 1
            if op == "return":
                return None
            if op == "areturn":
                return stack.pop()
            if op in {"aload_0", "aload_1", "aload_2", "aload_3"}:
                stack.append(locals_[int(op[-1])])
                continue
            if op in {"iload_1", "iload_2", "iload_3"}:
                stack.append(locals_[int(op[-1])])
                continue
            if op in {"astore_2", "astore_3", "istore_2", "istore_3"}:
                self._store(locals_, int(op[-1]), stack.pop())
                continue
            if op in {"aload", "iload", "fload"}:
                stack.append(locals_[int(operand)])
                continue
            if op in {"astore", "istore", "fstore"}:
                self._store(locals_, int(operand), stack.pop())
                continue
            if op.startswith("iconst_"):
                stack.append(int(op[-1]))
                continue
            if op == "aconst_null":
                stack.append(None)
                continue
            if op in {"fconst_0", "fconst_1", "fconst_2"}:
                stack.append(float(op[-1]))
                continue
            if op == "lconst_0":
                stack.append(0)
                continue
            if op == "bipush":
                stack.append(int(operand))
                continue
            if op in {"ldc", "ldc_w"}:
                stack.append(literal(operand))
                continue
            if op == "dup":
                stack.append(stack[-1])
                continue
            if op == "anewarray":
                stack.append([None] * int(stack.pop()))
                continue
            if op == "aastore":
                value = stack.pop()
                index = stack.pop()
                stack.pop()[index] = value
                continue
            if op == "aaload":
                index = stack.pop()
                stack.append(stack.pop()[index])
                continue
            if op == "arraylength":
                stack.append(len(stack.pop()))
                continue
            if op == "iinc":
                slot, delta = (int(part) for part in operand.split(","))
                locals_[slot] = int(locals_[slot]) + delta
                continue
            if op == "checkcast":
                continue
            if op == "getstatic":
                found = biome_name(operand)
                stack.append(found if found is not None else 0)
                continue
            if op == "getfield":
                stack.pop()
                field = operand.split("Field ", 1)[1].split(":", 1)[0].strip()
                stack.append(self.fields[field])
                continue
            if op == "putfield":
                value = stack.pop()
                stack.pop()
                field = operand.split("Field ", 1)[1].split(":", 1)[0].strip()
                self.fields[field] = value
                continue
            if op == "lcmp":
                right = stack.pop()
                left = stack.pop()
                stack.append((left > right) - (left < right))
                continue
            if op in {
                "goto",
                "ifeq",
                "ifne",
                "iflt",
                "ifge",
                "ifnull",
                "ifnonnull",
                "if_icmpeq",
                "if_icmpne",
                "if_icmplt",
                "if_icmpge",
                "if_icmpgt",
                "if_icmple",
                "if_acmpne",
            }:
                program = self._branch(op, stack, by_offset[jump_target(operand)], program)
                continue
            if op == "invokespecial":
                stack.pop()
                continue
            if op == "invokestatic":
                self._static(operand, stack)
                continue
            if op == "invokevirtual":
                returned = self._virtual(operand, stack, locals_)
                if returned is _RETURN:
                    return stack_result
                continue
            if op == "invokeinterface":
                self._interface(operand, stack)
                continue
            raise RuntimeError(f"unhandled {op} in {name} at {offset}: {operand}")
        return returned

    def _store(self, locals_: list[object], slot: int, value: object) -> None:
        while len(locals_) <= slot:
            locals_.append(None)
        locals_[slot] = value

    def _branch(self, op: str, stack: list[object], target: int, program: int) -> int:
        if op == "goto":
            return target
        value = stack.pop()
        if op == "ifeq":
            take = value == 0
        elif op == "ifne":
            take = value != 0
        elif op == "iflt":
            take = value < 0
        elif op == "ifge":
            take = value >= 0
        elif op == "ifnull":
            take = value is None
        elif op == "ifnonnull":
            take = value is not None
        else:
            left = stack.pop()
            if op == "if_icmpeq":
                take = left == value
            elif op == "if_icmpne":
                take = left != value
            elif op == "if_icmplt":
                take = left < value
            elif op == "if_icmpge":
                take = left >= value
            elif op == "if_icmpgt":
                take = left > value
            elif op == "if_icmple":
                take = left <= value
            else:
                take = left is not value
        return target if take else program

    def _static(self, operand: str, stack: list[object]) -> None:
        descriptor = operand.split(":", 1)[1]
        count = arg_count(descriptor)
        args = [stack.pop() for _ in range(count)][::-1]
        if "Parameter.span:(FF)" in operand or "Parameter.span:(FF)" in operand.replace(" ", ""):
            stack.append(Param(quantize(args[0]), quantize(args[1])))
            return
        if "Parameter.span:(L" in operand:
            stack.append(Param(args[0].min(), args[1].max()))
            return
        if "Parameter.point:(F)" in operand:
            point = quantize(args[0])
            stack.append(Param(point, point))
            return
        if "Pair.of:" in operand:
            stack.append((args[0], args[1]))
            return
        if "Climate.parameters:" in operand:
            stack.append(("point", args))
            return
        raise RuntimeError(f"unhandled static {operand}")

    def _virtual(self, operand: str, stack: list[object], caller: list[object]) -> object:
        descriptor = operand.split(":", 1)[1]
        count = arg_count(descriptor)
        args = [stack.pop() for _ in range(count)][::-1]
        target = stack.pop()
        method = operand.split("// Method ", 1)[-1].split(":", 1)[0].split(".")[-1]
        if method == "max" and isinstance(target, Param):
            stack.append(target.max())
            return None
        if method == "min" and isinstance(target, Param):
            stack.append(target.min())
            return None
        if isinstance(target, Builder) and method in self.methods:
            result = self.run(method, [target, *args])
            if not descriptor.endswith(")V"):
                stack.append(result)
            return None
        raise RuntimeError(
            f"unhandled virtual {method} known={method in self.methods} "
            f"target={type(target).__name__} via {'/'.join(self.calling)} "
            f"stack={[type(item).__name__ for item in stack[-6:]]}"
        )

    def _interface(self, operand: str, stack: list[object]) -> None:
        if "Consumer.accept:" in operand:
            pair = stack.pop()
            stack.pop()
            biome = pair[1]
            if not isinstance(biome, str):
                raise RuntimeError(f"accepted a non-biome {biome!r}")
            self.emitted.append(biome)
            return
        raise RuntimeError(f"unhandled interface {operand}")


_RETURN = object()
stack_result = None


def distinct(names: list[str]) -> list[str]:
    seen: set[str] = set()
    order: list[str] = []
    for name in names:
        if name in seen:
            continue
        seen.add(name)
        order.append(name)
    return order


def biome_features(archive: zipfile.ZipFile, name: str) -> list[list[str]]:
    payload = json.loads(archive.read(f"data/minecraft/worldgen/biome/{name}.json"))
    steps: list[list[str]] = []
    for step in payload["features"]:
        row: list[str] = []
        for entry in step:
            if not isinstance(entry, str) or entry.startswith("#"):
                raise RuntimeError(f"{name} has a feature that is not a placed-feature id")
            row.append(entry)
        steps.append(row)
    return steps


def sorted_steps(biomes: list[list[list[str]]]) -> dict[int, list[str]] | str:
    feature_index: dict[str, int] = {}
    nodes: dict[tuple[int, int], str] = {}
    edges: dict[tuple[int, int], set[tuple[int, int]]] = {}
    for biome in biomes:
        flat: list[tuple[int, int]] = []
        for step, features in enumerate(biome):
            for feature in features:
                if feature not in feature_index:
                    feature_index[feature] = len(feature_index)
                key = (step, feature_index[feature])
                nodes[key] = feature
                flat.append(key)
        for position, key in enumerate(flat):
            edges.setdefault(key, set())
            if position + 1 < len(flat):
                edges[key].add(flat[position + 1])
    discovered: set[tuple[int, int]] = set()
    finish: list[tuple[int, int]] = []

    def search(node: tuple[int, int], active: set[tuple[int, int]]) -> bool:
        if node in discovered:
            return False
        if node in active:
            return True
        active.add(node)
        for child in sorted(edges.get(node, ())):
            if search(child, active):
                return True
        active.remove(node)
        discovered.add(node)
        finish.append(node)
        return False

    for node in sorted(edges):
        if node in discovered:
            continue
        if search(node, set()):
            return "cycle"
    finish.reverse()
    by_step: dict[int, list[str]] = {}
    for key in finish:
        by_step.setdefault(key[0], []).append(nodes[key])
    return by_step


def read_seed(path: Path) -> int:
    for line in path.read_text(encoding="utf-8").splitlines():
        if line.startswith("| Seed |"):
            digits = "".join(char for char in line if char.isdigit())
            return int(digits)
    raise RuntimeError(f"no seed in {path.name}")


def log_columns(chunk: dict) -> set[tuple[int, int]]:
    origin_x = int(chunk["xPos"]) * 16
    origin_z = int(chunk["zPos"]) * 16
    found: set[tuple[int, int]] = set()
    sections = chunk.get("sections")
    if not isinstance(sections, list):
        return found
    for section in sections:
        if not isinstance(section, dict):
            continue
        states = section.get("block_states")
        if not isinstance(states, dict):
            continue
        palette = states.get("palette") or []
        if not any(str(entry).endswith("_log") or "log" in str(entry) for entry in palette):
            continue
        for y in range(16):
            for z in range(16):
                for x in range(16):
                    if block_at(section, x, y, z).endswith("_log"):
                        found.add((origin_x + x, origin_z + z))
    return found


def draw_once(steps: dict[int, list[str]]) -> None:
    disk_index = steps[6].index("minecraft:disk_sand")
    tree_index = steps[9].index("minecraft:trees_birch_and_oak_leaf_litter")
    beach_seed = read_seed(ROOT / "tests/evidence/worldgen-data/2026-12-07-disk-sand-draw.md")
    forest_seed = read_seed(ROOT / "tests/evidence/GEN-04/2026-12-07-predicted-forest-declaration.md")
    attempts = disk_sand_positions(beach_seed, 625, 627, disk_index)
    repeat = disk_sand_positions(beach_seed, 625, 627, disk_index)
    if attempts != repeat:
        raise RuntimeError("disk draw was not deterministic")
    target_x, target_z = 10008, 10040
    distances = []
    for x, z in attempts:
        squared = (x - target_x) ** 2 + (z - target_z) ** 2
        distances.append(squared)
        print(f"disk x={x} z={z} squared={squared}")
    print(f"disk index={disk_index} inside={sum(item <= 36 for item in distances)}")
    trees = forest_tree_positions(forest_seed, 8, -16, tree_index)
    if trees != forest_tree_positions(forest_seed, 8, -16, tree_index):
        raise RuntimeError("tree draw was not deterministic")
    region = (
        ROOT
        / "tests/fixtures/reference-worlds/disposable/java-26.3-fresh-d-2026-12-07"
        / "world/dimensions/minecraft/overworld/region/r.0.-1.mca"
    )
    columns: set[tuple[int, int]] = set()
    for chunk in iter_chunks(region):
        if int(chunk.get("xPos", -1)) == 8 and int(chunk.get("zPos", -1)) == -16:
            columns = log_columns(chunk)
            break
    if not columns:
        raise RuntimeError("forest chunk has no log columns")
    nearest = min(
        max(abs(x - column_x), abs(z - column_z))
        for x, z in trees
        for column_x, column_z in columns
    )
    hits = sum((x, z) in columns for x, z in trees)
    print(f"trees index={tree_index} count={len(trees)} logs={len(columns)} hits={hits} nearest={nearest}")


def main() -> int:
    text = subprocess.check_output(
        [
            str(JAVAP),
            "-c",
            "-p",
            "-classpath",
            str(JAR),
            "net.minecraft.world.level.biome.OverworldBiomeBuilder",
        ],
        text=True,
        encoding="utf-8",
        errors="replace",
    )
    builder = Builder(parse_methods(text))
    builder.run("OverworldBiomeBuilder", [builder])
    builder.run("addBiomes", [builder, "consumer"])
    order = distinct(builder.emitted)
    expected = [
        "mushroom_fields",
        "deep_frozen_ocean",
        "frozen_ocean",
        "deep_cold_ocean",
        "cold_ocean",
        "deep_ocean",
        "ocean",
        "deep_lukewarm_ocean",
        "lukewarm_ocean",
        "warm_ocean",
    ]
    if order[:10] != expected:
        raise SystemExit(f"ocean prefix mismatch: {order[:10]}")
    if order[10:13] != ["stony_shore", "swamp", "mangrove_swamp"]:
        raise SystemExit(f"inland prefix mismatch: {order[10:13]}")
    with zipfile.ZipFile(JAR) as archive:
        features = [biome_features(archive, name) for name in order]
    steps = sorted_steps(features)
    if steps == "cycle":
        print(f"biomes={len(order)} result=cycle")
        return 0
    print(f"biomes={len(order)} emitted={len(builder.emitted)}")
    for target in TARGETS:
        found = [
            (step, position)
            for step, features in steps.items()
            for position, feature in enumerate(features)
            if feature == target
        ]
        print(f"{target} positions={found}")
    draw_once(steps)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
