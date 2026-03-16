## Supabase backend architecture

This project uses **Supabase as the primary backend** for the SaaS app.

We are following **Option A – Supabase as full backend (no custom server)** from the plan:

- Supabase Postgres is the **source of truth** for all multi-tenant application data.
- Supabase Auth is the **identity provider** (email/password, magic links, OAuth).
- **Row Level Security (RLS)** policies protect tenant data.
- **Edge Functions** (or other serverless functions) are used later for workflows like billing webhooks, scheduled jobs, and complex integrations.
- The existing Node/Express backend in this repo can be:
  - Used temporarily for legacy endpoints or specialized tasks, or
  - Gradually migrated away from as more logic moves into Supabase and Edge Functions.

The frontend should talk **directly to Supabase** using the official client SDK for:

- Authentication (sign up, sign in, password reset)
- CRUD operations on tenant-scoped tables (organizations, memberships, products, orders, etc.)
- Realtime subscriptions where needed (e.g., order status updates)

## Files in this directory

- `schema.sql` – Core multi-tenant database schema for Supabase (organizations, memberships, profiles, products, orders, etc.).
- `policies.sql` – Row Level Security (RLS) policies and helper functions for multi-tenant access control.
- `features.md` – Additional backend feature ideas (billing, audit logs, integrations, admin tools) with priorities.

## How to apply the schema and policies

1. **Create a Supabase project** in the Supabase dashboard.
2. **Open the SQL editor** and run:
   - `schema.sql` first to create tables, types, and constraints.
   - `policies.sql` next to enable RLS and attach policies.
3. Configure **Supabase Auth** providers in the dashboard (email/password, OAuth).
4. Point your frontend to the Supabase project using the **anon public key** and URL.

At this point, Supabase will act as a full backend for your SaaS app, and you can incrementally deprecate or adapt the existing Express/Mongo backend if desired.

