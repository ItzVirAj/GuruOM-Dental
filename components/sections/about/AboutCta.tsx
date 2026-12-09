"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { Phone, MapPin, Calendar, Clock, ArrowUpRight } from "lucide-react";
import { ARCH_VIEWPORT, archTransition } from "@/lib/motion";

export const AboutCta: React.FC = () => {
  return (
    <section className="relative overflow-hidden bg-brand-dark py-20 sm:py-28 text-white">
      <Container>
        <div className="max-w-4xl">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={ARCH_VIEWPORT}
            transition={archTransition(0, 0.6)}
            className="font-aileron text-sm sm:text-base font-semibold text-accent mb-4 inline-flex items-center gap-2"
          >
            <Calendar className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Join The Future of Dental Care</span>
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={ARCH_VIEWPORT}
            transition={archTransition(0.08, 0.78)}
            className="font-display text-3xl sm:text-5xl lg:text-6xl tracking-[-0.035em] text-white leading-[1.06] mb-6"
          >
            Experience Dentistry Reimagined for the Digital Era.
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={ARCH_VIEWPORT}
            transition={archTransition(0.16, 0.7)}
            className="font-body text-body text-white/75 max-w-2xl leading-relaxed mb-8 sm:mb-10"
          >
            Whether you are a patient seeking gentle restorative care or a dental
            clinician seeking precision digital lab partnership — our team is here
            to assist you.
          </motion.p>

          {/* High-Contrast Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={ARCH_VIEWPORT}
            transition={archTransition(0.22, 0.65)}
            className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3.5 mb-14 sm:mb-16"
          >
            <motion.div whileTap={{ scale: 0.985 }} className="w-full sm:w-auto">
              <Link
                href="/contact"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[48px] px-7 py-3 rounded-full bg-accent text-on-accent hover:bg-white hover:text-brand-dark transition-colors font-semibold text-sm sm:text-base"
              >
                <span>Contact Us</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </Link>
            </motion.div>
          </motion.div>
        </div>

        {/* Hairline Clinic NAP Ledger */}
        <motion.div
          aria-hidden="true"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={ARCH_VIEWPORT}
          transition={archTransition(0.2, 0.8)}
          style={{ transformOrigin: "left" }}
          className="h-px bg-white/15 mb-8"
        />

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={ARCH_VIEWPORT}
          transition={archTransition(0.26, 0.65)}
          className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-10"
        >
          <div className="flex items-start gap-3">
            <MapPin className="w-5 h-5 text-accent shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <p className="font-display text-base text-white">Clinic Location</p>
              <p className="font-body text-xs sm:text-sm text-white/70 mt-1 leading-relaxed">
                Abhiyanta Colony, Shriram Nagar, Sawli Housing Society,
                Ahilyanagar, MH 414003
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Clock className="w-5 h-5 text-accent shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <p className="font-display text-base text-white">Clinical Hours</p>
              <p className="font-body text-xs sm:text-sm text-white/70 mt-1 leading-relaxed">
                Mon &ndash; Fri: 9:00 AM &ndash; 8:30 PM
                <br />
                Sat: 9:00 AM &ndash; 6:00 PM
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Phone className="w-5 h-5 text-accent shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <p className="font-display text-base text-white">Appointments &amp; Desk</p>
              <p className="font-body text-xs sm:text-sm text-white/70 mt-1 leading-relaxed">
                <Link href="/contact" className="hover:text-accent transition-colors">
                  Contact Us
                </Link>
              </p>
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
};
