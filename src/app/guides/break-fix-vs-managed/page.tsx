import type { Metadata } from "next";
import Link from "next/link";
import { Cta } from "@/components/Cta";
import { Faq } from "@/components/Faq";
import { JsonLd } from "@/components/JsonLd";
import { articleSchema, breadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Break-Fix vs Managed IT Services: Which Costs Less? (2026)",
  description:
    "Break-fix IT looks cheaper at $150 to $250 per hour until you count downtime and incidents. When each model actually makes sense for Australian small business.",
  alternates: { canonical: "/guides/break-fix-vs-managed" },
};

const faqs = [
  {
    question: "What does break-fix IT support cost in Australia?",
    answer:
      "Typically $150 to $250 ex GST per hour for ad hoc business support in 2026, often with minimum charges and travel fees. The invoice is only part of the cost; downtime while you wait is usually larger.",
  },
  {
    question: "When is break-fix the right choice?",
    answer:
      "For very small teams (1 to 4 people) with simple, cloud-only setups, low downtime sensitivity, and someone comfortable handling basics themselves. Past 5 staff, the maths swings decisively to managed.",
  },
  {
    question: "Is managed IT worth it for a 5-person business?",
    answer:
      "Usually yes, because the biggest value at that size is prevention: patching, backup, and security that quietly stop the four-figure emergencies. At $95 per user per month ex GST, 5 users cost $475 a month, about two break-fix callouts.",
  },
  {
    question: "Can we start break-fix and switch later?",
    answer:
      "Yes, and most of our customers did exactly that, usually after an incident. The switch involves an onboarding week and no long-term commitment; plans are month-to-month.",
  },
];

export default function BreakFixPage() {
  return (
    <>
      <JsonLd
        data={articleSchema({
          title: "Break-Fix vs Managed IT Services: Which Costs Less?",
          description: "The honest comparison between hourly break-fix support and managed services.",
          path: "/guides/break-fix-vs-managed",
          datePublished: "2026-07-01",
        })}
      />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Break-fix vs Managed", path: "/guides/break-fix-vs-managed" },
        ])}
      />

      <article className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
        <h1 className="text-4xl font-extrabold tracking-tight text-ink-950 sm:text-5xl">
          Break-fix vs managed IT: which actually costs less?
        </h1>
        <p className="mt-4 text-sm text-ink-500">Updated July 2026</p>

        <div className="prose-basic mt-8">
          <p>
            <strong>
              Break-fix support costs $150 to $250 per hour in Australia and nothing
              between incidents; managed IT costs a flat $95 to $219 per user per
              month. For businesses of 5+ staff, managed almost always costs less once
              downtime is counted, because prevention is cheaper than repair.
            </strong>
          </p>

          <h2>The two models, plainly</h2>
          <p>
            Break-fix: you call when something breaks, pay by the hour, and own all
            the risk in between. Managed: a flat monthly fee covers monitoring,
            maintenance, security, and support, and the provider owns keeping things
            running.
          </p>

          <h2>The incentive problem nobody mentions</h2>
          <p>
            A break-fix provider's revenue is your downtime. Every recurring problem
            they never quite root-cause is next month's invoice. A flat-fee provider
            has the opposite incentive: your problems are their cost, so prevention
            is their profit. Neither model makes anyone a villain, but you should
            know whose interests run with yours.
          </p>

          <h2>A worked example</h2>
          <table>
            <thead>
              <tr>
                <th>Cost item (10-person firm, one bad quarter)</th>
                <th>Break-fix</th>
                <th>Managed Complete</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Monthly fees (3 months)</td>
                <td>$0</td>
                <td>$4,470 ex GST</td>
              </tr>
              <tr>
                <td>Email outage: 4 hours of support</td>
                <td>~$800</td>
                <td>Included</td>
              </tr>
              <tr>
                <td>Ransomware near-miss cleanup: 12 hours</td>
                <td>~$2,400</td>
                <td>Prevented or included</td>
              </tr>
              <tr>
                <td>10 staff idle half a day, twice (lost wages alone)</td>
                <td>~$4,000</td>
                <td>Largely avoided</td>
              </tr>
              <tr>
                <td>Quarter total</td>
                <td>~$7,200 plus the stress</td>
                <td>$4,470, predictable</td>
              </tr>
            </tbody>
          </table>
          <p>
            The numbers above are illustrative and deliberately conservative; a real
            ransomware event, not a near-miss, routinely costs Australian SMBs tens of
            thousands. The pattern is the point: break-fix costs arrive as spikes at
            the worst moments, managed costs arrive as a flat line you can budget.
          </p>

          <h2>When break-fix genuinely makes sense</h2>
          <ul>
            <li>1 to 4 staff, fully cloud, no compliance exposure.</li>
            <li>Downtime is an inconvenience, not lost revenue.</li>
            <li>Someone in the business enjoys being the unofficial IT person.</li>
          </ul>
          <p>
            Past 5 staff, or the first time an outage costs you a day of trading,
            the flat line wins. See exactly what it would cost your team on the{" "}
            <Link href="/pricing">pricing page</Link> or get an{" "}
            <Link href="/quote">instant quote</Link>.
          </p>
        </div>
      </article>

      <Faq faqs={faqs} />
      <Cta />
    </>
  );
}
