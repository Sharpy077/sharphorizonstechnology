import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "Terms of service for Sharp Horizons Technology managed IT plans: month-to-month billing, response guarantees, fair use, and cancellation.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <h1 className="text-4xl font-extrabold tracking-tight text-ink-950">Terms of Service</h1>
      <p className="mt-2 text-sm text-ink-500">
        Last updated: July 2026. This is a working draft for review by an Australian
        legal practitioner before launch.
      </p>
      <div className="prose-basic mt-8">
        <h2>1. The agreement</h2>
        <p>
          These terms govern managed services provided by {site.legalName} (ABN{" "}
          {site.abn}) to business customers. By subscribing to a plan you agree to
          these terms. Our services are supplied for business purposes; to the extent
          the Australian Consumer Law applies, nothing in these terms excludes rights
          that cannot be excluded.
        </p>
        <h2>2. Plans and billing</h2>
        <ul>
          <li>Plans are billed per user per month, in advance, via Stripe. Prices are ex GST; GST is added at invoicing.</li>
          <li>A 5-user minimum applies to all plans. Seat counts can be changed at any time through the billing portal and are pro-rated.</li>
          <li>Monthly plans renew month-to-month with no lock-in. Annual plans are billed 12 months in advance at a 10% discount and renew annually.</li>
          <li>Microsoft and other third-party licences are passed through at cost and billed alongside your plan.</li>
        </ul>
        <h2>3. Response time guarantee</h2>
        <p>
          On Managed Complete and Secure Plus, we guarantee a first human response
          within 4 business hours for requests logged during business hours (8:30am
          to 5:30pm Melbourne time, business days). Secure Plus adds a 1-hour response
          target for critical issues. If we miss the guarantee and you notify us, we
          will credit that month's plan fee for the affected user. This credit is the
          sole remedy for a missed response target.
        </p>
        <h2>4. Fair use</h2>
        <p>
          Remote Essentials helpdesk support is subject to fair use of 1 hour per user
          per month averaged across your team. Unlimited support on higher plans covers
          business-as-usual requests; projects (migrations, office moves, new systems)
          are quoted separately as fixed-price work.
        </p>
        <h2>5. Customer responsibilities</h2>
        <ul>
          <li>Maintain accurate contact and billing details.</li>
          <li>Permit installation of our management and security agents on covered devices.</li>
          <li>Do not knowingly interfere with security controls we deploy.</li>
        </ul>
        <h2>6. Data and confidentiality</h2>
        <p>
          Your data remains yours. We access systems only as needed to deliver
          services, treat all customer information as confidential, and handle
          personal information under our Privacy Policy. On termination we return or
          destroy credentials and provide reasonable transition assistance.
        </p>
        <h2>7. Cancellation</h2>
        <p>
          Monthly plans can be cancelled any time via the billing portal, effective at
          the end of the current billing period. Annual plans run to the end of the
          prepaid term. No cancellation fees apply.
        </p>
        <h2>8. Liability</h2>
        <p>
          To the maximum extent permitted by law, our aggregate liability in any
          12-month period is capped at the fees paid for services in that period, and
          we are not liable for indirect or consequential loss. Nothing limits
          liability that cannot lawfully be limited.
        </p>
        <h2>9. Changes</h2>
        <p>
          We may update these terms with 30 days' notice. Price changes take effect at
          your next renewal, never mid-term.
        </p>
      </div>
    </section>
  );
}
