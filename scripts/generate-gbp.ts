// Generates monthly Google Business Profile post drafts into the approval
// queue (database social_posts table if configured, else content/social-queue/).
// Drafts are posted manually via the GBP dashboard after review.
//
// Usage: ANTHROPIC_API_KEY=... tsx scripts/generate-gbp.ts

import "dotenv/config";
import fs from "fs";
import path from "path";
import Anthropic from "@anthropic-ai/sdk";
import postgres from "postgres";

const QUEUE_DIR = path.join(process.cwd(), "content", "social-queue");

async function main() {
  if (!process.env.ANTHROPIC_API_KEY) {
    console.error("ANTHROPIC_API_KEY is required");
    process.exit(1);
  }

  const month = new Date().toISOString().slice(0, 7);
  const client = new Anthropic();

  const response = await client.messages.create({
    model: "claude-opus-4-8",
    max_tokens: 2500,
    messages: [
      {
        role: "user",
        content: `Write 3 Google Business Profile post drafts for Sharp Horizons Technology,
a Melbourne managed IT provider for small businesses. Month: ${month}.

Context: transparent published pricing ($95 to $219 per user per month ex GST at
sharphorizons.tech/pricing), 4-hour response guarantee, remote-first delivery,
Essential Eight security reporting, Melbourne local.

Rules: Australian English, never use em dashes, 80 to 140 words each, one clear
call to action each, helpful expert tone not marketing speak, no fabricated offers
or statistics. Vary the angles: one educational security tip, one about transparent
pricing or the instant quote calculator, one seasonal or timely for this month in
an Australian business context.

Respond with ONLY valid JSON: {"posts": ["...", "...", "..."]}`,
      },
    ],
  });

  if (response.stop_reason === "refusal") {
    console.error("Generation refused");
    process.exit(1);
  }

  const text = response.content.find((b) => b.type === "text");
  if (!text || text.type !== "text") process.exit(1);

  const parsed: { posts: string[] } = JSON.parse(
    text.text.replace(/^```json?\n/, "").replace(/\n```$/, "")
  );
  const posts = parsed.posts.map((p) => p.replace(/\u2014/g, ",").replace(/\u2013/g, " to "));

  if (process.env.DATABASE_URL) {
    const sql = postgres(process.env.DATABASE_URL, { ssl: "prefer", max: 1 });
    for (let i = 0; i < posts.length; i++) {
      await sql`
        insert into social_posts (article_slug, platform, content, status)
        values (${`gbp-${month}-${i + 1}`}, 'gbp', ${posts[i]}, 'pending_approval')
        on conflict (article_slug, platform) do nothing
      `;
    }
    await sql.end();
    console.log(`${posts.length} GBP drafts queued in database`);
  } else {
    fs.mkdirSync(QUEUE_DIR, { recursive: true });
    fs.writeFileSync(
      path.join(QUEUE_DIR, `gbp-${month}.json`),
      JSON.stringify({ month, posts, status: "pending_approval" }, null, 2) + "\n"
    );
    console.log(`GBP drafts written to content/social-queue/gbp-${month}.json`);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
