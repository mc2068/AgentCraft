# Agentcraft

**An unofficial guide to Claude Code**, for developers and non-developers.

Agentcraft is an independent learning site. It is not affiliated with, endorsed by, or sponsored by Anthropic. "Claude" and "Claude Code" are trademarks of Anthropic.

## How this is being built

Agentcraft is planned and built with Claude Code, in the open:

- **The plan**: [the map](https://github.com/mc2068/AgentCraft/issues/1) and its tickets in Issues.
- **The decisions**: [`docs/adr/`](docs/adr/) records each hard-to-reverse choice and its trade-off.
- **The spec**: [`docs/spec/`](docs/spec/) covers the content model, architecture, recording and how this repo proves the work.
- **The research and prototypes**: [`docs/research/`](docs/research/) and [`prototypes/`](prototypes/).

## Run it locally

Needs Node 22 or later.

```sh
npm install
npm run dev          # http://localhost:3000
```

| Check                 | Command                                       |
| --------------------- | --------------------------------------------- |
| Type check            | `npm run typecheck`                           |
| Lint and format check | `npm run lint` and `npm run format:check`     |
| Unit tests (Vitest)   | `npm test`                                    |
| End-to-end tests      | `npm run build && npm run test:e2e`           |

GitHub Actions runs all of these on every pull request. Once the repo is connected to Vercel, each pull request gets a preview and `main` deploys to [agentcraft.vercel.app](https://agentcraft.vercel.app).

## Status

Building. The app skeleton and a placeholder page are in place; Lessons, the case study and the rest of v1 land ticket by ticket.
