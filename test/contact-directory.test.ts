import { beforeEach, describe, expect, it, vi } from "vitest";
import { contactDirectorySchema, defaultDirectory } from "@/data/contact-directory";
import { labs } from "@/data/labs";
import { saveContactDirectory } from "@/src/server/owner/contact/actions";
import { getDb } from "@/src/db/client";
import { checkRateLimit } from "@/src/server/security/rate-limit";
import { updateTag, revalidatePath } from "next/cache";
import { audit } from "@/src/server/security/audit";

vi.mock("server-only", () => ({}));
vi.mock("next/headers", () => ({
  headers: vi.fn().mockResolvedValue(new Headers({ "user-agent": "vitest" })),
}));
vi.mock("next/cache", () => ({
  updateTag: vi.fn(),
  revalidatePath: vi.fn(),
}));
vi.mock("@/src/server/auth/guard", () => ({
  requireOwner: vi.fn().mockResolvedValue({ user: { id: "owner-1", email: "owner@example.org" } }),
}));
vi.mock("@/src/server/auth/ip", () => ({
  getClientIp: vi.fn().mockResolvedValue("127.0.0.1"),
}));
vi.mock("@/src/server/security/rate-limit", () => ({
  checkRateLimit: vi.fn().mockResolvedValue({ allowed: true, remaining: 10, retryAfterSeconds: 0 }),
}));
vi.mock("@/src/server/security/audit", () => ({
  audit: vi.fn().mockResolvedValue({ id: "audit-1", rowHash: "hash" }),
}));
vi.mock("@/src/db/client", () => ({
  getDb: vi.fn(),
}));

describe("editable contact directory", () => {
  it("preserves all existing city cards and their phone-counter IDs", () => {
    const { cards } = contactDirectorySchema.parse(defaultDirectory);
    expect(cards.map(card => card.id)).toEqual(labs.map(lab => lab.id));
    expect(cards.map(card => card.phone)).toEqual(labs.map(lab => lab.phone));
  });

  it("accepts a renamed city and a new city with an independent ID", () => {
    const existing = { ...defaultDirectory.cards[0], name: "Renamed city" };
    const added = { ...existing, id: "new-city", email: "branch@example.org" };
    const directory = contactDirectorySchema.parse({ ...defaultDirectory, cards: [existing, added] });
    expect(directory.cards).toEqual([existing, added]);
  });

  it("rejects duplicate IDs and invalid contact links before publication", () => {
    const card = defaultDirectory.cards[0];
    for (const cards of [[card, card], [{ ...card, email: "bad" }], [{ ...card, phone: "123" }]]) {
      expect(contactDirectorySchema.safeParse({ ...defaultDirectory, cards }).success).toBe(false);
    }
  });
});

describe("saveContactDirectory action", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.mocked(checkRateLimit).mockResolvedValue({ allowed: true, remaining: 10, retryAfterSeconds: 0 });
  });

  it("returns invalidCardIndex and friendly field label on validation failure", async () => {
    const badCards = defaultDirectory.cards.map((c, idx) =>
      idx === 1 ? { ...c, phone: "12" } : c
    );
    const result = await saveContactDirectory({ ...defaultDirectory, cards: badCards }, 0);
    expect(result.revision).toBeUndefined();
    expect(result.invalidCardIndex).toBe(1);
    expect(result.error).toContain("City card 2, Mobile number");
    expect(getDb).not.toHaveBeenCalled();
  });

  it("publishes revision 0 -> 1, records audit log, and revalidates contact tag/paths", async () => {
    const returning = vi.fn().mockResolvedValue([{ id: 1 }]);
    const onConflictDoNothing = vi.fn().mockReturnValue({ returning });
    const values = vi.fn().mockReturnValue({ onConflictDoNothing });
    vi.mocked(getDb).mockReturnValue({
      insert: () => ({ values }),
    } as unknown as ReturnType<typeof getDb>);

    const result = await saveContactDirectory(defaultDirectory, 0);
    expect(result).toEqual({ revision: 1 });
    expect(audit).toHaveBeenCalledOnce();
    expect(updateTag).toHaveBeenCalledWith("contact-directory");
    expect(revalidatePath).toHaveBeenCalledWith("/contact");
  });

  it("returns concurrency error when update matches 0 rows", async () => {
    const returning = vi.fn().mockResolvedValue([]);
    const where = vi.fn().mockReturnValue({ returning });
    const set = vi.fn().mockReturnValue({ where });
    vi.mocked(getDb).mockReturnValue({
      update: () => ({ set }),
    } as unknown as ReturnType<typeof getDb>);

    const result = await saveContactDirectory(defaultDirectory, 2);
    expect(result.revision).toBeUndefined();
    expect(result.error).toContain("Another editor saved changes");
    expect(updateTag).not.toHaveBeenCalled();
  });
});
