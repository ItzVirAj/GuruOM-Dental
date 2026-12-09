"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { archTransition } from "@/lib/motion";

export interface ServicesHeroProps {
  totalCount: number;
}

export function ServicesHero({ totalCount }: ServicesHeroProps) {
  return (
    <section className="relative overflow-hidden bg-brand-dark text-white pt-28 pb-16 sm:pt-36 sm:pb-24 border-b border-white/15">
      <Container>
        <div className="max-w-[110rem]">
          {/* Breadcrumbs */}
          <motion.nav
            aria-label="Breadcrumb"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={archTransition(0, 0.55)}
            className="flex items-center gap-1.5 text-xs sm:text-sm font-body text-white/65 mb-6"
          >
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-white/40" aria-hidden="true" />
            <span className="text-white font-medium" aria-current="page">
              Services
            </span>
          </motion.nav>

          {/* Architectural Header Spread */}
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={archTransition(0.05, 0.65)}
            className="font-aileron text-sm sm:text-base font-semibold text-accent mb-4"
          >
            Our Services
          </motion.p>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-end">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={archTransition(0.1, 0.85)}
              className="lg:col-span-8"
            >
              <h1
                className="font-display text-white tracking-[-0.04em] leading-[1.02]"
                style={{ fontSize: "clamp(2.5rem, 5vw, 5.5rem)" }}
              >
                Comprehensive Dental Care for Every Smile
              </h1>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={archTransition(0.22, 0.8)}
              className="lg:col-span-4 lg:pb-1"
            >
              <p className="font-body text-body text-white/75 leading-relaxed">
                Every treatment at GuruOm Dental pairs European dental technology
                with tissue-preserving protocols and transparent care.
              </p>
            </motion.div>
          </div>

          <motion.div
            aria-hidden="true"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={archTransition(0.3, 0.85)}
            style={{ transformOrigin: "left" }}
            className="h-px bg-white/15 mt-10 sm:mt-14"
          />

          <motion.dl
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={archTransition(0.38, 0.65)}
            className="grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-8 pt-6 sm:pt-8 font-body"
          >
            <div>
              <dt className="text-xs text-white/60">Clinical Specialties</dt>
              <dd className="font-display text-2xl sm:text-3xl text-white mt-1">
                {totalCount} Treatments
              </dd>
            </div>
            <div>
              <dt className="text-xs text-white/60">Digital Workflow</dt>
              <dd className="font-display text-2xl sm:text-3xl text-white mt-1">In-House Lab</dd>
            </div>
            <div>
              <dt className="text-xs text-white/60">Sterilization</dt>
              <dd className="font-display text-2xl sm:text-3xl text-white mt-1">Class-B</dd>
            </div>
            <div>
              <dt className="text-xs text-white/60">Urgent Care</dt>
              <dd className="font-display text-2xl sm:text-3xl text-accent mt-1">
                Same-Day Slots
              </dd>
            </div>
          </motion.dl>
        </div>
      </Container>
    </section>
  );
}
