import { beforeEach, describe, expect, it, vi } from "vitest";
import { POST } from "@/app/api/contact-metrics/route";
import { getDb } from "@/src/db/client";
import { defaultDirectory } from "@/data/contact-directory";
import { loadContactDirectory } from "@/src/server/contact-directory";

vi.mock("@/src/server/contact-directory", () => ({ loadContactDirectory: vi.fn() }));

vi.mock("@/src/db/client", () => ({ getDb: vi.fn() }));

const origin = "https://guruomdental.vercel.app";
function send(event: string, sender = origin) {
  return POST(new Request(`${origin}/api/contact-metrics?event=${event}`, {
    method: "POST", headers: { origin: sender },
  }));
}

describe("contact directory counters", () => {
  beforeEach(() => {
    vi.resetAllMocks();
    vi.mocked(loadContactDirectory).mockResolvedValue({ content: defaultDirectory, revision: 0 });
  });

  it("rejects unknown events and cross-origin requests before writing", async () => {
    expect((await send("unknown")).status).toBe(400);
    expect((await send("directory_view", "https://example.org")).status).toBe(403);
    expect(getDb).not.toHaveBeenCalled();
  });

  it("counts a newly published card and rejects a removed one", async () => {
    const card = { ...defaultDirectory.cards[0], id: "new-branch" };
    vi.mocked(loadContactDirectory).mockResolvedValue({ content: { ...defaultDirectory, cards: [card] }, revision: 1 });
    const update = vi.fn().mockResolvedValue(undefined);
    vi.mocked(getDb).mockReturnValue({ insert: () => ({ values: () => ({ onConflictDoUpdate: update }) }) } as unknown as ReturnType<typeof getDb>);
    expect((await send(card.id)).status).toBe(204);
    expect((await send(defaultDirectory.cards[0].id)).status).toBe(400);
    expect(update).toHaveBeenCalledOnce();
  });

  it.each(["directory_view", ...defaultDirectory.cards.map(card => card.id)])("increments %s", async (event) => {
    const update = vi.fn().mockResolvedValue(undefined);
    const values = vi.fn().mockReturnValue({ onConflictDoUpdate: update });
    vi.mocked(getDb).mockReturnValue({ insert: () => ({ values }) } as unknown as ReturnType<typeof getDb>);
    expect((await send(event)).status).toBe(204);
    expect(values).toHaveBeenCalledWith({ event, day: expect.anything() });
    expect(update).toHaveBeenCalledOnce();
  });
});
