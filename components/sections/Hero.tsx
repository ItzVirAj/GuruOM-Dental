"use client";

import { stagger, useAnimate } from "framer-motion";
import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, CalendarDays, MapPin, Map, Phone } from "lucide-react";
import { useHomeImage } from "@/components/ui/HomeImageContext";
import { SmartImage } from "@/components/ui/SmartImage";
import { heroLogoSrc } from "@/data/home-images";
import { heroContent } from "@/data/home";
import { labs } from "@/data/labs";
import cloudinaryLoader from "@/src/lib/media/cloudinary-loader";

export interface HeroProps {
  showPortrait?: boolean;
}

function SmileWordmark({ label }: { label: string }) {
  return (
    <span
      className="clinic-hero-smile-word relative inline-block shrink-0 align-baseline"
      style={{ width: "2.75em", height: "0.86em", marginLeft: "0.02em" }}
    >
      <span className="sr-only">{label}</span>
      <svg
        viewBox="0 0 412 212"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        focusable="false"
        className="pointer-events-none block overflow-visible"
        style={{ position: "absolute", left: 0, top: "-0.14em", width: "100%", height: "auto" }}
      >
        <g
          transform="rotate(-4.5 205 64)"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path
            d="M62 55 C56 43 35 42 28 52 C22 60 31 67 46 71 C61 75 65 85 57 93 C48 102 29 99 22 89"
            strokeWidth="13.4"
          />
          <path
            d="M89 52 C92 69 96 84 101 94 C108 79 114 50 127 49 C139 48 143 66 146 92 C152 74 159 50 172 49 C183 49 186 71 187 91"
            strokeWidth="13.4"
          />
          <path d="M214 56 C213 70 213 82 214 93" strokeWidth="13.4" />
          <ellipse
            cx="215"
            cy="30"
            rx="8.2"
            ry="7.2"
            transform="rotate(-12 215 30)"
            fill="currentColor"
            stroke="none"
          />
          <path d="M248 18 C245 46 244 70 248 86 C251 95 260 96 267 90" strokeWidth="14" />
          <path
            d="M292 72 C308 72 324 64 323 53 C322 43 305 41 294 50 C284 60 284 81 296 90 C308 99 324 94 333 83"
            strokeWidth="13.2"
          />
          <path
            d="M386 54 C380 43 361 42 354 51 C348 59 356 66 370 70 C384 74 388 84 381 92 C372 101 354 98 348 88"
            strokeWidth="13.2"
          />
        </g>
        <g
          className="clinic-hero-smile-arc text-accent"
          style={{ transformBox: "fill-box", transformOrigin: "center" }}
        >
          <g transform="translate(0 4)">
            <path
              d="M22 138 C106 166 210 186 302 160 C345 148 373 127 387 104 C378 132 350 159 304 174 C208 202 102 176 22 138 Z"
              fill="currentColor"
            />
            <path
              d="M11 144 C21 140 26 133 28 123"
              stroke="currentColor"
              strokeWidth="3.2"
              strokeLinecap="round"
            />
            <path
              d="M372 98 C382 106 392 107 402 102"
              stroke="currentColor"
              strokeWidth="3.2"
              strokeLinecap="round"
            />
          </g>
        </g>
      </svg>
    </span>
  );
}

function renderHeadlineWithSmileMark(headline: string) {
  const match = headline.match(/^(.*?)(\bsmiles?\b)([.,!?:;]?)(.*)$/i);
  if (!match) return headline;
  const [, before, word, punctuation, after] = match;
  return (
    <>
      {before}
      <span
        className="clinic-hero-smile-group inline-flex items-baseline whitespace-nowrap"
        style={{ paddingBottom: "0.34em" }}
      >
        <SmileWordmark label={word} />
        {punctuation}
      </span>
      {after}
    </>
  );
}

