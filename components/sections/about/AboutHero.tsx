"use client";

import React from "react";
import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { archTransition } from "@/lib/motion";

export const AboutHero: React.FC = () => {
  return (
    <section className="relative overflow-hidden bg-brand-dark text-white pt-28 pb-16 sm:pt-36 sm:pb-24 border-b border-white/15">
      <Container>
        <div className="max-w-[110rem]">
          {/* Architectural Eyebrow Line */}
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={archTransition(0, 0.7)}
            className="font-aileron text-sm sm:text-base font-semibold text-accent mb-5"
          >
            About GuruOm Dental &middot; Founded 2019
          </motion.p>

          {/* Editorial Asymmetric Split */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-end">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={archTransition(0.1, 0.9)}
              className="lg:col-span-8"
            >
              <h1
                className="font-display text-white tracking-[-0.04em] leading-[1.01]"
                style={{ fontSize: "clamp(2.65rem, 5.4vw, 6rem)" }}
              >
                Where Clinical Artistry Meets Digital Precision.
              </h1>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={archTransition(0.24, 0.85)}
              className="lg:col-span-4 lg:pb-2"
            >
              <p className="font-body text-body text-white/75 leading-relaxed">
                From acquiring Central Maharashtra&apos;s earliest intraoral scanners in 2019
                to establishing the largest emerging digital dental lab in the region —
                we unite biological preservation, computer-guided prosthetics, and
                compassionate, anxiety-free patient care.
              </p>
            </motion.div>
          </div>

          {/* Crisp Hairline Rule & Anchored Studio Ledger */}
          <motion.div
            aria-hidden="true"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={archTransition(0.32, 0.9)}
            style={{ transformOrigin: "left" }}
            className="h-px bg-white/15 mt-12 sm:mt-16"
          />

          <motion.dl
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={archTransition(0.42, 0.7)}
            className="grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-8 pt-6 sm:pt-8 font-body"
          >
            <div>
              <dt className="text-xs text-white/60">Founded</dt>
              <dd className="font-display text-2xl sm:text-3xl text-white mt-1">2019</dd>
            </div>
            <div>
              <dt className="text-xs text-white/60">Flagship Hub</dt>
              <dd className="font-display text-2xl sm:text-3xl text-white mt-1">Ahilyanagar</dd>
            </div>
            <div>
              <dt className="text-xs text-white/60">Digital Centres</dt>
              <dd className="font-display text-2xl sm:text-3xl text-white mt-1">3 Labs</dd>
            </div>
            <div>
              <dt className="text-xs text-white/60">Statewide Network</dt>
              <dd className="font-display text-2xl sm:text-3xl text-accent mt-1">30+ Cities</dd>
            </div>
          </motion.dl>
        </div>
      </Container>
    </section>
  );
};
