# 3DMC

Local repository for coordinated core and frontend work. There is no Git remote.

The product specification remains [docs/3DMC_Phase_3_Specification/3DMC-specification/README.md](docs/3DMC_Phase_3_Specification/3DMC-specification/README.md). Coordination authority, ownership, and the integration contract are in [docs/coordination/README.md](docs/coordination/README.md).

| Checkout | Branch | Role |
|---|---|---|
| `F:\3DMCWorld` | `main` | Integration |
| `F:\3DMCWorld-core` | `core` | Thread A |
| `F:\3DMCWorld-frontend` | `frontend` | Thread B |

`core` and `frontend` do not merge into each other. The current phase is the coordination baseline. The proposed first tasks are not authorized to execute.
