# supabase/ — Phase 2

This demo currently runs **fixture-first**: every agent surface is driven by
`createFixtureTransport` from `@ng-agentic/core`, so it deploys as a static
site with zero backend and zero API keys.

Phase 2 replaces the fixture factories in `src/app/agent/transports.ts` with
SSE transports backed by Supabase Edge Functions:

- `extract-document` — vision model: sample document → structured fields
- `assistant-chat` — streaming chat with tool calls (SSE → `AgentEvent`s)
- `summarize-case` — case summary generation

The `AgentTransport` contract means nothing else changes: same components,
same stores, same UI.
