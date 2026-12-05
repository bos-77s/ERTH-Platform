-- ERTH Platform initial schema
-- Review in a non-production Supabase project before applying.
create extension if not exists pgcrypto;

create table if not exists public.join_applications (
  id uuid primary key default gen_random_uuid(),
  full_name text not null check (char_length(full_name) between 2 and 100),
  email text not null check (char_length(email) <= 254),
  phone text not null check (char_length(phone) <= 30),
  city text not null check (char_length(city) <= 80),
  track text not null check (track in ('الأكاديمي','المجتمعي','كلاهما')),
  motivation text not null check (char_length(motivation) between 20 and 1500),
  status text not null default 'pending' check (status in ('pending','reviewing','accepted','rejected')),
  created_at timestamptz not null default now()
);

create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  subject text not null,
  message text not null,
  status text not null default 'new' check (status in ('new','read','replied','archived')),
  created_at timestamptz not null default now()
);

create table if not exists public.initiatives (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null unique,
  category text not null,
  summary text not null,
  status text not null default 'draft' check (status in ('draft','published','archived')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.team_profiles (
  id uuid primary key default gen_random_uuid(),
  display_name text not null,
  role_title text not null,
  bio text,
  image_path text,
  approved_for_public boolean not null default false,
  created_at timestamptz not null default now()
);

alter table public.join_applications enable row level security;
alter table public.contact_messages enable row level security;
alter table public.initiatives enable row level security;
alter table public.team_profiles enable row level security;

-- No public policies are intentionally granted for private applications or contact messages.
-- Public reads are limited to explicitly published/approved records.
create policy "Public can read published initiatives"
on public.initiatives for select
to anon, authenticated
using (status = 'published');

create policy "Public can read approved team profiles"
on public.team_profiles for select
to anon, authenticated
using (approved_for_public = true);

-- Writes for private forms are performed only by the server using the service-role key.
-- Keep SUPABASE_SERVICE_ROLE_KEY server-side. Do not add it to browser environment variables.
