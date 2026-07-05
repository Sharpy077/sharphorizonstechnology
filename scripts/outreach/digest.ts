// Weekly outreach digest: emails a summary of new opportunities captured in
// the last 7 days, sorted by intent score.
//
// Usage: npm run outreach:digest
// Requires: DATABASE_URL, RESEND_API_KEY, DIGEST_EMAIL

import "dotenv/config";
import postgres from "postgres";
import { Resend } from "resend";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://sharphorizons.tech";

async function main() {
  const dbUrl = process.env.DATABASE_URL;
  const to = process.env.DIGEST_EMAIL;
  if (!dbUrl || !to) {
    console.error("DATABASE_URL and DIGEST_EMAIL are required");
    process.exit(1);
  }

  const sql = postgres(dbUrl, { ssl: "prefer", max: 1 });
  const items = await sql`
    select id, title, url, channel, intent_score, intent_summary, status
    from outreach_items
    where captured_at > now() - interval '7 days'
      and status in ('new', 'low-intent')
    order by intent_score desc nulls last
    limit 30
  `;

  const outcomes = await sql`
    select outcome, count(*)::int as count from outreach_items
    where outcome is not null and captured_at > now() - interval '30 days'
    group by outcome
  `;

  const hot = items.filter((i) => (i.intent_score ?? 0) >= 70);
  const warm = items.filter((i) => (i.intent_score ?? 0) >= 50 && (i.intent_score ?? 0) < 70);

  const rowsHtml = (list: (typeof items)[number][]) =>
    list
      .map(
        (i) => `
      <tr>
        <td style="padding:8px; border-bottom:1px solid #ebedf1;">
          <strong>${escapeHtml(String(i.title))}</strong><br/>
          <span style="color:#5f6f8a;">${escapeHtml(String(i.channel ?? ""))} · score ${i.intent_score}</span><br/>
          ${escapeHtml(String(i.intent_summary ?? ""))}<br/>
          <a href="${escapeHtml(String(i.url))}">View thread</a>
        </td>
      </tr>`
      )
      .join("");

  const html = `
    <div style="font-family: sans-serif; max-width: 640px; margin: 0 auto; color: #20242e;">
      <h1 style="color:#142857;">Outreach digest</h1>
      <p>${hot.length} hot and ${warm.length} warm opportunities in the last 7 days.
      Review and respond from <a href="${SITE_URL}/admin/outreach">the outreach dashboard</a>.</p>
      ${hot.length ? `<h2>Hot (70+)</h2><table style="width:100%; border-collapse:collapse;">${rowsHtml(hot)}</table>` : ""}
      ${warm.length ? `<h2>Warm (50-69)</h2><table style="width:100%; border-collapse:collapse;">${rowsHtml(warm)}</table>` : ""}
      ${
        outcomes.length
          ? `<h2>Last 30 days outcomes</h2><p>${outcomes
              .map((o) => `${o.outcome}: ${o.count}`)
              .join(" · ")}</p>`
          : ""
      }
      <p style="color:#5f6f8a; font-size:12px;">Reminder: all posting is manual, from your
      own accounts, with affiliation disclosed. This system only monitors and drafts.</p>
    </div>
  `;

  if (!process.env.RESEND_API_KEY) {
    console.log("RESEND_API_KEY not set. Digest that would have been sent:\n");
    console.log(`${hot.length} hot, ${warm.length} warm opportunities`);
    await sql.end();
    return;
  }

  const resend = new Resend(process.env.RESEND_API_KEY);
  await resend.emails.send({
    from: process.env.EMAIL_FROM ?? "Sharp Horizons <hello@sharphorizons.tech>",
    to,
    subject: `Outreach digest: ${hot.length} hot, ${warm.length} warm opportunities`,
    html,
  });

  console.log(`Digest sent to ${to}`);
  await sql.end();
}

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
