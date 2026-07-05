"use client";

import { useState } from "react";

export interface OutreachItem {
  id: number;
  title: string;
  url: string;
  body: string;
  author: string;
  channel: string;
  intentScore: number | null;
  intentSummary: string;
  painPoint: string;
  status: string;
  capturedAt: string;
  drafts: { id: number; angle: string; draft: string }[];
}

export function OutreachDashboard({ initialItems }: { initialItems: OutreachItem[] }) {
  const [items, setItems] = useState(initialItems);
  const [showCapture, setShowCapture] = useState(false);
  const [copiedDraft, setCopiedDraft] = useState<number | null>(null);

  async function recordAction(itemId: number, action: string, draftId?: number) {
    await fetch("/api/outreach/action", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ itemId, action, draftId }),
    });
    setItems((prev) => prev.filter((i) => i.id !== itemId));
  }

  async function copyDraft(draftId: number, text: string) {
    await navigator.clipboard.writeText(text);
    setCopiedDraft(draftId);
    setTimeout(() => setCopiedDraft(null), 2000);
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={() => setShowCapture(!showCapture)}
          className="rounded-lg bg-horizon-600 px-4 py-2 text-sm font-semibold text-white hover:bg-horizon-700"
        >
          {showCapture ? "Close capture form" : "Capture opportunity manually"}
        </button>
        <details className="text-sm text-ink-600">
          <summary className="cursor-pointer font-medium">Bookmarklet</summary>
          <p className="mt-2 max-w-xl">
            Drag this to your bookmarks bar. On any Facebook group post (or forum thread),
            click it to pre-fill the capture form here:
          </p>
          <code className="mt-2 block max-w-xl overflow-x-auto rounded bg-ink-100 p-2 text-xs">
            {`javascript:(function(){var u=encodeURIComponent(location.href);var t=encodeURIComponent(document.title);var b=encodeURIComponent((window.getSelection()||'').toString().slice(0,2000));window.open('${typeof window !== "undefined" ? window.location.origin : ""}/admin/outreach?url='+u+'&title='+t+'&body='+b,'_blank');})();`}
          </code>
          <p className="mt-1 text-xs text-ink-500">
            Tip: select the post text before clicking so the body comes across too.
          </p>
        </details>
      </div>

      {showCapture && <CaptureForm onCaptured={() => setShowCapture(false)} />}

      {items.length === 0 && (
        <p className="rounded-xl border border-ink-100 bg-ink-50 p-6 text-ink-600">
          Queue is clear. The monitor runs every 6 hours; manually captured items appear
          here after the next scoring run.
        </p>
      )}

      {items.map((item) => (
        <article key={item.id} className="rounded-2xl border border-ink-100 bg-white p-6">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <div className="flex items-center gap-3">
                <ScoreBadge score={item.intentScore} status={item.status} />
                <span className="text-sm font-medium text-ink-500">{item.channel}</span>
                <span className="text-xs text-ink-400">
                  {new Date(item.capturedAt).toLocaleDateString("en-AU")}
                </span>
              </div>
              <h2 className="mt-2 font-bold text-ink-950">
                <a href={item.url} target="_blank" rel="noopener noreferrer" className="hover:text-horizon-700 hover:underline">
                  {item.title} ↗
                </a>
              </h2>
              {item.intentSummary && (
                <p className="mt-1 text-sm text-ink-600">{item.intentSummary}</p>
              )}
              {item.painPoint && (
                <span className="mt-2 inline-block rounded-full bg-amber-50 px-3 py-0.5 text-xs font-medium text-amber-800">
                  {item.painPoint}
                </span>
              )}
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => recordAction(item.id, "skipped")}
                className="rounded-lg border border-ink-200 px-3 py-1.5 text-sm font-medium text-ink-600 hover:border-ink-400"
              >
                Skip
              </button>
            </div>
          </div>

          {item.body && (
            <details className="mt-3">
              <summary className="cursor-pointer text-sm font-medium text-ink-500">
                Original post
              </summary>
              <p className="mt-2 whitespace-pre-wrap rounded-lg bg-ink-50 p-3 text-sm text-ink-700">
                {item.body}
              </p>
            </details>
          )}

          {item.drafts.length > 0 ? (
            <div className="mt-4 space-y-3">
              <h3 className="text-sm font-semibold uppercase tracking-wide text-ink-500">
                Draft replies (post manually from your own account)
              </h3>
              {item.drafts.map((draft) => (
                <div key={draft.id} className="rounded-xl border border-ink-100 bg-ink-50 p-4">
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-xs font-bold uppercase tracking-wide text-horizon-700">
                      {draft.angle}
                    </span>
                    <button
                      type="button"
                      onClick={() => copyDraft(draft.id, draft.draft)}
                      className="rounded-lg bg-ink-950 px-3 py-1 text-xs font-semibold text-white hover:bg-ink-800"
                    >
                      {copiedDraft === draft.id ? "Copied ✓" : "Copy"}
                    </button>
                  </div>
                  <p className="mt-2 whitespace-pre-wrap text-sm text-ink-800">{draft.draft}</p>
                  <div className="mt-3 flex flex-wrap gap-2 text-xs">
                    <button type="button" onClick={() => recordAction(item.id, "posted", draft.id)} className="rounded-lg border border-green-300 bg-green-50 px-3 py-1 font-semibold text-green-800 hover:bg-green-100">
                      Mark posted
                    </button>
                    <button type="button" onClick={() => recordAction(item.id, "replied", draft.id)} className="rounded-lg border border-ink-200 px-3 py-1 font-semibold text-ink-700 hover:border-ink-400">
                      Posted, got reply
                    </button>
                    <button type="button" onClick={() => recordAction(item.id, "converted", draft.id)} className="rounded-lg border border-horizon-300 bg-horizon-50 px-3 py-1 font-semibold text-horizon-800 hover:bg-horizon-100">
                      Converted to lead
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="mt-3 text-sm text-ink-500">
              {item.status === "unscored"
                ? "Awaiting scoring (next monitor run)."
                : "No drafts (scored below the drafting threshold)."}
            </p>
          )}
        </article>
      ))}
    </div>
  );
}

function ScoreBadge({ score, status }: { score: number | null; status: string }) {
  if (score === null) {
    return (
      <span className="rounded-full bg-ink-100 px-3 py-0.5 text-xs font-bold text-ink-500">
        {status === "unscored" ? "UNSCORED" : status.toUpperCase()}
      </span>
    );
  }
  const colour =
    score >= 70
      ? "bg-green-100 text-green-800"
      : score >= 50
        ? "bg-amber-100 text-amber-800"
        : "bg-ink-100 text-ink-500";
  return <span className={`rounded-full px-3 py-0.5 text-xs font-bold ${colour}`}>{score}</span>;
}

function CaptureForm({ onCaptured }: { onCaptured: () => void }) {
  const params = typeof window !== "undefined" ? new URLSearchParams(window.location.search) : null;
  const [url, setUrl] = useState(params?.get("url") ?? "");
  const [title, setTitle] = useState(params?.get("title") ?? "");
  const [body, setBody] = useState(params?.get("body") ?? "");
  const [channel, setChannel] = useState("Facebook group");
  const [state, setState] = useState<"idle" | "saving" | "done" | "error">("idle");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setState("saving");
    const res = await fetch("/api/outreach/capture", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ url, title, body, channel }),
    });
    if (res.ok) {
      setState("done");
      setUrl("");
      setTitle("");
      setBody("");
      setTimeout(onCaptured, 1200);
    } else {
      setState("error");
    }
  }

  return (
    <form onSubmit={submit} className="space-y-3 rounded-2xl border border-horizon-200 bg-horizon-50 p-6">
      <h2 className="font-bold text-ink-950">Capture an opportunity</h2>
      <p className="text-sm text-ink-600">
        Paste a Facebook group post, Whirlpool thread, or anything else. It will be scored
        and drafted on the next monitor run.
      </p>
      <input required type="url" placeholder="Post URL" value={url} onChange={(e) => setUrl(e.target.value)} className="w-full rounded-lg border border-ink-200 px-3 py-2 text-sm" />
      <input required type="text" placeholder="Post title or first line" value={title} onChange={(e) => setTitle(e.target.value)} className="w-full rounded-lg border border-ink-200 px-3 py-2 text-sm" />
      <textarea placeholder="Post text (paste it in)" rows={4} value={body} onChange={(e) => setBody(e.target.value)} className="w-full rounded-lg border border-ink-200 px-3 py-2 text-sm" />
      <input type="text" placeholder="Channel (e.g. Facebook: Melbourne Small Business)" value={channel} onChange={(e) => setChannel(e.target.value)} className="w-full rounded-lg border border-ink-200 px-3 py-2 text-sm" />
      <button type="submit" disabled={state === "saving"} className="rounded-lg bg-horizon-600 px-4 py-2 text-sm font-semibold text-white hover:bg-horizon-700 disabled:opacity-50">
        {state === "saving" ? "Saving..." : "Capture"}
      </button>
      {state === "done" && <p className="text-sm text-green-700">Captured.</p>}
      {state === "error" && <p className="text-sm text-red-700">Failed. Is the database configured?</p>}
    </form>
  );
}
