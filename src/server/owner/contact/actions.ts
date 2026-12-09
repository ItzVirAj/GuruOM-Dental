"use server";

import { and, eq } from "drizzle-orm";
import { headers } from "next/headers";
import { revalidatePath, updateTag } from "next/cache";
import { contactDirectorySchema, type ContactDirectory } from "@/data/contact-directory";
import { getDb } from "@/src/db/client";
import { contactDirectory } from "@/src/db/schema";
import { requireOwner } from "@/src/server/auth/guard";
import { getClientIp } from "@/src/server/auth/ip";
import { audit } from "@/src/server/security/audit";
import { checkRateLimit } from "@/src/server/security/rate-limit";

const FIELD_LABELS: Record<string, string> = {
  name: "City",
  districtName: "District or alternate name",
  phone: "Mobile number",
  email: "Email address",
  tagline: "Description",
  address: "Street address",
  hours: "Opening hours",
  type: "Card group",
  eyebrow: "Text above heading",
  title: "Heading",
  description: "Description",
  badge: "Card badge",
};

export async function saveContactDirectory(input: ContactDirectory, revision: number) {
  const { user: owner } = await requireOwner();
  const ip = await getClientIp();
  const limit = await checkRateLimit("owner_mutation", ip);
  if (!limit.allowed) return { error: "Please wait before saving again." };
  const parsed = contactDirectorySchema.safeParse(input);
  if (!parsed.success) {
    const issue = parsed.error.issues[0];
    const [section, index, field] = issue.path;
    const fieldName = typeof field === "string" ? FIELD_LABELS[field] ?? field : "";
    if (section === "cards" && typeof index === "number") {
      const label = fieldName ? `City card ${index + 1}, ${fieldName}` : `City card ${index + 1}`;
      return { error: `${label}: ${issue.message}`, invalidCardIndex: index };
    }
    const prefix = issue.path.map(p => (typeof p === "string" ? FIELD_LABELS[p] ?? p : String(p))).join(", ");
    return { error: prefix ? `${prefix}: ${issue.message}` : issue.message };
  }
  if (!Number.isSafeInteger(revision) || revision < 0) return { error: "Reload the directory before saving." };
  const db = getDb();
  if (!db) return { error: "The database is unavailable." };
  const next = { revision: revision + 1, content: parsed.data };
  const saved = revision === 0
    ? await db.insert(contactDirectory).values({ id: 1, ...next }).onConflictDoNothing().returning({ id: contactDirectory.id })
    : await db.update(contactDirectory).set(next).where(and(eq(contactDirectory.id, 1), eq(contactDirectory.revision, revision))).returning({ id: contactDirectory.id });
  if (!saved.length) return { error: "Another editor saved changes. Reload the page before editing again." };

  try {
    const headerList = await headers();
    await audit({
      actorUserId: owner.id,
      action: "contact_directory_updated",
      entityType: "contact_directory",
      entityId: "1",
      summary: `Published contact directory revision ${next.revision} (${parsed.data.cards.length} city cards)`,
      diff: { revision: next.revision, cardCount: parsed.data.cards.length },
      ip,
      userAgent: headerList.get("user-agent"),
    });
  } catch {
    // Directory row is already persisted; avoid masking a successful save.
  }

  updateTag("contact-directory");
  revalidatePath("/contact");
  revalidatePath("/ow/contacts");
  return { revision: next.revision };
}
