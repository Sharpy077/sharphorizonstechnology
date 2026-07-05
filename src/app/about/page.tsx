import type { Metadata } from "next";
import { Cta } from "@/components/Cta";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "About | Melbourne Local, Enterprise Trained",
  description:
    "Sharp Horizons Technology is a Melbourne managed IT provider built on 16+ years of enterprise experience across defence, banking, healthcare, and government.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
        <JsonLd
          data={breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "About", path: "/about" },
          ])}
        />
        <h1 className="text-4xl font-extrabold tracking-tight text-ink-950 sm:text-5xl">
          Enterprise discipline, small business scale
        </h1>
        <div className="prose-basic mt-8">
          <p>
            Sharp Horizons Technology exists because of a pattern we kept seeing:
            Melbourne small businesses paying enterprise prices for reactive support,
            or bargain prices for no real protection at all. Nobody was offering the
            middle path: serious, disciplined IT delivered efficiently enough to price
            honestly.
          </p>
          <p>
            Our background is 16+ years across defence, banking, healthcare, and
            government environments. Places where patching is not optional, backups
            are tested because auditors check, and security is engineered rather than
            hoped for. That discipline is portable. The budgets those sectors spend
            are not, so we automated the delivery instead.
          </p>
          <h2>Why remote-first</h2>
          <p>
            The overwhelming majority of IT issues are resolved faster remotely than
            any technician can drive across Melbourne. So we built the entire service
            around remote delivery and automation: monitoring that never sleeps,
            patching that happens on schedule without a site visit, backups verified
            daily by software and reviewed by humans. On-site visits still happen when
            hardware needs hands. They are the exception, and that is exactly why our
            pricing beats labour-heavy competitors without cutting the security corners
            they cut.
          </p>
          <h2>Why we publish our prices</h2>
          <p>
            Most providers in this industry price by what they think you will pay,
            which is why every website says "contact us for a quote". We price by what
            the service costs to deliver well, which means we can just tell you. You
            can compare our plans, calculate your exact monthly cost, and sign up
            without ever talking to a salesperson. If you want to talk to a human
            first, we would genuinely enjoy that too.
          </p>
          <h2>The guarantee</h2>
          <p>
            "Tech that just works. Guaranteed." is not decoration. On Managed Complete
            and above, every business-hours request gets a response within 4 hours or
            we credit that month's support fee for the affected user. Guarantees
            without consequences are just marketing.
          </p>
        </div>
      </section>
      <Cta />
    </>
  );
}