export function Hero({ showPortrait = true }: HeroProps) {
  const [spreadRef, animate] = useAnimate();
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const transition = { duration: 1.35, ease: [0.22, 1, 0.36, 1] as const };
    const copy = animate(".clinic-hero-copy > *", { opacity: [0, 1], y: [14, 0] },
      { ...transition, delay: stagger(0.22) });
    const smile = animate(
      ".clinic-hero-smile-arc",
      { opacity: [0, 1], scale: [0.94, 1] },
      { duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.55 }
    );
    const photo = animate(".clinic-hero-plate", { opacity: [0, 1], y: [12, 0] },
      { duration: 1.5, ease: [0.22, 1, 0.36, 1], delay: 0.25 });
    return () => { copy.stop(); smile.stop(); photo.stop(); };
  }, [animate]);

  const logo = useHomeImage("heroTitleLogo");
  const [locationId, setLocationId] = useState("");
  const location = labs.find(lab => lab.id === locationId);

  return (
    <section className="clinic-hero" aria-labelledby="hero-heading">
      <div ref={spreadRef} className="clinic-hero-spread">
        <div className="clinic-hero-copy">
          <p className="clinic-hero-place"><MapPin size={16} aria-hidden="true" /> Ahilyanagar, Maharashtra</p>
          <h1 id="hero-heading" className="clinic-hero-headline">
            {renderHeadlineWithSmileMark(heroContent.headline)}
          </h1>
          <p className="clinic-hero-intro">
            Digital scans and our in-house dental lab help us plan your care, from a single crown to a complete smile restoration.
          </p>
          <div className="clinic-hero-actions">
            <Link href={heroContent.primaryCta.href} className="clinic-hero-primary">
              <CalendarDays size={18} aria-hidden="true" /> {heroContent.primaryCta.label}
            </Link>
            <Link href={heroContent.secondaryCta.href} className="clinic-hero-services">Explore treatments</Link>
          </div>
          <div className="clinic-hero-founder">
            {showPortrait && <div className="clinic-hero-portrait">
              <SmartImage slot="heroPatient" alt="Dr. Guruprasad Handal" sizes="72px" className="h-full" />
            </div>}
            <div>
              <p className="clinic-hero-founder-name">Dr. Guruprasad Handal</p>
              <p className="clinic-hero-role">Founder &amp; prosthodontist</p>
            </div>
          </div>
        </div>

        <figure className="clinic-hero-plate">
          <div className="clinic-hero-photograph">
            <SmartImage slot="heroBg" alt="Inside the digital dental lab" priority sizes="(min-width: 800px) 54vw, 100vw" className="h-full" />
          </div>
          <figcaption className="clinic-hero-imprint">
            <span>Inside the digital dental lab</span>
            <Image src={logo?.publicId ?? heroLogoSrc} loader={logo ? cloudinaryLoader : undefined}
              alt="Guru-Om Dental" width={843} height={193} sizes="(max-width: 799px) 160px, 220px" className="clinic-hero-logo" />
          </figcaption>
        </figure>
      </div>

      <div className="clinic-hero-directory">
        <div className="clinic-hero-bar">
          <h2 id="hero-network" className="clinic-hero-network"><Map size={22} aria-hidden="true" /> Our Maharashtra Network</h2>
          <div className="clinic-hero-slider" role="group" aria-labelledby="hero-network">
            <div className="clinic-hero-window">
              <div className="clinic-hero-track">
                {[false, true].map(copy => (
                  <div key={String(copy)} className="clinic-hero-locations" aria-hidden={copy || undefined}>
                    {labs.map(lab => (
                      <button key={lab.id} type="button" tabIndex={copy ? -1 : 0}
                        className="clinic-hero-location" aria-pressed={locationId === lab.id}
                        aria-controls="hero-location-details"
                        onClick={() => setLocationId(current => current === lab.id ? "" : lab.id)}>
                        {lab.name}
                      </button>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>
          <a href="#our-labs" className="clinic-hero-map-link">Explore the map <ArrowDown size={16} aria-hidden="true" /></a>
        </div>
        <div id="hero-location-details" aria-live="polite">
          {location && <div className="clinic-hero-details">
            <div><strong>{location.name}</strong> · {location.type === "lab" ? "In-house digital lab" : "Regional service hub"}<p>{location.address}</p></div>
            <p>{location.hours}</p>
            <Link href="/contact"><Phone size={15} aria-hidden="true" /> Contact Us</Link>
          </div>}
        </div>
      </div>
    </section>
  );
}

export default Hero;
