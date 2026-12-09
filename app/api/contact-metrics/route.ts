import { sql } from "drizzle-orm";
import { loadContactDirectory } from "@/src/server/contact-directory";
import { getDb } from "@/src/db/client";
import { contactMetrics } from "@/src/db/schema";

export async function POST(request: Request) {
  const url = new URL(request.url);
  if (request.headers.get("origin") !== url.origin) {
    return new Response(null, { status: 403 });
  }
  const event = url.searchParams.get("event");
  if (!event || !/^[a-z0-9_-]{1,64}$/.test(event)) return new Response(null, { status: 400 });
  if (event !== "directory_view") {
    const { content } = await loadContactDirectory();
    if (!content.cards.some(card => card.id === event)) return new Response(null, { status: 400 });
  }

  const db = getDb();
  if (!db) return new Response(null, { status: 503 });
  await db.insert(contactMetrics).values({
    day: sql`(now() at time zone 'Asia/Kolkata')::date`,
    event,
  }).onConflictDoUpdate({
    target: [contactMetrics.day, contactMetrics.event],
    set: { total: sql`${contactMetrics.total} + 1` },
  });
  return new Response(null, { status: 204 });
}
