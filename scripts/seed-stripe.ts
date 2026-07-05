// Seeds Stripe with products and prices for all plans and add-ons.
// Idempotent: existing prices are found by lookup key and left alone.
// Usage: STRIPE_SECRET_KEY=sk_test_xxx npm run seed:stripe

import "dotenv/config";
import Stripe from "stripe";
import { addOns, plans, ANNUAL_DISCOUNT } from "../src/lib/plans";

async function main() {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) {
    console.error("STRIPE_SECRET_KEY is required");
    process.exit(1);
  }
  const stripe = new Stripe(key, { apiVersion: "2024-06-20" });

  const existing = await stripe.prices.list({ active: true, limit: 100 });
  const existingKeys = new Set(
    existing.data.map((p) => p.lookup_key).filter(Boolean)
  );

  for (const plan of plans) {
    const product = await findOrCreateProduct(stripe, `plan-${plan.id}`, {
      name: `${plan.name} (per user)`,
      description: plan.headline,
    });

    if (!existingKeys.has(plan.stripeLookupKeyMonthly)) {
      await stripe.prices.create({
        product: product.id,
        lookup_key: plan.stripeLookupKeyMonthly,
        currency: "aud",
        unit_amount: plan.monthlyPerUser * 100,
        recurring: { interval: "month" },
        tax_behavior: "exclusive",
        nickname: `${plan.name} monthly`,
      });
      console.log(`Created price ${plan.stripeLookupKeyMonthly}`);
    }

    if (!existingKeys.has(plan.stripeLookupKeyAnnual)) {
      const annualPerUser = Math.round(
        plan.monthlyPerUser * 12 * (1 - ANNUAL_DISCOUNT) * 100
      );
      await stripe.prices.create({
        product: product.id,
        lookup_key: plan.stripeLookupKeyAnnual,
        currency: "aud",
        unit_amount: annualPerUser,
        recurring: { interval: "year" },
        tax_behavior: "exclusive",
        nickname: `${plan.name} annual (10% off)`,
      });
      console.log(`Created price ${plan.stripeLookupKeyAnnual}`);
    }
  }

  for (const addon of addOns) {
    const product = await findOrCreateProduct(stripe, `addon-${addon.id}`, {
      name: `Add-on: ${addon.name}`,
      description: addon.tooltip,
    });

    if (!existingKeys.has(addon.stripeLookupKey)) {
      await stripe.prices.create({
        product: product.id,
        lookup_key: addon.stripeLookupKey,
        currency: "aud",
        unit_amount: addon.monthlyPrice * 100,
        recurring: { interval: "month" },
        tax_behavior: "exclusive",
        nickname: addon.name,
      });
      console.log(`Created price ${addon.stripeLookupKey}`);
    }

    // Annual add-on prices exist because Stripe Checkout cannot mix billing
    // intervals in one subscription; annual plans need annual add-ons.
    if (!existingKeys.has(addon.stripeLookupKeyAnnual)) {
      await stripe.prices.create({
        product: product.id,
        lookup_key: addon.stripeLookupKeyAnnual,
        currency: "aud",
        unit_amount: Math.round(addon.monthlyPrice * 12 * (1 - ANNUAL_DISCOUNT) * 100),
        recurring: { interval: "year" },
        tax_behavior: "exclusive",
        nickname: `${addon.name} annual (10% off)`,
      });
      console.log(`Created price ${addon.stripeLookupKeyAnnual}`);
    }
  }

  console.log("Stripe seeding complete.");
  console.log(
    "Reminder: enable Stripe Tax with Australian GST registration in the dashboard so automatic_tax works at checkout."
  );
}

async function findOrCreateProduct(
  stripe: Stripe,
  internalId: string,
  attrs: { name: string; description: string }
) {
  const search = await stripe.products.search({
    query: `metadata['internal_id']:'${internalId}'`,
  });
  if (search.data[0]) return search.data[0];

  const product = await stripe.products.create({
    name: attrs.name,
    description: attrs.description,
    metadata: { internal_id: internalId },
  });
  console.log(`Created product ${attrs.name}`);
  return product;
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
