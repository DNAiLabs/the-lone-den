-- THE LONE DEN — database setup
-- Paste this whole file into Supabase → SQL Editor → New query → Run. Safe to run once.

-- ───────────────────────── PROFILES ─────────────────────────
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  username text unique not null check (username ~ '^[a-z0-9_]{3,24}$'),
  display_name text,
  bio text,
  avatar_url text,
  instagram text,
  contact_email text,
  is_admin boolean not null default false,  -- The Lone Den staff; set by hand in Table Editor
  created_at timestamptz not null default now()
);

-- ───────────────────────── LISTINGS ─────────────────────────
create table if not exists public.listings (
  id uuid primary key default gen_random_uuid(),
  seller_id uuid not null references public.profiles(id) on delete cascade,
  title text not null check (char_length(title) between 1 and 120),
  description text,
  brand text,
  category text not null check (category in ('hoodie','tee','pants','jacket','hat','other','accessories','lifestyle')),
  price_cents integer not null check (price_cents >= 0),
  sizes text[] not null default '{}',
  images text[] not null default '{}',
  status text not null default 'active' check (status in ('active','sold','draft')),
  created_at timestamptz not null default now()
);
create index if not exists listings_status_created_idx on public.listings (status, created_at desc);
create index if not exists listings_seller_idx on public.listings (seller_id);

-- ───────────────────── ROW LEVEL SECURITY ─────────────────────
alter table public.profiles enable row level security;
alter table public.listings enable row level security;

drop policy if exists "profiles are public" on public.profiles;
create policy "profiles are public" on public.profiles for select using (true);
drop policy if exists "users insert own profile" on public.profiles;
create policy "users insert own profile" on public.profiles for insert with check (auth.uid() = id);
drop policy if exists "users update own profile" on public.profiles;
create policy "users update own profile" on public.profiles for update using (auth.uid() = id) with check (auth.uid() = id);
-- Users can edit their profile but never their own is_admin flag.
revoke update on public.profiles from anon, authenticated;
grant update (username, display_name, bio, avatar_url, instagram, contact_email) on public.profiles to authenticated;

create or replace function public.is_admin(uid uuid)
returns boolean language sql stable security definer set search_path = public as $$
  select coalesce((select is_admin from public.profiles where id = uid), false);
$$;

drop policy if exists "users delete own profile" on public.profiles;
create policy "users delete own profile" on public.profiles for delete using (auth.uid() = id);

-- Anyone sees active (and sold) listings; sellers also see their own drafts.
drop policy if exists "read listings" on public.listings;
create policy "read listings" on public.listings for select
  using (status in ('active','sold') or auth.uid() = seller_id);
drop policy if exists "sellers insert own listings" on public.listings;
-- Outside sellers post clothing only; accessories / lifestyle goods (Den Goods) are admin-only.
create policy "sellers insert own listings" on public.listings for insert
  with check (auth.uid() = seller_id and (category not in ('accessories','lifestyle') or public.is_admin(auth.uid())));
drop policy if exists "sellers update own listings" on public.listings;
create policy "sellers update own listings" on public.listings for update using (auth.uid() = seller_id)
  with check (auth.uid() = seller_id and (category not in ('accessories','lifestyle') or public.is_admin(auth.uid())));
drop policy if exists "sellers delete own listings" on public.listings;
create policy "sellers delete own listings" on public.listings for delete using (auth.uid() = seller_id);

-- ─────────────── AUTO-CREATE A PROFILE ON SIGN-UP ───────────────
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
declare
  base text;
  candidate text;
  n int := 0;
begin
  base := lower(regexp_replace(coalesce(new.raw_user_meta_data->>'username', split_part(new.email, '@', 1)), '[^a-zA-Z0-9_]', '', 'g'));
  if char_length(base) < 3 then base := base || 'wolf'; end if;
  base := left(base, 20);
  candidate := base;
  while exists (select 1 from public.profiles where username = candidate) loop
    n := n + 1;
    candidate := base || n::text;
  end loop;
  insert into public.profiles (id, username, display_name)
  values (new.id, candidate, coalesce(new.raw_user_meta_data->>'display_name', candidate));
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ───────────────────────── STORAGE ─────────────────────────
-- Public bucket for listing photos (and avatars). Files go in a folder named by the user's id.
insert into storage.buckets (id, name, public)
values ('listing-images', 'listing-images', true)
on conflict (id) do update set public = true;

drop policy if exists "listing images public read" on storage.objects;
create policy "listing images public read" on storage.objects for select
  using (bucket_id = 'listing-images');
drop policy if exists "users upload to own folder" on storage.objects;
create policy "users upload to own folder" on storage.objects for insert to authenticated
  with check (bucket_id = 'listing-images' and (storage.foldername(name))[1] = auth.uid()::text);
drop policy if exists "users update own files" on storage.objects;
create policy "users update own files" on storage.objects for update to authenticated
  using (bucket_id = 'listing-images' and (storage.foldername(name))[1] = auth.uid()::text);
drop policy if exists "users delete own files" on storage.objects;
create policy "users delete own files" on storage.objects for delete to authenticated
  using (bucket_id = 'listing-images' and (storage.foldername(name))[1] = auth.uid()::text);
