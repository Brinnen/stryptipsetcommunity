# Claude / agent conventions

This repo powers `stryktips-community` — a Next.js 16 + Supabase app on Vercel.
These are the operating rules for AI agents (Claude, Cursor, Copilot).

## Stack invariants

- **Framework**: Next.js 16 (App Router, Turbopack). Next 16 has breaking
  changes vs. earlier trainings — read `node_modules/next/dist/docs/` before
  guessing.
- **Runtime**: React 19.2, TypeScript strict, Tailwind 4.
- **Data**: Supabase (`@supabase/ssr` for SSR auth, `@supabase/supabase-js` for
  service-role writes). RLS is enabled on every user-facing table.
- **Fotbollsdata**: API-Football (`v3.football.api-sports.io`) via RapidAPI.
  Do NOT confuse with Creativesdev "Free API Live Football Data".
- **Svenska Spel**: scraped from the public product pages by extracting
  `_svs.tipsen.data.preloadedState`. One marker, one fallback strategy: cache.

## Directory conventions

- `src/app/...` — App Router routes. Route handlers use
  `context: { params: Promise<{ ... }> }`.
- `src/lib/<domain>/` — pure helpers, no React. Prefer small files with
  co-located types in `types.ts`.
- `src/lib/<domain>/__tests__/*.test.ts` — unit tests under the helper they
  cover. Run with `npm test`.
- `src/components/` — shared UI. Client components must be marked `"use client"`.
- `supabase/migrations/NNN_*.sql` — sequentially numbered, idempotent when
  possible (`create table if not exists`, `create policy ... if not exists`
  after PostgreSQL 15 — use DO blocks when needed).

## Writing code

- **Never inline the anon or service-role client in a component.** Always go
  through `src/lib/supabase/{client,server,middleware,service,anon-server}.ts`.
- **Server-only secrets** (`SUPABASE_SERVICE_ROLE_KEY`, `RAPIDAPI_KEY`,
  `CRON_SECRET`, `COUPON_SYNC_SECRET`) must never be imported from client code
  or placed behind `NEXT_PUBLIC_`.
- **Effects**: do not call `setState` synchronously in `useEffect` bodies
  (React 19 / Next 16 lint rule `react-hooks/set-state-in-effect`). Do it in
  callbacks (event handlers, promise `.then`/`.catch`, subscriptions).
- **Route handlers** should return typed JSON and use `NextResponse.json`.
  Protect cron/sync endpoints with a Bearer secret.
- **Cost control for RapidAPI**: the project runs on the Free plan
  (~100 req/day). Cache aggressively in `api_entity_cache` and skip re-fetches
  unless `fixture_id` or `kickoff` changed. Never add a new per-match call
  without updating the budget table.

## Build / test / lint

```
npm install
npm run lint        # eslint (flat config), must be clean
npm run typecheck   # tsc --noEmit
npm test            # vitest run
npm run build       # next build (needs NEXT_PUBLIC_SUPABASE_* env)
npm run dev         # next dev
```

CI runs all four on PR via `.github/workflows/ci.yml`.

## Shipping changes

- One chunk per PR (see README / project roadmap).
- Every PR must leave `main`/default branch green on lint + typecheck + test +
  build.
- Database changes ship as new `supabase/migrations/*.sql` files — never edit
  a migration that's been deployed.
- When adding tables, add RLS policies in the same migration.

## Environments

Secrets live in:

- **Vercel project → Environment Variables** for runtime (Preview + Production).
- **GitHub → Actions secrets (Production environment)** for the coupon-sync
  workflow.
- `.env.example` is the source of truth for which vars exist.

Do not commit real values. Add new vars to `.env.example` and note their
purpose in a comment.
