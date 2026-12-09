"use client";

import React from "react";
import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { Heart, ShieldCheck, Sparkles, FileCheck2 } from "lucide-react";
import { ARCH_VIEWPORT, archTransition } from "@/lib/motion";

const clinicalPillars = [
  {
    icon: Sparkles,
    number: "01",
    title: "Biological Tooth Preservation",
    description:
      "We believe natural tooth enamel is irreplaceable. Using high-magnification optical microscopes and adhesive biomimetic dentistry, we remove only decayed tissue and protect healthy biological tooth structure.",
    accent: "Preserve Natural Structure",
  },
  {
    icon: ShieldCheck,
    number: "02",
    title: "Digital Predictability",
    description:
      "By replacing manual impressions and hand-waxing with optical scanners and robotic CAD/CAM workflows, we eliminate guesswork and ensure reliable, sub-micron restorative fits.",
    accent: "Sub-Micron Accuracy",
  },
  {
    icon: Heart,
    number: "03",
    title: "Anxiety-Free Patient Comfort",
    description:
      "Dental fear should never stand between a patient and a healthy smile. Gentle computer-assisted local anesthesia, acoustic dampening, and empathetic communication make every appointment calm.",
    accent: "Gentle Anesthesia",
  },
  {
    icon: FileCheck2,
    number: "04",
    title: "Radical Clinical Ethics",
    description:
      "We practice transparent, evidence-based medicine. We provide itemized written treatment breakdowns, clear digital x-ray explanations, and zero high-pressure upsells or redundant procedures.",
    accent: "Honest Healthcare",
  },
];

export const AboutValues: React.FC = () => {
  return (
    <section className="relative bg-white py-20 sm:py-28 lg:py-32 border-b border-line">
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
              Guiding Principles
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl tracking-[-0.035em] text-ink leading-[1.08]">
              The Four Pillars of GuruOm Care
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="font-body text-body text-ink-muted leading-relaxed">
              Every clinical diagnosis, surgical plan, and restorative design is
              grounded in medical ethics and genuine patient respect.
            </p>
          </div>
        </motion.div>

        {/* Tabular 4-Column Hairline Ledger (Zero Box Chrome) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-line border-b border-line">
          {clinicalPillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <motion.article
                key={pillar.number}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={ARCH_VIEWPORT}
                transition={archTransition(idx * 0.07, 0.65)}
                className="group py-8 md:py-10 md:px-6 lg:px-7 first:md:pl-0 last:md:pr-0 flex flex-col justify-between gap-8"
              >
                <div>
                  <div className="flex items-center justify-between mb-6 pb-4 border-b border-line/60">
                    <span className="font-display text-2xl text-ink-muted group-hover:text-accent-deep transition-colors">
                      {pillar.number}
                    </span>
                    <Icon className="w-5 h-5 text-brand group-hover:text-accent-deep transition-colors" aria-hidden="true" />
                  </div>

                  <h3 className="font-display text-2xl tracking-[-0.02em] text-ink mb-3">
                    {pillar.title}
                  </h3>

                  <p className="font-body text-sm sm:text-base text-ink-muted leading-relaxed">
                    {pillar.description}
                  </p>
                </div>

                <p className="font-aileron text-xs sm:text-sm font-semibold text-accent-deep pt-4 border-t border-line/60">
                  {pillar.accent}
                </p>
              </motion.article>
            );
          })}
        </div>
      </Container>
    </section>
  );
};
