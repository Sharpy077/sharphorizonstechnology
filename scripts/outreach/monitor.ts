// Community outreach monitor. Captures buying signals from Reddit (official
// API) and RSS feeds, scores each item for intent with the Anthropic API, and
// generates draft responses for HUMAN review in /admin/outreach.
//
// This system NEVER posts anywhere. Automated posting violates Reddit and
// Facebook platform rules; a human copies approved drafts and posts manually.
//
// Usage: npm run outreach:monitor
// Requires: DATABASE_URL, ANTHROPIC_API_KEY, REDDIT_CLIENT_ID,
//           REDDIT_CLIENT_SECRET, REDDIT_USER_AGENT
// Optional: OUTREACH_RSS_FEEDS (comma-separated feed URLs, e.g. Google Alerts)

import "dotenv/config";
import Anthropic from "@anthropic-ai/sdk";
import postgres from "postgres";

const SUBREDDITS = ["melbourne", "AusFinance", "smallbusiness", "msp", "sysadmin", "australia"];
const KEYWORD_QUERIES = [
  "IT support Melbourne",
  "MSP recommendation",
  "managed service provider recommendation",
  "office 365 help small business",
  "our IT guy quit",
  "IT company recommendation Australia",
];
const MAX_AGE_DAYS = 7;

interface CapturedItem {
  source: string;
  externalId: string;
  url: string;
  title: string;
  body: string;
  author: string;
  channel: string;
}

async function main() {
  const dbUrl = process.env.DATABASE_URL;
  if (!dbUrl) {
    console.error("DATABASE_URL is required");
    process.exit(1);
  }
  const sql = postgres(dbUrl, { ssl: "prefer", max: 2 });

  const captured: CapturedItem[] = [];

  try {
    captured.push(...(await collectReddit()));
  } catch (err) {
    console.error("Reddit collection failed (continuing):", err);
  }

  try {
    captured.push(...(await collectRss()));
  } catch (err) {
    console.error("RSS collection failed (continuing):", err);
  }

  console.log(`Captured ${captured.length} candidate items`);

  let newCount = 0;
  for (const item of captured) {
    const inserted = await sql`
      insert into outreach_items (source, external_id, url, title, body, author, channel, status)
      values (${item.source}, ${item.externalId}, ${item.url}, ${item.title},
              ${item.body}, ${item.author}, ${item.channel}, 'unscored')
      on conflict (source, external_id) do nothing
      returning id
    `;
    if (inserted.length > 0) newCount++;
  }
  console.log(`${newCount} new items stored`);

  // Score and draft for anything unscored (including manual captures from the
  // admin paste-in form).
  if (process.env.ANTHROPIC_API_KEY) {
    const unscored = await sql`
      select id, title, body, channel, captured_at from outreach_items
      where status = 'unscored' order by captured_at desc limit 25
    `;
    const client = new Anthropic();
    for (const row of unscored) {
      try {
        await scoreAndDraft(client, sql, {
          id: Number(row.id),
          title: String(row.title ?? ""),
          body: String(row.body ?? ""),
          channel: String(row.channel ?? ""),
          captured_at: new Date(row.captured_at as string),
        });
      } catch (err) {
        console.error(`Scoring failed for item ${row.id} (continuing):`, err);
      }
    }
  } else {
    console.warn("ANTHROPIC_API_KEY not set; skipping scoring");
  }

  await sql.end();
  console.log("Monitor run complete.");
}

