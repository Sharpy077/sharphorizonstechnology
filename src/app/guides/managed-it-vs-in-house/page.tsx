import type { Metadata } from "next";
import Link from "next/link";
import { Cta } from "@/components/Cta";
import { Faq } from "@/components/Faq";
import { JsonLd } from "@/components/JsonLd";
import { articleSchema, breadcrumbSchema } from "@/lib/schema";
import { InHouseCalculator } from "@/components/InHouseCalculator";

export const metadata: Metadata = {
  title: "Managed IT vs In-House IT: Cost Calculator (Australia 2026)",
  description:
    "An in-house IT hire costs $120,000+ per year fully loaded. Managed IT for a 20-person team costs around $36,000. Compare properly with our transparent calculator.",
  alternates: { canonical: "/guides/managed-it-vs-in-house" },
};

const faqs = [
  {
    question: "At what size does hiring in-house IT make sense?",
    answer:
      "Usually somewhere between 60 and 100 staff, and even then most businesses keep a managed provider alongside the hire for after-hours monitoring, security operations, and leave cover. Below 50 staff, a dedicated hire is idle capacity most of the week.",
  },
  {
    question: "What does an in-house IT person cost in Australia?",
    answer:
      "A capable IT generalist in Melbourne costs roughly $85,000 to $110,000 base, or $110,000 to $140,000 fully loaded with superannuation and on-costs, before the security and management tooling they still need to buy.",
  },
  {
    question: "Can we have both?",
    answer:
      "Yes, and larger SMBs often should. A common pattern is an internal coordinator or power user handling day-to-day questions with a managed provider behind them doing monitoring, security, patching, and escalations.",
  },
  {
    question: "What does a managed provider not do that an employee would?",
    answer:
      "Walk to a desk, run the office AV, and absorb undefined odd jobs. If daily physical presence matters to your operation, factor that honestly; for most sub-50-person businesses it does not justify a full salary.",
  },
];

export default function InHousePage() {
  return (
    <>
      <JsonLd
        data={articleSchema({
          title: "Managed IT vs In-House IT: Cost Calculator",
          description: "Compare the true cost of an in-house IT hire against managed services.",
          path: "/guides/managed-it-vs-in-house",
          datePublished: "2026-07-01",
        })}
      />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Managed IT vs In-house", path: "/guides/managed-it-vs-in-house" },
        ])}
      />

      <article className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
        <h1 className="text-4xl font-extrabold tracking-tight text-ink-950 sm:text-5xl">
          Managed IT vs in-house IT: the honest comparison
        </h1>
        <p className="mt-4 text-sm text-ink-500">Updated July 2026</p>
        <div className="prose-basic mt-8">
          <p>
            <strong>
              For a business under about 50 staff, managed IT is usually one third to
              one half the cost of an in-house hire, with broader coverage. A fully
              loaded IT generalist costs $110,000 to $140,000 a year in Melbourne;
              managed IT for a 20-person team runs about $36,000 a year ex GST.
            </strong>
          </p>
          <p>
            The salary is only the visible cost. An in-house hire also needs the same
            monitoring, security, and backup tooling a provider brings ($40 to $60 per
            user per month at retail), takes leave, gets sick, resigns with everything
            in their head, and cannot watch alerts at 3am. One person is a single
            point of failure whose knowledge walks out the door with them.
          </p>
          <p>
            In-house wins on physical presence and total immersion in your business.
            If you run a 70-person operation with a warehouse and constant AV needs,
            hire someone, and we will happily be the escalation layer behind them.
          </p>
        </div>

        <div className="mt-10">
          <InHouseCalculator />
        </div>

        <div className="prose-basic mt-10">
          <h2>What the calculator does not capture</h2>
          <ul>
            <li>Coverage: a provider's team never takes simultaneous annual leave.</li>
            <li>Depth: no single hire is strong across networking, security, M365, and hardware at once.</li>
            <li>Continuity: documentation and monitoring persist through any staff change, theirs or ours.</li>
            <li>Recruitment: IT hiring takes months and mis-hires are expensive.</li>
          </ul>
          <p>
            Want the exact managed number for your team? The{" "}
            <Link href="/quote">instant quote calculator</Link> gives it to you in a
            minute, GST included.
          </p>
        </div>
      </article>

      <Faq faqs={faqs} />
      <Cta />
    </>
  );
}
