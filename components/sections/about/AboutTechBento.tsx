"use client";

import React from "react";
import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { Cpu, Layers, Sparkles, CheckCircle2, Zap } from "lucide-react";
import { ARCH_VIEWPORT, archTransition } from "@/lib/motion";

export const AboutTechBento: React.FC = () => {
  return (
    <section className="relative bg-brand-dark text-white py-20 sm:py-28 lg:py-32">
      <Container>
        {/* Architectural Left-Aligned Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={ARCH_VIEWPORT}
          transition={archTransition(0, 0.72)}
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end pb-10 sm:pb-14 border-b border-white/15"
        >
          <div className="lg:col-span-7">
            <p className="font-aileron text-sm sm:text-base font-semibold text-accent mb-2">
              In-House Digital Infrastructure
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl tracking-[-0.035em] text-white leading-[1.08]">
              Engineered for Sub-Millimeter Precision
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="font-body text-body text-white/75 leading-relaxed">
              GuruOm operates an advanced in-house dental laboratory equipped with
              industrial-grade additive and subtractive digital technologies.
            </p>
          </div>
        </motion.div>

        {/* Architectural Technical Spec Ledger */}
        <div className="grid grid-cols-1 lg:grid-cols-12 border-x border-b border-white/15 divide-y lg:divide-y-0 divide-white/15">
          {/* Card 1: DMLS 3D Metal Printer (7 cols) */}
          <motion.article
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={ARCH_VIEWPORT}
            transition={archTransition(0, 0.65)}
            className="lg:col-span-7 p-6 sm:p-10 lg:border-r lg:border-b border-white/15 flex flex-col justify-between gap-8"
          >
            <div>
              <div className="flex items-center justify-between gap-3 mb-6">
                <span className="inline-flex items-center gap-2 text-xs font-semibold text-accent">
                  <Zap className="w-4 h-4" aria-hidden="true" />
                  DMLS Technology
                </span>
                <span className="text-xs text-white/60">100% Digital Workflow</span>
              </div>

              <h3 className="font-display text-2xl sm:text-3xl lg:text-4xl text-white tracking-[-0.025em] mb-4">
                Direct Metal Laser Sintering (DMLS)
              </h3>

              <p className="font-body text-body text-white/75 leading-relaxed mb-8">
                Our in-house 3D metal printer harnesses precision laser sintering
                to fuse medical-grade cobalt-chrome and titanium powders layer by
                layer. This achieves zero internal voids, ultra-high tensile
                strength, and exact passive fit for full-arch implant frameworks
                and cast partial dentures.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6 border-t border-white/15">
                <div>
                  <div className="font-display text-xl text-accent mb-1">
                    Zero Porosity
                  </div>
                  <div className="font-body text-xs sm:text-sm text-white/70">
                    Uniform metallic density preventing structural micro-fractures
                  </div>
                </div>
                <div>
                  <div className="font-display text-xl text-accent mb-1">
                    Sub-Micron Seal
                  </div>
                  <div className="font-body text-xs sm:text-sm text-white/70">
                    Tight biological fit with zero bacteria-harboring micro-gaps
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-white/10 text-xs text-white/60">
              Biocompatible Medical Alloys
            </div>
          </motion.article>

          {/* Card 2: 3D Intraoral Optical Scanners (5 cols) */}
          <motion.article
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={ARCH_VIEWPORT}
            transition={archTransition(0.08, 0.65)}
            className="lg:col-span-5 p-6 sm:p-10 lg:border-b border-white/15 flex flex-col justify-between gap-8"
          >
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-accent mb-6">
                <Sparkles className="w-4 h-4" aria-hidden="true" />
                Zero Putty Impressions
              </div>

              <h3 className="font-display text-2xl sm:text-3xl text-white tracking-[-0.025em] mb-4">
                Intraoral 3D Optical Scanning
              </h3>

              <p className="font-body text-sm sm:text-base text-white/75 leading-relaxed mb-6">
                High-speed chairside digital wands capture millions of 3D data points
                in seconds with natural color rendering. Completely eliminates gagging,
                tray distortion, and impression delays.
              </p>

              <ul className="space-y-3 border-t border-white/15 pt-5">
                {[
                  "True real-time color margin detection",
                  "Immediate digital preview of smile aesthetics",
                  "Direct cloud transmission to CAD workstations",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-white/85">
                    <CheckCircle2 className="w-4 h-4 text-accent shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-4 border-t border-white/10 text-xs text-white/60">
              First Intraoral Scanner in Ahilyanagar (2019)
            </div>
          </motion.article>

          {/* Card 3: 5-Axis Robotic CAD/CAM Milling (6 cols) */}
          <motion.article
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={ARCH_VIEWPORT}
            transition={archTransition(0.05, 0.65)}
            className="lg:col-span-6 p-6 sm:p-10 lg:border-r border-white/15 flex flex-col justify-between gap-8"
          >
            <div>
              <div className="flex items-center justify-between gap-3 mb-6">
                <span className="inline-flex items-center gap-2 text-xs font-semibold text-accent">
                  <Cpu className="w-4 h-4" aria-hidden="true" />
                  Subtractive Precision
                </span>
                <span className="font-display text-lg text-accent">10 &mu;m fit</span>
              </div>

              <h3 className="font-display text-2xl sm:text-3xl text-white tracking-[-0.025em] mb-4">
                5-Axis Robotic CAD/CAM Milling
              </h3>

              <p className="font-body text-sm sm:text-base text-white/75 leading-relaxed mb-6">
                High-precision multi-axis wet and dry milling units sculpt monolithic
                zirconia, lithium disilicate (e.max), and hybrid ceramics with
                marginal tolerances down to 10 microns.
              </p>

              <div className="pt-4 border-t border-white/15">
                <p className="font-display text-lg text-white">
                  Monolithic Zirconia &amp; Ceramics
                </p>
                <p className="font-body text-xs sm:text-sm text-white/70 mt-1">
                  Lifelike translucency matching natural dental enamel
                </p>
              </div>
            </div>

            <div className="pt-4 border-t border-white/10 text-xs text-white/60">
              Robotic calibration ensures lasting occlusion balance
            </div>
          </motion.article>

          {/* Card 4: Surgical Guides & 3D Resin Printing (6 cols) */}
          <motion.article
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={ARCH_VIEWPORT}
            transition={archTransition(0.1, 0.65)}
            className="lg:col-span-6 p-6 sm:p-10 flex flex-col justify-between gap-8"
          >
            <div>
              <div className="flex items-center justify-between gap-3 mb-6">
                <span className="inline-flex items-center gap-2 text-xs font-semibold text-accent">
                  <Layers className="w-4 h-4" aria-hidden="true" />
                  Guided Surgery
                </span>
                <span className="font-display text-lg text-accent">Flapless</span>
              </div>

              <h3 className="font-display text-2xl sm:text-3xl text-white tracking-[-0.025em] mb-4">
                Surgical Guides &amp; 3D Resin Printing
              </h3>

              <p className="font-body text-sm sm:text-base text-white/75 leading-relaxed mb-6">
                By merging 3D CBCT bone scans with optical dental models, we 3D-print
                custom surgical guides that lock implant angulation, depth, and safety
                margins for flapless, painless placement.
              </p>

              <div className="pt-4 border-t border-white/15">
                <p className="font-display text-lg text-white">
                  All-on-4 &amp; Basal Protocols
                </p>
                <p className="font-body text-xs sm:text-sm text-white/70 mt-1">
                  Flapless guided surgery enables rapid recovery
                </p>
              </div>
            </div>

            <div className="pt-4 border-t border-white/10 text-xs text-white/60">
              Pre-planned computerized safety zones
            </div>
          </motion.article>
        </div>
      </Container>
    </section>
  );
};
