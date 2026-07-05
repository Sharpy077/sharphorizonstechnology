import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { dbConfigured, sql } from "@/lib/db";

export const dynamic = "force-dynamic";

// Records the human's decision on an outreach item: which draft was used and
// what happened (posted, skipped, replied, converted to lead).
const actionSchema = z.object({
  itemId: z.number().int(),
  action: z.enum(["posted", "skipped", "replied", "converted"]),
  draftId: z.number().int().optional(),
});

export async function POST(req: NextRequest) {
  if (!dbConfigured()) {
    return NextResponse.json({ error: "database not configured" }, { status: 503 });
  }

  let input;
  try {
    input = actionSchema.parse(await req.json());
  } catch {
    return NextResponse.json({ error: "invalid input" }, { status: 400 });
  }

  const status = input.action === "skipped" ? "skipped" : "done";
  await sql()`
    update outreach_items set status = ${status}, outcome = ${input.action}
    where id = ${input.itemId}
  `;

  if (input.draftId) {
    await sql()`update outreach_drafts set chosen = true where id = ${input.draftId}`;
  }

  return NextResponse.json({ ok: true });
}
