import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Sharp Horizons Technology collects, uses, and protects personal information under the Australian Privacy Act 1988.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <h1 className="text-4xl font-extrabold tracking-tight text-ink-950">Privacy Policy</h1>
      <p className="mt-2 text-sm text-ink-500">
        Last updated: July 2026. This is a working draft for review by an Australian
        legal practitioner before launch.
      </p>
      <div className="prose-basic mt-8">
        <p>
          {site.legalName} (ABN {site.abn}) ("we", "us") is committed to protecting
          your privacy in accordance with the Privacy Act 1988 (Cth) and the
          Australian Privacy Principles (APPs).
        </p>
        <h2>What we collect</h2>
        <ul>
          <li>Contact details you provide: name, business name, email, phone.</li>
          <li>Billing information processed by our payment provider, Stripe. We do not store card numbers.</li>
          <li>Quote calculator inputs (team size, industry, pain points) when you request an emailed quote.</li>
          <li>Service delivery data for managed customers: device inventory, system logs, support tickets.</li>
          <li>Website analytics collected in aggregate.</li>
        </ul>
        <h2>Why we collect it</h2>
        <ul>
          <li>To provide and bill for managed IT services.</li>
          <li>To respond to enquiries and send quotes you request.</li>
          <li>To send service communications and, with consent, occasional marketing you can opt out of at any time.</li>
          <li>To meet legal obligations, including tax and record-keeping requirements.</li>
        </ul>
        <h2>Disclosure</h2>
        <p>
          We do not sell personal information. We share it only with service providers
          necessary to deliver our services (for example Stripe for payments, our email
          provider for transactional mail, and monitoring platform vendors), each bound
          by their own privacy obligations, and where required by law. Some providers
          may store data outside Australia; where they do, we take reasonable steps to
          ensure APP-comparable protection.
        </p>
        <h2>Security</h2>
        <p>
          We apply the same controls we sell: encryption in transit and at rest,
          multi-factor authentication, least-privilege access, and logging. No system
          is perfectly secure, but ours are professionally defended.
        </p>
        <h2>Data breaches</h2>
        <p>
          We comply with the Notifiable Data Breaches scheme. If a breach involving
          your personal information is likely to result in serious harm, we will
          notify you and the OAIC as required.
        </p>
        <h2>Access and correction</h2>
        <p>
          You may request access to, or correction of, personal information we hold
          about you by emailing {site.email}. We respond within 30 days.
        </p>
        <h2>Complaints</h2>
        <p>
          Complaints can be directed to {site.email}. If you are not satisfied with
          our response, you may contact the Office of the Australian Information
          Commissioner (oaic.gov.au).
        </p>
      </div>
    </section>
  );
}
