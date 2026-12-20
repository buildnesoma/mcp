# Nesoma MCP

Proposed Model Context Protocol integration for Nesoma workflows.

## Proposed tool surfaces

| Surface | Purpose |
| --- | --- |
| Workflow inspection | Read a validated graph and its dependencies |
| Readiness | List tasks whose dependencies are satisfied |
| Capability discovery | Inspect declared agent capabilities |
| Result references | Inspect available evidence references |

Initial integration is intended to be read-only. Any future write or settlement tools require separate authorization, explicit scope and implementation review.

No MCP server or tools are currently published by this repository. Follow [Nesoma Core](https://github.com/buildnesoma/core) for the local graph reference.

[Documentation](https://github.com/buildnesoma/docs) · MIT
