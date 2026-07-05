import type { Metadata } from "next";
import Link from "next/link";
import { locationPages } from "@/lib/locations";

export const metadata: Metadata = {
  title: "Areas We Serve | IT Support Across Greater Melbourne",
  description:
    "Managed IT support across greater Melbourne and Geelong, delivered remote-first with on-site visits when hardware needs hands.",
  alternates: { canonical: "/locations" },
};

export default function LocationsIndexPage() {
  const suburbPages = locationPages.filter((p) => !p.industry);
  const industryPages = locationPages.filter((p) => p.industry);

  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
      <h1 className="text-4xl font-extrabold tracking-tight text-ink-950 sm:text-5xl">
        Areas we serve
      </h1>
      <p className="mt-4 max-w-2xl text-lg text-ink-600">
        Delivery is remote-first, so day-to-day support is equally fast everywhere.
        On-site visits cover greater Melbourne and Geelong.
      </p>

      <h2 className="mt-12 text-2xl font-bold text-ink-950">By area</h2>
      <div className="mt-4 flex flex-wrap gap-3">
        {suburbPages.map((p) => (
          <Link
            key={p.slug}
            href={`/locations/${p.slug}`}
            className="rounded-full border border-ink-200 px-4 py-2 text-sm font-medium text-ink-700 transition hover:border-horizon-400 hover:text-horizon-700"
          >
            {p.suburb}
          </Link>
        ))}
      </div>

      <h2 className="mt-12 text-2xl font-bold text-ink-950">By industry and area</h2>
      <div className="mt-4 flex flex-wrap gap-3">
        {industryPages.map((p) => (
          <Link
            key={p.slug}
            href={`/locations/${p.slug}`}
            className="rounded-full border border-ink-200 px-4 py-2 text-sm font-medium text-ink-700 transition hover:border-horizon-400 hover:text-horizon-700"
          >
            {p.industry}, {p.suburb}
          </Link>
        ))}
      </div>
    </section>
  );
}
