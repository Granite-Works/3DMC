# Official snow and ice checks

| Field | Value |
|---|---|
| Date | 2026-12-07 |
| Test | GEN-06 diagnostic. The row stays not started. |
| Result | The temperature comparison is below 0.15. Extra light and block checks were not added to the prototype. |

`getPrecipitationAt` returns none when the biome has no precipitation. Otherwise it returns snow when `coldEnoughToSnow` is true and rain when it is not. `coldEnoughToSnow` is the opposite of `warmEnoughToRain`. That method returns true when `getTemperature` is greater than or equal to 0.15. The prototype's colder-than-0.15 check was not changed.

`shouldSnow` requires snow precipitation, a Y inside build height, block light below 10, and a cell that is air or snow where a snow layer can survive. `freeze_top_layer` calls `shouldFreeze` with the neighbor flag false. That check also uses the 0.15 test, build height, block light below 10, and a water liquid block. With the flag false it does not read the four neighboring cells. No chunk was drawn. GEN-04 stays failed.