async function collectReddit(): Promise<CapturedItem[]> {
  const { REDDIT_CLIENT_ID, REDDIT_CLIENT_SECRET, REDDIT_USER_AGENT } = process.env;
  if (!REDDIT_CLIENT_ID || !REDDIT_CLIENT_SECRET || !REDDIT_USER_AGENT) {
    console.warn("Reddit credentials not set; skipping Reddit");
    return [];
  }

  const tokenRes = await fetch("https://www.reddit.com/api/v1/access_token", {
    method: "POST",
    headers: {
      Authorization:
        "Basic " + Buffer.from(`${REDDIT_CLIENT_ID}:${REDDIT_CLIENT_SECRET}`).toString("base64"),
      "Content-Type": "application/x-www-form-urlencoded",
      "User-Agent": REDDIT_USER_AGENT,
    },
    body: "grant_type=client_credentials",
  });
  if (!tokenRes.ok) throw new Error(`Reddit auth failed: ${tokenRes.status}`);
  const { access_token } = (await tokenRes.json()) as { access_token: string };

  const headers = {
    Authorization: `Bearer ${access_token}`,
    "User-Agent": REDDIT_USER_AGENT,
  };

  const items: CapturedItem[] = [];
  const cutoff = Date.now() / 1000 - MAX_AGE_DAYS * 86400;

  // Keyword searches across all of Reddit, plus recent posts in target subs
  // matched against loose IT-help patterns.
  for (const query of KEYWORD_QUERIES) {
    const url = `https://oauth.reddit.com/search?q=${encodeURIComponent(query)}&sort=new&limit=25&t=week`;
    items.push(...(await fetchListing(url, headers, cutoff)));
    await sleep(1100);
  }

  const pattern =
    /\b(it support|msp|managed service|it provider|it company|it guy|it person|office ?365|microsoft ?365|cyber ?security|ransomware|backup)\b/i;
  for (const sub of SUBREDDITS) {
    const url = `https://oauth.reddit.com/r/${sub}/new?limit=50`;
    const posts = await fetchListing(url, headers, cutoff);
    items.push(...posts.filter((p) => pattern.test(`${p.title} ${p.body}`)));
    await sleep(1100);
  }

  return items;
}

async function fetchListing(
  url: string,
  headers: Record<string, string>,
  cutoff: number
): Promise<CapturedItem[]> {
  const res = await fetch(url, { headers });
  if (!res.ok) {
    console.warn(`Reddit request failed (${res.status}): ${url}`);
    return [];
  }
  const json = (await res.json()) as {
    data?: { children?: { data: Record<string, unknown> }[] };
  };
  return (json.data?.children ?? [])
    .map((c) => c.data)
    .filter((d) => Number(d.created_utc) > cutoff && !d.over_18)
    .map((d) => ({
      source: "reddit",
      externalId: String(d.name),
      url: `https://www.reddit.com${d.permalink}`,
      title: String(d.title ?? ""),
      body: String(d.selftext ?? "").slice(0, 4000),
      author: `u/${d.author}`,
      channel: `r/${d.subreddit}`,
    }));
}

async function collectRss(): Promise<CapturedItem[]> {
  const feeds = (process.env.OUTREACH_RSS_FEEDS ?? "")
    .split(",")
    .map((f) => f.trim())
    .filter(Boolean);
  if (feeds.length === 0) return [];

  const items: CapturedItem[] = [];
  for (const feed of feeds) {
    const res = await fetch(feed, { headers: { "User-Agent": "sharphorizons-monitor/1.0" } });
    if (!res.ok) {
      console.warn(`Feed failed (${res.status}): ${feed}`);
      continue;
    }
    const xml = await res.text();
    // Minimal RSS/Atom parsing: enough for Google Alerts style feeds without a
    // dependency. Entries missing a link are skipped.
    const entries = xml.match(/<(item|entry)[\s\S]*?<\/\1>/g) ?? [];
    for (const entry of entries.slice(0, 20)) {
      const title = decode(extract(entry, "title"));
      const link =
        extract(entry, "link") || entry.match(/<link[^>]*href="([^"]+)"/)?.[1] || "";
      const description = decode(extract(entry, "description") || extract(entry, "content"));
      if (!link) continue;
      items.push({
        source: "rss",
        externalId: link,
        url: link,
        title: title.slice(0, 500),
        body: description.replace(/<[^>]+>/g, "").slice(0, 4000),
        author: "",
        channel: new URL(feed).hostname,
      });
    }
  }
  return items;
}

