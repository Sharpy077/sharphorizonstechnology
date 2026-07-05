import { NextRequest, NextResponse } from "next/server";
import { getPlan, addOns } from "@/lib/plans";
import { stripe, stripeConfigured } from "@/lib/stripe";
import { dbConfigured, sql } from "@/lib/db";
import { absoluteUrl } from "@/lib/site";

export const dynamic = "force-dynamic";

// Starts a Stripe Checkout session from pricing/quote page parameters.
// GET so that plain links from the pricing cards work without JS.
export async function GET(req: NextRequest) {
  const params = req.nextUrl.searchParams;
  const plan = getPlan(params.get("plan") ?? "");
  if (!plan) {
    return NextResponse.redirect(absoluteUrl("/pricing"));
  }

  const users = Math.max(Number(params.get("users") ?? plan.minUsers), plan.minUsers);
  const servers = Math.max(Number(params.get("servers") ?? 0), 0);
  const afterHours = params.get("afterHours") === "true";
  const onsitePack = params.get("onsitePack") === "true";
  const haasDevices = Math.max(Number(params.get("haasDevices") ?? 0), 0);
  const annual = params.get("billing") === "annual";

  if (!stripeConfigured()) {
    return NextResponse.redirect(absoluteUrl("/contact?reason=checkout-unavailable"));
  }

  // Record the attempt as a lead so abandoned checkouts are traceable.
  if (dbConfigured()) {
    try {
      await sql()`
        insert into leads (source, payload)
        values ('checkout-started', ${JSON.stringify({
          plan: plan.id,
          users,
          servers,
          afterHours,
          onsitePack,
          haasDevices,
          annual,
        })})
      `;
    } catch (err) {
      console.error("Failed to record checkout lead", err);
    }
  }

  const client = stripe();
  const lookupKeys = [annual ? plan.stripeLookupKeyAnnual : plan.stripeLookupKeyMonthly];
  const addOnQuantities: Record<string, number> = {};

  // Stripe Checkout cannot mix billing intervals in one subscription, so
  // annual checkouts must use the annual add-on prices throughout.
  const addOnKey = (id: string) => {
    const a = addOns.find((x) => x.id === id)!;
    return annual ? a.stripeLookupKeyAnnual : a.stripeLookupKey;
  };

  if (servers > 0) {
    const key = addOnKey("server");
    lookupKeys.push(key);
    addOnQuantities[key] = servers;
  }
  if (afterHours) {
    const key = addOnKey("afterHours");
    lookupKeys.push(key);
    addOnQuantities[key] = users;
  }
  if (onsitePack) {
    const key = addOnKey("onsitePack");
    lookupKeys.push(key);
    addOnQuantities[key] = 1;
  }
  if (haasDevices > 0) {
    const key = addOnKey("haas");
    lookupKeys.push(key);
    addOnQuantities[key] = haasDevices;
  }

  const prices = await client.prices.list({
    lookup_keys: lookupKeys,
    active: true,
    limit: 100,
  });

  const planPrice = prices.data.find(
    (p) => p.lookup_key === (annual ? plan.stripeLookupKeyAnnual : plan.stripeLookupKeyMonthly)
  );
  if (!planPrice) {
    console.error("Stripe prices not seeded; run npm run seed:stripe");
    return NextResponse.redirect(absoluteUrl("/contact?reason=checkout-unavailable"));
  }

  const lineItems = [
    { price: planPrice.id, quantity: users },
    ...prices.data
      .filter((p) => p.lookup_key && p.lookup_key !== planPrice.lookup_key)
      .map((p) => ({
        price: p.id,
        quantity: addOnQuantities[p.lookup_key as string] ?? 1,
      })),
  ];

  const session = await client.checkout.sessions.create({
    mode: "subscription",
    line_items: lineItems,
    automatic_tax: { enabled: true },
    allow_promotion_codes: true,
    billing_address_collection: "required",
    subscription_data: {
      metadata: {
        plan: plan.id,
        seats: String(users),
        billing: annual ? "annual" : "monthly",
      },
    },
    success_url: absoluteUrl("/onboarding?session_id={CHECKOUT_SESSION_ID}"),
    cancel_url: absoluteUrl("/pricing?checkout=cancelled"),
  });

  return NextResponse.redirect(session.url!, { status: 303 });
}
