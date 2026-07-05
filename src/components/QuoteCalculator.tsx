"use client";

import { useMemo, useState } from "react";
import { plans } from "@/lib/plans";
import { calculateQuote, formatAud, recommendPlan } from "@/lib/pricing";

const industries = [
  { value: "professional-services", label: "Professional services (consulting, engineering, other)" },
  { value: "accounting", label: "Accounting and bookkeeping" },
  { value: "legal", label: "Legal" },
  { value: "healthcare", label: "Healthcare and allied health" },
  { value: "finance", label: "Financial services" },
  { value: "retail", label: "Retail and hospitality" },
  { value: "construction", label: "Construction and trades" },
  { value: "government", label: "Government supply chain" },
  { value: "other", label: "Something else" },
];

const painPointOptions = [
  { value: "slow-support", label: "IT support is too slow when things break" },
  { value: "security", label: "Worried about cyber security" },
  { value: "phishing", label: "Staff receiving phishing or scam emails" },
  { value: "recurring-issues", label: "Same problems keep coming back" },
  { value: "no-it", label: "No real IT support at all right now" },
  { value: "compliance", label: "Compliance requirements (Privacy Act, industry rules)" },
  { value: "data-loss", label: "Not confident in our backups" },
  { value: "costs", label: "IT costs are unpredictable" },
  { value: "growth", label: "Growing and IT is not keeping up" },
];

function mapIndustry(industry: string): string {
  if (industry === "accounting" || industry === "finance") return "finance";
  if (industry === "legal") return "legal";
  if (industry === "healthcare") return "healthcare";
  if (industry === "government") return "government";
  return "general";
}

