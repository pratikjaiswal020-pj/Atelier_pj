-- Core multi-tenant schema for Supabase backend
-- Run this in your Supabase SQL editor BEFORE policies.sql

-- Enable required extensions
create extension if not exists "pgcrypto";

-- Profiles: 1:1 with auth.users
create table if not exists public.profiles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null unique references auth.users(id) on delete cascade,
  full_name text,
  avatar_url text,
  default_organization_id uuid,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create index if not exists idx_profiles_user_id on public.profiles(user_id);

-- Organizations / tenants
create table if not exists public.organizations (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text unique,
  plan text not null default 'free', -- e.g. free, pro, enterprise
  status text not null default 'active', -- active, trialing, past_due, canceled
  trial_ends_at timestamptz,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create index if not exists idx_organizations_status on public.organizations(status);

-- Memberships: users belonging to organizations with a role
create type membership_role as enum ('owner', 'admin', 'member');

create table if not exists public.memberships (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  role membership_role not null default 'member',
  created_at timestamptz not null default timezone('utc', now())
);

alter table public.memberships
  add constraint memberships_unique_user_per_org
  unique (organization_id, user_id);

create index if not exists idx_memberships_org on public.memberships(organization_id);
create index if not exists idx_memberships_user on public.memberships(user_id);

-- Link profiles.default_organization_id to organizations
alter table public.profiles
  add constraint profiles_default_org_fk
  foreign key (default_organization_id)
  references public.organizations(id)
  on delete set null;

-- Domain tables: products, orders, order_items (e-commerce style SaaS)

create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations(id) on delete cascade,
  name text not null,
  description text,
  price_cents integer not null check (price_cents >= 0),
  currency text not null default 'usd',
  is_active boolean not null default true,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create index if not exists idx_products_org on public.products(organization_id);
create index if not exists idx_products_active on public.products(is_active);

create type order_status as enum ('pending', 'paid', 'shipped', 'canceled', 'refunded');

create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete set null,
  status order_status not null default 'pending',
  total_cents integer not null check (total_cents >= 0),
  currency text not null default 'usd',
  external_payment_id text, -- e.g. Stripe payment_intent or session id
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create index if not exists idx_orders_org on public.orders(organization_id);
create index if not exists idx_orders_user on public.orders(user_id);
create index if not exists idx_orders_status on public.orders(status);

create table if not exists public.order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete cascade,
  product_id uuid not null references public.products(id),
  quantity integer not null check (quantity > 0),
  unit_price_cents integer not null check (unit_price_cents >= 0),
  created_at timestamptz not null default timezone('utc', now())
);

create index if not exists idx_order_items_order on public.order_items(order_id);
create index if not exists idx_order_items_product on public.order_items(product_id);

-- Basic audit log table (can be extended later)
create table if not exists public.audit_logs (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid references public.organizations(id) on delete set null,
  actor_user_id uuid references auth.users(id) on delete set null,
  action text not null, -- e.g. 'order.created', 'product.updated'
  resource_type text not null,
  resource_id uuid,
  metadata jsonb,
  created_at timestamptz not null default timezone('utc', now())
);

create index if not exists idx_audit_logs_org on public.audit_logs(organization_id);
create index if not exists idx_audit_logs_actor on public.audit_logs(actor_user_id);
create index if not exists idx_audit_logs_created_at on public.audit_logs(created_at desc);

-- Trigger to keep updated_at in sync
create or replace function public.set_updated_at()
returns trigger as $$
begin
  new.updated_at = timezone('utc', now());
  return new;
end;
$$ language plpgsql;

do $$
begin
  if not exists (
    select 1 from pg_trigger where tgname = 'set_updated_at_profiles'
  ) then
    create trigger set_updated_at_profiles
    before update on public.profiles
    for each row execute function public.set_updated_at();
  end if;

  if not exists (
    select 1 from pg_trigger where tgname = 'set_updated_at_organizations'
  ) then
    create trigger set_updated_at_organizations
    before update on public.organizations
    for each row execute function public.set_updated_at();
  end if;

  if not exists (
    select 1 from pg_trigger where tgname = 'set_updated_at_products'
  ) then
    create trigger set_updated_at_products
    before update on public.products
    for each row execute function public.set_updated_at();
  end if;

  if not exists (
    select 1 from pg_trigger where tgname = 'set_updated_at_orders'
  ) then
    create trigger set_updated_at_orders
    before update on public.orders
    for each row execute function public.set_updated_at();
  end if;
end $$;

