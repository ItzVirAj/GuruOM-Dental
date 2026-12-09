"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { ARCH_VIEWPORT, archTransition } from "@/lib/motion";

const founders = [
  {
    name: "Dr. Guruprasad Handal",
    degree: "M.D.S. (Prosthodontics)",
    role: "Founder & Chief Prosthodontist",
    imageSrc: "/images/DRGuruprasad.jpeg",
    bio: "A pioneer in digital restorative sciences across Maharashtra. In 2019, Dr. Guruprasad foresaw the tectonic shift toward digital dentistry and introduced intraoral optical scanning to Ahilyanagar. Today, he directs full-arch implant reconstructions, computer-guided surgical planning, and direct metal laser sintering (DMLS) protocols.",
    quote:
      "Dentistry is biological engineering. By replacing unpredictable manual impressions with sub-micron digital 3D scans, we craft restorations that feel effortless and natural from day one.",
    specialties: [
      "All-on-4 / All-on-6 Implants",
      "Full Mouth Rehabilitation",
      "DMLS 3D Metal Prosthetics",
      "Digital Occlusal Design",
    ],
    experience: "16+ Years Clinical Mastery",
  },
  {
    name: "Dr. Akshata Handal",
    degree: "B.D.S.",
    role: "Co-Founder & Dental Surgeon",
    imageSrc: "/images/DRAkshata.jpeg",
    bio: "Focused on aesthetic smile harmony, preventive micro-dentistry, and anxiety-free patient care. Dr. Akshata champions an empathetic clinical atmosphere where patient comfort is prioritized through gentle anesthesia delivery, clear visual treatment communication, and strict hospital-grade sterilization protocols.",
    quote:
      "Every patient deserves to be heard, respected, and treated with unhurried gentleness. We combine digital accuracy with genuine clinical warmth.",
    specialties: [
      "Aesthetic Smile Design",
      "Conservative Micro-Dentistry",
      "Painless Dental Operatory",
      "Preventive Oral Wellness",
    ],
    experience: "Dedicated Restorative Care",
  },
];

export const AboutFounders: React.FC = () => {
  return (
    <section
      id="about-team-heading"
      aria-labelledby="founders-section-title"
      className="relative bg-white py-20 sm:py-28 lg:py-32 border-b border-line"
    >
      <Container>
        {/* Asymmetric Header Spread */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={ARCH_VIEWPORT}
          transition={archTransition(0, 0.72)}
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end pb-10 sm:pb-14 border-b border-line"
        >
          <div className="lg:col-span-7">
            <p className="font-aileron text-sm sm:text-base font-semibold text-accent-deep mb-2">
              Clinical Leadership
            </p>
            <h2
              id="founders-section-title"
              className="font-display text-3xl sm:text-4xl lg:text-5xl tracking-[-0.035em] text-ink leading-[1.08]"
            >
              The Visionaries Behind GuruOm
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="font-body text-body text-ink-muted leading-relaxed">
              United by a singular purpose: pairing world-class digital dental
              precision with unhurried, patient-first empathy.
            </p>
          </div>
        </motion.div>

        {/* Biographical Editorial Spreads */}
        <div className="divide-y divide-line">
          {founders.map((founder, idx) => (
            <motion.article
              key={founder.name}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={ARCH_VIEWPORT}
              transition={archTransition(0.06, 0.72)}
              className="py-12 sm:py-16 first:pt-12 last:pb-2 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start"
            >
              {/* Arched Unobstructed Portrait Frame (matching HomeDoctors signature) */}
              <motion.div
                initial={{ opacity: 0, scale: 0.97 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={ARCH_VIEWPORT}
                transition={archTransition(0.1, 0.78)}
                className="lg:col-span-4 relative w-full max-w-sm lg:max-w-none aspect-[3/4] overflow-hidden bg-surface-alt border-b-4 border-accent"
                style={{ borderRadius: "0 24% 0 0" }}
              >
                <Image
                  src={founder.imageSrc}
                  alt={`${founder.name}, ${founder.degree}`}
                  fill
                  sizes="(max-width: 1024px) 90vw, 32vw"
                  className="object-cover object-top"
                  priority={idx === 0}
                />
              </motion.div>

              {/* Editorial Biography, Verbatim Quote & Specialties */}
              <div className="lg:col-span-8 flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4 border-b border-line">
                    <span className="font-aileron text-sm font-semibold text-accent-deep">
                      {founder.degree}
                    </span>
                    <span className="font-body text-xs sm:text-sm font-semibold text-ink">
                      {founder.experience}
                    </span>
                  </div>

                  <h3 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] tracking-[-0.03em] text-ink mt-5">
                    {founder.name}
                  </h3>
                  <p className="font-aileron text-base sm:text-lg font-semibold text-brand mt-1">
                    {founder.role}
                  </p>

                  <p className="font-body text-body text-ink-muted mt-5 max-w-2xl leading-relaxed">
                    {founder.bio}
                  </p>

                  <blockquote className="mt-6 pl-4 border-l-2 border-accent font-body text-sm sm:text-base italic text-ink/90 leading-relaxed max-w-2xl">
                    &ldquo;{founder.quote}&rdquo;
                  </blockquote>
                </div>

                {/* Clinical Focus Matrix */}
                <div className="mt-8 pt-6 border-t border-line">
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2 text-sm font-body text-ink">
                    {founder.specialties.map((item) => (
                      <li key={item} className="flex items-center gap-2.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </Container>
    </section>
  );
};
