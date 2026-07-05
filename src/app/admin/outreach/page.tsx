import type { Metadata } from "next";
import { dbConfigured, sql } from "@/lib/db";
import { OutreachDashboard, type OutreachItem } from "@/components/admin/OutreachDashboard";

export const metadata: Metadata = {
  title: "Outreach Dashboard",
  robots: { index: false },
};

export const dynamic = "force-dynamic";

export default async function OutreachAdminPage() {
  if (!dbConfigured()) {
    return (
      <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
        <h1 className="text-3xl font-bold text-ink-950">Outreach dashboard</h1>
        <p className="mt-4 text-ink-600">
          DATABASE_URL is not configured. Set it in the environment and run{" "}
          <code className="rounded bg-ink-100 px-1.5 py-0.5 text-sm">npm run db:setup</code>{" "}
          to enable the outreach queue.
        </p>
      </section>
    );
  }

  const rows = await sql()`
    select i.id, i.title, i.url, i.body, i.author, i.channel, i.intent_score,
           i.intent_summary, i.pain_point, i.status, i.captured_at,
           coalesce(
             json_agg(json_build_object('id', d.id, 'angle', d.angle, 'draft', d.draft))
               filter (where d.id is not null),
             '[]'
           ) as drafts
    from outreach_items i
    left join outreach_drafts d on d.item_id = i.id
    where i.status in ('new', 'unscored', 'low-intent')
    group by i.id
    order by i.intent_score desc nulls last, i.captured_at desc
    limit 100
  `;

  const items: OutreachItem[] = rows.map((r) => ({
    id: Number(r.id),
    title: String(r.title ?? ""),
    url: String(r.url ?? ""),
    body: String(r.body ?? ""),
    author: String(r.author ?? ""),
    channel: String(r.channel ?? ""),
    intentScore: r.intent_score === null ? null : Number(r.intent_score),
    intentSummary: String(r.intent_summary ?? ""),
    painPoint: String(r.pain_point ?? ""),
    status: String(r.status),
    capturedAt: new Date(r.captured_at as string).toISOString(),
    drafts: (r.drafts as { id: number; angle: string; draft: string }[]) ?? [],
  }));

  return (
    <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
      <h1 className="text-3xl font-bold text-ink-950">Outreach dashboard</h1>
      <p className="mt-2 max-w-3xl text-sm text-ink-600">
        Opportunities captured by the monitor, scored for intent, with AI-drafted replies.
        Nothing posts automatically: copy a draft, post it from your own account with
        affiliation disclosed, then record the outcome here.
      </p>
      <div className="mt-8">
        <OutreachDashboard initialItems={items} />
      </div>
    </section>
  );
}
