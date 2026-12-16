# AGENTS.md

Instructions for AI coding agents (Claude Code, Cursor, Codex and others) working in this repository or writing code against Hex Digital's API.

## What this repository is

Examples of booking a discovery call with Hex Digital through its REST API, and configuration that adds its MCP server to coding tools. The API and the server are run by Hex; nothing here is deployed.

## Where the truth is

- **Fields, limits, errors and paging:** the OpenAPI description at https://www.hexdigital.com/openapi.json. Read it rather than copying values from these examples. The `exploring`, `timing` and `budget` options in particular can change.
- **How and when to book:** the Agent Skill at https://www.hexdigital.com/.well-known/agent-skills/book-a-hex-discovery-call/SKILL.md.
- **The developer guide:** https://www.hexdigital.com/developers (as Markdown: https://www.hexdigital.com/developers.md).

## Rules

1. **Use the sandbox for anything automated.** Tests, examples and scripts call `https://www.hexdigital.com/api/v1/sandbox`, never `https://www.hexdigital.com/api/v1`. A request to book on the live API emails a real person.
2. **Use the sandbox's own addresses.** Book there with `confirms@example.com`, `lapses@example.com` or `{code}@example.com`. Never put a real person's details in this repository.
3. **Never book on the live API for someone who has not asked you to,** and only for an organisation with a project. Suppliers, recruiters, job seekers and other agencies should email hello@hexdigital.com.
4. **Send `start` exactly as the API gave it.** Do not build or reformat times.
5. **Send an `Idempotency-Key`** (a new UUID per booking) with every `POST /discovery-calls`, so a retry cannot book twice.
6. **Follow `nextCursor`** to read past the first page of times. It is null on the last page.
7. **Read errors as RFC 9457 problem details.** Match on `code`, pass `detail` on to the person, and honour `Retry-After` on a 429 or 503.
8. **No keys or secrets.** The API takes none; never add one.
9. **Keep the examples dependency-free:** `fetch` in Node 22.18 or later, the standard library in Python, `curl` and `jq` in the shell.

## Checking a change

Run the example you changed against the sandbox, and check that it still lists times, books with `confirms@example.com`, and reads the call back as `confirmed`.
