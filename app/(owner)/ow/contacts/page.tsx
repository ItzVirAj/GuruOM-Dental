import { Suspense } from "react";
import { notFound } from "next/navigation";
import { getEnv } from "@/src/lib/env";
import { OwnerHeader } from "../owner-header";
import { requireOwner } from "@/src/server/auth/guard";
import { loadContactDirectory } from "@/src/server/contact-directory";
import { DirectoryEditor } from "./directory-editor";

export const metadata = {
  title: "Contact directory | Owner Portal",
  robots: {
    index: false,
    follow: false,
    nocache: true,
  },
};

async function Contacts() {
  const { user } = await requireOwner();
  const directory = await loadContactDirectory();
  return (
    <div className="min-h-screen bg-surface-alt text-ink">
      <OwnerHeader ownerEmail={user.email} />
      <main className="mx-auto w-full max-w-5xl p-4 sm:p-8">
        <DirectoryEditor initial={directory.content} initialRevision={directory.revision} />
      </main>
    </div>
  );
}

export default function ContactsPage() {
  if (getEnv().OWNER_AREA_ENABLED !== "true") {
    notFound();
  }
  return <Suspense fallback={<p className="p-6 text-sm text-ink-muted">Loading contact directory…</p>}><Contacts /></Suspense>;
}
