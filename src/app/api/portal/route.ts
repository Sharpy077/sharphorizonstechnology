import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { stripe, stripeConfigured } from "@/lib/stripe";
import { sendEmail } from "@/lib/email";
import { absoluteUrl, site } from "@/lib/site";

export const dynamic = "force-dynamic";

// Billing portal access via emailed magic link. The portal URL is only ever
// sent to the subscription email itself, never returned to the requester,
// so knowing a customer's email is not enough to reach their billing data.
// The response is identical whether or not the email matches a customer, to
// prevent subscriber enumeration.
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

  const genericResponse = NextResponse.json({
    ok: true,
    message:
      "If that email has an active subscription, a secure billing portal link is on its way to it.",
  });

  try {
    const client = stripe();
    const customers = await client.customers.list({ email, limit: 1 });
    const customer = customers.data[0];
    if (!customer) return genericResponse;

    const session = await client.billingPortal.sessions.create({
      customer: customer.id,
      return_url: absoluteUrl("/account"),
    });

    await sendEmail({
      to: email,
      subject: "Your Sharp Horizons billing portal link",
      html: `
        <div style="font-family: sans-serif; max-width: 560px; margin: 0 auto; color: #20242e;">
          <h1 style="color: #142857;">Manage your subscription</h1>
          <p>Use the secure link below to change seats or plans, download invoices, update payment details, or cancel. It expires shortly after use, and you can request a fresh one from the account page any time.</p>
          <p><a href="${session.url}" style="display:inline-block; background:#1b6ef5; color:#fff; padding:12px 20px; border-radius:8px; text-decoration:none; font-weight:600;">Open billing portal</a></p>
          <p style="color:#5f6f8a; font-size:13px;">Did not request this? You can ignore this email; nothing has changed on your account.</p>
          <p style="margin-top: 24px;">${site.name}<br/>${site.tagline}</p>
        </div>
      `,
    });
  } catch (err) {
    console.error("Portal link flow failed", err);
    // Still return the generic response so failures do not leak information.
  }

  return genericResponse;
}
