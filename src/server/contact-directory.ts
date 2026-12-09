import "server-only";
import { eq } from "drizzle-orm";
import { cacheTag } from "next/cache";
import { defaultDirectory } from "@/data/contact-directory";
import { getDb } from "@/src/db/client";
import { contactDirectory } from "@/src/db/schema";

export async function loadContactDirectory() {
  "use cache";
  cacheTag("contact-directory");
  const initial = { content: defaultDirectory, revision: 0 };
  const db = getDb();
  if (!db) return initial;
  try {
    const [row] = await db.select().from(contactDirectory).where(eq(contactDirectory.id, 1));
    return row ? { content: row.content, revision: row.revision } : initial;
  } catch (error) {
    // Serve the existing cards on deployments that precede the directory migration.
    const pgCode = (error as { code?: string; cause?: { code?: string } })?.code ??
      (error as { cause?: { code?: string } })?.cause?.code;
    if (pgCode === "42P01") return initial;
    throw error;
  }
}
