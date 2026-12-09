"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Phone, ShieldCheck, Sparkles, Clock, ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SmartImage } from "@/components/ui/SmartImage";
import { SplitHeading } from "@/components/animations/SplitHeading";
import { siteConfig } from "@/data/site";
import { heroContent } from "@/data/home";
import { ARCH_VIEWPORT, archTransition } from "@/lib/motion";

const chipIcons = {
  doctor: ShieldCheck,
  hygiene: Sparkles,
  emergency: Clock,
};

export const HomeFinalCta: React.FC = () => {
  return (
    <section
      aria-label="Contact Us"
      className="py-12 sm:py-16 md:py-24 bg-brand-dark text-white relative overflow-hidden"
    >
      <Container className="relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
          {/* Clinic Sanctuary Plate: Anchors top on mobile, right column on desktop */}
          <div className="order-first lg:order-last lg:col-span-5">
            <motion.figure
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={ARCH_VIEWPORT}
              transition={archTransition(0.08, 0.78)}
              className="overflow-hidden rounded-sm border border-white/15 bg-black/25"
            >
              <div className="relative aspect-[16/10] lg:aspect-[4/3] overflow-hidden border-b-[3px] border-accent">
                <SmartImage
                  slot="homeCta"
                  alt="GuruOm Dental welcoming reception and clinical lounge in Ahilyanagar"
                  className="w-full h-full object-cover"
                />
              </div>
              <figcaption className="flex items-baseline justify-between gap-3 px-4 py-3 text-xs">
                <span className="font-display text-sm text-white">
                  {siteConfig.name} Sanctuary
                </span>
                <span className="font-body text-white/70">
                  {siteConfig.address.city} — Mon to Sat
                </span>
              </figcaption>
            </motion.figure>
          </div>

          {/* Copy, Ergonomic Mobile CTAs, and Clinical Guarantees */}
          <div className="lg:col-span-7 flex flex-col gap-5 sm:gap-6">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={ARCH_VIEWPORT}
              transition={archTransition(0, 0.6)}
              className="text-sm font-semibold text-accent font-body"
            >
              Visit our clinic
            </motion.p>

            <SplitHeading
              as="h2"
              className="text-display-md sm:text-display-lg font-display text-white tracking-tight"
            >
              Ready for a calmer dental experience?
            </SplitHeading>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={ARCH_VIEWPORT}
              transition={archTransition(0.14, 0.68)}
              className="text-white/80 text-body font-body max-w-xl"
            >
              From routine cleanings to microscopic tooth-saving care and guided implants, our specialists ensure every treatment is gentle, clear, and unhurried.
            </motion.p>

            {/* Primary & Direct Call Actions */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={ARCH_VIEWPORT}
              transition={archTransition(0.22, 0.65)}
              className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 pt-1"
            >
              <motion.div whileTap={{ scale: 0.985 }} className="w-full sm:w-auto">
                <Link
                  href="/contact"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-full bg-accent text-on-accent hover:bg-white hover:text-brand-dark transition-colors font-semibold text-sm sm:text-base shadow-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-brand-dark"
                >
                  <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Contact Us</span>
                  <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </Link>
              </motion.div>
            </motion.div>

            {/* Trust Guarantees */}
            <div className="pt-5 relative">
              <motion.div
                aria-hidden="true"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={ARCH_VIEWPORT}
                transition={archTransition(0.2, 0.75)}
                style={{ transformOrigin: "left" }}
                className="h-px bg-white/15 mb-5"
              />
              <div className="grid grid-cols-1 sm:flex sm:flex-wrap gap-3 sm:gap-6">
                {heroContent.trustChips.map((chip, idx) => {
                  const Icon = chipIcons[chip.icon] || ShieldCheck;
                  return (
                    <motion.div
                      key={chip.id}
                      initial={{ opacity: 0, y: 8 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={ARCH_VIEWPORT}
                      transition={archTransition(0.24 + idx * 0.08, 0.55)}
                      className="inline-flex items-center gap-2.5 text-sm sm:text-xs font-medium text-white/85 font-body"
                    >
                      <Icon className="w-4 h-4 text-accent shrink-0" aria-hidden="true" />
                      <span>{chip.label}</span>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};
