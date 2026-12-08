# RouteReady Cloud: Build Plan

A website we sell to delivery and field-service businesses (delivery, landscaping, pest control and similar).
A business signs up, adds its team, and the app builds the day's routes, runs the schedule, tracks deliveries,
handles clock in/out and team chat, and gives managers a performance dashboard.

---

## 1. Who uses it (roles)

| Role | Who | Can do |
|---|---|---|
| **Owner** | Person who bought the account | Everything, plus billing, company settings and adding or removing managers |
| **Manager / Dispatcher** | The person who makes the routes | Team, schedule, days off, build and edit routes, chat, **dashboard** |
| **Employee / Driver** | Crew and drivers | Log in, see their own route and schedule, mark deliveries, clock in/out, chat |

The dashboard and any company-wide numbers are **Owner and Manager only**. Employees see only their own work.
This is enforced in the database, not just hidden in the screens.

Every business is its own **company account** (multi-tenant). Company A can never see Company B's data.

---

## 2. Features (what we're building)

### A. Accounts & sign-up
- Business signs up (company name, industry, home base address), and the owner account is created
- Invite employees by email or phone; they set a password and log in
- Login on phone or computer, with "forgot password"

### B. Team & availability
- Employee list: name, phone, role, vehicle or truck, working days
- **Who's working today / who's off**: a day-off calendar, time-off requests (employee asks, manager approves)
- Shows on the route builder: only people who are working can get stops

### C. Schedule
- Weekly schedule grid (employees × days) with shift start and end
- Copy last week's schedule, then edit
- Employees see their own schedule; changes send a notification

### D. AI route builder (the main selling point)
- Manager adds the day's stops: one by one, by CSV/Excel upload, or by pasting a list
- **AI cleans up messy addresses** and spreadsheets (wrong columns, typos, missing ZIP codes)
- Manager clicks **Build routes**: stops are split across the drivers working that day and ordered for the fewest
  miles, respecting time windows, each driver's shift hours, and truck capacity (how many stops or packages a truck holds)
- Manager can type instructions in plain English, for example:
  *"Mike's off, Jay leaves at 10, keep all the Henderson stops on one truck, big items on the box truck."*
  The AI turns that into settings and rebuilds the routes.
- The AI explains the result ("Route 2 is longest because of 3 rural stops") and the manager can drag stops between drivers
- Publish, and each driver gets their route on their phone

> **How the "AI" part actually works:** Ordering stops for the fewest miles is a math problem. A proven route optimizer
> does that part (Google Route Optimization API, or the free open-source VROOM). The AI model (Claude) does the human
> parts: reading messy input, understanding plain-English instructions, setting up the optimizer, and explaining
> the plan. This mix is faster, cheaper and more accurate than asking an AI to make up routes by itself.

### E. Driver app (phone screen)
- Today's route: next stop, navigate (opens Google Maps or Apple Maps), call or text the customer
- Mark each stop **Delivered / Failed (with reason) / Skipped**, with an optional photo or signature as proof
- Live count for the driver and the manager: **"18 of 32 delivered"**
- (Later) live GPS location on the manager's map

### F. Clock in / clock out
- Clock in and out buttons, plus breaks; records the time and location
- Timesheets per employee per week; manager can fix mistakes (every edit is logged with who and why)
- Export timesheets to CSV for payroll

### G. Team chat
- Company-wide channel, plus one channel per route or day, plus direct messages
- Real-time messages, photos, and read status
- Automatic messages, for example "Route 3 published" or "Jay marked stop 14 failed: gate locked"

### H. Manager dashboard (Owner and Manager only)
- Time range switch: **Today · 7 days · 14 days · 30 days**, with day-by-day charts
- Deliveries completed vs. assigned, failed or skipped, and on-time percentage
- Per driver: deliveries, miles, hours clocked, and deliveries per hour
- Compare with the previous period (for example "+12% vs last week")

### I. Billing (so we get paid)
- Monthly subscription through Stripe, priced **per active driver** (common for this kind of software) with a free trial
- Owner manages the plan and payment method; the account locks gently if payment fails

---

## 3. Tech stack (recommended)

