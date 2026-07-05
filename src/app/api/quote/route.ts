import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { dbConfigured, sql } from "@/lib/db";
import { sendEmail } from "@/lib/email";
import { calculateQuote, formatAud } from "@/lib/pricing";
import { getPlan } from "@/lib/plans";
import { site, absoluteUrl } from "@/lib/site";

export const dynamic = "force-dynamic";

const quoteSchema = z.object({
  email: z.string().email(),
  staff: z.number().int().min(1).max(500),
  servers: z.number().int().min(0).max(100),
  industry: z.string().max(64),
  painPoints: z.array(z.string().max(64)).max(20),
  planId: z.enum(["essentials", "complete", "secure"]),
  totalIncGst: z.number().optional(),
  source: z.string().max(64).default("quote-calculator"),
});

export async function POST(req: NextRequest) {
  let input;
  try {
    input = quoteSchema.parse(await req.json());
  } catch {
    return NextResponse.json({ error: "invalid input" }, { status: 400 });
  }

  const plan = getPlan(input.planId)!;
  const quote = calculateQuote({
    planId: input.planId,
    users: input.staff,
    servers: input.servers,
    afterHours: false,
    onsitePack: false,
    haasDevices: 0,
    annual: false,
  });

  if (dbConfigured()) {
    try {
      await sql()`
        insert into leads (email, source, payload)
        values (${input.email}, ${input.source}, ${JSON.stringify({
          staff: input.staff,
          servers: input.servers,
          industry: input.industry,
          painPoints: input.painPoints,
          planId: input.planId,
          subtotalExGst: quote.subtotalExGst,
          totalIncGst: quote.totalIncGst,
        })})
      `;
    } catch (err) {
      console.error("Failed to store lead", err);
    }
  }

  const linesHtml = quote.lines
    .map(
      (l) =>
        `<tr><td style="padding:6px 12px 6px 0;">${l.label}</td><td style="padding:6px 0; text-align:right;">${formatAud(l.total)}</td></tr>`
    )
    .join("");

  await sendEmail({
    to: input.email,
    subject: `Your Sharp Horizons quote: ${formatAud(quote.totalIncGst)}/month inc GST`,
    html: `
      <div style="font-family: sans-serif; max-width: 560px; margin: 0 auto; color: #20242e;">
        <h1 style="color: #142857;">Your quote, in writing</h1>
        <p>Based on ${input.staff} staff${input.servers > 0 ? ` and ${input.servers} server(s)` : ""}, we recommend <strong>${plan.name}</strong>.</p>
        <table style="width:100%; border-collapse: collapse; margin: 16px 0;">
          ${linesHtml}
          <tr style="border-top: 1px solid #d3d8e0;"><td style="padding:6px 12px 6px 0;"><strong>Subtotal ex GST</strong></td><td style="padding:6px 0; text-align:right;"><strong>${formatAud(quote.subtotalExGst)}</strong></td></tr>
          <tr><td style="padding:6px 12px 6px 0;">GST (10%)</td><td style="padding:6px 0; text-align:right;">${formatAud(quote.gst)}</td></tr>
          <tr style="border-top: 2px solid #20242e;"><td style="padding:6px 12px 6px 0;"><strong>Monthly total inc GST</strong></td><td style="padding:6px 0; text-align:right;"><strong>${formatAud(quote.totalIncGst)}</strong></td></tr>
        </table>
        <p>This is the real price, not an estimate. It is valid indefinitely because it is simply our published pricing.</p>
        <p><a href="${absoluteUrl("/pricing")}" style="color:#1457e1;">Review plans</a> or <a href="${absoluteUrl("/quote")}" style="color:#1457e1;">rerun the calculator</a> any time.</p>
        <p>Questions? Reply to this email. A Melbourne human reads it.</p>
        <p style="margin-top: 24px;">${site.name}<br/>${site.tagline}</p>
      </div>
    `,
  });

  return NextResponse.json({ ok: true });
}
