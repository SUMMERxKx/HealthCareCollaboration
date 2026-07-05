create extension if not exists "pgcrypto";

create type provider_kind as enum ('manual', 'garmin', 'fitbit', 'samsung_health');
create type group_role as enum ('owner', 'admin', 'member');
create type invite_status as enum ('pending', 'accepted', 'declined', 'expired');
create type health_event_kind as enum ('activity', 'nutrition', 'body_metric', 'sleep', 'recovery', 'workout_session');

create table profiles (
  id uuid primary key default gen_random_uuid(),
  email text not null unique,
  display_name text not null,
  handle text not null unique,
  avatar_url text,
  height_cm numeric(5, 2),
  weight_kg numeric(5, 2),
  timezone text not null default 'America/Vancouver',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table friendships (
  id uuid primary key default gen_random_uuid(),
  requester_id uuid not null references profiles(id) on delete cascade,
  addressee_id uuid not null references profiles(id) on delete cascade,
  status invite_status not null default 'pending',
  created_at timestamptz not null default now(),
  unique (requester_id, addressee_id)
);

create table groups (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  description text,
  owner_id uuid not null references profiles(id) on delete cascade,
  visibility text not null default 'private',
  created_at timestamptz not null default now()
);

create table group_memberships (
  group_id uuid not null references groups(id) on delete cascade,
  profile_id uuid not null references profiles(id) on delete cascade,
  role group_role not null default 'member',
  joined_at timestamptz not null default now(),
  primary key (group_id, profile_id)
);

create table provider_connections (
  id uuid primary key default gen_random_uuid(),
  profile_id uuid not null references profiles(id) on delete cascade,
  provider provider_kind not null,
  external_account_id text,
  scopes text[] not null default '{}',
  connected_at timestamptz not null default now(),
  last_sync_at timestamptz,
  unique (profile_id, provider)
);

create table health_events (
  id uuid primary key default gen_random_uuid(),
  profile_id uuid not null references profiles(id) on delete cascade,
  provider provider_kind not null default 'manual',
  kind health_event_kind not null,
  occurred_at timestamptz not null,
  title text not null,
  metrics jsonb not null default '{}',
  notes text,
  source_event_id text,
  created_at timestamptz not null default now()
);

create index health_events_profile_time_idx on health_events (profile_id, occurred_at desc);
create index health_events_kind_idx on health_events (kind);

create table food_logs (
  id uuid primary key default gen_random_uuid(),
  profile_id uuid not null references profiles(id) on delete cascade,
  logged_at timestamptz not null,
  meal text not null,
  calories integer not null check (calories >= 0),
  protein_g numeric(6, 2) not null default 0,
  carbs_g numeric(6, 2) not null default 0,
  fat_g numeric(6, 2) not null default 0,
  notes text,
  created_at timestamptz not null default now()
);

create table recommendations (
  id uuid primary key default gen_random_uuid(),
  profile_id uuid not null references profiles(id) on delete cascade,
  generated_at timestamptz not null default now(),
  category text not null,
  priority integer not null check (priority between 1 and 5),
  insight text not null,
  action text not null
);
