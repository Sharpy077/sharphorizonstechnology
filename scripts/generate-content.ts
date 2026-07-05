// Generates draft blog posts from the topic queue via the Anthropic API.
// Drafts land in content/blog/drafts/ and only publish when a human moves
// them to content/blog/published/. Never publishes automatically.
//
// Usage: ANTHROPIC_API_KEY=... npm run content:generate [-- --count 2]

import "dotenv/config";
import fs from "fs";
import path from "path";
import Anthropic from "@anthropic-ai/sdk";

const DRAFTS_DIR = path.join(process.cwd(), "content", "blog", "drafts");
const PUBLISHED_DIR = path.join(process.cwd(), "content", "blog", "published");
const TOPICS_FILE = path.join(process.cwd(), "content", "topics.json");

const BRAND_VOICE = `You write for Sharp Horizons Technology, a Melbourne-based managed IT
services provider for Australian small businesses (5 to 50 staff). Voice: the trusted
expert next door. Warm, direct, confident through specifics, never salesy. Lead with the
customer's pain, then the outcome.

Hard rules:
- Australian English spelling (organise, colour, licence as a noun, prioritise).
- All prices in AUD, marked ex GST where relevant.
- NEVER use em dashes anywhere. Use commas, colons, or separate sentences instead.
- No fabricated statistics, testimonials, or case studies. If citing a figure, use only
  well-known public knowledge (e.g. ASD/ACSC guidance) and hedge appropriately, or speak
  in credible ranges.
- Sharp Horizons pricing you may reference: Remote Essentials $95, Managed Complete $149,
  Secure Plus $219 per user per month ex GST, 5-user minimum, month-to-month, published
  at sharphorizons.tech/pricing. Managed servers $199/server/month.
- Write like a helpful Melbourne expert, not a marketing department. It is fine to say
  when the reader does NOT need to buy anything.`;

interface Topic {
  slug: string;
  title: string;
  intent: string;
  notes: string;
}

async function main() {
  if (!process.env.ANTHROPIC_API_KEY) {
    console.error("ANTHROPIC_API_KEY is required");
    process.exit(1);
  }

  const countArg = process.argv.indexOf("--count");
  const count = countArg > -1 ? Number(process.argv[countArg + 1]) : 1;

  const queue: { topics: Topic[] } = JSON.parse(fs.readFileSync(TOPICS_FILE, "utf8"));
  fs.mkdirSync(DRAFTS_DIR, { recursive: true });

  const done = new Set(
    [...listMdx(DRAFTS_DIR), ...listMdx(PUBLISHED_DIR)].map((f) => f.replace(/\.mdx$/, ""))
  );
  const pending = queue.topics.filter((t) => !done.has(t.slug));

  if (pending.length === 0) {
    console.log("Topic queue exhausted. Add topics to content/topics.json.");
    return;
  }

  const client = new Anthropic();

  for (const topic of pending.slice(0, count)) {
    console.log(`Generating: ${topic.title}`);

    const response = await client.messages.create({
      model: "claude-opus-4-8",
      max_tokens: 8000,
      system: BRAND_VOICE,
      messages: [
        {
          role: "user",
          content: `Write a blog post as an MDX file with YAML frontmatter.

Topic: ${topic.title}
Search intent: ${topic.intent}
Angle notes: ${topic.notes}

Requirements:
- Frontmatter with exactly these fields: title, description (140-160 chars, compelling),
  date ("${new Date().toISOString().slice(0, 10)}"), and faqs (a YAML list of 3 objects
  with question and answer fields, answering related questions people actually search).
- Open with a direct 2-3 sentence answer to the core question in bold, before elaborating.
  Answer engines reward pages that answer immediately.
- 800 to 1200 words of body. Use ## headings. Concrete numbers where honest.
- End with one natural, low-pressure pointer to the Sharp Horizons pricing page or quote
  calculator where relevant. No hard sell.
- Output ONLY the MDX file content, starting with ---. No commentary before or after.`,
        },
      ],
    });

    if (response.stop_reason === "refusal") {
      console.error(`Refused: ${topic.slug}, skipping`);
      continue;
    }

    const block = response.content.find((b) => b.type === "text");
    if (!block || block.type !== "text") {
      console.error(`No text output for ${topic.slug}, skipping`);
      continue;
    }

    let mdx = block.text.trim();
    // Strip accidental code fences and enforce the no-em-dash rule mechanically.
    mdx = mdx.replace(/^```(?:mdx|markdown)?\n/, "").replace(/\n```$/, "");
    mdx = mdx.replace(/\u2014/g, ",").replace(/\u2013/g, " to ");

    const outPath = path.join(DRAFTS_DIR, `${topic.slug}.mdx`);
    fs.writeFileSync(outPath, mdx + "\n");
    console.log(`Draft written: ${outPath}`);
  }

  console.log(
    "\nDrafts require human review. To publish, move the file to content/blog/published/."
  );
}

function listMdx(dir: string): string[] {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir).filter((f) => f.endsWith(".mdx"));
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
