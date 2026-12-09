"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Plus } from "lucide-react";
import { SmartImage } from "@/components/ui/SmartImage";
import { doctorsData } from "@/data/doctors";
import { ARCH_VIEWPORT, archTransition } from "@/lib/motion";

export function HomeDoctors() {
  const featured = doctorsData.filter(doctor => doctor.featured).slice(0, 3);
  return (
    <section aria-label="Featured doctors" className="clinical-team">
      <div className="clinical-team-inner">
        <motion.header
          className="clinical-team-heading"
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={ARCH_VIEWPORT}
          transition={archTransition(0, 0.72)}
        >
          <h2>Meet our doctors.</h2>
          <Link href="/about#about-team-heading">Meet the full team <ArrowUpRight size={17} aria-hidden="true" /></Link>
        </motion.header>
        <div className="clinical-team-spread">
          {featured.map((doctor, index) => (
            <motion.article
              key={doctor.slug}
              className="clinical-profile"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={ARCH_VIEWPORT}
              transition={archTransition((index % 2) * 0.1, 0.7)}
            >
              <motion.div
                className="clinical-profile-photo"
                initial={{ opacity: 0, scale: 0.97 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={ARCH_VIEWPORT}
                transition={archTransition((index % 2) * 0.1 + 0.08, 0.78)}
              >
                <SmartImage slot={doctor.imageSlot} alt={doctor.name} sizes="(min-width: 1550px) 310px, (min-width: 900px) 20vw, 48vw" className="h-full" />
              </motion.div>
              <motion.div
                className="clinical-profile-copy"
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={ARCH_VIEWPORT}
                transition={archTransition((index % 2) * 0.1 + 0.16, 0.65)}
              >
                <p className="clinical-profile-role">{doctor.role}</p>
                <h3>{doctor.name}</h3>
                <p>{doctor.shortBio}</p>
                <p className="clinical-profile-years">{doctor.experienceYears}+ years of experience</p>
              </motion.div>
              <details className="clinical-profile-details">
                <summary>Qualifications &amp; specialties <Plus size={18} aria-hidden="true" /></summary>
                <ul>{doctor.qualifications.map(item => <li key={item}>{item}</li>)}</ul>
                <p>{doctor.specialties.join(" · ")}</p>
              </details>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
