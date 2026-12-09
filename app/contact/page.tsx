import type { Metadata } from "next";
import { PageHeader } from "@/components/ui";
import { LabsContactView } from "@/components/sections/contact";
import { siteConfig } from "@/data/site";
import { loadContactDirectory } from "@/src/server/contact-directory";
import { ContactMetrics } from "@/components/sections/contact/ContactMetrics";

export const metadata: Metadata = {
  title: "Contact Labs & Service Areas",
  description:
    "Direct mobile numbers and email contacts for GuruOm Dental's in-house precision laboratories and regional service areas across Maharashtra.",
  openGraph: {
    title: "Contact Labs & Service Areas | GuruOm Dental",
    description:
      "Direct mobile numbers and email contacts for GuruOm Dental's in-house precision laboratories and regional service areas.",
    url: `${siteConfig.url}/contact`,
    siteName: siteConfig.name,
    type: "website",
  },
  alternates: {
    canonical: "/contact",
  },
};

export default async function ContactPage() {
  const { content } = await loadContactDirectory();
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "MedicalOrganization",
    name: siteConfig.name,
    url: `${siteConfig.url}/contact`,
    department: content.cards.map((l) => ({
      "@type": "MedicalBusiness",
      name: `${siteConfig.name} - ${l.name} (${l.type === "lab" ? "Digital Lab" : "Service Area"})`,
      telephone: l.phone,
      email: l.email,
      address: {
        "@type": "PostalAddress",
        addressLocality: l.name,
        streetAddress: l.address || undefined,
        addressRegion: "Maharashtra",
        addressCountry: "IN",
      },
    })),
  };

  return (
    <main id="main-content" className="bg-surface min-h-screen">
      {/* 1. Structured Data Script */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />

      {/* 2. Apple-Style Page Header */}
      <PageHeader
        eyebrow={content.page.eyebrow}
        title={content.page.title}
        description={content.page.description}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Contact Us" },
        ]}
      />

      {/* 3. Labs and Service Areas Directory */}
      <ContactMetrics><LabsContactView directory={content} /></ContactMetrics>
    </main>
  );
}
