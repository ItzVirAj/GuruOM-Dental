import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, HelpCircle } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Accordion, type AccordionItemData } from "@/components/ui/Accordion";
import { servicesData, STANDARD_CLINICAL_DISCLAIMER } from "@/data/services";
import { ServicesHero } from "@/components/sections/services/ServicesHero";
import { ServicesCatalogGrid } from "@/components/sections/services/ServicesCatalogGrid";
import { ServicesVisitSteps } from "@/components/sections/services/ServicesVisitSteps";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Clinical Dental Services & Treatments",
  description:
    "Explore comprehensive dental treatments at GuruOm Dental in Ahilyanagar: general examinations, clear aligners, dental implants, root canal therapy, teeth whitening, and pediatric dentistry.",
  openGraph: {
    title: "Clinical Dental Services & Treatments | GuruOm Dental",
    description:
      "Precision dentistry rooted in biological tooth preservation. Comprehensive dental procedures for patients across Ahilyanagar and Central Maharashtra.",
    url: `${siteConfig.url}/services`,
    siteName: siteConfig.name,
    type: "website",
  },
  alternates: {
    canonical: "/services",
  },
};

const generalFaqs: AccordionItemData[] = [
  {
    id: "services-faq-consultation",
    title: "How do I know which dental treatment is right for me?",
    content: (
      <p className="text-body font-body text-ink-muted pt-1">
        During your initial consultation, your dentist performs high-magnification intraoral
        examinations and digital imaging. We explain clinical findings, outline treatment
        alternatives, and provide transparent estimates so you can make an informed choice with no pressure.
      </p>
    ),
  },
  {
    id: "services-faq-pain",
    title: "Are dental treatments at GuruOm Dental comfortable and pain-free?",
    content: (
      <p className="text-body font-body text-ink-muted pt-1">
        Yes. We use computerized local anesthesia, gentle ultrasonic instruments, and surgical
        magnification loupes. Our calm operatory atmosphere and gentle clinical technique ensure
        that procedures remain tranquil from start to finish.
      </p>
    ),
  },
  {
    id: "services-faq-same-day",
    title: "Can I begin treatment on the day of my first examination?",
    content: (
      <p className="text-body font-body text-ink-muted pt-1">
        Yes. In many cases—including teeth cleanings, emergency pain relief, optical 3D scans,
        or routine fillings—treatment can begin immediately following your diagnostic examination if you choose.
      </p>
    ),
  },
  {
    id: "services-faq-pricing",
    title: "How are treatment fees structured and presented?",
    content: (
      <p className="text-body font-body text-ink-muted pt-1">
        We provide written, itemized treatment plans before beginning any clinical procedure. There
        are no hidden sterilization surcharges or unexpected add-ons. Flexible payment and EMI options
        are available for comprehensive procedures.
      </p>
    ),
  },
];

export default function ServicesPage() {
  return (
    <main id="main-content" className="bg-surface min-h-screen">
      {/* 1. Editorial Page Masthead */}
      <ServicesHero totalCount={servicesData.length} />

      {/* 2. Intro Statement & Architectural Catalog Grid */}
      <section
        aria-labelledby="services-catalog-heading"
        className="py-16 sm:py-24 bg-white border-b border-line"
      >
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end pb-10 sm:pb-14 border-b border-line mb-4 md:mb-12">
            <div className="lg:col-span-7">
              <p className="font-aileron text-sm sm:text-base font-semibold text-accent-deep mb-2">
                Clinical Catalog
              </p>
              <h2
                id="services-catalog-heading"
                className="font-display text-3xl sm:text-4xl lg:text-5xl tracking-[-0.035em] text-ink leading-[1.08]"
              >
                Treatments engineered for longevity.
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-body text-ink-muted font-body leading-relaxed">
                Explore our core procedures below. From routine preventive prophylaxis to
                specialized 3D-guided implant surgery, we treat every patient with unhurried
                attention and biological preservation.
              </p>
            </div>
          </div>

          <ServicesCatalogGrid services={servicesData} />

          {/* Clinical Disclaimer Notice */}
          <div className="mt-10 sm:mt-14 pt-6 border-t border-line text-xs sm:text-sm text-ink-muted font-body">
            <p>
              <strong className="text-ink font-semibold">Please Note: </strong>
              {STANDARD_CLINICAL_DISCLAIMER}
            </p>
          </div>
        </Container>
      </section>

      {/* 3. How a Visit Works (4-Step Dark Editorial Strip) */}
      <ServicesVisitSteps />

      {/* 4. General FAQs Accordion */}
      <section
        aria-labelledby="services-faq-heading"
        className="py-16 sm:py-24 bg-surface border-b border-line"
      >
        <Container className="max-w-3xl">
          <div className="text-center max-w-xl mx-auto mb-10 sm:mb-12">
            <p className="font-aileron text-sm sm:text-base font-semibold text-accent-deep mb-2">
              Frequently Asked Questions
            </p>
            <h2
              id="services-faq-heading"
              className="font-display text-3xl sm:text-4xl lg:text-5xl tracking-[-0.03em] text-ink leading-[1.1]"
            >
              Common questions about care.
            </h2>
            <p className="text-body text-ink-muted mt-3 font-body">
              Everything you need to know about scheduling, treatment pathways, and clinic visits.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-6 sm:p-8 md:p-10 border border-line">
            <Accordion
              items={generalFaqs}
              defaultOpenId="services-faq-consultation"
              titleClassName="font-body text-base sm:text-lg font-semibold leading-snug"
            />
          </div>

          <div className="mt-8 text-center">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 text-sm font-semibold text-accent-deep hover:text-ink underline underline-offset-4 transition-colors min-h-[44px]"
            >
              <HelpCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Contact Us</span>
            </Link>
          </div>
        </Container>
      </section>

      {/* 5. Consultation CTA Band */}
      <section
        aria-labelledby="services-cta-heading"
        className="py-20 sm:py-24 bg-brand-dark text-white"
      >
        <Container>
          <div className="max-w-3xl">
            <p className="font-aileron text-sm sm:text-base font-semibold text-accent mb-3">
              Personalized Clinical Triage
            </p>
            <h2
              id="services-cta-heading"
              className="font-display text-3xl sm:text-5xl tracking-[-0.035em] text-white leading-[1.08]"
            >
              Not sure which treatment you need?
            </h2>
            <p className="text-body text-white/80 mt-4 font-body leading-relaxed max-w-xl">
              Book an unhurried consultation. Our dental specialists will examine your teeth,
              answer your questions, and formulate a step-by-step care plan tailored to you.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3.5">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-7 py-3 rounded-full bg-accent text-on-accent hover:bg-white hover:text-brand-dark transition-colors font-semibold text-sm sm:text-base"
              >
                <span>Contact Us</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
}