| Piece | Choice | Why |
|---|---|---|
| Website & app | **Next.js + TypeScript**, installable on phones (PWA) | One codebase for desktop and phone; App Store apps can come later |
| Database, login, real-time | **Supabase** (Postgres) | Built-in logins, row-level security (keeps each company's data separate), real-time updates for chat and live counts |
| Maps & addresses | **Mapbox** or **Google Maps Platform** | Address lookup, maps, drive times |
| Route optimization | **Google Route Optimization API** (or **VROOM**, self-hosted, free) | Handles many stops, many drivers, time windows and capacity |
| AI | **Claude API** | Address and CSV cleanup, plain-English route instructions, explanations |
| Payments | **Stripe Billing** | Subscriptions, trials, invoices |
| Hosting | **Vercel** (app) + Supabase (data) | Free or cheap to start, scales up |

The route math (`routeready/routing.js`) and the screens from the first version can be reused as a starting point.

---

## 4. Database (main tables)

```
companies        id, name, industry, home_base, timezone, plan, stripe_customer_id
users            id, company_id, name, phone, email, role (owner|manager|employee), vehicle_id, active
vehicles         id, company_id, name, capacity
time_off         id, user_id, date_from, date_to, status (requested|approved|denied), reason
shifts           id, user_id, date, start_time, end_time
customers        id, company_id, name, phone, address, lat, lng, notes
stops            id, company_id, date, customer_id, address, lat, lng, window_start, window_end,
                 packages, service_minutes, status, assigned_route_id, sequence, proof_photo_url,
                 completed_at, fail_reason
routes           id, company_id, date, driver_id, vehicle_id, status (draft|published|done), miles, est_minutes
time_entries     id, user_id, clock_in, clock_out, break_minutes, lat_in, lng_in, edited_by, edit_reason
channels         id, company_id, name, type (company|route|direct)
messages         id, channel_id, user_id, body, photo_url, created_at
audit_log        id, company_id, user_id, action, details, created_at
```

Dashboard numbers come straight from `stops`, `routes` and `time_entries`, grouped by day.

---

## 4b. Screens (what gets built)

**Public website:** Home (marketing) · Pricing · Sign up (company and owner) · Log in · Forgot password · Accept invite

**Manager app** (sidebar on desktop, bottom tabs on phone)
| Screen | What's on it |
|---|---|
| Today | Live counts (assigned, delivered, failed), who's clocked in, who's off, each route's progress bar, alerts |
| Routes | Pick a date → stops list + map → **Build routes** (with an AI instruction box) → drag between drivers → Publish |
| Stops | Add, upload CSV or paste stops, with AI cleanup preview ("12 fixed, 2 need a look") |
| Schedule | Week grid of employees × days, shifts, copy last week, time-off requests to approve |
| Team | Employees, roles, vehicles, invite, deactivate |
| Timesheets | Week per employee, edits with a reason, CSV export for payroll |
| Chat | Channels and direct messages, automatic alerts |
| Dashboard 🔒 | Today / 7d / 14d / 30d, KPI tiles, day-by-day chart, per-driver table |
| Settings 🔒 | Company, home base, hours, services, billing (owner only) |

**Driver app** (phone): Route (next stop, big buttons, "18/32") · Stop detail (navigate, call, photo, delivered or failed) ·
Clock (in, out, break, this week's hours) · Schedule (my shifts, request time off) · Chat · Me

## 4c. Tools & skills we use to build it well

**In the repo (already set up):**
- `CLAUDE.md`: project rules (stack, security rules, definition of done) that every session follows
- `.claude/skills/routeready-design`: our design system, so every screen looks like one product
- `.claude/skills/routeready-feature`: the step-by-step checklist for building any feature securely

**Plugins to enable** (one click each, from the card in chat): frontend-design · Supabase · Stripe · Vercel ·
Security Guidance · UI Design Review

**Built-in skills used along the way:** `/code-review` and `/security-review` before merging ·
`dataviz` for dashboard charts · `design:accessibility-review` · `design:ux-copy` for button and empty-state text ·
`engineering:testing-strategy` · `marketing:*` skills later for the landing page and launch emails

## 5. Build phases

"A couple of days" gets us a **working demo** (phases 1–4). Making it **sellable** (secure, billing, tested on real
phones, legal pages) realistically takes **3–6 weeks** of work after that. Each phase ends with something you can click.

| # | Phase | What you can do at the end |
|---|---|---|
| 1 | **Foundation** | Sign up a company, log in, invite employees, roles working |
| 2 | **Team, days off, schedule** | Weekly schedule, time-off requests, "who's working today" |
| 3 | **Stops + AI route builder** | Upload stops, Build routes across today's drivers, plain-English changes, publish |
| 4 | **Driver app + deliveries** | Drivers see their route, mark delivered or failed, live "18 of 32" counts |
| 5 | **Clock in/out + timesheets** | Time tracking, manager edits with audit log, payroll export |
| 6 | **Team chat** | Real-time company, route and direct chats, plus automatic alerts |
| 7 | **Manager dashboard** | Today, 7, 14 and 30-day stats, per-driver leaderboard, charts |
| 8 | **Billing + launch prep** | Stripe plans and trial, landing page, privacy policy and terms, security review, real-device testing |
| 9 | *(Later)* | Live GPS tracking, customer "your driver is 10 min away" texts, native iOS and Android apps, QuickBooks or payroll integrations |

---

## 6. Things to get right before selling

- **Data separation between companies:** tested with database security rules, not only hidden in the screens.
- **Location and time tracking:** employees must be told and agree in the app. Clock records must keep an edit history
  (labor-law and payroll disputes).
- **Customer data:** a privacy policy and terms of service are needed before charging money.
- **Running costs** grow with usage: maps, routing and AI are billed per request. Pricing per driver needs to cover them.
  Check each provider's current pricing before setting our price.

---

## 7. What we need from you

1. **Accounts / keys** (free to start): Supabase, Stripe, Mapbox or Google Maps, Anthropic (Claude API)
2. **Product name & domain**: keep "RouteReady" or pick a new one?
3. **First target customer**: delivery companies first (simplest: stops plus package counts), or landscaping and pest control (recurring visits)?
4. **Price idea**: for example a set price per driver per month, with a 14-day free trial
5. **Do you have a first business** that would test it for free? Real feedback is worth more than any feature.
