-- Kuponger från Svenska Spel + RapidAPI-cache (kör i Supabase SQL Editor eller via CLI)

create table if not exists public.coupon_rounds (
  id uuid primary key default gen_random_uuid(),
  product text not null check (product in ('stryktipset', 'europatipset')),
  draw_number integer not null,
  product_id integer,
  product_name text,
  draw_comment text,
  reg_close_time timestamptz,
  synced_at timestamptz not null default now(),
  unique (product, draw_number)
);

create table if not exists public.coupon_matches (
  id uuid primary key default gen_random_uuid(),
  round_id uuid not null references public.coupon_rounds (id) on delete cascade,
  event_number integer not null,
  svenskaspel_match_id bigint,
  label text not null,
  match_start timestamptz,
  cancelled boolean not null default false,
  rapidapi_fixture_id integer,
  rapidapi_home_team_id integer,
  rapidapi_away_team_id integer,
  rapidapi_league_id integer,
  enrichment jsonb not null default '{}'::jsonb,
  unique (round_id, event_number)
);

create index if not exists coupon_matches_round_idx on public.coupon_matches (round_id);

-- Råpayload från RapidAPI per entitet (fixture, lag, odds …) för deduplicering och vidare läsning
create table if not exists public.api_entity_cache (
  id uuid primary key default gen_random_uuid(),
  entity_kind text not null,
  external_key text not null,
  payload jsonb not null,
  fetched_at timestamptz not null default now(),
  unique (entity_kind, external_key)
);

create index if not exists api_entity_cache_kind_key_idx on public.api_entity_cache (entity_kind, external_key);

alter table public.coupon_rounds enable row level security;
alter table public.coupon_matches enable row level security;
alter table public.api_entity_cache enable row level security;

create policy "coupon_rounds_select_public"
  on public.coupon_rounds for select
  using (true);

create policy "coupon_matches_select_public"
  on public.coupon_matches for select
  using (true);

-- Cache läses bara från server (service role); inga policies för anon
