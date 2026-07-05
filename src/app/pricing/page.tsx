import type { Metadata } from "next";
import { PricingSection } from "@/components/PricingSection";
import { Faq } from "@/components/Faq";
import { Cta } from "@/components/Cta";
import { JsonLd } from "@/components/JsonLd";
import { pricingFaqs } from "@/lib/faqs";
import { addOnsProductSchema, breadcrumbSchema, plansProductSchema } from "@/lib/schema";
import { addOns } from "@/lib/plans";
import { formatAud } from "@/lib/pricing";
import { Tooltip } from "@/components/Tooltip";

export const metadata: Metadata = {
  title: "Pricing | Managed IT Support from $95/user/month",
  description:
    "Transparent managed IT pricing: Remote Essentials $95, Managed Complete $149, Secure Plus $219 per user per month ex GST. Calculate your exact cost and sign up online.",
  alternates: { canonical: "/pricing" },
};

export default function PricingPage() {
  return (
    <>
      <JsonLd data={plansProductSchema()} />
      <JsonLd data={addOnsProductSchema()} />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Pricing", path: "/pricing" },
        ])}
      />

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="text-4xl font-extrabold tracking-tight text-ink-950 sm:text-5xl">
            No hidden fees. No surprise invoices.
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-ink-600">
            Most IT companies make you call for a quote because they price based on
            what you will pay. We publish our prices because you deserve to know what
            you are getting into. All prices AUD, ex GST, per user per month.
          </p>
        </div>

        <div className="mt-12">
          <PricingSection />
        </div>

        {/* Add-ons */}
        <div className="mt-16">
          <h2 className="text-2xl font-bold text-ink-950">Add-ons</h2>
          <p className="mt-2 text-ink-600">
            Toggle these in the calculator above or at checkout. Same transparency,
            same no-surprises rule.
          </p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {addOns.map((addon) => (
              <div key={addon.id} className="rounded-xl border border-ink-100 p-5">
                <h3 className="font-semibold text-ink-950">
                  {addon.name}
                  <Tooltip text={addon.tooltip} />
                </h3>
                <p className="mt-2 text-2xl font-bold text-ink-950">
                  {formatAud(addon.monthlyPrice)}
                </p>
                <p className="text-xs text-ink-500">{addon.unit}, ex GST</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Faq faqs={pricingFaqs} heading="Pricing questions, answered straight" />
      <Cta
        heading="Still comparing providers?"
        sub="Read our independent guide to managed IT pricing in Australia. Real numbers, including everyone else's."
      />
    </>
  );
}
