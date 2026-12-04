create table if not exists public.site_reviews (
  id uuid primary key default gen_random_uuid(),
  display_name text not null check (char_length(display_name) between 1 and 80),
  rating smallint not null check (rating between 1 and 5),
  comment text not null check (char_length(btrim(comment)) between 1 and 1500),
  created_at timestamptz not null default now()
);

alter table public.site_reviews enable row level security;
grant select, insert on public.site_reviews to anon, authenticated;
revoke delete on public.site_reviews from anon, authenticated;

drop policy if exists "Anyone can read site reviews" on public.site_reviews;
create policy "Anyone can read site reviews"
  on public.site_reviews for select
  to anon, authenticated
  using (true);

drop policy if exists "Anyone can post site reviews" on public.site_reviews;
create policy "Anyone can post site reviews"
  on public.site_reviews for insert
  to anon, authenticated
  with check (true);

drop policy if exists "Moderators can delete site reviews" on public.site_reviews;
drop function if exists public.is_review_moderator();
drop table if exists public.review_moderators;
