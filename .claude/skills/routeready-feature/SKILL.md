---
name: routeready-feature
description: Step-by-step checklist for building any RouteReady feature end to end (database, security, server, UI, tests). Use when starting a phase or feature from PLAN.md.
---

# Building a RouteReady feature

Work through these steps in order. Don't skip the security and test steps: we sell this to businesses.

1. **Spec in 5 lines.** Who uses it (owner, manager or employee), what they do, what they see, and what success looks like.
   Write it at the top of the PR or commit description.
2. **Database migration** in `supabase/migrations/<timestamp>_<feature>.sql`:
   - Tables with `id uuid`, `company_id uuid not null references companies`, `created_at timestamptz default now()`.
   - Indexes on `company_id` and on the columns used for filters (date, driver_id).
   - `alter table … enable row level security;` with policies for select, insert, update and delete, based on
     `auth.uid()` → `users.company_id` and `users.role`.
3. **Security test:** a test that signs in as Company B and proves it cannot see or change Company A's rows.
   Also a test that an employee cannot read manager-only data.
4. **Types:** regenerate the Supabase types and write a zod schema for every input.
5. **Server code** in `lib/<feature>/`: plain functions that take validated input. Route handlers or server actions
   stay thin. External APIs (Claude, maps, routing, Stripe) are called only from here.
6. **UI** following the `routeready-design` skill: loading, empty and error states, built at phone width first.
7. **Realtime**, if others need to see changes live (chat, delivery counts, clock status): subscribe through Supabase Realtime.
8. **Tests:** unit tests for the logic, plus one Playwright test of the main flow at phone and desktop sizes.
9. **Check:** `npm run lint && npm run typecheck && npm test`, take screenshots at 390 and 1280, and run `/code-review`.
10. **Update `PLAN.md`:** tick off the feature and note anything we decided along the way.

## AI features (route builder, address cleanup)
- The Claude API is called server-side only. Ask for **structured JSON** and validate it with zod before using it.
- The AI never writes to the database directly. It proposes; code validates; the manager confirms.
- Route ordering comes from the optimizer, not from the AI's guesses. The AI turns plain English into optimizer settings and explains the results.
- Log each AI request's purpose and token usage per company, so costs show up in billing.
