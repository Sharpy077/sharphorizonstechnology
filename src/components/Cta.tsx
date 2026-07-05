import Link from "next/link";

export function Cta({
  heading = "Ready for IT that just works?",
  sub = "See exactly what it costs. No sales call, no obligation, no surprises.",
}: {
  heading?: string;
  sub?: string;
}) {
  return (
    <section className="bg-horizon-700">
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-6 px-4 py-16 text-center sm:px-6">
        <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">{heading}</h2>
        <p className="max-w-2xl text-lg text-horizon-100">{sub}</p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link
            href="/pricing"
            className="rounded-lg bg-white px-6 py-3 font-semibold text-horizon-800 shadow-sm transition hover:bg-horizon-50"
          >
            See Pricing
          </Link>
          <Link
            href="/quote"
            className="rounded-lg border border-horizon-300 px-6 py-3 font-semibold text-white transition hover:bg-horizon-600"
          >
            Get an Instant Quote
          </Link>
        </div>
      </div>
    </section>
  );
}
