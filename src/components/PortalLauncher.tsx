"use client";

import { useState } from "react";

export function PortalLauncher() {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "loading" | "sent" | "error">("idle");
  const [message, setMessage] = useState("");

  async function requestLink(e: React.FormEvent) {
    e.preventDefault();
    setState("loading");
    try {
      const res = await fetch("/api/portal", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (res.ok) {
        setMessage(data.message ?? "Check your inbox for a secure billing portal link.");
        setState("sent");
        return;
      }
      setMessage(data.error ?? "Something went wrong.");
      setState("error");
    } catch {
      setMessage("Something went wrong. Email hello@sharphorizons.tech and we will sort it.");
      setState("error");
    }
  }

  return (
    <form onSubmit={requestLink} className="flex flex-col gap-3">
      <div className="flex flex-col gap-3 sm:flex-row">
        <input
          type="email"
          required
          placeholder="you@business.com.au"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="flex-1 rounded-lg border border-ink-200 px-4 py-3"
          aria-label="Subscription email address"
        />
        <button
          type="submit"
          disabled={state === "loading"}
          className="rounded-lg bg-horizon-600 px-6 py-3 font-semibold text-white transition hover:bg-horizon-700 disabled:opacity-50"
        >
          {state === "loading" ? "Sending link..." : "Email me a portal link"}
        </button>
      </div>
      {state === "sent" && <p className="text-sm text-green-700">{message}</p>}
      {state === "error" && <p className="text-sm text-red-700">{message}</p>}
      <p className="text-xs text-ink-500">
        For security, the sign-in link is emailed to the subscription address rather than
        opened directly.
      </p>
    </form>
  );
}