function extract(xml: string, tag: string): string {
  const m = xml.match(new RegExp(`<${tag}[^>]*>([\\s\\S]*?)</${tag}>`));
  return m ? m[1].replace(/<!\[CDATA\[([\s\S]*?)\]\]>/, "$1").trim() : "";
}

function decode(s: string): string {
  return s
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'");
}

async function scoreAndDraft(
  client: Anthropic,
  sql: ReturnType<typeof postgres>,
  row: { id: number; title: string; body: string; channel: string; captured_at: Date }
) {
  const response = await client.messages.create({
    model: "claude-opus-4-8",
    max_tokens: 3000,
    messages: [
      {
        role: "user",
        content: `You help a Melbourne MSP (Sharp Horizons Technology) identify and respond
to genuine requests for IT help in online communities. Assess this post, then draft
replies A HUMAN will review and post manually from their own account.

Post channel: ${row.channel}
Post title: ${row.title}
Post body: ${row.body || "(no body)"}
Posted: ${row.captured_at.toISOString()}

Step 1, score intent 0-100:
- 80-100: actively seeking an IT provider or urgent IT help, commercially relevant
- 50-79: has a real IT problem we could genuinely help with, not explicitly shopping
- 20-49: IT-adjacent discussion, low commercial intent
- 0-19: irrelevant, venting, hiring staff, or another MSP marketing themselves

Step 2, if score >= 50, write 2 or 3 alternative draft replies. Rules for drafts:
- Be genuinely helpful FIRST: actually answer their question with real substance,
  such that the reply has value even if they never contact us.
- Disclose affiliation naturally, e.g. "I run a Melbourne MSP, so grain of salt".
- NEVER include links. NEVER use em dashes. Australian English.
- Match the platform's tone (${row.channel}). Reddit hates marketing speak.
- Each draft takes a different angle (e.g. practical checklist, cost guidance,
  what-to-ask-providers).
- If score < 50, return an empty drafts array.

Respond with ONLY valid JSON:
{"score": <int>, "summary": "<one sentence: what they need and how fresh>",
 "painPoint": "<3-6 words>", "drafts": [{"angle": "<short label>", "text": "<reply>"}]}`,
      },
    ],
  });

  if (response.stop_reason === "refusal") {
    await sql`update outreach_items set status = 'skipped', intent_summary = 'scoring refused' where id = ${row.id}`;
    return;
  }

  const text = response.content.find((b) => b.type === "text");
  if (!text || text.type !== "text") return;

  let parsed: {
    score: number;
    summary: string;
    painPoint: string;
    drafts: { angle: string; text: string }[];
  };
  try {
    parsed = JSON.parse(text.text.replace(/^```json?\n/, "").replace(/\n```$/, ""));
  } catch {
    console.error(`Unparseable scoring output for item ${row.id}`);
    return;
  }

  const status = parsed.score >= 50 ? "new" : "low-intent";
  await sql`
    update outreach_items
    set intent_score = ${Math.max(0, Math.min(100, Math.round(parsed.score)))},
        intent_summary = ${parsed.summary ?? ""},
        pain_point = ${parsed.painPoint ?? ""},
        status = ${status}
    where id = ${row.id}
  `;

  for (const draft of parsed.drafts ?? []) {
    const clean = draft.text.replace(/\u2014/g, ",").replace(/\u2013/g, " to ");
    await sql`
      insert into outreach_drafts (item_id, angle, draft)
      values (${row.id}, ${draft.angle ?? ""}, ${clean})
    `;
  }
  console.log(`Item ${row.id}: score ${parsed.score}, ${parsed.drafts?.length ?? 0} drafts`);
}

function sleep(ms: number) {
  return new Promise((r) => setTimeout(r, ms));
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
