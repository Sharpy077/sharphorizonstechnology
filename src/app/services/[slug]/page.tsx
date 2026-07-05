import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getService, services } from "@/lib/services";
import { Cta } from "@/components/Cta";
import { Faq } from "@/components/Faq";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema, serviceSchema } from "@/lib/schema";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const service = getService(params.slug);
  if (!service) return {};
  return {
    title: service.metaTitle,
    description: service.metaDescription,
    alternates: { canonical: `/services/${service.slug}` },
  };
}

export default function ServiceDetailPage({ params }: { params: { slug: string } }) {
  const service = getService(params.slug);
  if (!service) notFound();

  const related = services.filter((s) => s.slug !== service.slug).slice(0, 3);

  return (
    <>
      <JsonLd
        data={serviceSchema({
          name: service.name,
          description: service.metaDescription,
          path: `/services/${service.slug}`,
        })}
      />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: service.name, path: `/services/${service.slug}` },
        ])}
      />

      {/* Hero with direct answer for AEO */}
      <section className="bg-ink-950">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
          <p className="text-sm font-semibold uppercase tracking-wide text-horizon-400">
            {service.name}
          </p>
          <h1 className="mt-3 max-w-3xl text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
            {service.heroHeadline}
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-ink-300">
            {service.directAnswer}
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/pricing"
              className="rounded-lg bg-horizon-600 px-6 py-3 font-semibold text-white transition hover:bg-horizon-500"
            >
              See Pricing
            </Link>
            <Link
              href="/quote"
              className="rounded-lg border border-ink-600 px-6 py-3 font-semibold text-white transition hover:bg-ink-900"
            >
              Get an Instant Quote
            </Link>
          </div>
        </div>
      </section>

      {/* Problem */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <h2 className="text-3xl font-bold tracking-tight text-ink-950">
          {service.problem.heading}
        </h2>
        <div className="mt-4 max-w-3xl space-y-4">
          {service.problem.body.map((para) => (
            <p key={para.slice(0, 40)} className="leading-relaxed text-ink-600">
              {para}
            </p>
          ))}
        </div>
      </section>

      {/* Solution */}
      <section className="bg-ink-50">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
          <h2 className="text-3xl font-bold tracking-tight text-ink-950">
            {service.solution.heading}
          </h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {service.solution.points.map((point) => (
              <div key={point.title} className="rounded-xl border border-ink-100 bg-white p-6">
                <h3 className="font-semibold text-ink-950">{point.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-600">{point.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <h2 className="text-3xl font-bold tracking-tight text-ink-950">How it works</h2>
        <ol className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {service.process.map((step, i) => (
            <li key={step.title} className="rounded-xl border border-ink-100 p-6">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-horizon-700 text-sm font-bold text-white">
                {i + 1}
              </span>
              <h3 className="mt-3 font-semibold text-ink-950">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-600">{step.body}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Proof and pricing pointer */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-xl border border-ink-100 bg-ink-50 p-6">
            <h3 className="font-semibold text-ink-950">Why trust us with this</h3>
            <p className="mt-2 leading-relaxed text-ink-600">{service.proof}</p>
          </div>
          <div className="rounded-xl border border-horizon-200 bg-horizon-50 p-6">
            <h3 className="font-semibold text-ink-950">What it costs</h3>
            <p className="mt-2 leading-relaxed text-ink-700">{service.pricingPointer}</p>
            <Link href="/pricing" className="mt-3 inline-block font-semibold text-horizon-700 hover:underline">
              Full pricing →
            </Link>
          </div>
        </div>

        <div className="mt-10">
          <h3 className="font-semibold text-ink-950">Related services</h3>
          <div className="mt-3 flex flex-wrap gap-3">
            {related.map((r) => (
              <Link
                key={r.slug}
                href={`/services/${r.slug}`}
                className="rounded-full border border-ink-200 px-4 py-2 text-sm font-medium text-ink-700 transition hover:border-horizon-400 hover:text-horizon-700"
              >
                {r.shortName}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Faq faqs={service.faqs} heading={`${service.shortName} questions`} />
      <Cta />
    </>
  );
}
