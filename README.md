# Sharp Horizons Technology: Website and Marketing Platform

Production website and marketing automation platform for Sharp Horizons Technology,
a Melbourne-based managed IT services provider for Australian SMBs.

Tech: Next.js 14 (App Router) + TypeScript + Tailwind CSS, Stripe Billing, Postgres,
Resend, Anthropic API. Deploys to Vercel.

## What is in here

| Area | Where |
|---|---|
| Pricing strategy and open decisions | `docs/pricing-strategy.md` |
| Marketing site (home, pricing calculator, instant quote, services, guides, blog, legal) | `src/app/` |
| Plan and pricing data (single source of truth) | `src/lib/plans.ts`, `src/lib/pricing.ts` |
| Programmatic suburb/industry SEO pages | `src/lib/locations.ts` (edit the data, pages generate) |
| Stripe checkout, webhooks, billing portal | `src/app/api/checkout`, `src/app/api/webhooks/stripe`, `src/app/api/portal` |
| Onboarding wizard (post-checkout) | `src/app/onboarding/` |
| SEO/AEO: schema, sitemap, robots, llms.txt | `src/lib/schema.ts`, `src/app/sitemap.ts`, `src/app/llms.txt/route.ts` |
| Content pipeline (AI drafts, human publish) | `scripts/generate-content.ts`, `content/topics.json`, `content/blog/` |
| Outreach system (monitor, score, draft, approve) | `scripts/outreach/`, `src/app/admin/outreach/` |
| Social and GBP draft generation | `scripts/generate-social.ts`, `scripts/generate-gbp.ts` |
| Database schema and seed | `db/schema.sql`, `db/seed.sql` |
| CI and automation | `.github/workflows/` |

## Local setup

```bash
./scripts/setup-dev.sh     # installs deps, creates .env, applies DB schema, seeds Stripe
npm run dev                # http://localhost:3000
```

Or manually:

1. `npm install`
2. `cp .env.example .env` and fill in values (all listed with comments in `.env.example`).
3. `npm run db:setup -- --seed` (applies `db/schema.sql`, seeds dev data).
4. `npm run seed:stripe` (creates Stripe products and prices, idempotent).
5. `npm run dev`

The site builds and runs with no environment variables at all; Stripe, database, and
email features degrade gracefully (checkout redirects to contact, leads are logged
but not stored, emails are logged but not sent).

## Stripe

- `npm run seed:stripe` creates products and prices for all three plans (monthly +
  annual at 10% off) and the four add-ons, keyed by lookup keys so it is idempotent
  and re-runnable after price changes in `src/lib/plans.ts`.
- Enable **Stripe Tax** with an Australian GST registration in the Stripe dashboard;
  checkout uses `automatic_tax` so GST is calculated and itemised at checkout.
- Webhook endpoint: `POST /api/webhooks/stripe`. Subscribe to
  `checkout.session.completed`, `customer.subscription.created`,
  `customer.subscription.updated`, `customer.subscription.deleted`.
  Local testing: `stripe listen --forward-to localhost:3000/api/webhooks/stripe`.
- Customers self-serve seat changes, plan changes, invoices, and cancellation via the
  Stripe billing portal (`/account`). Enable the billing portal in the Stripe dashboard
  and allow quantity updates and plan switches between the three plan products.

## Content pipeline

1. Topics live in `content/topics.json` (25 buying-intent topics seeded).
2. `npm run content:generate -- --count 2` drafts posts into `content/blog/drafts/`
   using the Anthropic API in the brand voice, with FAQ frontmatter for schema.
3. **Human approval step:** review a draft, then move the file to
   `content/blog/published/`. Only published files render on the site.
4. The `content-generation.yml` workflow runs weekly and opens a PR with new drafts.
   Merging the PR does not publish; moving files to `published/` does.

Brand rules enforced in prompts and post-processing: Australian English, AUD ex GST,
no em dashes, no fabricated statistics or testimonials.

## Outreach system (human-in-the-loop, platform-compliant)

Nothing in this system posts anywhere, ever. Reddit and Facebook ban undisclosed
automated promotion; this system monitors and drafts, a human posts manually with
affiliation disclosed.

- `npm run outreach:monitor`: pulls buying signals from Reddit (official API, create a
  script app at reddit.com/prefs/apps) and optional RSS feeds (set `OUTREACH_RSS_FEEDS`
  to comma-separated Google Alerts feed URLs; useful for Whirlpool mentions). New items
  are scored 0 to 100 for intent by the Anthropic API and items scoring 50+ get 2 or 3
  draft replies.
- Facebook groups have no compliant read API: use the paste-in form or bookmarklet on
  `/admin/outreach` to capture posts you spot manually. They join the same queue.
- `/admin/outreach` (basic auth via `ADMIN_USER`/`ADMIN_PASSWORD`): review queue sorted
  by score, copy a draft, post it yourself, record the outcome (posted, replied,
  converted, skipped).
- `npm run outreach:digest`: weekly email summary (wired to Fridays in
  `outreach.yml`).
- The `outreach.yml` workflow runs the monitor every 6 hours in GitHub Actions.

## Owned-channel automation

- `npm run social:generate`: LinkedIn + X post drafts for each published article, saved
  to an approval queue (`social_posts` table, or `content/social-queue/` without a DB).
- `scripts/generate-gbp.ts`: monthly Google Business Profile post drafts, same queue.
- Both run on schedules in `social.yml`. Wire approved posts to Buffer or the platform
  APIs later if desired; nothing publishes automatically today.

## Deployment (Vercel)

Automatic: every push to `main` (e.g. merging a PR) triggers `.github/workflows/deploy.yml`,
which builds and deploys to Vercel production. It needs three repository secrets:

- `VERCEL_TOKEN`: create at vercel.com/account/tokens
- `VERCEL_ORG_ID` and `VERCEL_PROJECT_ID`: run `npx vercel link` locally once, then copy
  both values from the generated `.vercel/project.json`

Until those secrets exist the workflow skips with a warning instead of failing.
Alternatively, connect the repo in the Vercel dashboard for Vercel-native git deploys and
delete the workflow; do not run both or you will get duplicate deployments.

Manual setup steps either way:

1. Import the repo in Vercel. Framework preset: Next.js. No special build settings.
2. Add environment variables from `.env.example` (production values). Minimum for a
   functional launch: `NEXT_PUBLIC_SITE_URL`, `DATABASE_URL`, `STRIPE_SECRET_KEY`,
   `STRIPE_WEBHOOK_SECRET`, `RESEND_API_KEY`, `ADMIN_USER`, `ADMIN_PASSWORD`.
3. Create a Vercel Postgres (or Supabase) database and run
   `DATABASE_URL=... npm run db:setup` once.
4. Point the Stripe webhook at `https://<domain>/api/webhooks/stripe` and copy the
   signing secret into `STRIPE_WEBHOOK_SECRET`.
5. Add GitHub Actions secrets for the automation workflows: `ANTHROPIC_API_KEY`,
   `DATABASE_URL`, `RESEND_API_KEY`, `EMAIL_FROM`, `DIGEST_EMAIL`, `REDDIT_CLIENT_ID`,
   `REDDIT_CLIENT_SECRET`, `REDDIT_USER_AGENT`.

## Before launch checklist

- Replace placeholder ABN, phone number, street address in `src/lib/site.ts`.
- Replace placeholder Calendly booking links (contact page, onboarding wizard).
- Have the privacy policy and terms reviewed by an Australian legal practitioner.
- Confirm final pricing with the owner (`docs/pricing-strategy.md`, section 6).
- Replace testimonial placeholders with real, permissioned testimonials only.
