#!/usr/bin/env bash
# Local development setup for the Sharp Horizons platform.
set -euo pipefail

cd "$(dirname "$0")/.."

echo "==> Installing dependencies"
npm install

if [ ! -f .env ]; then
  echo "==> Creating .env from .env.example (fill in real values)"
  cp .env.example .env
fi

if [ -n "${DATABASE_URL:-}" ] || grep -q "^DATABASE_URL=postgres" .env 2>/dev/null; then
  echo "==> Applying database schema and seed data"
  npm run db:setup -- --seed || echo "WARN: database setup failed; check DATABASE_URL in .env"
else
  echo "==> Skipping database setup (no DATABASE_URL configured)"
fi

if grep -q "^STRIPE_SECRET_KEY=sk_" .env 2>/dev/null && ! grep -q "^STRIPE_SECRET_KEY=sk_test_xxx" .env; then
  echo "==> Seeding Stripe products and prices"
  npm run seed:stripe || echo "WARN: Stripe seeding failed; check STRIPE_SECRET_KEY"
else
  echo "==> Skipping Stripe seeding (no real STRIPE_SECRET_KEY in .env)"
fi

echo ""
echo "Done. Start the dev server with: npm run dev"
echo "For Stripe webhooks locally: stripe listen --forward-to localhost:3000/api/webhooks/stripe"