export function QuoteCalculator() {
  const [staff, setStaff] = useState(10);
  const [servers, setServers] = useState(0);
  const [industry, setIndustry] = useState("professional-services");
  const [painPoints, setPainPoints] = useState<string[]>([]);
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState<null | "ok" | "error" | "sending">(null);
  const [showResult, setShowResult] = useState(false);

  const recommendation = useMemo(
    () => recommendPlan({ industry: mapIndustry(industry), painPoints, servers }),
    [industry, painPoints, servers]
  );

  const quote = useMemo(
    () =>
      calculateQuote({
        planId: recommendation.planId,
        users: staff,
        servers,
        afterHours: industry === "retail",
        onsitePack: false,
        haasDevices: 0,
        annual: false,
      }),
    [recommendation.planId, staff, servers, industry]
  );

  const plan = plans.find((p) => p.id === recommendation.planId)!;

  function togglePain(value: string) {
    setPainPoints((prev) =>
      prev.includes(value) ? prev.filter((v) => v !== value) : [...prev, value]
    );
  }

  async function emailQuote() {
    if (!email) return;
    setSubmitted("sending");
    try {
      const res = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          staff,
          servers,
          industry,
          painPoints,
          planId: recommendation.planId,
          totalIncGst: quote.totalIncGst,
          source: "quote-calculator",
        }),
      });
      setSubmitted(res.ok ? "ok" : "error");
    } catch {
      setSubmitted("error");
    }
  }

  const checkoutParams = new URLSearchParams({
    plan: recommendation.planId,
    users: String(Math.max(staff, plan.minUsers)),
    servers: String(servers),
    afterHours: String(industry === "retail"),
    onsitePack: "false",
    haasDevices: "0",
    billing: "monthly",
  });

  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <div className="rounded-2xl border border-ink-100 bg-white p-6 sm:p-8">
        <h2 className="text-xl font-bold text-ink-950">Tell us about your business</h2>

        <label className="mt-6 block text-sm font-semibold text-ink-900" htmlFor="staff">
          How many staff use a computer or email? <span className="text-horizon-700">{staff}</span>
        </label>
        <input
          id="staff"
          type="range"
          min={1}
          max={60}
          value={staff}
          onChange={(e) => setStaff(Number(e.target.value))}
          className="mt-2 w-full accent-horizon-600"
        />
        {staff < 5 && (
          <p className="mt-1 text-xs text-amber-700">
            Plans have a 5-user minimum; smaller teams are welcome at the minimum charge.
          </p>
        )}

        <label className="mt-5 block text-sm font-semibold text-ink-900" htmlFor="servers">
          How many servers do you run? (0 is common and fine)
        </label>
        <input
          id="servers"
          type="number"
          min={0}
          max={20}
          value={servers}
          onChange={(e) => setServers(Math.max(0, Number(e.target.value)))}
          className="mt-2 w-24 rounded-lg border border-ink-200 px-3 py-2"
        />

        <label className="mt-5 block text-sm font-semibold text-ink-900" htmlFor="industry">
          What industry are you in?
        </label>
        <select
          id="industry"
          value={industry}
          onChange={(e) => setIndustry(e.target.value)}
          className="mt-2 w-full rounded-lg border border-ink-200 px-3 py-2"
        >
          {industries.map((i) => (
            <option key={i.value} value={i.value}>
              {i.label}
            </option>
          ))}
        </select>

        <fieldset className="mt-5">
          <legend className="text-sm font-semibold text-ink-900">
            What is bothering you about IT right now? (pick any)
          </legend>
          <div className="mt-2 space-y-2">
            {painPointOptions.map((p) => (
              <label key={p.value} className="flex items-start gap-3 text-sm text-ink-700">
                <input
                  type="checkbox"
                  checked={painPoints.includes(p.value)}
                  onChange={() => togglePain(p.value)}
                  className="mt-0.5 h-4 w-4 accent-horizon-600"
                />
                {p.label}
              </label>
            ))}
          </div>
        </fieldset>

        <button
          type="button"
          onClick={() => setShowResult(true)}
          className="mt-6 w-full rounded-lg bg-horizon-600 px-4 py-3 font-semibold text-white transition hover:bg-horizon-700"
        >
          Show my quote
        </button>
      </div>

      <div className={showResult ? "" : "opacity-40 lg:opacity-100"}>
        <div className="rounded-2xl border-2 border-horizon-200 bg-horizon-50 p-6 sm:p-8">
          <p className="text-sm font-semibold uppercase tracking-wide text-horizon-700">
            Recommended for you
          </p>
          <h2 className="mt-1 text-2xl font-bold text-ink-950">{plan.name}</h2>
          <p className="mt-2 text-sm leading-relaxed text-ink-700">{plan.headline}</p>
          <ul className="mt-3 space-y-2 text-sm text-ink-700">
            {recommendation.reasons.map((r) => (
              <li key={r} className="flex gap-2">
                <span className="text-horizon-600">→</span>
                {r}
              </li>
            ))}
          </ul>

          <dl className="mt-6 space-y-2 border-t border-horizon-200 pt-4 text-sm">
            {quote.lines.map((line) => (
              <div key={line.label} className="flex justify-between gap-4">
                <dt className="text-ink-600">{line.label}</dt>
                <dd className="font-medium text-ink-900">{formatAud(line.total)}</dd>
              </div>
            ))}
            <div className="flex justify-between gap-4 border-t border-horizon-200 pt-2">
              <dt className="font-semibold">Subtotal ex GST</dt>
              <dd className="font-semibold">{formatAud(quote.subtotalExGst)}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-ink-600">GST (10%)</dt>
              <dd>{formatAud(quote.gst)}</dd>
            </div>
            <div className="flex justify-between gap-4 text-base">
              <dt className="font-bold text-ink-950">Monthly total inc GST</dt>
              <dd className="font-bold text-ink-950">{formatAud(quote.totalIncGst)}</dd>
            </div>
          </dl>

          <a
            href={`/api/checkout?${checkoutParams.toString()}`}
            className="mt-6 block rounded-lg bg-horizon-600 px-4 py-3 text-center font-semibold text-white transition hover:bg-horizon-700"
          >
            Start now
          </a>

          <div className="mt-6 border-t border-horizon-200 pt-4">
            <label className="block text-sm font-semibold text-ink-900" htmlFor="quote-email">
              Email me this quote
            </label>
            <div className="mt-2 flex gap-2">
              <input
                id="quote-email"
                type="email"
                placeholder="you@business.com.au"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 rounded-lg border border-ink-200 px-3 py-2 text-sm"
              />
              <button
                type="button"
                onClick={emailQuote}
                disabled={submitted === "sending" || !email}
                className="rounded-lg bg-ink-950 px-4 py-2 text-sm font-semibold text-white transition hover:bg-ink-800 disabled:opacity-50"
              >
                {submitted === "sending" ? "Sending..." : "Send"}
              </button>
            </div>
            {submitted === "ok" && (
              <p className="mt-2 text-sm text-green-700">
                Sent. Check your inbox (and spam folder, just in case).
              </p>
            )}
            {submitted === "error" && (
              <p className="mt-2 text-sm text-red-700">
                Something went wrong. Email us at hello@sharphorizons.tech instead.
              </p>
            )}
            <p className="mt-2 text-xs text-ink-500">
              We will send this quote and may follow up once. No spam, no drip campaigns.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
