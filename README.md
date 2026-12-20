# Nesoma MCP

A local, read-only Model Context Protocol server that exposes Nesoma Core graph validation and capability matching using the official MCP TypeScript SDK (v1).

## Run

Clone the repositories as siblings:

```sh
git clone https://github.com/buildnesoma/core.git
git clone https://github.com/buildnesoma/mcp.git
cd mcp
npm install
npm test
npm start
```

The server speaks MCP over stdin/stdout. Use the following configuration shape in a compatible MCP host, replacing the path with the absolute path to your clone:

```json
{
  "mcpServers": {
    "nesoma": {
      "command": "node",
      "args": ["/absolute/path/to/mcp/src/index.mjs"]
    }
  }
}
```

## Tools

| Tool | Function |
| --- | --- |
| `validate_work_graph` | Validate the supplied DAG and total abstract resource budget |
| `ready_tasks` | List tasks whose prerequisites are declared complete |
| `route_capabilities` | Match ready tasks to caller-declared agent capabilities |

The integration test connects an MCP client to an in-memory linked server transport and calls all three tools. The stdio entrypoint is included for local host integrations.

No tool invokes a model, external agent, wallet or payment. These tools only inspect caller-provided data; they do not discover third-party capabilities or claim remote availability.

[Core](https://github.com/buildnesoma/core) · [MCP SDK](https://ts.sdk.modelcontextprotocol.io/server) · MIT
