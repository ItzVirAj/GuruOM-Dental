"use client";

import React from "react";
import { motion } from "framer-motion";
import { MessageSquare, ClipboardCheck, Sparkles, HeartHandshake } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { ARCH_VIEWPORT, archTransition } from "@/lib/motion";

const steps = [
  {
    step: "01",
    title: "1. Consult",
    description:
      "Comprehensive digital diagnostics, low-radiation imaging, and an unhurried discussion of your oral health goals.",
    icon: MessageSquare,
  },
  {
    step: "02",
    title: "2. Plan",
    description:
      "Customized, transparent treatment pathway with itemized cost estimates and zero surprise clinical fees.",
    icon: ClipboardCheck,
  },
  {
    step: "03",
    title: "3. Treat",
    description:
      "Gentle, precision care using modern European technology, magnification loupes, and painless anesthesia.",
    icon: Sparkles,
  },
  {
    step: "04",
    title: "4. Follow Up",
    description:
      "Clear written aftercare guidance, scheduled progress evaluations, and proactive preventive recall visits.",
    icon: HeartHandshake,
  },
];

export function ServicesVisitSteps() {
  return (
    <section
      aria-labelledby="visit-steps-heading"
      className="py-20 sm:py-28 bg-brand-dark text-white"
    >
      <Container>
        {/* Asymmetric Header */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={ARCH_VIEWPORT}
          transition={archTransition(0, 0.7)}
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end pb-10 sm:pb-14 border-b border-white/15"
        >
          <div className="lg:col-span-7">
            <p className="font-aileron text-sm sm:text-base font-semibold text-accent mb-2">
              The Patient Journey
            </p>
            <h2
              id="visit-steps-heading"
              className="font-display text-3xl sm:text-4xl lg:text-5xl tracking-[-0.035em] text-white leading-[1.08]"
            >
              How a visit works.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="font-body text-body text-white/75 leading-relaxed">
              From your very first consultation to your final follow-up, every step is
              structured for complete clarity, clinical safety, and gentle comfort.
            </p>
          </div>
        </motion.div>

        {/* 4-Column Architectural Step Table */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-white/15 border-b border-white/15">
          {steps.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={ARCH_VIEWPORT}
                transition={archTransition(idx * 0.08, 0.62)}
                className="py-8 md:py-10 md:px-6 lg:px-7 first:md:pl-0 last:md:pr-0 flex flex-col justify-between gap-6"
              >
                <div>
                  <div className="flex items-center justify-between mb-6 pb-4 border-b border-white/10">
                    <span className="font-display text-2xl text-accent">
                      {item.step}
                    </span>
                    <Icon className="w-5 h-5 text-white/70" aria-hidden="true" />
                  </div>

                  <h3 className="font-display text-2xl tracking-[-0.02em] text-white mb-3">
                    {item.title}
                  </h3>
                  <p className="font-body text-sm sm:text-base text-white/75 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
