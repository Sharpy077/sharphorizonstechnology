import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { dbConfigured, sql } from "@/lib/db";
import { sendEmail } from "@/lib/email";
import { site } from "@/lib/site";

export const dynamic = "force-dynamic";

const onboardingSchema = z.object({
  companyName: z.string().min(1).max(200),
  contactName: z.string().min(1).max(200),
  email: z.string().email(),
  phone: z.string().max(40).optional().default(""),
  domain: z.string().max(255).optional().default(""),
  hasM365: z.string().max(20),
  accessWindow: z.string().max(120),
  notes: z.string().max(2000).optional().default(""),
  sessionId: z.string().max(255).optional(),
});

export async function POST(req: NextRequest) {
  let input;
  try {
    input = onboardingSchema.parse(await req.json());
  } catch {
    return NextResponse.json({ error: "invalid input" }, { status: 400 });
  }

  const checklist = [
    { step: "Welcome email sent", done: true },
    { step: "Onboarding details received", done: true },
    { step: "Onboarding session booked", done: false },
    { step: "Monitoring agents deployed", done: false },
    { step: "Microsoft 365 secured (MFA, backup)", done: false },
    { step: "Documentation completed", done: false },
    { step: "First health report delivered", done: false },
  ];

  if (dbConfigured()) {
    try {
      await sql()`
        insert into customers (email, company_name, contact_name, phone, domain, has_m365_tenant, remote_access_windows, onboarding_checklist)
        values (
          ${input.email},
          ${input.companyName},
          ${input.contactName},
          ${input.phone},
          ${input.domain},
          ${input.hasM365 === "yes"},
          ${input.accessWindow},
          ${JSON.stringify(checklist)}
        )
      `;
    } catch (err) {
      console.error("Failed to store onboarding details", err);
      return NextResponse.json({ error: "storage failed" }, { status: 500 });
    }
  }

  await sendEmail({
    to: input.email,
    subject: "Onboarding details received: next step, book your session",
    html: `
      <div style="font-family: sans-serif; max-width: 560px; margin: 0 auto; color: #20242e;">
        <h1 style="color: #142857;">Details received, ${input.contactName.split(" ")[0]}</h1>
        <p>Thanks. Onboarding for <strong>${input.companyName}</strong> is underway.</p>
        <p>The one remaining step: <a href="https://calendly.com/sharphorizons/onboarding-30min" style="color:#1457e1;">book your 30-minute onboarding session</a> (placeholder link).</p>
        <p>During onboarding week we will deploy monitoring, secure your Microsoft 365 tenant, and set up backup, all within your preferred window: ${input.accessWindow}.</p>
        <p style="margin-top: 24px;">${site.name}<br/>${site.tagline}</p>
      </div>
    `,
  });

  // Internal notification so a new onboarding never goes unnoticed.
  if (process.env.INTERNAL_NOTIFY_EMAIL) {
    await sendEmail({
      to: process.env.INTERNAL_NOTIFY_EMAIL,
      subject: `New onboarding: ${input.companyName}`,
      html: `<pre style="font-family: monospace;">${JSON.stringify(input, null, 2)}</pre>`,
    });
  }

  return NextResponse.json({ ok: true });
}
