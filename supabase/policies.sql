-- Row Level Security and policies for multi-tenant access
-- Run this AFTER schema.sql

-- Enable RLS on all tenant-related tables
alter table public.profiles enable row level security;
alter table public.organizations enable row level security;
alter table public.memberships enable row level security;
alter table public.products enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;
alter table public.audit_logs enable row level security;

-- Helper function: check if current user is member of an organization
create or replace function public.is_org_member(org_id uuid)
returns boolean
language sql
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.memberships m
    where m.organization_id = org_id
      and m.user_id = auth.uid()
  );
$$;

-- Helper function: check if current user is admin/owner of an organization
create or replace function public.is_org_admin(org_id uuid)
returns boolean
language sql
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.memberships m
    where m.organization_id = org_id
      and m.user_id = auth.uid()
      and m.role in ('owner', 'admin')
  );
$$;

-- PROFILES

-- A user can see and update only their own profile
create policy "Profiles: user can view own"
on public.profiles
for select
using (user_id = auth.uid());

create policy "Profiles: user can update own"
on public.profiles
for update
using (user_id = auth.uid())
with check (user_id = auth.uid());

-- Allow inserting profile rows only for self (typically done via trigger/service role)
create policy "Profiles: user can insert own"
on public.profiles
for insert
with check (user_id = auth.uid());

-- ORGANIZATIONS

-- Members can see organizations they belong to
create policy "Organizations: members can select"
on public.organizations
for select
using (public.is_org_member(id));

-- Only authenticated users can create organizations; they become owner via membership logic (service role or trigger)
create policy "Organizations: authenticated can insert"
on public.organizations
for insert
to authenticated
with check (true);

-- Only admins/owners can update their organization
create policy "Organizations: admins can update"
on public.organizations
for update
using (public.is_org_admin(id))
with check (public.is_org_admin(id));

-- MEMBERSHIPS

-- Members can see memberships in their orgs
create policy "Memberships: members can select in org"
on public.memberships
for select
using (public.is_org_member(organization_id));

-- Only admins/owners can invite/add members to their org
create policy "Memberships: admins can insert"
on public.memberships
for insert
with check (public.is_org_admin(organization_id));

-- Only admins/owners can update roles or remove members
create policy "Memberships: admins can update"
on public.memberships
for update
using (public.is_org_admin(organization_id))
with check (public.is_org_admin(organization_id));

create policy "Memberships: admins can delete"
on public.memberships
for delete
using (public.is_org_admin(organization_id));

-- PRODUCTS

-- Members can see products in their org
create policy "Products: members can select in org"
on public.products
for select
using (public.is_org_member(organization_id));

-- Members can create products for their org (you can tighten to admins only if needed)
create policy "Products: members can insert in org"
on public.products
for insert
with check (public.is_org_member(organization_id));

-- Only admins/owners can update or delete products
create policy "Products: admins can update in org"
on public.products
for update
using (public.is_org_admin(organization_id))
with check (public.is_org_admin(organization_id));

create policy "Products: admins can delete in org"
on public.products
for delete
using (public.is_org_admin(organization_id));

-- ORDERS

-- Members can see orders in their org
create policy "Orders: members can select in org"
on public.orders
for select
using (public.is_org_member(organization_id));

-- Members can create orders within their org for themselves
create policy "Orders: members can insert in org"
on public.orders
for insert
with check (
  public.is_org_member(organization_id)
  and user_id = auth.uid()
);

-- Only admins/owners can update order status, totals, etc.
create policy "Orders: admins can update in org"
on public.orders
for update
using (public.is_org_admin(organization_id))
with check (public.is_org_admin(organization_id));

-- ORDER ITEMS

-- Members can see order items for orders in their org
create policy "OrderItems: members can select in org"
on public.order_items
for select
using (
  exists (
    select 1
    from public.orders o
    where o.id = order_id
      and public.is_org_member(o.organization_id)
  )
);

-- Members can create order items when creating/modifying their own orders
create policy "OrderItems: members can insert in org"
on public.order_items
for insert
with check (
  exists (
    select 1
    from public.orders o
    where o.id = order_id
      and public.is_org_member(o.organization_id)
      and o.user_id = auth.uid()
  )
);

-- Only admins/owners can update/delete order items (e.g., correcting orders)
create policy "OrderItems: admins can update in org"
on public.order_items
for update
using (
  exists (
    select 1
    from public.orders o
    where o.id = order_id
      and public.is_org_admin(o.organization_id)
  )
)
with check (
  exists (
    select 1
    from public.orders o
    where o.id = order_id
      and public.is_org_admin(o.organization_id)
  )
);

create policy "OrderItems: admins can delete in org"
on public.order_items
for delete
using (
  exists (
    select 1
    from public.orders o
    where o.id = order_id
      and public.is_org_admin(o.organization_id)
  )
);

-- AUDIT LOGS

-- Members can read audit logs for their org
create policy "AuditLogs: members can select in org"
on public.audit_logs
for select
using (organization_id is not null and public.is_org_member(organization_id));

-- Inserts typically come from Edge Functions or service role; do not allow client inserts by default
create policy "AuditLogs: service role manages inserts"
on public.audit_logs
for insert
to service_role
with check (true);

