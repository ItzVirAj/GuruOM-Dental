"use client";

import React from "react";
import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { Building2, MapPin, Globe } from "lucide-react";
import { Counter } from "@/components/animations/Counter";
import { ARCH_VIEWPORT, archTransition } from "@/lib/motion";

const workingCentres = [
  {
    city: "Ahilyanagar",
    title: "Flagship Dental Hospital & Central Lab",
    badge: "Headquarters & Central CAD/CAM Hub",
    description:
      "Integrated surgical operatory, high-resolution 3D CBCT imaging suite, and full-scale DMLS 3D metal printing facility.",
    address: "Abhiyanta Colony, Shriram Nagar, Sawli Housing Society, Ahilyanagar",
  },
  {
    city: "Sambhajinagar",
    title: "Digital Dental Lab Centre",
    badge: "Digital Milling & Scanning Facility",
    description:
      "Specialized in rapid turnaround monolithic zirconia, e.max aesthetic restorations, and guided implant stent fabrication.",
    address: "Chhatrapati Sambhajinagar Digital Laboratory Centre",
  },
  {
    city: "Pune",
    title: "Digital Support & Regional Lab Hub",
    badge: "Prosthetic Design & Clinician Hub",
    description:
      "Dedicated clinical support desk and digital impression reception facility coordinating with metropolitan dental specialists.",
    address: "Pune Regional Digital Support & Lab Facility",
  },
];

const serviceCities = [
  "Ahilyanagar",
  "Pune",
  "Navi Mumbai",
  "Nashik",
  "Sambhajinagar",
  "Solapur",
  "Dharashiv",
  "Dhule",
  "Amravati",
  "Kolhapur",
  "Satara",
  "Sangli",
  "Jalna",
  "Jalgaon",
  "Nanded",
  "Latur",
  "Ratnagiri",
  "Sindhudurg",
  "Beed",
  "Wardha",
  "Chandrapur",
  "Akola",
  "Yavatmal",
  "Parbhani",
];

export const AboutNetwork: React.FC = () => {
  return (
    <section className="relative bg-surface py-20 sm:py-28 lg:py-32 border-b border-line">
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
              Geographic Presence
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl tracking-[-0.035em] text-ink leading-[1.08]">
              Our Working Centres &amp; Statewide Reach
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="font-body text-body text-ink-muted leading-relaxed">
              With 3 dedicated digital laboratory facilities and an active logistics
              network serving clinicians across more than 30 cities in Maharashtra.
            </p>
          </div>
        </motion.div>

        {/* Two-Part Architectural Layout: Centres Directory + City Matrix */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 pt-10 sm:pt-14 items-start">
          {/* Left: 3 Working Lab Centres Index */}
          <div className="lg:col-span-6">
            <h3 className="font-display text-2xl text-ink pb-4 border-b border-line flex items-center gap-2.5">
              <Building2 className="w-5 h-5 text-accent-deep shrink-0" aria-hidden="true" />
              <span>Our 3 Working Dental Lab Centres</span>
            </h3>

            <div className="divide-y divide-line">
              {workingCentres.map((centre, idx) => (
                <motion.article
                  key={centre.city}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={ARCH_VIEWPORT}
                  transition={archTransition(idx * 0.08, 0.65)}
                  className="py-6 sm:py-7"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
                    <h4 className="font-display text-2xl text-ink">{centre.city}</h4>
                    <span className="font-aileron text-xs sm:text-sm font-semibold text-accent-deep">
                      {centre.badge}
                    </span>
                  </div>
                  <p className="font-aileron text-sm font-semibold text-brand mb-2">
                    {centre.title}
                  </p>
                  <p className="font-body text-sm text-ink-muted leading-relaxed mb-3">
                    {centre.description}
                  </p>
                  <p className="font-body text-xs text-ink-muted flex items-start gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-accent-deep shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{centre.address}</span>
                  </p>
                </motion.article>
              ))}
            </div>
          </div>

          {/* Right: Statewide Network Figures & 30+ Cities */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={ARCH_VIEWPORT}
            transition={archTransition(0.1, 0.7)}
            className="lg:col-span-6 bg-white border border-line rounded-sm p-6 sm:p-10"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 pb-6 border-b border-line">
              <h3 className="font-display text-2xl text-ink flex items-center gap-2.5">
                <Globe className="w-5 h-5 text-accent-deep shrink-0" aria-hidden="true" />
                <span>Services Across Maharashtra</span>
              </h3>
              <span className="font-aileron text-xs sm:text-sm font-semibold text-accent-deep">
                30+ Cities Statewide
              </span>
            </div>

            <div className="grid grid-cols-2 gap-6 py-6 border-b border-line">
              <div>
                <div className="font-display text-3xl sm:text-4xl text-ink">
                  <Counter value="800" suffix="+" duration={1.1} />
                </div>
                <p className="font-body text-xs text-ink-muted mt-1">Partner dental surgeons</p>
              </div>
              <div>
                <div className="font-display text-3xl sm:text-4xl text-accent-deep">
                  <Counter value="30" suffix="+" duration={1.0} />
                </div>
                <p className="font-body text-xs text-ink-muted mt-1">Cities connected statewide</p>
              </div>
            </div>

            <p className="font-body text-sm text-ink-muted leading-relaxed py-5">
              Collaborating with over 800+ dental surgeons across 30+ cities for
              digital impressions, DMLS frameworks, and precision prosthetics.
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-4 gap-y-2.5 pt-2">
              {serviceCities.map((city) => (
                <span
                  key={city}
                  className="font-body text-sm text-ink flex items-center gap-2"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" aria-hidden="true" />
                  <span>{city}</span>
                </span>
              ))}
              <span className="font-aileron text-xs sm:text-sm font-semibold text-accent-deep col-span-2 sm:col-span-3 pt-2">
                + 10 more regional towns
              </span>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
};
