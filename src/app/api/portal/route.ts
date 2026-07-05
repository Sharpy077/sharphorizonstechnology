import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { stripe, stripeConfigured } from "@/lib/stripe";
import { absoluteUrl } from "@/lib/site";

export const dynamic = "force-dynamic";

// Creates a Stripe billing portal session so customers can self-serve seat
// changes, plan changes, invoices, and cancellation. Looks the customer up by
// the email they subscribed with.
export async function POST(req: NextRequest) {
  if (!stripeConfigured()) {
    return NextResponse.json({ error: "billing not configured" }, { status: 503 });
  }

  let email: string;
  try {
    ({ email } = z.object({ email: z.string().email() }).parse(await req.json()));
  } catch {
    return NextResponse.json({ error: "invalid email" }, { status: 400 });
  }

  const client = stripe();
  const customers = await client.customers.list({ email, limit: 1 });
  const customer = customers.data[0];
  if (!customer) {
    return NextResponse.json(
      { error: "No subscription found for that email. Contact hello@sharphorizons.tech." },
      { status: 404 }
    );
  }

  const session = await client.billingPortal.sessions.create({
    customer: customer.id,
    return_url: absoluteUrl("/account"),
  });

  return NextResponse.json({ url: session.url });
}
