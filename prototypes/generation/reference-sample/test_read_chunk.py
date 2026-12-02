import unittest

from read_chunk import palette_name


class PaletteNameTests(unittest.TestCase):
    def test_block_state_id_is_the_name(self):
        self.assertEqual(
            palette_name({"id": "minecraft:oak_leaves", "properties": {"distance": "1"}}),
            "minecraft:oak_leaves",
        )

    def test_name_key_still_wins(self):
        self.assertEqual(palette_name({"Name": "minecraft:grass_block"}), "minecraft:grass_block")


if __name__ == "__main__":
    unittest.main(verbosity=2)
