"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import { ArrowDown, ArrowUp, ArrowUpRight, ChevronDown, Plus, Trash2 } from "lucide-react";
import type { ContactCard, ContactDirectory } from "@/data/contact-directory";
import { saveContactDirectory } from "@/src/server/owner/contact/actions";

const inputStyle =
  "mt-1 block min-h-11 w-full rounded-xl border border-line bg-white px-3 py-2 text-sm text-ink focus:border-brand focus:outline-none";
const buttonStyle =
  "inline-flex items-center gap-1.5 min-h-10 rounded-xl border border-line bg-white px-3 text-sm font-semibold text-ink hover:bg-surface-alt transition-colors disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed";
const cardFields = [
  ["name", "City", "e.g. Pune"],
  ["districtName", "District or alternate name", "e.g. Pune"],
  ["phone", "Mobile number", "e.g. +91 98765 43210"],
  ["email", "Email address", "e.g. contact@guruomdental.com"],
  ["tagline", "Description", "Short service or lab summary"],
  ["address", "Street address", "Full branch or service desk address"],
  ["hours", "Opening hours", "e.g. Mon - Sat: 9:00 AM - 8:00 PM"],
] as const;

function Field({
  label,
  value,
  change,
  type = "text",
  required = false,
  placeholder,
}: {
  label: string;
  value: string;
  change: (value: string) => void;
  type?: string;
  required?: boolean;
  placeholder?: string;
}) {
  return (
    <label className="block text-sm font-medium text-ink">
      <span>
        {label}
        {required && <span className="ml-0.5 text-accent-deep">*</span>}
      </span>
      <input
        type={type}
        className={inputStyle}
        value={value}
        placeholder={placeholder}
        onChange={(e) => change(e.target.value)}
      />
    </label>
  );
}

