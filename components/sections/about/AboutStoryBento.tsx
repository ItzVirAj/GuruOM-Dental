"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { Award } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { ARCH_VIEWPORT, archTransition } from "@/lib/motion";

const journeyMilestones = [
  { year: "2019", label: "First intraoral optical scanner in Ahilyanagar" },
  { year: "7 -> 40+", label: "Prosthodontists, dentists & skilled lab technicians" },
  { year: "30+ Cities", label: "Partner clinics across Maharashtra" },
  { year: "DMLS & Future", label: "All-on-4, basal & patient-specific implants" },
];

export const AboutStoryBento: React.FC = () => {
  const storyBodyRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: storyBodyRef,
    offset: ["start 75%", "end 70%"],
  });
  const progressHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section className="relative bg-surface-alt py-20 sm:py-28 lg:py-32 border-b border-line">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Sticky Editorial Sidebar & Milestones */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={ARCH_VIEWPORT}
            transition={archTransition(0, 0.72)}
            className="lg:col-span-5 lg:sticky lg:top-28"
          >
            <p className="font-aileron text-sm sm:text-base font-semibold text-accent-deep mb-2">
              Our Journey &middot; Est. 2019
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl tracking-[-0.035em] text-ink leading-[1.06]">
              The Story of Guru-Om Dental
            </h2>
            <p className="font-body text-body text-ink-muted mt-4 leading-relaxed max-w-md">
              From conventional roots in Ahilyanagar to Central Maharashtra&apos;s
              largest emerging digital dental lab.
            </p>

            {/* Compact Milestone Index */}
            <dl className="mt-8 border-t border-line divide-y divide-line">
              {journeyMilestones.map((item) => (
                <div key={item.year} className="py-3.5 flex items-baseline justify-between gap-4">
                  <dt className="font-display text-lg text-ink shrink-0">{item.year}</dt>
                  <dd className="font-body text-xs sm:text-sm text-ink-muted text-right">
                    {item.label}
                  </dd>
                </div>
              ))}
            </dl>
          </motion.div>

          {/* Right Open Broadsheet Letter with Scroll Progress Spine */}
          <article className="lg:col-span-7 bg-white border border-line rounded-sm p-6 sm:p-10 lg:p-14">
            {/* Document Masthead */}
            <div className="flex flex-wrap items-center justify-between gap-3 pb-6 mb-8 border-b border-line">
              <span className="font-body text-xs sm:text-sm font-semibold text-ink-muted">
                Ahilyanagar (Ahmednagar), Maharashtra
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent-deep">
                <Award className="w-4 h-4 shrink-0" aria-hidden="true" />
                Digital Pioneer Since 2019
              </span>
            </div>

            {/* Letter Body Paragraphs with Live Scroll-Linked Vertical Spine */}
            <div ref={storyBodyRef} className="relative pl-5 sm:pl-7">
              <div
                aria-hidden="true"
                className="absolute left-0 top-1 bottom-1 w-px bg-line"
              >
                <motion.div
                  className="w-full bg-accent origin-top"
                  style={{ height: progressHeight }}
                />
              </div>

              <div className="space-y-6 font-body text-body text-ink/90 leading-[1.75]">
                <p className="text-ink text-[1.06rem] sm:text-lg leading-[1.75]">
                  In the heart of Ahilyanagar, (Ahmednagar) the Guru-Om Dental began
                  its journey in 2019. Initially rooted in conventional practices, our
                  founder Dr. Guruprasad Handal, a passionate Prosthodontist, foresaw
                  a transformative shift towards digital dentistry. Recognizing the
                  potential for innovation, we took a bold step and transitioned to a
                  digital platform, marking the first of many pivotal moments in our
                  story.
                </p>

                <p>
                  Our journey took flight with the acquisition of our first intraoral
                  scanner in 2019, setting the stage for our commitment to embracing
                  technological advancements. In just a few short years, we evolved
                  from performing traditional dental work to becoming pioneers in the
                  digital realm. Today, our lab boasts an impressive array of
                  state-of-the-art equipment, including advanced CAD software, 3D
                  printers, milling machines, and even a 3D metal printer (DMLS).
                </p>

                <p>
                  When we started, our team consisted of just seven dedicated
                  individuals. Today, we have grown to a vibrant workforce of over
                  40 professionals, comprising prosthodontists, general dentists,
                  qualified technicians, and skilled dental lab assistants. This
                  growth reflects not only our success but also our commitment to
                  quality and excellence in dental care.
                </p>

                <p>
                  Initially serving only the Ahmednagar city, our reach now extends to
                  over 30 cities across Maharashtra, including Pune, New Mumbai,
                  Nashik, Sambhajinagar, Solapur, Dharashiv, Dhule, and Amravati.
                </p>

                <p>
                  Our expertise has expanded significantly as well. While we once
                  limited ourselves to basic dental prosthetics, we are now highly
                  specialized in advanced procedures such as All-on-4, All-on-6
                  implants, basal implants, and full mouth rehabilitation, with
                  exciting plans for patient-specific implants on the horizon.
                </p>

                <p>
                  As we reflect on our remarkable journey, we are deeply grateful to
                  our esteemed clients - dentists who have trusted us and
                  collaborated with us throughout this evolution. Your support has
                  been instrumental in making Guru-Om Dental Lab the largest emerging
                  digital dental lab in Central Maharashtra. Together, we look
                  forward to shaping the future of dentistry, driven by innovation,
                  quality, and an unwavering commitment to our patients&apos; smiles.
                  Thank you for being a vital part of our story.
                </p>
              </div>
            </div>

            {/* Sign-off Signatures */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={ARCH_VIEWPORT}
              transition={archTransition(0.1, 0.65)}
              className="mt-10 pt-8 border-t border-line"
            >
              <p className="font-display italic text-lg text-brand mb-6">
                Regards,
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                <div className="flex items-center gap-4 p-4 bg-surface border border-line rounded-sm">
                  <div className="relative w-14 h-14 shrink-0 rounded-full overflow-hidden border border-line">
                    <Image
                      src="/images/DRAkshata.jpeg"
                      alt="Dr. Akshata Handal, B.D.S."
                      fill
                      sizes="56px"
                      className="object-cover object-top"
                    />
                  </div>
                  <div>
                    <h3 className="font-display text-lg text-ink">
                      Dr. Akshata Handal
                    </h3>
                    <span className="block text-xs font-semibold text-accent-deep mt-0.5">
                      B.D.S.
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-4 p-4 bg-surface border border-line rounded-sm">
                  <div className="relative w-14 h-14 shrink-0 rounded-full overflow-hidden border border-line">
                    <Image
                      src="/images/DRGuruprasad.jpeg"
                      alt="Dr. Guruprasad Handal, M.D.S. (Prosthodontics)"
                      fill
                      sizes="56px"
                      className="object-cover object-top"
                    />
                  </div>
                  <div>
                    <h3 className="font-display text-lg text-ink">
                      Dr. Guruprasad Handal
                    </h3>
                    <span className="block text-xs font-semibold text-accent-deep mt-0.5">
                      M.D.S. (Prosthodontics)
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          </article>
        </div>
      </Container>
    </section>
  );
};

export default AboutStoryBento;
