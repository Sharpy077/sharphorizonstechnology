import type { Metadata } from "next";
import Link from "next/link";
import { Cta } from "@/components/Cta";
import { Faq } from "@/components/Faq";
import { JsonLd } from "@/components/JsonLd";
import { articleSchema, breadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Managed IT Pricing in Australia (2026): Real Numbers",
  description:
    "What managed IT support actually costs in Australia in 2026: $100 to $250 per user per month, what drives the price, and what cheap quotes leave out. With real published prices.",
  alternates: { canonical: "/guides/managed-it-pricing-australia" },
};

const guideFaqs = [
  {
    question: "How much does managed IT support cost per user in Australia?",
    answer:
      "In 2026, quality managed IT support in Australia costs $100 to $250 per user per month, with most SMB environments landing between $140 and $180. Sharp Horizons charges $95 to $219 per user per month ex GST depending on tier.",
  },
  {
    question: "Why do some providers quote under $100 per user?",
    answer:
      "Almost always because something important is excluded: endpoint detection and response, backup, security training, or after-hours cover. Ask specifically what happens after ransomware, and who pays for the recovery hours.",
  },
  {
    question: "How much does a managed server cost per month?",
    answer:
      "Server management is typically an add-on at $100 to $300 per server per month in Australia. Sharp Horizons charges $199 per server per month ex GST including monitoring, patching, and backup.",
  },
  {
    question: "Is GST included in managed IT prices?",
    answer:
      "Business IT services in Australia are almost always quoted ex GST. Add 10% for the invoice total. Any provider quote you compare should state this clearly; ours do.",
  },
  {
    question: "What is a fair price for a 10-person business?",
    answer:
      "For a 10-person business with no servers, expect $1,000 to $1,800 ex GST per month for a complete service. On Sharp Horizons Managed Complete it is exactly $1,490 ex GST, calculated live on our pricing page.",
  },
];

export default function PricingGuidePage() {
  return (
    <>
      <JsonLd
        data={articleSchema({
          title: "Managed IT Pricing in Australia (2026): Real Numbers",
          description:
            "What managed IT support actually costs in Australia in 2026, with real published prices.",
          path: "/guides/managed-it-pricing-australia",
          datePublished: "2026-07-01",
        })}
      />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Guides", path: "/guides/managed-it-pricing-australia" },
          { name: "Managed IT Pricing in Australia", path: "/guides/managed-it-pricing-australia" },
        ])}
      />

      <article className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
        <h1 className="text-4xl font-extrabold tracking-tight text-ink-950 sm:text-5xl">
          Managed IT pricing in Australia: the real numbers
        </h1>
        <p className="mt-4 text-sm text-ink-500">Updated July 2026</p>

        <div className="prose-basic mt-8">
          <p>
            <strong>
              Managed IT support in Australia costs $100 to $250 per user per month in
              2026, with most small business environments landing between $140 and
              $180. Anything well under $100 almost certainly excludes security,
              backup, or after-hours support.
            </strong>{" "}
            That is the straight answer nearly every provider makes you sit through a
            sales call to hear. Here is the detail.
          </p>

          <h2>Why per user per month?</h2>
          <p>
            Per-user pricing has become the Australian standard because it scales with
            the thing that actually drives support load: people. Each person brings a
            computer, a mailbox, logins, and questions. Per-device pricing lingers in
            older contracts, but per-user is what you should expect and compare on.
          </p>

          <h2>What the market actually charges</h2>
          <table>
            <thead>
              <tr>
                <th>Service level</th>
                <th>Typical Australian price (ex GST)</th>
                <th>What is included</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Basic / essentials</td>
                <td>$100 to $140 per user</td>
                <td>Monitoring, patching, endpoint protection, M365 management, capped or pay-per-incident helpdesk</td>
              </tr>
              <tr>
                <td>Standard / complete</td>
                <td>$140 to $180 per user</td>
                <td>Everything above plus unlimited remote support, security training, DNS filtering, password management</td>
              </tr>
              <tr>
                <td>Premium / secure</td>
                <td>$180 to $250 per user</td>
                <td>Everything above plus advanced security (MDR), compliance support, faster SLAs, vCIO strategy input</td>
              </tr>
              <tr>
                <td>Server management</td>
                <td>$100 to $300 per server</td>
                <td>Monitoring, patching, backup per physical or virtual server, usually an add-on</td>
              </tr>
            </tbody>
          </table>

          <h2>Our prices, in the same table</h2>
          <p>
            We publish ours, so here they are for direct comparison. All ex GST, per
            user per month, 5-user minimum, month-to-month:
          </p>
          <table>
            <thead>
              <tr>
                <th>Sharp Horizons plan</th>
                <th>Price</th>
                <th>Notes</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Remote Essentials</td>
                <td>$95 per user</td>
                <td>Includes EDR, email security, and M365 backup, the things cheap plans quietly drop</td>
              </tr>
              <tr>
                <td>Managed Complete</td>
                <td>$149 per user</td>
                <td>Unlimited remote support with a 4-hour response guarantee</td>
              </tr>
              <tr>
                <td>Secure Plus</td>
                <td>$219 per user</td>
                <td>MDR, Essential Eight reporting, compliance support, 1-hour critical SLA</td>
              </tr>
              <tr>
                <td>Managed server add-on</td>
                <td>$199 per server</td>
                <td>Monitoring, patching, and backup included</td>
              </tr>
            </tbody>
          </table>
          <p>
            We can sit at the sharp end of each band because delivery is remote-first
            and heavily automated, not because anything is missing. The full inclusion
            list is on the <Link href="/pricing">pricing page</Link>, where a
            calculator gives you your exact total including GST.
          </p>

          <h2>The questions that expose a cheap quote</h2>
          <ul>
            <li>Is EDR (modern endpoint detection) included, or just antivirus?</li>
            <li>Is Microsoft 365 backed up independently? Microsoft does not do this for you.</li>
            <li>Is helpdesk unlimited? If capped, what is the hourly rate after the cap?</li>
            <li>What is the guaranteed response time, and what happens when it is missed?</li>
            <li>Are projects (migrations, new starters' devices) included or quoted separately?</li>
            <li>Is there a lock-in contract, and what does exiting cost?</li>
          </ul>

          <h2>What a 10-person business should budget</h2>
          <p>
            A typical 10-person professional services firm with no servers should
            budget $1,000 to $1,800 ex GST per month for complete managed IT. On our
            Managed Complete plan the exact figure is $1,490 ex GST ($1,639 inc GST).
            Add a server and it is $1,689 ex GST. You can verify those numbers
            yourself in the <Link href="/quote">instant quote calculator</Link>, which
            is rather the point of publishing them.
          </p>
        </div>
      </article>

      <Faq faqs={guideFaqs} heading="Pricing questions people actually ask" />
      <Cta />
    </>
  );
}
