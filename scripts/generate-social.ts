// Generates LinkedIn and X post drafts from published blog articles and saves
// them to an approval queue (database if configured, otherwise JSON files in
// content/social-queue/). Nothing is ever posted automatically.
//
// Usage: ANTHROPIC_API_KEY=... npm run social:generate

import "dotenv/config";
import fs from "fs";
import path from "path";
import Anthropic from "@anthropic-ai/sdk";
import matter from "gray-matter";
import postgres from "postgres";

const PUBLISHED_DIR = path.join(process.cwd(), "content", "blog", "published");
const QUEUE_DIR = path.join(process.cwd(), "content", "social-queue");
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://sharphorizons.tech";

async function main() {
  if (!process.env.ANTHROPIC_API_KEY) {
    console.error("ANTHROPIC_API_KEY is required");
    process.exit(1);
  }

  const sql = process.env.DATABASE_URL
    ? postgres(process.env.DATABASE_URL, { ssl: "prefer", max: 1 })
    : null;
  fs.mkdirSync(QUEUE_DIR, { recursive: true });

  const client = new Anthropic();
  const posts = fs.existsSync(PUBLISHED_DIR)
    ? fs.readdirSync(PUBLISHED_DIR).filter((f) => f.endsWith(".mdx"))
    : [];

  for (const file of posts) {
    const slug = file.replace(/\.mdx$/, "");
    const alreadyQueued = await isQueued(sql, slug);
    if (alreadyQueued) continue;

    const raw = fs.readFileSync(path.join(PUBLISHED_DIR, file), "utf8");
    const { data, content } = matter(raw);
    console.log(`Generating social posts for: ${data.title}`);

    const response = await client.messages.create({
      model: "claude-opus-4-8",
      max_tokens: 2000,
      messages: [
        {
          role: "user",
          content: `You write social posts for Sharp Horizons Technology, a Melbourne MSP
with transparent published pricing. Voice: helpful Melbourne expert, warm, specific,
never salesy. Australian English. Never use em dashes anywhere. No hashtag spam
(max 2-3 relevant hashtags on LinkedIn, none or one on X).

Article title: ${data.title}
Article summary: ${data.description}
Article URL: ${SITE_URL}/blog/${slug}
Article body (for context):
${content.slice(0, 4000)}

Write two posts promoting this article:
1. A LinkedIn post (120-200 words): lead with the pain or surprising fact, one concrete
   takeaway from the article, then the link.
2. An X post (under 260 characters including the link placeholder).

Respond with ONLY valid JSON: {"linkedin": "...", "x": "..."}`,
        },
      ],
    });

    if (response.stop_reason === "refusal") {
      console.error(`Refused for ${slug}, skipping`);
      continue;
    }

    const text = response.content.find((b) => b.type === "text");
    if (!text || text.type !== "text") continue;

    let parsed: { linkedin: string; x: string };
    try {
      parsed = JSON.parse(text.text.replace(/^```json?\n/, "").replace(/\n```$/, ""));
    } catch {
      console.error(`Could not parse JSON for ${slug}, skipping`);
      continue;
    }

    const scrub = (s: string) => s.replace(/\u2014/g, ",").replace(/\u2013/g, " to ");

    if (sql) {
      for (const [platform, content_] of [
        ["linkedin", scrub(parsed.linkedin)],
        ["x", scrub(parsed.x)],
      ] as const) {
        await sql`
          insert into social_posts (article_slug, platform, content, status)
          values (${slug}, ${platform}, ${content_}, 'pending_approval')
          on conflict (article_slug, platform) do nothing
        `;
      }
      console.log(`Queued in database: ${slug}`);
    } else {
      fs.writeFileSync(
        path.join(QUEUE_DIR, `${slug}.json`),
        JSON.stringify(
          { slug, linkedin: scrub(parsed.linkedin), x: scrub(parsed.x), status: "pending_approval" },
          null,
          2
        ) + "\n"
      );
      console.log(`Queued in content/social-queue/: ${slug}`);
    }
  }

  if (sql) await sql.end();
  console.log("Done. Posts await human approval before publishing anywhere.");
}

async function isQueued(sql: ReturnType<typeof postgres> | null, slug: string): Promise<boolean> {
  if (sql) {
    const rows = await sql`select 1 from social_posts where article_slug = ${slug} limit 1`;
    return rows.length > 0;
  }
  return fs.existsSync(path.join(QUEUE_DIR, `${slug}.json`));
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
