# RouteReady web app

The RouteReady website and manager/driver web app (Next.js 16 + Supabase).

## What works now (Phase 1)
- Public home page
- **Owner sign-up:** creates the company, and the person signing up becomes its owner
- **Log in / log out**, with email confirmation support
- **Team page:** owners and managers create invite links (owner can invite managers; managers can invite drivers),
  copy the link to text it, cancel invites, and deactivate or reactivate people
- **Invite links:** employees open the link, create a login, and join the right company with the right role
- **Today page:** setup checklist for managers, team count
- Phone layout with bottom tabs; desktop layout with a sidebar

Security is enforced in the database (row-level security), not just in the screens. `npm run test:db` proves it.

## One-time Supabase setup
1. **Create the tables:** in Supabase, open **SQL Editor → New query**, paste everything from
   `supabase/migrations/20261208000001_companies_profiles_invites.sql`, and click **Run**.
2. **Auth URLs:** go to **Authentication → URL Configuration**:
   - Site URL: `http://localhost:3000` for now (your real domain later)
   - Redirect URLs: add `http://localhost:3000/auth/callback` (and later `https://YOUR-DOMAIN/auth/callback`)
3. **Email confirmation** (Authentication → Sign In / Providers → Email): it works either way.
   - On (safer): new users get an email link, then finish setup.
   - Off (faster testing): new users go straight into the app.

## Run it on your computer
```bash
cd web
cp .env.example .env.local   # then fill in your Supabase URL and publishable key
npm install
npm run dev                  # open http://localhost:3000
```

## Checks
```bash
npm run lint
npm run typecheck
npm test            # unit tests + database security tests (needs Postgres 16 binaries installed locally)
npm run build && node scripts/screenshots.mjs   # phone and desktop screenshots of the public pages
```
