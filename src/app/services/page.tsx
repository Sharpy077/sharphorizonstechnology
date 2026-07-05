import type { Metadata } from "next";
import Link from "next/link";
import { services } from "@/lib/services";
import { Cta } from "@/components/Cta";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Services | Managed IT, Security, Microsoft 365, Backup, Hardware",
  description:
    "Five service pillars, one flat monthly price: managed IT support, cybersecurity, Microsoft 365 management, backup and continuity, and hardware supply.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <JsonLd
          data={breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
          ])}
        />
        <h1 className="text-4xl font-extrabold tracking-tight text-ink-950 sm:text-5xl">
          Everything your IT needs, one flat price
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-ink-600">
          Five pillars, delivered remote-first and automated wherever automation does
          it better. All of it included in per-user plans starting at $95 per month ex GST.
        </p>
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {services.map((s) => (
            <Link
              key={s.slug}
              href={`/services/${s.slug}`}
              className="group rounded-2xl border border-ink-100 p-8 transition hover:border-horizon-300 hover:shadow-md"
            >
              <h2 className="text-xl font-bold text-ink-950 group-hover:text-horizon-700">
                {s.name}
              </h2>
              <p className="mt-3 leading-relaxed text-ink-600">{s.heroSub}</p>
              <span className="mt-4 inline-block font-semibold text-horizon-700">
                Learn more →
              </span>
            </Link>
          ))}
        </div>
      </section>
      <Cta />
    </>
  );
}
