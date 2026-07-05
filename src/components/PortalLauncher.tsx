"use client";

import { useState } from "react";

export function PortalLauncher() {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "loading" | "error">("idle");
  const [message, setMessage] = useState("");

  async function launch(e: React.FormEvent) {
    e.preventDefault();
    setState("loading");
    try {
      const res = await fetch("/api/portal", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (res.ok && data.url) {
        window.location.href = data.url;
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
    <form onSubmit={launch} className="flex flex-col gap-3 sm:flex-row">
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
        {state === "loading" ? "Opening portal..." : "Open billing portal"}
      </button>
      {state === "error" && <p className="text-sm text-red-700 sm:w-full">{message}</p>}
    </form>
  );
}
