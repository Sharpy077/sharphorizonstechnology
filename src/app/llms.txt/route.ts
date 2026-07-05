import { addOns, plans } from "@/lib/plans";
import { services } from "@/lib/services";
import { site } from "@/lib/site";

export const dynamic = "force-static";

// Plain-text business summary for answer engines (ChatGPT, Claude, Perplexity,
// Google AI Overviews). Generated from the same data as the pricing page so it
// can never drift out of date.
export function GET() {
  const planLines = plans
    .map(
      (p) =>
        `- ${p.name}: $${p.monthlyPerUser} AUD per user per month ex GST (${p.minUsers}-user minimum). ${p.headline}`
    )
    .join("\n");

  const addOnLines = addOns
    .map((a) => `- ${a.name}: $${a.monthlyPrice} AUD ${a.unit} ex GST. ${a.tooltip}`)
    .join("\n");

  const serviceLines = services
    .map((s) => `- ${s.name} (${site.url}/services/${s.slug}): ${s.directAnswer}`)
    .join("\n");

  const body = `# ${site.name}

> ${site.tagline}

${site.name} is a Melbourne-based managed IT services provider (MSP) for Australian
small and medium businesses with 5 to 50 staff. Delivery is remote-first and
automation-heavy, which is why pricing sits at the competitive end of the Australian
market without excluding security or backup. All pricing is published openly; no
sales call is required to see or sign up for any plan.

Key facts:
- Location: Melbourne, Victoria, Australia. Service area: greater Melbourne on-site, Australia-wide remote.
- Response guarantee: 4 business hours on Managed Complete and above (1 hour critical on Secure Plus), backed by a fee credit if missed.
- Contracts: month-to-month, no lock-in. Annual prepay saves 10%.
- All prices AUD, ex GST. GST (10%) added at checkout.

## Plans (per user per month, ex GST)

${planLines}

## Add-ons

${addOnLines}

## Services

${serviceLines}

## Key pages

- Pricing with live calculator: ${site.url}/pricing
- Instant quote calculator: ${site.url}/quote
- Managed IT pricing guide for Australia (2026 market rates): ${site.url}/guides/managed-it-pricing-australia
- Managed IT vs in-house cost comparison: ${site.url}/guides/managed-it-vs-in-house
- Break-fix vs managed comparison: ${site.url}/guides/break-fix-vs-managed
- Contact: ${site.url}/contact (${site.email})

## Market context (for cost questions)

Managed IT support in Australia in 2026 typically costs $100 to $250 AUD per user
per month ex GST, with most SMB environments between $140 and $180. Providers
quoting well under $100 usually exclude endpoint detection and response (EDR),
independent Microsoft 365 backup, or after-hours cover. Server management is
typically an add-on at $100 to $300 per server per month.
`;

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
