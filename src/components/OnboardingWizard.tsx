"use client";

import { useState } from "react";

const checklistPreview = [
  "Welcome email sent",
  "Onboarding details received",
  "Onboarding session booked",
  "Monitoring agents deployed",
  "Microsoft 365 secured (MFA, backup)",
  "Documentation completed",
  "First health report delivered",
];

const accessWindows = [
  "Any time (recommended: fastest onboarding)",
  "Business hours only (8:30am to 5:30pm)",
  "After 5:30pm weekdays",
  "Weekends",
];

export function OnboardingWizard({ sessionId }: { sessionId?: string }) {
  const [step, setStep] = useState(0);
  const [state, setState] = useState<"editing" | "saving" | "done" | "error">("editing");
  const [form, setForm] = useState({
    companyName: "",
    contactName: "",
    email: "",
    phone: "",
    domain: "",
    hasM365: "yes",
    accessWindow: accessWindows[0],
    notes: "",
  });

  function update<K extends keyof typeof form>(key: K, value: string) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  async function submit() {
    setState("saving");
    try {
      const res = await fetch("/api/onboarding", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, sessionId }),
      });
      setState(res.ok ? "done" : "error");
      if (res.ok) setStep(3);
    } catch {
      setState("error");
    }
  }

  const steps = ["Company", "Technical", "Access", "Done"];

  return (
    <div className="rounded-2xl border border-ink-100 bg-white p-6 sm:p-8">
      <ol className="flex gap-2 text-xs font-semibold" aria-label="Onboarding steps">
        {steps.map((s, i) => (
          <li
            key={s}
            className={`flex-1 rounded-full px-3 py-1.5 text-center ${
              i <= step ? "bg-horizon-600 text-white" : "bg-ink-100 text-ink-500"
            }`}
          >
            {s}
          </li>
        ))}
      </ol>

      {step === 0 && (
        <div className="mt-6 space-y-4">
          <h2 className="text-xl font-bold text-ink-950">About your company</h2>
          <Field label="Company name" value={form.companyName} onChange={(v) => update("companyName", v)} />
          <Field label="Primary contact name" value={form.contactName} onChange={(v) => update("contactName", v)} />
          <Field label="Contact email" type="email" value={form.email} onChange={(v) => update("email", v)} />
          <Field label="Contact phone" type="tel" value={form.phone} onChange={(v) => update("phone", v)} />
          <button
            type="button"
            disabled={!form.companyName || !form.contactName || !form.email}
            onClick={() => setStep(1)}
            className="rounded-lg bg-horizon-600 px-6 py-2.5 font-semibold text-white transition hover:bg-horizon-700 disabled:opacity-50"
          >
            Next
          </button>
        </div>
      )}

      {step === 1 && (
        <div className="mt-6 space-y-4">
          <h2 className="text-xl font-bold text-ink-950">Technical details</h2>
          <Field
            label="Your primary domain (e.g. yourbusiness.com.au)"
            value={form.domain}
            onChange={(v) => update("domain", v)}
          />
          <div>
            <span className="block text-sm font-semibold text-ink-900">
              Do you have an existing Microsoft 365 tenant?
            </span>
            <div className="mt-2 flex gap-4">
              {["yes", "no", "not sure"].map((opt) => (
                <label key={opt} className="flex items-center gap-2 text-sm capitalize text-ink-700">
                  <input
                    type="radio"
                    name="m365"
                    checked={form.hasM365 === opt}
                    onChange={() => update("hasM365", opt)}
                    className="accent-horizon-600"
                  />
                  {opt}
                </label>
              ))}
            </div>
          </div>
          <div className="flex gap-3">
            <button type="button" onClick={() => setStep(0)} className="rounded-lg border border-ink-200 px-6 py-2.5 font-semibold text-ink-700">
              Back
            </button>
            <button type="button" onClick={() => setStep(2)} className="rounded-lg bg-horizon-600 px-6 py-2.5 font-semibold text-white transition hover:bg-horizon-700">
              Next
            </button>
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="mt-6 space-y-4">
          <h2 className="text-xl font-bold text-ink-950">Remote access windows</h2>
          <p className="text-sm text-ink-600">
            When can we remotely install monitoring agents and run setup? We work
            around your team; nothing we do requires downtime.
          </p>
          <div className="space-y-2">
            {accessWindows.map((w) => (
              <label key={w} className="flex items-center gap-3 text-sm text-ink-700">
                <input
                  type="radio"
                  name="window"
                  checked={form.accessWindow === w}
                  onChange={() => update("accessWindow", w)}
                  className="accent-horizon-600"
                />
                {w}
              </label>
            ))}
          </div>
          <div>
            <label className="block text-sm font-semibold text-ink-900" htmlFor="ob-notes">
              Anything else we should know? (optional)
            </label>
            <textarea
              id="ob-notes"
              value={form.notes}
              onChange={(e) => update("notes", e.target.value)}
              rows={3}
              className="mt-2 w-full rounded-lg border border-ink-200 px-3 py-2 text-sm"
            />
          </div>
          <div className="flex gap-3">
            <button type="button" onClick={() => setStep(1)} className="rounded-lg border border-ink-200 px-6 py-2.5 font-semibold text-ink-700">
              Back
            </button>
            <button
              type="button"
              onClick={submit}
              disabled={state === "saving"}
              className="rounded-lg bg-horizon-600 px-6 py-2.5 font-semibold text-white transition hover:bg-horizon-700 disabled:opacity-50"
            >
              {state === "saving" ? "Saving..." : "Finish"}
            </button>
          </div>
          {state === "error" && (
            <p className="text-sm text-red-700">
              Could not save. Email hello@sharphorizons.tech and we will take it from here.
            </p>
          )}
        </div>
      )}

      {step === 3 && (
        <div className="mt-6">
          <h2 className="text-xl font-bold text-ink-950">You are all set</h2>
          <p className="mt-2 text-ink-600">
            One last thing: book your 30-minute remote onboarding session. We will
            confirm details, agree the schedule, and answer anything at all.
          </p>
          <a
            href="https://calendly.com/sharphorizons/onboarding-30min"
            rel="noopener"
            className="mt-4 inline-block rounded-lg bg-horizon-600 px-6 py-3 font-semibold text-white transition hover:bg-horizon-700"
          >
            Book onboarding session →
          </a>
          <p className="mt-1 text-xs text-ink-500">(placeholder booking link)</p>

          <h3 className="mt-8 font-semibold text-ink-950">Your onboarding checklist</h3>
          <p className="text-sm text-ink-600">
            You will be able to watch this progress during onboarding week.
          </p>
          <ul className="mt-3 space-y-2">
            {checklistPreview.map((item, i) => (
              <li key={item} className="flex items-center gap-3 text-sm">
                <span
                  className={`flex h-5 w-5 items-center justify-center rounded-full text-xs font-bold ${
                    i < 2 ? "bg-green-600 text-white" : "bg-ink-100 text-ink-400"
                  }`}
                >
                  {i < 2 ? "✓" : i + 1}
                </span>
                <span className={i < 2 ? "text-ink-900" : "text-ink-500"}>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
  type = "text",
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
}) {
  const id = label.toLowerCase().replace(/[^a-z0-9]+/g, "-");
  return (
    <div>
      <label className="block text-sm font-semibold text-ink-900" htmlFor={id}>
        {label}
      </label>
      <input
        id={id}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mt-2 w-full rounded-lg border border-ink-200 px-3 py-2 text-sm"
      />
    </div>
  );
}
