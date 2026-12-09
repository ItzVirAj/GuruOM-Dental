"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Clock } from "lucide-react";
import { SmartImage } from "@/components/ui/SmartImage";
import { ServiceItem } from "@/data/services";
import { ARCH_VIEWPORT, archTransition } from "@/lib/motion";

export interface ServicesCatalogGridProps {
  services: ServiceItem[];
}

export function ServicesCatalogGrid({ services }: ServicesCatalogGridProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-0 md:gap-x-10 md:gap-y-12">
      {services.map((service, index) => (
        <motion.div
          key={service.slug}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={ARCH_VIEWPORT}
          transition={archTransition((index % 2) * 0.08, 0.65)}
          whileTap={{ scale: 0.99 }}
          className="min-w-0"
        >
          <Link
            href={`/services/${service.slug}`}
            className="group grid grid-cols-[100px_minmax(0,1fr)_auto] items-center gap-4 py-5 border-b border-line md:flex md:flex-col md:justify-between md:items-stretch md:gap-0 md:h-full md:py-0 md:pb-8 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-deep focus-visible:ring-offset-4"
          >
            <div>
              {/* Unobstructed Clinical Plate */}
              <div className="relative w-[100px] h-[112px] shrink-0 md:w-full md:h-auto md:aspect-[16/10] rounded-xs md:rounded-sm overflow-hidden bg-surface-alt md:mb-5 border-b-2 md:border-b-[3px] border-transparent group-hover:border-accent transition-colors duration-200">
                <SmartImage
                  slot={service.imageSlot}
                  ratio="16/10"
                  alt={service.title}
                  className="h-full transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              </div>

              {/* Mobile-condensed Meta + Desktop Editorial Title */}
              <div className="hidden md:flex items-center justify-between gap-4 text-xs font-body text-ink-muted mb-2.5">
                <span className="font-semibold text-accent-deep">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{service.duration}</span>
                </span>
              </div>

              <h3 className="hidden md:block font-display text-2xl lg:text-[1.75rem] tracking-[-0.025em] text-ink group-hover:text-accent-deep transition-colors duration-200">
                {service.title}
              </h3>

              <p className="hidden md:block text-body text-ink-muted mt-2.5 line-clamp-2 font-body">
                {service.shortDescription}
              </p>

              {/* Key Highlights (Desktop) */}
              <ul className="hidden md:grid grid-cols-1 gap-1.5 mt-5 pt-4 border-t border-line/70">
                {service.features.slice(0, 3).map((feat) => (
                  <li
                    key={feat}
                    className="flex items-center gap-2.5 text-sm text-ink/85 font-body"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" aria-hidden="true" />
                    <span className="truncate">{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Mobile Middle Column Copy */}
            <div className="min-w-0 md:hidden">
              <p className="text-xs font-semibold text-accent-deep font-aileron mb-0.5">
                {service.duration}
              </p>
              <h3 className="font-display text-[1.22rem] leading-tight text-ink group-hover:text-accent-deep transition-colors">
                {service.title}
              </h3>
              <p className="text-sm text-ink-muted line-clamp-2 mt-1 leading-snug font-body">
                {service.shortDescription}
              </p>
            </div>

            {/* Action Cue */}
            <div className="shrink-0 md:flex md:items-center md:justify-between md:pt-5 md:mt-6 md:border-t md:border-line/70">
              <span className="hidden md:inline text-sm font-semibold text-ink group-hover:text-accent-deep transition-colors font-body">
                Explore treatment
              </span>
              <span
                className="w-9 h-9 rounded-full border border-line bg-white md:bg-surface flex items-center justify-center text-ink group-hover:bg-brand-dark group-hover:text-white group-hover:border-brand-dark transition-colors duration-200"
                aria-hidden="true"
              >
                <ArrowUpRight className="w-4 h-4" />
              </span>
            </div>
          </Link>
        </motion.div>
      ))}
    </div>
  );
}
