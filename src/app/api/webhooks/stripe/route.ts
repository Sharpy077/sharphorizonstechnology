import { NextRequest, NextResponse } from "next/server";
import type Stripe from "stripe";
import { stripe } from "@/lib/stripe";
import { dbConfigured, sql } from "@/lib/db";
import { sendEmail } from "@/lib/email";
import { site } from "@/lib/site";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!secret) {
    return NextResponse.json({ error: "webhook not configured" }, { status: 500 });
  }

  const payload = await req.text();
  const signature = req.headers.get("stripe-signature");
  if (!signature) {
    return NextResponse.json({ error: "missing signature" }, { status: 400 });
  }

  let event: Stripe.Event;
  try {
    event = stripe().webhooks.constructEvent(payload, signature, secret);
  } catch (err) {
    console.error("Webhook signature verification failed", err);
    return NextResponse.json({ error: "invalid signature" }, { status: 400 });
  }

  try {
    switch (event.type) {
      case "checkout.session.completed": {
        const session = event.data.object as Stripe.Checkout.Session;
        await handleCheckoutCompleted(session);
        break;
      }
      case "customer.subscription.created":
      case "customer.subscription.updated": {
        const sub = event.data.object as Stripe.Subscription;
        await upsertSubscription(sub);
        break;
      }
      case "customer.subscription.deleted": {
        const sub = event.data.object as Stripe.Subscription;
        await upsertSubscription(sub);
        break;
      }
      default:
        break;
    }
  } catch (err) {
    console.error(`Webhook handler failed for ${event.type}`, err);
    return NextResponse.json({ error: "handler failure" }, { status: 500 });
  }

  return NextResponse.json({ received: true });
}

async function handleCheckoutCompleted(session: Stripe.Checkout.Session) {
  const email = session.customer_details?.email;
  const customerId = typeof session.customer === "string" ? session.customer : session.customer?.id;

  if (dbConfigured() && email) {
    await sql()`
      insert into customers (stripe_customer_id, email, company_name, onboarding_checklist)
      values (
        ${customerId ?? null},
        ${email},
        ${session.customer_details?.name ?? null},
        ${JSON.stringify(defaultChecklist())}
      )
      on conflict (stripe_customer_id) do update set email = excluded.email
    `;
  }

  if (email) {
    await sendEmail({
      to: email,
      subject: "Welcome to Sharp Horizons: what happens next",
      html: welcomeEmailHtml(),
    });
  }
}

async function upsertSubscription(sub: Stripe.Subscription) {
  if (!dbConfigured()) return;
  const item = sub.items.data[0];
  const seats = item?.quantity ?? null;
  const plan = sub.metadata?.plan ?? item?.price?.lookup_key ?? null;
  const interval = item?.price?.recurring?.interval ?? null;

  await sql()`
    insert into subscriptions (stripe_subscription_id, stripe_customer_id, plan, seats, status, billing_interval, raw, updated_at)
    values (
      ${sub.id},
      ${typeof sub.customer === "string" ? sub.customer : sub.customer.id},
      ${plan},
      ${seats},
      ${sub.status},
      ${interval},
      ${JSON.stringify({ metadata: sub.metadata })},
      now()
    )
    on conflict (stripe_subscription_id) do update set
      plan = excluded.plan,
      seats = excluded.seats,
      status = excluded.status,
      billing_interval = excluded.billing_interval,
      raw = excluded.raw,
      updated_at = now()
  `;
}

function defaultChecklist() {
  return [
    { step: "Welcome email sent", done: true },
    { step: "Onboarding details received", done: false },
    { step: "Onboarding session booked", done: false },
    { step: "Monitoring agents deployed", done: false },
    { step: "Microsoft 365 secured (MFA, backup)", done: false },
    { step: "Documentation completed", done: false },
    { step: "First health report delivered", done: false },
  ];
}

function welcomeEmailHtml(): string {
  return `
    <div style="font-family: sans-serif; max-width: 560px; margin: 0 auto; color: #20242e;">
      <h1 style="color: #142857;">Welcome aboard</h1>
      <p>Thanks for choosing ${site.name}. Here is what happens next:</p>
      <ol>
        <li><strong>Complete your onboarding details</strong> (2 minutes) if you have not already: company info, domain, and preferred remote access windows.</li>
        <li><strong>Book your 30-minute onboarding session</strong> using the link in the onboarding wizard.</li>
        <li><strong>Onboarding week:</strong> we deploy monitoring, secure your accounts, and set up backup with zero downtime for your team.</li>
      </ol>
      <p>You can watch progress on your onboarding checklist at any time.</p>
      <p>Questions? Just reply to this email. A Melbourne human reads it.</p>
      <p style="margin-top: 24px;">${site.name}<br/>${site.tagline}</p>
    </div>
  `;
}
