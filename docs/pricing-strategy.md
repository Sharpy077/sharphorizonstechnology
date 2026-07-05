# Sharp Horizons Technology: Pricing Strategy

Status: DRAFT for owner review. Prices below are implemented across the site and Stripe seed
script, but are not final until confirmed by the owner. See "Open decisions" at the end.

Last updated: July 2026.

## 1. Market context (validated)

The Australian managed services market in 2026 prices per user per month (PUPM) as the
standard model for SMB engagements. Benchmarks used to set our tiers:

- Quality managed services in Australia typically run $100 to $250 PUPM. Most SMB
  environments land between $140 and $180 PUPM once security and backup are included.
- Providers quoting well under $100 PUPM are generally excluding one or more of: EDR,
  backup, security awareness training, or after-hours coverage. Buyers increasingly know
  this, so we do not price below roughly $89 PUPM even at the entry tier.
- The most visible transparent-pricing competitor (Milnsbridge, Sydney) publishes three
  tiers at $109 / $119 / $169 per seat per month ex GST with a 10-seat minimum. Their
  existence proves published pricing wins SMB trust; their gaps (Sydney-centric, 10-seat
  minimum) are our openings.
- The common tier pattern in market: Basic (monitoring, patching, endpoint protection,
  M365 management), Standard (adds unlimited remote support, security training, DNS
  filtering, password management), Premium (adds advanced security, compliance, faster
  SLAs, vCIO). Our tiers follow this pattern so buyers can compare like for like.
- Server management is almost universally an add-on, $100 to $300 per server per month.

## 2. Why Sharp Horizons can price at the competitive end

Sharp Horizons is remote-first and automation-heavy. RMM, patching, backup verification,
reporting, and health checks are automated; on-site work is the exception, not the model.
That cost structure supports pricing at the sharp end of the quality band while holding
healthy margin, and it is honest to say so publicly: we are cheaper because we automated
the boring parts, not because we cut security.

## 3. The tiers

All prices are AUD, ex GST, per user per month, 5-user minimum, month-to-month with an
annual option at 10% discount.

### Remote Essentials: $95 PUPM

Positioning: everything a small business needs to be safe and stable, delivered remotely
and heavily automated. Deliberately NOT stripped: EDR, email security, and M365 backup are
included, which is exactly what sub-$100 competitors quietly exclude.

Inclusions: 24/7 remote monitoring and alerting (RMM), automated patch management (OS and
key third-party apps), managed endpoint protection (EDR), email security and spam
filtering, Microsoft 365 licence management and administration, automated M365 cloud
backup (mail, OneDrive, SharePoint), self-service portal and knowledge base,
business-hours remote helpdesk with a fair-use cap of 1 hour per user per month, and a
monthly automated health report.

Rationale for $95: sits inside the credible $89 to $99 window. Below $95 leaves margin on
the table given EDR and backup licensing costs per seat; above $99 loses the "under $100"
anchor that makes the tier work as an entry point.

### Managed Complete: $149 PUPM (flagged "Most popular")

Positioning: the tier most 10 to 50 seat businesses should buy. Unlimited support removes
the "will this cost me" hesitation that fair-use caps create.

Adds over Essentials: unlimited remote helpdesk with the 4-hour response guarantee, DNS
filtering and web protection, managed password manager, security awareness training with
automated phishing simulations, vendor management (ISP, printers, line-of-business apps),
automated device lifecycle and warranty tracking, quarterly automated IT review report.

Rationale for $149: mid-band of the $139 to $159 target. Undercuts the typical $140 to
$180 market landing zone while reading as a serious, complete offer. A $10 gap either way
does not change conversion as much as the sub-$150 anchor does.

### Secure Plus: $219 PUPM

Positioning: for businesses with compliance exposure or elevated risk: healthcare, legal,
finance, anyone in a government supply chain.

Adds over Managed Complete: managed detection and response (MDR), MFA enforcement and
management, conditional access policies, Essential Eight maturity alignment reporting,
compliance support (Privacy Act and industry-specific needs), priority SLA with 1-hour
response for critical issues, twice-yearly virtual vCIO strategy sessions, dark web
monitoring for company domains.

Rationale for $219: mid-band of the $199 to $229 target. Essential Eight reporting is a
genuine differentiator; very few SMB-focused MSPs productise it, and it matters to any
business touching government supply chains.

### Add-ons (self-serve toggles at checkout)

- Managed server: $199 per server per month. Mid-market for the $100 to $300 range,
  reflecting full patching, monitoring, and backup per server.
- After-hours support extension: $15 per user per month uplift. Extends helpdesk cover to
  7am to 11pm weekdays plus weekend business hours.
- On-site support pack: $180 per month for 2 pre-paid on-site hours at the member rate,
  unused hours roll over one month. Positioned as the exception; remote-first is the model.
- Hardware-as-a-service: from $59 per device per month, device plus full management
  bundled, leveraging existing Dell, HP, and Lenovo supply relationships. Quoted per
  device at checkout as an indicative price; final HaaS pricing depends on device spec.

## 4. Replacement of legacy pricing

Existing internal collateral references $220 Essentials and $375 Proactive. Both sit well
above the 2026 market for what they include and predate the automation investments. The
tiers above replace them entirely. This is a deliberate repositioning, not a discount:
the old prices were set for a labour-heavy delivery model we no longer run.

## 5. Commercial mechanics

- 5-user minimum on all tiers (undercuts Milnsbridge's 10-seat minimum, opens the 5 to 9
  seat micro-business segment they exclude).
- Month-to-month by default, no lock-in. Annual prepay saves 10%.
- All prices published ex GST; GST calculated and shown at checkout via Stripe Tax.
- Per-seat quantity billing in Stripe so customers self-serve seat changes up and down
  through the billing portal.
- Every plan feature carries a plain-English tooltip on the pricing page. Jargon kills
  self-serve conversion.

## 6. Open decisions for the owner

1. Confirm final PUPM numbers: $95 / $149 / $219 as implemented, or adjust within the
   researched bands ($89-99 / $139-159 / $199-229).
2. Annual discount: the brief mentioned both "10%" and "2 months equivalent" (which is
   16.7%). Implemented as 10%. Confirm, or switch to 2 months free.
3. After-hours uplift set at $15 PUPM. No strong market anchor; validate against actual
   after-hours ticket volume after 3 months.
4. HaaS entry price ($59 per device per month) is indicative pending supplier terms with
   Dell, HP, and Lenovo.
5. Whether to publish the 5-user minimum as a hard floor or allow smaller sign-ups at a
   5-user minimum charge.
