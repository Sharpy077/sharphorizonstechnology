import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Contact | Talk to a Melbourne Human",
  description:
    "Contact Sharp Horizons Technology: email, phone, or book a 30-minute remote consult. Melbourne based, remote-first, Australia-wide.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ])}
      />
      <h1 className="text-4xl font-extrabold tracking-tight text-ink-950 sm:text-5xl">
        Talk to a human
      </h1>
      <p className="mt-4 max-w-2xl text-lg text-ink-600">
        No call centres, no ticket black holes. Email, call, or book a time that suits
        you. If you just want a price, you do not even need us:{" "}
        <Link href="/quote" className="font-semibold text-horizon-700 hover:underline">
          the instant quote calculator
        </Link>{" "}
        gives you the real number.
      </p>

      <div className="mt-10 grid gap-6 sm:grid-cols-3">
        <div className="rounded-xl border border-ink-100 p-6">
          <h2 className="font-semibold text-ink-950">Email</h2>
          <p className="mt-2 text-sm text-ink-600">Answered within 4 business hours.</p>
          <a href={`mailto:${site.email}`} className="mt-3 block font-semibold text-horizon-700 hover:underline">
            {site.email}
          </a>
        </div>
        <div className="rounded-xl border border-ink-100 p-6">
          <h2 className="font-semibold text-ink-950">Phone</h2>
          <p className="mt-2 text-sm text-ink-600">Business hours, Melbourne time.</p>
          <p className="mt-3 font-semibold text-ink-900">{site.phone}</p>
          <p className="text-xs text-ink-500">(placeholder number)</p>
        </div>
        <div className="rounded-xl border border-ink-100 p-6">
          <h2 className="font-semibold text-ink-950">Book a consult</h2>
          <p className="mt-2 text-sm text-ink-600">
            30 minutes, remote, free, zero obligation.
          </p>
          <a
            href="https://calendly.com/sharphorizons/30min"
            className="mt-3 block font-semibold text-horizon-700 hover:underline"
            rel="noopener"
          >
            Pick a time →
          </a>
          <p className="text-xs text-ink-500">(placeholder booking link)</p>
        </div>
      </div>

      <div className="mt-10 rounded-xl border border-ink-100 bg-ink-50 p-6">
        <h2 className="font-semibold text-ink-950">Office</h2>
        <p className="mt-2 text-sm text-ink-600">
          {site.address.streetAddress}, {site.address.locality} {site.address.region}{" "}
          {site.address.postalCode} (placeholder address). We work remote-first;
          meetings by appointment.
        </p>
      </div>
    </section>
  );
}
