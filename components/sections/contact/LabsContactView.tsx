import React from "react";
import { Phone, Mail, Building2, MapPin, Sparkles } from "lucide-react";
import type { ContactCard, ContactDirectory } from "@/data/contact-directory";
import { Container } from "@/components/ui/Container";

interface LocationCardProps {
  location: ContactCard;
  badgeLabel: string;
  isPrimaryLab?: boolean;
}

function LocationCard({ location, badgeLabel, isPrimaryLab = false }: LocationCardProps) {
  const phone = location.phone;
  const rawPhone = phone.replace(/[^+\d]/g, "");
  const email = location.email;

  return (
    <article
      className={`relative flex flex-col justify-between rounded-3xl p-6 sm:p-7 transition-all duration-300 border ${
        isPrimaryLab
          ? "bg-white border-brand/20 shadow-soft hover:shadow-card hover:border-brand/40"
          : "bg-white border-line shadow-soft hover:shadow-card hover:border-brand/30"
      }`}
    >
      <div className="space-y-4">
        {/* Header row: Name & Badge */}
        <div className="flex items-start justify-between gap-3">
          <div className="space-y-1">
            <h3 className="font-display font-bold text-xl sm:text-2xl text-ink tracking-tight">
              {location.name}
            </h3>
            {location.districtName && location.districtName !== location.name && (
              <p className="text-xs text-ink-muted font-body">
                {location.districtName}
              </p>
            )}
          </div>
          <span
            className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold tracking-wide shrink-0 ${
              isPrimaryLab
                ? "bg-brand/10 text-brand-dark border border-brand/20"
                : "bg-surface-alt text-ink-muted border border-line"
            }`}
          >
            {isPrimaryLab ? (
              <Sparkles className="w-3 h-3 text-accent" aria-hidden="true" />
            ) : (
              <MapPin className="w-3 h-3 text-ink-muted" aria-hidden="true" />
            )}
            <span>{badgeLabel}</span>
          </span>
        </div>

        {/* Tagline / Subtitle */}
        {location.tagline && (
          <p className="text-xs sm:text-sm text-ink-muted font-body leading-relaxed line-clamp-2">
            {location.tagline}
          </p>
        )}
        {location.address && <p className="text-sm text-ink-muted">{location.address}</p>}
        {location.hours && <p className="text-sm text-ink-muted">{location.hours}</p>}
      </div>

      {/* Contact Channels: Mobile & Mail */}
      <div className="pt-6 mt-6 border-t border-line/70 space-y-3 font-body">
        {/* Mobile Number */}
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-surface-alt flex items-center justify-center text-brand shrink-0">
            <Phone className="w-4 h-4" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <span className="block text-[11px] uppercase tracking-wider text-ink-muted font-medium">
              Mobile Number
            </span>
            <a
              href={`tel:${rawPhone}`}
              data-call-branch={location.id}
              className="text-sm sm:text-base font-semibold text-ink hover:text-brand transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand rounded-sm truncate block"
              aria-label={`Call ${location.name} at ${phone}`}
            >
              {phone}
            </a>
          </div>
        </div>

        {/* Email Address */}
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-surface-alt flex items-center justify-center text-brand shrink-0">
            <Mail className="w-4 h-4" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <span className="block text-[11px] uppercase tracking-wider text-ink-muted font-medium">
              Email Address
            </span>
            <a
              href={`mailto:${email}`}
              className="text-sm sm:text-base font-semibold text-ink hover:text-brand transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand rounded-sm truncate block"
              aria-label={`Email ${location.name} at ${email}`}
            >
              {email}
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}

export function LabsContactView({ directory }: { directory: ContactDirectory }) {
  return (
    <section aria-label="Contact directory" className="py-12 sm:py-16 md:py-20 bg-surface">
      <Container>
        <div className="space-y-16 sm:space-y-20">
          {(["lab", "service"] as const).map(type => {
            const group = directory[type];
            const cards = directory.cards.filter(card => card.type === type);
            if (!cards.length) return null;
            const Icon = type === "lab" ? Building2 : MapPin;
            return (
              <section key={type} className="space-y-8">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-line pb-4">
                  <div>
                    <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-accent mb-2">
                      <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                      {group.eyebrow}
                    </div>
                    <h2 className="font-display font-bold text-2xl sm:text-3xl text-ink">{group.title}</h2>
                  </div>
                  <p className="text-xs sm:text-sm text-ink-muted max-w-md">{group.description}</p>
                </div>
                <div className={type === "lab" ? "grid gap-6 md:grid-cols-2 lg:grid-cols-3" : "grid gap-5 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"}>
                  {cards.map(card => <LocationCard key={card.id} location={card} badgeLabel={group.badge} isPrimaryLab={type === "lab"} />)}
                </div>
              </section>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

export default LabsContactView;
