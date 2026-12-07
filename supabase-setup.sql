-- Run this in Supabase Dashboard -> SQL Editor -> New query -> Run

-- 1. Email subscribers ("Get donation impact updates")
create table if not exists public.subscribers (
  id uuid primary key default gen_random_uuid(),
  email text not null unique,
  created_at timestamptz not null default now()
);

alter table public.subscribers enable row level security;

drop policy if exists "Allow public subscriber inserts" on public.subscribers;
create policy "Allow public subscriber inserts"
  on public.subscribers
  for insert
  to anon, authenticated
  with check (char_length(trim(email)) > 3);

grant usage on schema public to anon, authenticated;
grant insert on table public.subscribers to anon, authenticated;

-- 2. Donation records (from story.html)
create table if not exists public.donations (
  id uuid primary key default gen_random_uuid(),
  story_id text not null,
  story_name text not null,
  amount numeric(10, 2) not null check (amount > 0),
  currency text not null default '$',
  donor_name text,
  message text,
  status text not null default 'pledged',
  created_at timestamptz not null default now()
);

alter table public.donations enable row level security;

drop policy if exists "Allow public donation inserts" on public.donations;
create policy "Allow public donation inserts"
  on public.donations
  for insert
  to anon, authenticated
  with check (amount > 0);

grant insert on table public.donations to anon, authenticated;
