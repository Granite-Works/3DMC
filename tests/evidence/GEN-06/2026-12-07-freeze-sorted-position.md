# Sorted position of freeze_top_layer

| Field | Value |
|---|---|
| Date | 2026-12-07 |
| Test | GEN-06 diagnostic. The row stays not started. |
| Order | The same 56-biome 26.3 preset stream. |
| Result | freeze_top_layer is step 10 position 0. It was not drawn. |

The snowy plains file lists this feature in step 10. The sorted position in the shared feature order is also 0. `disk_sand` remains step 6 position 30 in the same run. No chunk was generated.

`SnowAndFreezeFeature.place` walks all 16 by 16 columns from the chunk origin. It reads the motion-blocking height, calls `shouldFreeze` on the block below that height, and calls `shouldSnow` on the height cell. The method does not call `nextInt` or `nextFloat`. `shouldFreeze` returns false when `warmEnoughToRain` is true. The prototype temperature check was not changed. GEN-04 stays failed.
