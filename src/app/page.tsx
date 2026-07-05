import type { Metadata } from "next";
import Link from "next/link";
import { Cta } from "@/components/Cta";
import { Faq } from "@/components/Faq";
import { homeFaqs } from "@/lib/faqs";
import { services } from "@/lib/services";
import { formatAud } from "@/lib/pricing";
import { plans } from "@/lib/plans";

export const metadata: Metadata = {
  title: "IT That Just Works. Guaranteed. | Managed IT Support Melbourne",
  description:
    "Proactive managed IT support for Melbourne small business. Transparent published pricing from $95 per user per month ex GST, 4-hour response guarantee, local team.",
  alternates: { canonical: "/" },
};

const trustBadges = [
  {
    title: "4-hour response guarantee",
    body: "Every business-hours request answered within 4 hours, or that month's support fee is credited.",
  },
  {
    title: "Transparent published pricing",
    body: "Every price on the website. Calculate your exact cost and sign up without a single sales call.",
  },
  {
    title: "Melbourne local team",
    body: "16+ years of enterprise experience across defence, banking, healthcare, and government, applied to SMBs.",
  },
];

const painPoints = [
  {
    title: "The invoice roulette",
    body: "Every IT bill is a surprise because your provider charges by the hour and problems are their revenue. You cannot budget for chaos.",
  },
  {
    title: "The waiting game",
    body: "Something breaks, you call, you wait. Days pass. Your team works around broken systems while 'the IT guy' gets to you eventually.",
  },
  {
    title: "The quiet risks",
    body: "Nobody is checking your backups. MFA is half-rolled-out. Patches are months behind. You will find out the hard way, at the worst time.",
  },
];

const steps = [
  {
    step: "1",
    title: "Get your price online",
    body: "Use the pricing calculator or instant quote. Real numbers, itemised, GST shown. No call required.",
  },
  {
    step: "2",
    title: "Sign up in minutes",
    body: "Checkout online with per-seat billing. Month-to-month, cancel any time, annual option if you want the discount.",
  },
  {
    step: "3",
    title: "Onboarding week",
    body: "We deploy monitoring, secure your accounts, set up backup, and document everything. Zero downtime for your team.",
  },
  {
    step: "4",
    title: "IT just works",
    body: "Problems get caught before you see them. When you do need help, a Melbourne human answers within 4 hours, guaranteed.",
  },
];

export default function HomePage() {
  const fromPrice = Math.min(...plans.map((p) => p.monthlyPerUser));

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-ink-950">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(27,110,245,0.25),transparent_60%)]" />
        <div className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:py-32">
          <div className="max-w-3xl">
            <p className="mb-4 inline-block rounded-full border border-horizon-500/40 bg-horizon-500/10 px-4 py-1 text-sm font-medium text-horizon-300">
              Managed IT for Melbourne businesses with 5 to 50 staff
            </p>
            <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-6xl">
              IT That Just Works.{" "}
              <span className="text-horizon-400">Guaranteed.</span>
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-300 sm:text-xl">
              Proactive support that catches problems before your team does, from a
              Melbourne crew that publishes its prices. From {formatAud(fromPrice)} per
              user per month ex GST.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/pricing"
                className="rounded-lg bg-horizon-600 px-6 py-3 font-semibold text-white shadow-lg transition hover:bg-horizon-500"
              >
                See Pricing
              </Link>
              <Link
                href="/quote"
                className="rounded-lg border border-ink-600 px-6 py-3 font-semibold text-white transition hover:border-ink-400 hover:bg-ink-900"
              >
                Get an Instant Quote
              </Link>
            </div>
          </div>

          <div className="mt-16 grid gap-6 sm:grid-cols-3">
            {trustBadges.map((badge) => (
              <div key={badge.title} className="rounded-xl border border-ink-800 bg-ink-900/60 p-5">
                <h2 className="font-semibold text-white">{badge.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-ink-400">{badge.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Problem, agitate, solution */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <div className="max-w-3xl">
          <h2 className="text-3xl font-bold tracking-tight text-ink-950 sm:text-4xl">
            Sound familiar?
          </h2>
          <p className="mt-4 text-lg text-ink-600">
            Most small businesses do not have an IT problem. They have an IT model
            problem: reactive, hourly-billed support that profits from things breaking.
          </p>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {painPoints.map((p) => (
            <div key={p.title} className="rounded-xl border border-ink-100 bg-ink-50 p-6">
              <h3 className="font-semibold text-ink-950">{p.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-600">{p.body}</p>
            </div>
          ))}
        </div>
        <div className="mt-10 rounded-xl border border-horizon-200 bg-horizon-50 p-6 sm:p-8">
          <h3 className="text-xl font-bold text-ink-950">We flipped the model</h3>
          <p className="mt-2 max-w-3xl leading-relaxed text-ink-700">
            One flat price per person covers monitoring, security, maintenance, and
            support. When your systems run smoothly, we both win. That is the whole
            business model, and it is why we can guarantee response times and publish
            our prices.
          </p>
        </div>
      </section>

      {/* How it works */}
      <section className="bg-ink-50">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
          <h2 className="text-3xl font-bold tracking-tight text-ink-950 sm:text-4xl">
            How it works
          </h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s) => (
              <div key={s.step} className="rounded-xl border border-ink-100 bg-white p-6">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-horizon-700 font-bold text-white">
                  {s.step}
                </span>
                <h3 className="mt-4 font-semibold text-ink-950">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-600">{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services overview */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-ink-950 sm:text-4xl">
              What we look after
            </h2>
            <p className="mt-3 max-w-2xl text-ink-600">
              Five pillars, one flat monthly price. Everything is delivered remote-first
              and automated wherever automation does it better.
            </p>
          </div>
          <Link href="/services" className="font-semibold text-horizon-700 hover:text-horizon-800">
            All services →
          </Link>
        </div>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <Link
              key={s.slug}
              href={`/services/${s.slug}`}
              className="group rounded-xl border border-ink-100 p-6 transition hover:border-horizon-300 hover:shadow-md"
            >
              <h3 className="font-semibold text-ink-950 group-hover:text-horizon-700">
                {s.name}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-600">{s.heroSub}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Testimonials placeholder */}
      <section className="bg-ink-50">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
          <h2 className="text-3xl font-bold tracking-tight text-ink-950">
            What clients say
          </h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="rounded-xl border border-dashed border-ink-300 bg-white p-6">
                <p className="text-sm italic text-ink-400">
                  [Placeholder: real client testimonial to be added here with written
                  permission. No fabricated reviews on this site, ever.]
                </p>
                <p className="mt-4 text-sm font-semibold text-ink-400">
                  [Client name, business, suburb]
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Faq faqs={homeFaqs} />
      <Cta />
    </>
  );
}
