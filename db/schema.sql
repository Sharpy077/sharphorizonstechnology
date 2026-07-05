-- Sharp Horizons platform schema. Idempotent: safe to run repeatedly.

create table if not exists leads (
  id bigserial primary key,
  email text,
  source text not null,
  payload jsonb not null default '{}',
  created_at timestamptz not null default now()
);

create table if not exists customers (
  id bigserial primary key,
  stripe_customer_id text unique,
  company_name text,
  contact_name text,
  email text not null,
  phone text,
  domain text,
  has_m365_tenant boolean,
  remote_access_windows text,
  onboarding_checklist jsonb not null default '[]',
  created_at timestamptz not null default now()
);

create table if not exists subscriptions (
  id bigserial primary key,
  stripe_subscription_id text unique not null,
  stripe_customer_id text not null,
  plan text,
  seats int,
  status text not null,
  billing_interval text,
  raw jsonb not null default '{}',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists outreach_items (
  id bigserial primary key,
  source text not null,
  external_id text,
  url text,
  title text,
  body text,
  author text,
  channel text,
  intent_score int,
  intent_summary text,
  pain_point text,
  status text not null default 'new',
  outcome text,
  captured_at timestamptz not null default now(),
  unique (source, external_id)
);

create table if not exists outreach_drafts (
  id bigserial primary key,
  item_id bigint not null references outreach_items(id) on delete cascade,
  angle text,
  draft text not null,
  chosen boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists social_posts (
  id bigserial primary key,
  article_slug text not null,
  platform text not null,
  content text not null,
  status text not null default 'pending_approval',
  created_at timestamptz not null default now(),
  unique (article_slug, platform)
);

create index if not exists idx_outreach_items_status on outreach_items(status, intent_score desc);
create index if not exists idx_leads_source on leads(source);
