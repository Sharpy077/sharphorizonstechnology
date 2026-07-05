import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { dbConfigured, sql } from "@/lib/db";

export const dynamic = "force-dynamic";

// Manual capture endpoint for opportunities spotted by a human, primarily
// Facebook group posts (no compliant read API exists) via the paste-in form
// or bookmarklet on /admin/outreach. Scored on the next monitor run.
const captureSchema = z.object({
  url: z.string().url().max(1000),
  title: z.string().min(1).max(500),
  body: z.string().max(8000).optional().default(""),
  channel: z.string().max(200).optional().default("manual"),
});

export async function POST(req: NextRequest) {
  if (!dbConfigured()) {
    return NextResponse.json({ error: "database not configured" }, { status: 503 });
  }

  let input;
  try {
    input = captureSchema.parse(await req.json());
  } catch {
    return NextResponse.json({ error: "invalid input" }, { status: 400 });
  }

  await sql()`
    insert into outreach_items (source, external_id, url, title, body, channel, status)
    values ('manual', ${input.url}, ${input.url}, ${input.title}, ${input.body}, ${input.channel}, 'unscored')
    on conflict (source, external_id) do nothing
  `;

  return NextResponse.json({ ok: true });
}
