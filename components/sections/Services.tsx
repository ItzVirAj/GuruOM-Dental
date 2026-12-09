"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Stethoscope,
  Sparkles,
  Smile,
  ShieldCheck,
  Activity,
  Palette,
  Heart,
  Clock,
  ArrowUpRight,
} from "lucide-react";
import { gsap, useGSAP } from "@/lib/gsap";
import {
  Container,
  Section,
  Badge,
  IconCircle,
  SmartImage,
  Button,
} from "@/components/ui";
import { SplitHeading } from "@/components/animations";
import { ARCH_VIEWPORT, archTransition } from "@/lib/motion";
import { servicesData, ServiceItem } from "@/data/services";
import { servicesSectionContent, ServicesSectionContent } from "@/data/home";

export interface ServicesProps {
  content?: ServicesSectionContent;
  services?: ServiceItem[];
}

const iconMap: Record<string, React.ElementType> = {
  Stethoscope,
  Sparkles,
  Smile,
  ShieldCheck,
  Activity,
  Palette,
  Heart,
  Clock,
};

export const Services: React.FC<ServicesProps> = ({
  content = servicesSectionContent,
  services = servicesData,
}) => {
  const containerRef = useRef<HTMLElement | null>(null);

  // Filter 4 featured services and 4 additional services
  const featuredServices = services.filter((s) =>
    content.featuredSlugs.includes(s.slug)
  );
  const otherServices = services.filter(
    (s) => !content.featuredSlugs.includes(s.slug)
  );

  // GSAP contextSafe for hover tweens and desktop scrubbed parallax
  const { contextSafe } = useGSAP(
    () => {
      if (!containerRef.current) return;

      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      const isDesktop = window.matchMedia("(min-width: 1024px)").matches;

      // Subtle scrubbed parallax for desktop featured card images
      if (isDesktop && !prefersReducedMotion) {
        const cards = containerRef.current.querySelectorAll<HTMLElement>(
          "[data-service-card]"
        );

        cards.forEach((card) => {
          const parallaxImg = card.querySelector<HTMLElement>(
            "[data-parallax-img]"
          );
          if (parallaxImg) {
            gsap.fromTo(
              parallaxImg,
              { yPercent: -4 },
              {
                yPercent: 4,
                ease: "none",
                scrollTrigger: {
                  trigger: card,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: true,
                },
              }
            );
          }
        });
      }
    },
    { scope: containerRef, dependencies: [services, content] }
  );

  // Quick hover tweens via contextSafe (desktop fine pointer only)
  const onCardMouseEnter = contextSafe((card: HTMLElement) => {
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (!isFinePointer || prefersReducedMotion) return;

    const img = card.querySelector<HTMLElement>("[data-card-img]");
    const arrowCircle = card.querySelector<HTMLElement>(
      "[data-card-arrow-circle]"
    );
    const arrowIcon = card.querySelector<HTMLElement>("[data-card-arrow-icon]");

    gsap.to(card, {
      y: -8,
      boxShadow: "var(--shadow-float)",
      duration: 0.35,
      ease: "power2.out",
      overwrite: "auto",
    });

    if (img) {
      gsap.to(img, {
        scale: 1.06,
        duration: 0.45,
        ease: "power2.out",
        overwrite: "auto",
      });
    }

    if (arrowCircle) {
      gsap.to(arrowCircle, {
        backgroundColor: "var(--brand)",
        borderColor: "var(--brand)",
        duration: 0.3,
        ease: "power2.out",
        overwrite: "auto",
      });
    }

    if (arrowIcon) {
      gsap.to(arrowIcon, {
        color: "var(--white)",
        x: 2,
        y: -2,
        duration: 0.3,
        ease: "power2.out",
        overwrite: "auto",
      });
    }
  });

  const onCardMouseLeave = contextSafe((card: HTMLElement) => {
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (!isFinePointer || prefersReducedMotion) return;

    const img = card.querySelector<HTMLElement>("[data-card-img]");
    const arrowCircle = card.querySelector<HTMLElement>(
      "[data-card-arrow-circle]"
    );
    const arrowIcon = card.querySelector<HTMLElement>("[data-card-arrow-icon]");

    gsap.to(card, {
      y: 0,
      boxShadow: "var(--shadow-soft)",
      duration: 0.35,
      ease: "power2.out",
      overwrite: "auto",
    });

    if (img) {
      gsap.to(img, {
        scale: 1,
        duration: 0.45,
        ease: "power2.out",
        overwrite: "auto",
      });
    }

    if (arrowCircle) {
      gsap.to(arrowCircle, {
        backgroundColor: "var(--surface-alt)",
        borderColor: "var(--line)",
        duration: 0.3,
        ease: "power2.out",
        overwrite: "auto",
      });
    }

    if (arrowIcon) {
      gsap.to(arrowIcon, {
        color: "var(--brand)",
        x: 0,
        y: 0,
        duration: 0.3,
        ease: "power2.out",
        overwrite: "auto",
      });
    }
  });

  return (
    <Section
      id="services"
      variant="surface"
      ref={containerRef as React.Ref<HTMLElement>}
      className="relative overflow-hidden"
    >
      <Container>
        {/* Header Row: Heading + Subheading (left), intro + CTA (right) */}
        <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-12 items-end pb-8 md:pb-16">
          <div className="lg:col-span-7">
            <SplitHeading
              id="services-heading"
              as="h2"
              type="lines"
              mask
              start="top 80%"
              className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-ink leading-[1.15]"
            >
              {content.eyebrow}
            </SplitHeading>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={ARCH_VIEWPORT}
              transition={archTransition(0.12, 0.65)}
              className="font-aileron text-lg sm:text-xl lg:text-2xl font-semibold text-brand leading-snug mt-2.5 md:mt-3"
            >
              {content.title}
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={ARCH_VIEWPORT}
            transition={archTransition(0.18, 0.65)}
            className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col items-start lg:items-end justify-between gap-4 md:gap-5"
          >
            <p className="text-body text-ink-muted leading-relaxed max-w-md lg:text-right">
              {content.intro}
            </p>
            <Button href={content.cta.href} variant="ghost" size="md">
              {content.cta.label}
            </Button>
          </motion.div>

          <motion.div
            aria-hidden="true"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={ARCH_VIEWPORT}
            transition={archTransition(0.15, 0.8)}
            style={{ transformOrigin: "left" }}
            className="col-span-full h-px bg-line/70"
          />
        </div>

        {/* Featured Services: Per-row motion on mobile, 2x2 Cards on md+ */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-0 md:gap-6 lg:gap-8 pt-2 md:pt-12">
          {featuredServices.map((service, index) => {
            const Icon = iconMap[service.icon] || Sparkles;

            return (
              <motion.div
                key={service.slug}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={ARCH_VIEWPORT}
                transition={archTransition((index % 2) * 0.08, 0.62)}
                whileTap={{ scale: 0.99 }}
                className="min-w-0 flex"
              >
                <Link
                  href={`/services/${service.slug}`}
                  data-service-card
                  onMouseEnter={(e) => onCardMouseEnter(e.currentTarget)}
                  onMouseLeave={(e) => onCardMouseLeave(e.currentTarget)}
                  className="w-full group grid grid-cols-[92px_minmax(0,1fr)_auto] items-center gap-3.5 py-4 border-b border-line md:flex md:flex-col md:justify-between md:items-stretch md:gap-0 md:rounded-3xl md:bg-white md:border md:border-line md:p-8 md:shadow-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 select-none will-change-transform"
                >
                  <div className="contents md:block">
                    {/* Top: Unobstructed 92x108 thumbnail on mobile, 4/3 Showcase Plate on md+ */}
                    <div className="relative w-[92px] h-[108px] shrink-0 md:w-full md:h-auto md:aspect-[4/3] rounded-xs md:rounded-2xl overflow-hidden md:mb-6 bg-surface-alt">
                      {/* Parallax Container for Desktop */}
                      <div
                        data-parallax-img
                        className="w-full h-full md:scale-105 will-change-transform"
                      >
                        <div
                          data-card-img
                          className="w-full h-full will-change-transform"
                        >
                          <SmartImage
                            slot={service.imageSlot}
                            ratio="4/3"
                            alt={service.title}
                            className="w-full h-full"
                          />
                        </div>
                      </div>

                      {/* Top-Right Badge Number (Desktop cards only) */}
                      <div className="hidden md:block absolute top-4 right-4 z-10">
                        <Badge variant="accent" size="sm">
                          {String(index + 1).padStart(2, "0")}
                        </Badge>
                      </div>

                      {/* Bottom-Left Overlapping IconCircle (Desktop cards only) */}
                      <div className="hidden md:block absolute bottom-4 left-4 z-10 pointer-events-none">
                        <IconCircle
                          variant="white"
                          size="md"
                          className="shadow-soft border border-line"
                        >
                          <Icon
                            className="w-5 h-5 text-brand"
                            aria-hidden="true"
                          />
                        </IconCircle>
                      </div>
                    </div>

                    {/* Title & Concise Summary */}
                    <div className="min-w-0">
                      <h3 className="font-display text-[1.2rem] leading-tight md:text-heading text-ink group-hover:text-brand transition-colors duration-300">
                        {service.title}
                      </h3>

                      <p className="text-sm md:text-body text-ink-muted line-clamp-2 mt-1 md:mt-2.5 leading-snug md:leading-relaxed font-body">
                        {service.shortDescription}
                      </p>
                    </div>
                  </div>

                  {/* Footer Row / Mobile Action Cue */}
                  <div className="shrink-0 md:flex md:items-center md:justify-between md:pt-6 md:mt-6 md:border-t md:border-line/60">
                    <span className="hidden md:inline text-xs font-semibold tracking-wider uppercase text-brand font-body">
                      View details
                    </span>
                    <span
                      data-card-arrow-circle
                      className="w-8 h-8 rounded-full border border-line bg-white md:bg-surface-alt flex items-center justify-center text-ink md:text-brand"
                      aria-hidden="true"
                    >
                      <ArrowUpRight
                        data-card-arrow-icon
                        className="w-4 h-4 will-change-transform"
                      />
                    </span>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>

        {/* Compact "More Services" Pill Links List */}
        {otherServices.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={ARCH_VIEWPORT}
            transition={archTransition(0.1, 0.65)}
            className="mt-8 sm:mt-12 md:mt-16 pt-6 md:pt-8 md:border-t md:border-line/70"
          >
            <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted font-body">
                  Additional Clinical Specialties
                </p>
                <p className="text-sm font-medium text-ink font-body mt-0.5">
                  Looking for another procedure? Explore our complete care
                  spectrum:
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                {otherServices.map((service, idx) => {
                  const Icon = iconMap[service.icon] || Sparkles;
                  return (
                    <motion.div
                      key={service.slug}
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={ARCH_VIEWPORT}
                      transition={archTransition(idx * 0.05, 0.45)}
                    >
                      <Link
                        href={`/services/${service.slug}`}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-pill bg-white border border-line text-xs font-medium text-ink hover:text-brand hover:border-brand hover:shadow-soft transition-colors duration-200 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand font-body"
                      >
                        <Icon
                          className="w-3.5 h-3.5 text-brand group-hover:scale-110 transition-transform duration-200"
                          aria-hidden="true"
                        />
                        <span>{service.title}</span>
                        <ArrowUpRight
                          className="w-3 h-3 text-ink-muted group-hover:text-brand group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200"
                          aria-hidden="true"
                        />
                      </Link>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        )}
      </Container>
    </Section>
  );
};

export default Services;
