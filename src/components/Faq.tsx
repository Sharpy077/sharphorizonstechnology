import { JsonLd } from "./JsonLd";
import { faqSchema } from "@/lib/schema";

export function Faq({
  faqs,
  heading = "Frequently asked questions",
}: {
  faqs: { question: string; answer: string }[];
  heading?: string;
}) {
  return (
    <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <JsonLd data={faqSchema(faqs)} />
      <h2 className="text-3xl font-bold tracking-tight text-ink-950">{heading}</h2>
      <div className="mt-8 divide-y divide-ink-100">
        {faqs.map((faq) => (
          <details key={faq.question} className="group py-4">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left font-semibold text-ink-900">
              {faq.question}
              <span className="text-ink-400 transition group-open:rotate-45">+</span>
            </summary>
            <p className="mt-3 leading-relaxed text-ink-600">{faq.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
