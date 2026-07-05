"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { addOns, plans } from "@/lib/plans";
import { calculateQuote, formatAud } from "@/lib/pricing";
import { Tooltip } from "./Tooltip";

export function PricingSection() {
  const [annual, setAnnual] = useState(false);
  const [users, setUsers] = useState(10);
  const [servers, setServers] = useState(0);
  const [afterHours, setAfterHours] = useState(false);
  const [onsitePack, setOnsitePack] = useState(false);
  const [haasDevices, setHaasDevices] = useState(0);
  const [selectedPlan, setSelectedPlan] = useState<"essentials" | "complete" | "secure">("complete");
  const [showComparison, setShowComparison] = useState(false);

  const quote = useMemo(
    () =>
      calculateQuote({
        planId: selectedPlan,
        users,
        servers,
        afterHours,
        onsitePack,
        haasDevices,
        annual,
      }),
    [selectedPlan, users, servers, afterHours, onsitePack, haasDevices, annual]
  );

  const allFeatures = plans[2].features;

  function checkoutHref(planId: string) {
    const params = new URLSearchParams({
      plan: planId,
      users: String(users),
      servers: String(servers),
      afterHours: String(afterHours),
      onsitePack: String(onsitePack),
      haasDevices: String(haasDevices),
      billing: annual ? "annual" : "monthly",
    });
    return `/api/checkout?${params.toString()}`;
  }

  return (
    <div>
      {/* Billing toggle */}
      <div className="flex items-center justify-center gap-4">
        <span className={annual ? "text-ink-500" : "font-semibold text-ink-950"}>Monthly</span>
        <button
          type="button"
          role="switch"
          aria-checked={annual}
          aria-label="Toggle annual billing"
          onClick={() => setAnnual(!annual)}
          className={`relative h-7 w-14 rounded-full transition ${annual ? "bg-horizon-600" : "bg-ink-300"}`}
        >
          <span
            className={`absolute top-1 h-5 w-5 rounded-full bg-white shadow transition-all ${annual ? "left-8" : "left-1"}`}
          />
        </button>
        <span className={annual ? "font-semibold text-ink-950" : "text-ink-500"}>
          Annual <span className="text-sm font-medium text-green-700">(save 10%)</span>
        </span>
      </div>

      {/* Plan cards */}
      <div className="mt-10 grid gap-6 lg:grid-cols-3">
        {plans.map((plan) => {
          const displayPrice = annual
            ? Math.round(plan.monthlyPerUser * 0.9)
            : plan.monthlyPerUser;
          const isSelected = selectedPlan === plan.id;
          return (
            <div
              key={plan.id}
              className={`relative flex flex-col rounded-2xl border-2 bg-white p-6 ${
                plan.mostPopular
                  ? "border-horizon-600 shadow-lg"
                  : "border-ink-100"
              } ${isSelected ? "ring-2 ring-horizon-400 ring-offset-2" : ""}`}
            >
              {plan.mostPopular && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-horizon-600 px-4 py-1 text-xs font-bold uppercase tracking-wide text-white">
                  Most popular
                </span>
              )}
              <h3 className="text-xl font-bold text-ink-950">{plan.name}</h3>
              <p className="mt-2 min-h-[3rem] text-sm text-ink-600">{plan.headline}</p>
              <div className="mt-4">
                <span className="text-4xl font-extrabold text-ink-950">
                  {formatAud(displayPrice)}
                </span>
                <span className="text-ink-500"> /user/month</span>
                <p className="mt-1 text-xs text-ink-500">
                  ex GST, {plan.minUsers}-user minimum
                  {annual ? ", billed annually" : ", month-to-month"}
                </p>
              </div>
              <p className="mt-3 text-sm font-medium text-ink-700">{plan.bestFor}</p>
              <ul className="mt-4 flex-1 space-y-2 text-sm">
                {(plan.id === "essentials"
                  ? plan.features
                  : plan.features.slice(
                      plan.id === "complete" ? 9 : 16
                    )
                ).map((f) => (
                  <li key={f.name} className="flex items-start gap-2 text-ink-700">
                    <svg className="mt-0.5 h-4 w-4 flex-none text-horizon-600" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M16.7 5.3a1 1 0 010 1.4l-8 8a1 1 0 01-1.4 0l-4-4a1 1 0 111.4-1.4L8 12.6l7.3-7.3a1 1 0 011.4 0z" clipRule="evenodd" />
                    </svg>
                    <span>
                      {f.name}
                      <Tooltip text={f.tooltip} />
                    </span>
                  </li>
                ))}
              </ul>
              {plan.id !== "essentials" && (
                <p className="mt-2 text-xs font-medium text-ink-500">
                  Plus everything in {plan.id === "complete" ? "Remote Essentials" : "Managed Complete"}
                </p>
              )}
              <div className="mt-6 flex flex-col gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedPlan(plan.id)}
                  className={`rounded-lg border px-4 py-2 text-sm font-semibold transition ${
                    isSelected
                      ? "border-horizon-600 bg-horizon-50 text-horizon-800"
                      : "border-ink-200 text-ink-700 hover:border-horizon-400"
                  }`}
                >
                  {isSelected ? "Selected in calculator" : "Select in calculator"}
                </button>
                <a
                  href={checkoutHref(plan.id)}
                  className={`rounded-lg px-4 py-2 text-center text-sm font-semibold transition ${
                    plan.mostPopular
                      ? "bg-horizon-600 text-white hover:bg-horizon-700"
                      : "bg-ink-950 text-white hover:bg-ink-800"
                  }`}
                >
                  Start with {plan.name}
                </a>
              </div>
            </div>
          );
        })}
      </div>

      {/* Calculator */}
      <div className="mt-14 grid gap-8 rounded-2xl border border-ink-100 bg-ink-50 p-6 sm:p-8 lg:grid-cols-2">
        <div>
          <h3 className="text-2xl font-bold text-ink-950">Calculate your exact cost</h3>
          <p className="mt-2 text-sm text-ink-600">
            Slide, toggle, done. This is the real price, not an estimate that changes
            after a sales call.
          </p>

          <label className="mt-6 block text-sm font-semibold text-ink-900" htmlFor="user-slider">
            Team size: <span className="text-horizon-700">{users} users</span>
          </label>
          <input
            id="user-slider"
            type="range"
            min={5}
            max={60}
            value={users}
            onChange={(e) => setUsers(Number(e.target.value))}
            className="mt-2 w-full accent-horizon-600"
          />

          <label className="mt-5 block text-sm font-semibold text-ink-900" htmlFor="server-count">
            Servers to manage
            <Tooltip text={addOns.find((a) => a.id === "server")!.tooltip} />
          </label>
          <input
            id="server-count"
            type="number"
            min={0}
            max={20}
            value={servers}
            onChange={(e) => setServers(Math.max(0, Number(e.target.value)))}
            className="mt-2 w-24 rounded-lg border border-ink-200 px-3 py-2"
          />

          <label className="mt-5 block text-sm font-semibold text-ink-900" htmlFor="haas-count">
            Hardware-as-a-service devices
            <Tooltip text={addOns.find((a) => a.id === "haas")!.tooltip} />
          </label>
          <input
            id="haas-count"
            type="number"
            min={0}
            max={60}
            value={haasDevices}
            onChange={(e) => setHaasDevices(Math.max(0, Number(e.target.value)))}
            className="mt-2 w-24 rounded-lg border border-ink-200 px-3 py-2"
          />

          <div className="mt-5 space-y-3">
            <label className="flex items-center gap-3 text-sm font-medium text-ink-800">
              <input
                type="checkbox"
                checked={afterHours}
                onChange={(e) => setAfterHours(e.target.checked)}
                className="h-4 w-4 accent-horizon-600"
              />
              After-hours support (+{formatAud(15)}/user/month)
              <Tooltip text={addOns.find((a) => a.id === "afterHours")!.tooltip} />
            </label>
            <label className="flex items-center gap-3 text-sm font-medium text-ink-800">
              <input
                type="checkbox"
                checked={onsitePack}
                onChange={(e) => setOnsitePack(e.target.checked)}
                className="h-4 w-4 accent-horizon-600"
              />
              On-site support pack (+{formatAud(180)}/month)
              <Tooltip text={addOns.find((a) => a.id === "onsitePack")!.tooltip} />
            </label>
          </div>
        </div>

        <div className="rounded-xl border border-ink-100 bg-white p-6">
          <h4 className="font-bold text-ink-950">
            Your monthly cost on {plans.find((p) => p.id === selectedPlan)!.name}
          </h4>
          <dl className="mt-4 space-y-2 text-sm">
            {quote.lines.map((line) => (
              <div key={line.label} className="flex justify-between gap-4">
                <dt className="text-ink-600">{line.label}</dt>
                <dd className="font-medium text-ink-900">{formatAud(line.total)}</dd>
              </div>
            ))}
            {quote.annualDiscount > 0 && (
              <div className="flex justify-between gap-4 text-green-700">
                <dt>Annual discount (10%)</dt>
                <dd>-{formatAud(quote.annualDiscount)}</dd>
              </div>
            )}
            <div className="flex justify-between gap-4 border-t border-ink-100 pt-2">
              <dt className="font-semibold text-ink-900">Subtotal (ex GST)</dt>
              <dd className="font-semibold text-ink-900">{formatAud(quote.subtotalExGst)}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-ink-600">GST (10%)</dt>
              <dd className="text-ink-900">{formatAud(quote.gst)}</dd>
            </div>
            <div className="flex justify-between gap-4 border-t-2 border-ink-950 pt-2 text-base">
              <dt className="font-bold text-ink-950">Total per month (inc GST)</dt>
              <dd className="font-bold text-ink-950">{formatAud(quote.totalIncGst)}</dd>
            </div>
          </dl>
          <p className="mt-3 text-xs text-ink-500">
            Effective {formatAud(quote.effectivePerUser)} per user ex GST.
            {annual ? " Billed as 12 months up front." : " Month-to-month, cancel any time."}
          </p>
          <a
            href={checkoutHref(selectedPlan)}
            className="mt-5 block rounded-lg bg-horizon-600 px-4 py-3 text-center font-semibold text-white transition hover:bg-horizon-700"
          >
            Start now with this configuration
          </a>
          <Link href="/quote" className="mt-3 block text-center text-sm font-medium text-horizon-700 hover:underline">
            Not sure which plan? Get a recommendation
          </Link>
        </div>
      </div>

      {/* Full comparison table */}
      <div className="mt-14">
        <button
          type="button"
          onClick={() => setShowComparison(!showComparison)}
          className="mx-auto flex items-center gap-2 rounded-lg border border-ink-200 px-5 py-2.5 font-semibold text-ink-800 transition hover:border-horizon-400"
          aria-expanded={showComparison}
        >
          {showComparison ? "Hide" : "Show"} full feature comparison
          <span className={`transition ${showComparison ? "rotate-180" : ""}`}>▾</span>
        </button>

        {showComparison && (
          <div className="mt-8 overflow-x-auto">
            <table className="w-full min-w-[640px] border-collapse text-sm">
              <thead>
                <tr>
                  <th className="border-b-2 border-ink-200 p-3 text-left font-semibold text-ink-950">
                    Feature
                  </th>
                  {plans.map((p) => (
                    <th key={p.id} className="border-b-2 border-ink-200 p-3 text-center font-semibold text-ink-950">
                      {p.name}
                      <span className="block text-xs font-normal text-ink-500">
                        {formatAud(p.monthlyPerUser)}/user
                      </span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {allFeatures.map((feature) => (
                  <tr key={feature.name} className="even:bg-ink-50">
                    <td className="border-b border-ink-100 p-3 text-ink-800">
                      {feature.name}
                      <Tooltip text={feature.tooltip} />
                    </td>
                    {plans.map((p) => (
                      <td key={p.id} className="border-b border-ink-100 p-3 text-center">
                        {p.features.some((f) => f.name === feature.name) ? (
                          <span className="font-bold text-horizon-600" aria-label="Included">✓</span>
                        ) : (
                          <span className="text-ink-300" aria-label="Not included">–</span>
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
