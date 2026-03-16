## Additional backend features and priorities

This file describes additional backend features to layer on top of the core Supabase schema and RLS configuration.

### 1. Billing & subscriptions (HIGH PRIORITY)

- **Goal**: Monetize organizations/tenants and control access to premium features.
- **Approach**:
  - Use **Stripe** for billing (Subscriptions + Checkout/Customer Portal).
  - Store subscription data on the `organizations` table:
    - `plan` (`free`, `pro`, `enterprise`, etc.)
    - `status` (`active`, `trialing`, `past_due`, `canceled`)
    - `trial_ends_at`
  - Implement **Stripe webhooks** as Supabase **Edge Functions**:
    - On subscription created/updated/canceled, update the organization row.
    - Optionally write entries into `audit_logs` (e.g., `billing.subscription_updated`).
  - Enforce plan limits in:
    - RLS checks (e.g., disallow inserts beyond a plan’s limits).
    - Frontend logic (e.g., show upgrade prompts).

### 2. Audit logging (MEDIUM–HIGH PRIORITY)

- **Goal**: Track important actions for debugging, compliance, and support.
- **Approach**:
  - Use the existing `audit_logs` table:
    - `organization_id`
    - `actor_user_id`
    - `action` (e.g., `product.created`, `order.status_changed`)
    - `resource_type`, `resource_id`
    - `metadata` (JSON with extra context)
  - Insert rows from:
    - Edge Functions handling critical workflows.
    - Database triggers on specific tables (e.g., log order status changes).
  - Provide an **admin-only** UI section to view audit logs per organization.

### 3. Integrations & webhooks (MEDIUM PRIORITY)

- **Goal**: Connect your SaaS to external tools and allow customers to react to events.
- **Incoming webhooks**:
  - Examples: Stripe, payment providers, external automation tools.
  - Implement as **Edge Functions** that:
    - Validate signatures.
    - Resolve `organization_id` from payload.
    - Update Supabase tables and `audit_logs`.
- **Outgoing webhooks**:
  - Allow organizations to register webhook endpoints (e.g., on `organizations` or a dedicated `webhooks` table).
  - Edge Functions or triggers call these endpoints on events like:
    - `order.created`, `order.paid`, `product.updated`.

### 4. Admin & support tooling (MEDIUM PRIORITY)

- **Goal**: Give internal admins/support the ability to manage tenants and users safely.
- **Approach**:
  - Introduce an `admin` concept:
    - Either a special `membership.role` or a separate set of internal/admin users.
  - Build an **internal admin UI** (can be a separate app) that:
    - Lists organizations, users, memberships.
    - View and filter `audit_logs`.
    - Temporarily **block** or **suspend** organizations (via `status` in `organizations`).
  - Tighten RLS so only admins/service role can perform potentially dangerous operations (e.g., hard deletes).

### 5. Realtime features (MEDIUM PRIORITY)

- **Goal**: Improve UX with live updates where it makes sense.
- **Examples**:
  - Live order status updates for a backoffice or dashboard.
  - Realtime inventory or product availability changes.
  - Notifications for organization members (e.g., “new order received”).
- **Approach**:
  - Use Supabase **realtime channels** with filters on `organization_id`.
  - Ensure RLS is correct so users only receive events for rows they can select.

### 6. Analytics & reporting (LOW–MEDIUM PRIORITY)

- **Goal**: Provide insights to customers and to you as the operator.
- **Approach**:
  - Start with simple **aggregated queries** on `orders`, `products`, etc.
  - If needed later, replicate data into a dedicated analytics schema or external warehouse.
  - Expose pre-aggregated views (SQL views) for dashboards.

### Suggested implementation order

1. **Billing & subscriptions** – unlocks monetization and ties directly into `organizations`.
2. **Audit logging** – gives you visibility and safety as usage grows.
3. **Admin & support tooling** – makes ongoing operations manageable.
4. **Integrations & webhooks** – add value for power users and enterprise customers.
5. **Realtime features** – polish and UX improvements where real-time data matters.
6. **Analytics & reporting** – deeper insights once core flows are stable.

