# Hex Digital API examples

Examples and agent configuration for booking a discovery call with [Hex Digital](https://www.hexdigital.com), a UK digital agency that designs and builds websites and digital platforms.

A discovery call is a 30-minute video call with one of Hex's Managing Partners about a project. An AI agent acting for a person can book one over Hex's MCP server or its REST API. Neither needs a key.

| What | Where |
| --- | --- |
| Developer guide and quickstart | https://www.hexdigital.com/developers |
| REST API (OpenAPI 3.1) | https://www.hexdigital.com/openapi.json |
| Sandbox | https://www.hexdigital.com/api/v1/sandbox |
| MCP server (Streamable HTTP) | https://www.hexdigital.com/mcp |
| Agent Skill | https://www.hexdigital.com/.well-known/agent-skills/index.json |

The OpenAPI description is the reference for every field, limit and error. This repository only shows how to call the API; if the two ever disagree, the description is right.

## Try it in the sandbox

The sandbox takes the same requests and gives the same answers as the live API, with made-up times. It holds, emails and books nothing, so these examples are safe to run as they are.

```bash
./examples/curl/book-in-sandbox.sh
```

```bash
node examples/typescript/book-in-sandbox.ts   # Node 22.18 or later
```

```bash
python3 examples/python/book_in_sandbox.py    # Python 3.9 or later, no packages
```

Each one lists the times, picks the first, requests it with `confirms@example.com` (which the sandbox reports as confirmed), then checks the call's status.

To see how a refusal looks, book with `{code}@example.com`, such as `not-a-client@example.com`. The OpenAPI description lists every code.

## Add the MCP server to your tools

This repository carries the server's configuration for the tools that read it from a project:

- Claude Code: `.mcp.json`
- Cursor: `.cursor/mcp.json`
- VS Code: `.vscode/mcp.json`

Open the repository in one of them and the server's tools are offered: `get_discovery_call_times`, `request_discovery_call` and `get_discovery_call`. To add the server to another assistant, use the address https://www.hexdigital.com/mcp.

## Booking for real

The live API is `https://www.hexdigital.com/api/v1`. A request to book there emails the person a link to confirm the time, so:

- Book only for a person who has asked you to, with their real details.
- Discovery calls are for organisations with a project they want Hex's help with. Suppliers, recruiters, job seekers and other agencies should email hello@hexdigital.com instead.

## For coding agents

[AGENTS.md](AGENTS.md) has the rules for an AI coding agent working in this repository.

## Licence

The examples are MIT licensed: see [LICENSE](LICENSE).
