-- Run once in Supabase: SQL Editor -> New query -> paste -> Run
create table public.reviews (
  id bigint generated always as identity primary key,
  app_id text not null check (char_length(app_id) between 1 and 80),
  author text not null check (char_length(author) between 1 and 40),
  rating smallint not null check (rating between 1 and 5),
  body text not null check (char_length(body) between 3 and 1000),
  lang text check (char_length(lang) <= 5),
  approved boolean not null default false,
  created_at timestamptz not null default now()
);
alter table public.reviews enable row level security;

-- visitors: read approved reviews, submit new ones (always pending)
create policy "read approved" on public.reviews for select to anon using (approved);
create policy "submit pending" on public.reviews for insert to anon with check (approved = false);
-- admin (logged-in user): everything
create policy "admin all" on public.reviews for all to authenticated using (true) with check (true);

grant select, insert on public.reviews to anon;
grant select, insert, update, delete on public.reviews to authenticated;

-- public averages per app
create view public.review_stats as
  select app_id, count(*)::int as n, round(avg(rating)::numeric, 1)::float as avg
  from public.reviews where approved group by app_id;
grant select on public.review_stats to anon, authenticated;