export function DirectoryEditor({
  initial,
  initialRevision,
}: {
  initial: ContactDirectory;
  initialRevision: number;
}) {
  const [directory, setDirectory] = useState(initial);
  const [revision, setRevision] = useState(initialRevision);
  const [openCards, setOpenCards] = useState<Record<string, boolean>>({});
  const [status, setStatus] = useState<{ kind: "error" | "success"; text: string } | null>(null);
  const [pending, startTransition] = useTransition();
  const [dirty, setDirty] = useState(false);

  function change(next: ContactDirectory) {
    setDirectory(next);
    setDirty(true);
    setStatus(null);
  }

  function editCard(id: string, patch: Partial<ContactCard>) {
    change({
      ...directory,
      cards: directory.cards.map((card) => (card.id === id ? { ...card, ...patch } : card)),
    });
  }

  function moveCard(index: number, delta: -1 | 1) {
    const target = index + delta;
    if (target < 0 || target >= directory.cards.length) return;
    const nextCards = [...directory.cards];
    const [item] = nextCards.splice(index, 1);
    nextCards.splice(target, 0, item);
    change({ ...directory, cards: nextCards });
  }

  function addCard() {
    const id = crypto.randomUUID();
    const card: ContactCard = {
      id,
      name: "",
      type: "lab",
      districtName: "",
      tagline: "",
      address: "",
      hours: "",
      email: "",
      phone: "",
    };
    setOpenCards((prev) => ({ ...prev, [id]: true }));
    change({ ...directory, cards: [...directory.cards, card] });
  }

  function save() {
    startTransition(async () => {
      try {
        const result = await saveContactDirectory(directory, revision);
        if (result.revision === undefined) {
          if (typeof result.invalidCardIndex === "number") {
            const badCard = directory.cards[result.invalidCardIndex];
            if (badCard) {
              setOpenCards((prev) => ({ ...prev, [badCard.id]: true }));
            }
          }
          setStatus({ kind: "error", text: result.error });
          return;
        }
        setRevision(result.revision);
        setDirty(false);
        setStatus({ kind: "success", text: "Contact directory published to /contact." });
      } catch {
        setStatus({
          kind: "error",
          text: "Could not publish the directory. Your edits are still here.",
        });
      }
    });
  }

  return (
    <form
      noValidate
      onSubmit={(event) => {
        event.preventDefault();
        save();
      }}
    >
      <div className="mb-6 flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold text-ink">Contact directory</h1>
          <p className="mt-1 text-sm text-ink-muted">
            Edit clinic &amp; regional city cards, phone numbers, emails, addresses, and headings shown on{" "}
            <code className="rounded bg-black/[0.05] px-1.5 py-0.5 text-xs">/contact</code>.
          </p>
        </div>
        <div className="flex items-center gap-2.5">
          <span className="rounded-full border border-line bg-white px-3 py-1.5 text-xs font-semibold text-ink-muted">
            {directory.cards.length} {directory.cards.length === 1 ? "city card" : "city cards"}
          </span>
          <Link
            href="/contact"
            target="_blank"
            rel="noopener noreferrer"
            className={buttonStyle}
          >
            <span>View /contact</span>
            <ArrowUpRight className="h-4 w-4 text-ink-muted" aria-hidden="true" />
          </Link>
        </div>
      </div>

      <fieldset disabled={pending} className="min-w-0 space-y-4">
        {directory.cards.map((card, index) => {
          const isOpen = Boolean(openCards[card.id]);
          return (
            <details
              key={card.id}
              open={isOpen}
              onToggle={(e) => {
                const nextOpen = (e.currentTarget as HTMLDetailsElement).open;
                setOpenCards((prev) =>
                  prev[card.id] === nextOpen ? prev : { ...prev, [card.id]: nextOpen }
                );
              }}
              className="group rounded-2xl border border-line bg-white p-5 shadow-xs"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-3">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-lg font-semibold text-ink">
                      {card.name || "New city"}
                    </span>
                    <span className="rounded-full border border-line bg-surface-alt px-2.5 py-0.5 text-[11px] font-semibold text-ink-muted">
                      {card.type === "lab" ? "Digital Lab" : "Service Hub"}
                    </span>
                  </div>
                  {(card.phone || card.email) && (
                    <p className="mt-0.5 truncate text-xs text-ink-muted">
                      {[card.phone, card.email].filter(Boolean).join(" · ")}
                    </p>
                  )}
                </div>
                <ChevronDown
                  className="h-4 w-4 shrink-0 text-ink-muted transition-transform group-open:rotate-180"
                  aria-hidden="true"
                />
              </summary>

              <div className="my-4 flex flex-wrap items-center justify-end gap-2 border-t border-line pt-4">
                <button
                  type="button"
                  className={buttonStyle}
                  disabled={index === 0}
                  onClick={() => moveCard(index, -1)}
                  aria-label={`Move ${card.name || "new city"} up`}
                >
                  <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Move up</span>
                </button>
                <button
                  type="button"
                  className={buttonStyle}
                  disabled={index === directory.cards.length - 1}
                  onClick={() => moveCard(index, 1)}
                  aria-label={`Move ${card.name || "new city"} down`}
                >
                  <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Move down</span>
                </button>
                <button
                  type="button"
                  className={`${buttonStyle} text-danger hover:bg-rose-50`}
                  disabled={directory.cards.length === 1}
                  onClick={() =>
                    change({
                      ...directory,
                      cards: directory.cards.filter((item) => item.id !== card.id),
                    })
                  }
                >
                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Remove</span>
                  <span className="sr-only"> {card.name || "new city"}</span>
                </button>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <label className="text-sm font-medium text-ink">
                  Card group
                  <select
                    className={inputStyle}
                    value={card.type}
                    onChange={(e) => editCard(card.id, { type: e.target.value as ContactCard["type"] })}
                  >
                    <option value="lab">Lab</option>
                    <option value="service">Regional service desk</option>
                  </select>
                </label>
                {cardFields.map(([key, label, placeholder]) => (
                  <Field
                    key={key}
                    label={label}
                    value={card[key]}
                    placeholder={placeholder}
                    type={key === "email" ? "email" : key === "phone" ? "tel" : "text"}
                    required={key === "name" || key === "email" || key === "phone"}
                    change={(value) => editCard(card.id, { [key]: value })}
                  />
                ))}
              </div>
            </details>
          );
        })}

        <div>
          <button type="button" onClick={addCard} className={buttonStyle}>
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span>Add city card</span>
          </button>
        </div>

        <h2 className="pt-4 font-display text-xl font-semibold text-ink">Page and section text</h2>
        {(["page", "lab", "service"] as const).map((key) => {
          const section = directory[key];
          function update(field: string, value: string) {
            change({ ...directory, [key]: { ...section, [field]: value } });
          }
          return (
            <section key={key} className="rounded-2xl border border-line bg-white p-5 shadow-xs">
              <h3 className="mb-4 font-semibold text-ink">
                {{ page: "Page introduction", lab: "Labs section", service: "Service desks section" }[key]}
              </h3>
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Heading" required value={section.title} change={(v) => update("title", v)} />
                <Field
                  label="Text above heading"
                  required
                  value={section.eyebrow}
                  change={(v) => update("eyebrow", v)}
                />
                <Field
                  label="Description"
                  value={section.description}
                  change={(v) => update("description", v)}
                />
                {"badge" in section && (
                  <Field
                    label="Card badge"
                    required
                    value={section.badge}
                    change={(v) => update("badge", v)}
                  />
                )}
              </div>
            </section>
          );
        })}
      </fieldset>

      <div className="sticky bottom-3 z-10 mt-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-line bg-white/95 p-3.5 shadow-card backdrop-blur-sm">
        <span
          role="status"
          className={`text-sm font-medium ${
            status?.kind === "error"
              ? "text-danger"
              : status?.kind === "success"
                ? "text-success"
                : "text-ink-muted"
          }`}
        >
          {status?.text || (dirty ? "Unpublished changes" : "All changes published")}
        </span>
        <button
          type="submit"
          disabled={pending || !dirty}
          className="min-h-11 cursor-pointer rounded-xl bg-brand px-5 text-sm font-semibold text-white transition-opacity disabled:cursor-not-allowed disabled:opacity-50"
        >
          {pending ? "Publishing…" : "Publish changes"}
        </button>
      </div>
    </form>
  );
}
