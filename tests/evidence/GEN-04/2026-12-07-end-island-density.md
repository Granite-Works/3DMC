# End island density

| Field | Value |
|---|---|
| Date | 2026-12-07 |
| Test | GEN-04 diagnostic. The row stays failed. |
| Result | The sample was not run. The trunk height was not changed. |

An End island density does not read Y. It divides X and Z by 8 toward zero, then divides those results by 2 toward zero and keeps their remainders. It scans offsets from -12 through 12 on both axes. A candidate is ignored when the squared sum of its cell coordinates is at most 4096. A simplex sample that is not strictly below -0.9, except a NaN, is ignored. A kept candidate adds 9 to the truncating remainder of 3439 times the absolute cell X plus 147 times the absolute cell Z, divided by 13. Its height is 100 minus that value times the distance from the local remainder to twice the offset. A height below -100, including a NaN, becomes -100, and any other height becomes the lower of itself and 80. The greatest height is kept, starting from -100. The density is that height minus 8, divided by 128. GEN-06 stays not started.
