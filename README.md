# KYC Vetted

**AI-assisted KYC onboarding — the first real consumer of
[`@ng-agentic/core`](https://www.npmjs.com/package/@ng-agentic/core).**

Upload a document and watch the form complete itself: a vision "model" extracts
the fields, every AI-filled value is labelled with its confidence, a contextual
assistant answers questions along the way, and a compliance officer closes the
case through a human-in-the-loop approval gate.

![KYC Vetted demo — identity, document extraction, AI-filled fields with provenance, and a human approval gate in the compliance console](https://raw.githubusercontent.com/aaronchacon/kyc-vetted/main/.github/media/demo.gif)

**Live demo:** [aaronchacon.github.io/kyc-vetted](https://aaronchacon.github.io/kyc-vetted/)

> **Why "KYC Vetted"?** To *vet* someone is to check them thoroughly before
> trusting them — which is exactly what a KYC process does. The name states the
> product's promise: every case leaves this app **vetted**, by AI doing the
> heavy lifting and a human making the final call.

## What it demonstrates

| Surface | Components |
| --- | --- |
| Onboarding wizard (light) | `agt-plan` (extraction trace), `agt-suggestion` (auto-fill with accept/edit + provenance), `agt-sidebar` + `agt-chat` (assistant), `agt-summary` (case review) |
| Compliance console (dark) | dense case table, `agt-summary`, `agt-chat` + `agt-tool-call` (visible sanctions screening), **`agt-approval`** — the run genuinely pauses until a human decides |

Provenance is tracked per field (`empty → ai → human`): accepting an AI
suggestion marks it AI-filled; editing it afterwards flips it to
"edited by you". The reviewer sees exactly who produced every value.

## Fixture-first architecture

The demo runs **entirely on fixtures** — no backend, no API keys, deployable as
a static site:

- `src/app/agent/transports.ts` — one `InjectionToken<AgentTransport>` per
  agent surface (assistant, extraction, case chat, approval, summary).
- `src/app/agent/fixtures/` — scripted `AgentEvent` sequences replayed by
  `createFixtureTransport`, including a run that pauses on `approval_request`.
- `src/app/agent/routed-fixture.ts` — picks a script by message content, so
  one chat answers several canned questions.

**Phase 2** (see `supabase/README.md`) swaps those factories for SSE transports
backed by Supabase Edge Functions + a real LLM. The `AgentTransport` contract
means nothing else changes.

## Run it

```bash
npm install
npm start        # http://localhost:4200
```

Built with Angular 21 (standalone, signals, zoneless) and
[`@ng-agentic/core` + `@ng-agentic/themes`](https://github.com/aaronchacon/agentic)
installed from npm. Sample documents are synthetic — no real personal data
anywhere.
