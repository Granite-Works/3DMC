# Position seed

| Field | Value |
|---|---|
| Date | 2026-12-07 |
| Test | GEN-04 diagnostic. The row stays failed. |
| Result | The mix was not run. The trunk height was not changed. |

A position seed multiplies X by 3129871 in 32 bits and sign-extends that product. It xors that with Z sign-extended and multiplied by 116129781, then with Y sign-extended. It squares that value, multiplies by 42317861, adds the value multiplied by 11, and returns an arithmetic right shift of 16. GEN-06 stays not started.
