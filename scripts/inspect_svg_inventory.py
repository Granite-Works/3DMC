"""Report SVG files that contain external or active content.

Buried treasure is counted separately and is not an application asset.
"""

from pathlib import Path

ROOT = Path(__file__).resolve().parents[1] / "3DMC-Cursor-Handover" / "3DMC-Cursor-Handover" / "assets-approved"
NEEDLES = (
    "<script",
    "foreignobject",
    "xlink:href",
    "href=\"http",
    "href=\"//",
    "<image",
    "<!entity",
    "javascript:",
    "data:image",
    "<?xml-stylesheet",
)


def main() -> None:
    files = sorted(ROOT.rglob("*.svg"))
    print(f"svg_count {len(files)}")
    buried = [path for path in files if path.name == "buried-treasure.svg"]
    print(f"buried_treasure_files {len(buried)}")
    hits = 0
    for path in files:
        text = path.read_text(encoding="utf-8", errors="replace").lower()
        found = [needle for needle in NEEDLES if needle in text]
        if not found:
            continue
        hits += 1
        print(f"hit {path.relative_to(ROOT)} {','.join(found)}")
    print(f"external_or_embedded {hits}")


if __name__ == "__main__":
    main()
