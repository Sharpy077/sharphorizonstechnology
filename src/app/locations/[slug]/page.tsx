import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getLocation, locationPages } from "@/lib/locations";
import { Cta } from "@/components/Cta";
import { Faq } from "@/components/Faq";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema, serviceSchema } from "@/lib/schema";
import { plans } from "@/lib/plans";
import { formatAud } from "@/lib/pricing";

export function generateStaticParams() {
  return locationPages.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const page = getLocation(params.slug);
  if (!page) return {};
  return {
    title: page.title,
    description: page.metaDescription,
    alternates: { canonical: `/locations/${page.slug}` },
  };
}

export default function LocationPage({ params }: { params: { slug: string } }) {
  const page = getLocation(params.slug);
  if (!page) notFound();

  const faqs = [
    {
      question: `Do you provide on-site IT support in ${page.suburb}?`,
      answer: `Yes. Day-to-day support is remote-first because it is faster, and on-site visits across ${page.suburb} and surrounding areas are available when hardware genuinely needs hands, either ad hoc or via the on-site support pack.`,
    },
    {
      question: `What does managed IT support cost in ${page.suburb}?`,
      answer: `The same transparent price as everywhere else we serve: $95, $149, or $219 per user per month ex GST depending on plan, published in full on our pricing page. Location does not change the price because delivery is remote-first.`,
    },
    {
      question: "How fast is your response time?",
      answer: "Managed Complete and Secure Plus carry a guaranteed 4-hour business-hours response, with a 1-hour critical response on Secure Plus. Remote resolution means no waiting for a technician to cross town.",
    },
  ];

  const related = locationPages
    .filter((p) => p.slug !== page.slug && (p.suburb === page.suburb || (page.industry && p.industry === page.industry)))
    .slice(0, 5);

  return (
    <>
      <JsonLd
        data={serviceSchema({
          name: page.title,
          description: page.metaDescription,
          path: `/locations/${page.slug}`,
        })}
      />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Areas We Serve", path: "/locations" },
          { name: page.title, path: `/locations/${page.slug}` },
        ])}
      />

      <section className="bg-ink-950">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
          <h1 className="max-w-3xl text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
            {page.title}
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-ink-300">
            Proactive managed IT with transparent published pricing from{" "}
            {formatAud(Math.min(...plans.map((p) => p.monthlyPerUser)))} per user per
            month ex GST, a 4-hour response guarantee, and a Melbourne local team.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link href="/pricing" className="rounded-lg bg-horizon-600 px-6 py-3 font-semibold text-white transition hover:bg-horizon-500">
              See Pricing
            </Link>
            <Link href="/quote" className="rounded-lg border border-ink-600 px-6 py-3 font-semibold text-white transition hover:bg-ink-900">
              Get an Instant Quote
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
        <h2 className="text-3xl font-bold tracking-tight text-ink-950">
          IT support that knows {page.suburb}
        </h2>
        <p className="mt-4 leading-relaxed text-ink-600">{page.localContext}</p>

        {page.industryPain && (
          <>
            <h2 className="mt-10 text-3xl font-bold tracking-tight text-ink-950">
              What {page.industry?.toLowerCase()} need from IT
            </h2>
            <p className="mt-4 leading-relaxed text-ink-600">{page.industryPain}</p>
          </>
        )}

        <div className="mt-10 rounded-xl border border-horizon-200 bg-horizon-50 p-6">
          <h3 className="font-semibold text-ink-950">Same service, same published price, everywhere</h3>
          <p className="mt-2 leading-relaxed text-ink-700">
            Because delivery is remote-first, a business in {page.suburb} gets exactly
            the same response times and pricing as one next door to our office. Plans
            run {plans.map((p) => `${p.name} at ${formatAud(p.monthlyPerUser)}`).join(", ")}{" "}
            per user per month ex GST, all self-serve on the pricing page.
          </p>
        </div>

        {related.length > 0 && (
          <div className="mt-10">
            <h3 className="font-semibold text-ink-950">Nearby and related</h3>
            <div className="mt-3 flex flex-wrap gap-3">
              {related.map((r) => (
                <Link
                  key={r.slug}
                  href={`/locations/${r.slug}`}
                  className="rounded-full border border-ink-200 px-4 py-2 text-sm font-medium text-ink-700 transition hover:border-horizon-400 hover:text-horizon-700"
                >
                  {r.title}
                </Link>
              ))}
            </div>
          </div>
        )}
      </section>

      <Faq faqs={faqs} heading={`${page.suburb} questions`} />
      <Cta />
    </>
  );
}
