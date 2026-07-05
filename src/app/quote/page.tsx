import type { Metadata } from "next";
import { QuoteCalculator } from "@/components/QuoteCalculator";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Instant Quote | Know Your IT Cost in 60 Seconds",
  description:
    "Answer four questions and get an exact managed IT quote for your business, itemised with GST. No sales call, no email required to see the number.",
  alternates: { canonical: "/quote" },
};

export default function QuotePage() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Instant Quote", path: "/quote" },
        ])}
      />
      <div className="mx-auto max-w-3xl text-center">
        <h1 className="text-4xl font-extrabold tracking-tight text-ink-950 sm:text-5xl">
          Your IT cost, in 60 seconds
        </h1>
        <p className="mt-4 text-lg text-ink-600">
          Four questions, one exact number. You do not even need to give us your email
          to see it.
        </p>
      </div>
      <div className="mt-12">
        <QuoteCalculator />
      </div>
    </section>
  );
}
