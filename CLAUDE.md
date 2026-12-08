# RouteReady: project rules for Claude

RouteReady Cloud is a multi-company SaaS for delivery and field-service businesses: AI route building, scheduling,
days off, a driver app, clock in/out, team chat, and a manager-only dashboard. The full plan is in `PLAN.md`.
`routeready/` is the first single-device prototype; its route math (`routeready/routing.js`) can be reused.

## Stack (decided)
- Next.js (App Router) + TypeScript (strict) + Tailwind CSS + shadcn/ui components
- Supabase: Postgres, Auth, Realtime (chat and live counts), Storage (proof-of-delivery photos)
- Stripe Billing, priced per active driver
- Maps: **Google Maps Platform** on the web (map, address lookup, Route Optimization API). The iPhone driver app uses
  **Apple Maps** natively. "Navigate" buttons let each driver choose Google Maps or Apple Maps (remembered per person).
- AI: Claude API (server-side only).
- Hosting: Vercel

## Where the code lives
- `web/`: the Next.js website and app. **This is Next.js 16:** read `web/AGENTS.md` and the guides in
  `web/node_modules/next/dist/docs/` before using a Next.js API. It uses `src/proxy.ts` (not `middleware.ts`), and
  pages that read login cookies export `instant = false`.
- `web/supabase/migrations/`: database changes. `npm run test:db` runs them plus security tests on a throwaway Postgres.

## Non-negotiable rules
1. **Every table has `company_id`, and row-level security (RLS) is on.** Policies check the user's company and role.
   Never rely on hiding things in the UI to protect data.
2. **The dashboard and company-wide stats are owner/manager only**, enforced in RLS and in server code.
3. **Secrets never go to the browser.** Claude, Stripe-secret, routing and service-role keys are used in server code only.
   Never commit `.env` files.
4. **Validate all input** on the server with zod. Treat CSV uploads and AI output as untrusted.
5. **Time entries are append-only plus audited edits.** Never silently change a clock time.
6. Store times in UTC (`timestamptz`); show them in the company's timezone.
7. Database changes go through migration files in `supabase/migrations/`, never by hand in the dashboard.

## Code style
- Small files with one job. Server actions or route handlers for writes; React Server Components for reads.
- Feature folders: `app/(app)/<feature>/`, shared UI in `components/`, logic in `lib/<feature>/`.
- Name things in plain words that match the product (route, stop, shift, time entry), not abstractions.
- No `any`. Handle loading, empty and error states on every screen.

## Definition of done (every feature)
- Works at phone width (390px) and desktop width (1280px). Drivers use phones, outdoors, often with gloves on.
- RLS policy plus a test proving another company **cannot** read or write the data.
- Unit tests for logic; one Playwright end-to-end test for the main flow.
- `npm run lint && npm run typecheck && npm test` all pass.
- Screenshot checked at both widths before calling the feature finished.

## Design
Follow `.claude/skills/routeready-design/SKILL.md` for every screen.
For building a feature end to end, follow `.claude/skills/routeready-feature/SKILL.md`.
