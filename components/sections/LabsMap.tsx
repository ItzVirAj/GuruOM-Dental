"use client";

import React, { useRef, useState, useCallback, useMemo, useEffect } from "react";
import Link from "next/link";
import { ChevronDown, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { gsap, useGSAP } from "@/lib/gsap";
import { useReducedMotion } from "@/components/animations";
import { ARCH_VIEWPORT, archTransition } from "@/lib/motion";
import { MAHARASHTRA_MAP_DATA, IsometricDistrict } from "@/data/maharashtra-map.generated";
import { labs, LabLocation, LocationType } from "@/data/labs";

const networkGroups = [
  { type: "lab", count: 3, label: "Working Centres" },
  { type: "service", count: 10, label: "Services Hubs" },
] as const;

const FULL_BOUNDS = MAHARASHTRA_MAP_DATA.viewBoxBounds;
const MOBILE_DEFAULT_CAMERA = { cx: -205, cy: -35, zoom: 2.05 };
const MIN_ZOOM = 0.9;
const MAX_ZOOM = 3.6;

function clampCamera(cx: number, cy: number, zoom: number) {
  const clampedZoom = Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, zoom));
  const minX = FULL_BOUNDS.minX - 60;
  const maxX = FULL_BOUNDS.minX + FULL_BOUNDS.width + 60;
  const minY = FULL_BOUNDS.minY - 50;
  const maxY = FULL_BOUNDS.minY + FULL_BOUNDS.height + 50;
  return {
    cx: Math.min(maxX, Math.max(minX, cx)),
    cy: Math.min(maxY, Math.max(minY, cy)),
    zoom: clampedZoom,
  };
}

export function LabsMap() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);
  const mapGroupRef = useRef<SVGGElement | null>(null);
  const cardRef = useRef<HTMLDivElement | null>(null);

  const cameraRef = useRef({ ...MOBILE_DEFAULT_CAMERA });
  const pointersRef = useRef<Map<number, { x: number; y: number }>>(new Map());
  const dragDistanceRef = useRef(0);
  const suppressClickUntilRef = useRef(0);

  const prefersReducedMotion = useReducedMotion();

  // Active interaction & filter states
  const [activeLabId, setActiveLabId] = useState<string | null>(null);
  const [selectedLab, setSelectedLab] = useState<LabLocation | null>(null);
  const [filterType, setFilterType] = useState<"all" | LocationType>("all");

  // Map lab objects to district data
  const labDistrictMap = useMemo(() => {
    const map = new Map<string, IsometricDistrict>();
    for (const d of MAHARASHTRA_MAP_DATA.districts) {
      if (d.isLab) {
        map.set(d.id, d);
      }
    }
    return map;
  }, []);

  const labByDistrictId = useMemo(() => {
    const map = new Map<string, LabLocation>();
    for (const l of labs) {
      map.set(l.districtId, l);
    }
    return map;
  }, []);

  // Center of the map for coordinate positioning
  const mapCenter = useMemo(() => {
    const b = MAHARASHTRA_MAP_DATA.viewBoxBounds;
    return {
      x: b.minX + b.width / 2,
      y: b.minY + b.height / 2,
    };
  }, []);

  // Compute 360-degree radial label placements for each location
  const labelPositions = useMemo(() => {
    const computed: Record<
      string,
      {
        chipX: number;
        chipY: number;
        chipW: number;
        chipH: number;
        leaderX: number;
        leaderY: number;
        isLeft: boolean;
      }
    > = {};

    labs.forEach((lab) => {
      const d = labDistrictMap.get(lab.districtId);
      if (!d) return;

      const chipWidth = Math.max(70, Math.ceil(lab.name.length * 6.2) + 18);
      const chipHeight = 32;

      const [tx, ty] = d.pin.top;
      const offX = lab.offset?.x ?? (tx < mapCenter.x ? -110 : 110);
      const offY = lab.offset?.y ?? -30;

      // Radial chip center (positioned outward outside the 3D map plate)
      const cx = tx + offX;
      const cy = ty + offY;

      const chipX = cx - chipWidth / 2;
      const chipY = cy - chipHeight / 2;

      // Inward-facing anchor point on chip boundary for clean leader line connection
      let leaderX = cx;
      let leaderY = cy;

      if (Math.abs(offX) >= Math.abs(offY)) {
        // Horizontal dominance: connect to the edge facing the pin
        leaderX = offX > 0 ? chipX : chipX + chipWidth;
        leaderY = cy;
      } else {
        // Vertical dominance: connect to top or bottom edge facing the pin
        leaderX = cx;
        leaderY = offY > 0 ? chipY : chipY + chipHeight;
      }

      computed[lab.id] = {
        chipX,
        chipY,
        chipW: chipWidth,
        chipH: chipHeight,
        leaderX,
        leaderY,
        isLeft: offX < 0,
      };
    });

    return computed;
  }, [labDistrictMap, mapCenter.x]);

  // Handle keyboard accessibility (Escape to dismiss card)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedLab(null);
        setActiveLabId(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // -------------------------------------------------------------
  // Streamlined GSAP Entrance Animation (Zero Scroll Jitter)
  // -------------------------------------------------------------
  useGSAP(
    () => {
      const section = sectionRef.current;
      const svg = svgRef.current;
      const mapGroup = mapGroupRef.current;
      if (!section || !svg || !mapGroup) return;

      if (prefersReducedMotion) {
        gsap.set(section, { opacity: 1, visibility: "visible" });
        return;
      }

      // Master Entrance Timeline triggered on scroll
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top 75%",
          once: true,
        },
        defaults: { ease: "power2.out" },
      });

      // 1. Diorama base & map slab smoothly rise in as single composite unit
      tl.fromTo(
        mapGroup,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.85, ease: "power2.out" }
      );

      // 2. The 3 main lab districts rise higher with warm glow
      const labDistricts = svg.querySelectorAll(".district-lab-primary");
      const serviceDistricts = svg.querySelectorAll(".district-lab-service");
      const labGlow = svg.querySelector("#lab-unified-glow");

      if (labDistricts.length > 0) {
        tl.fromTo(
          labDistricts,
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, stagger: 0.06, duration: 0.5, ease: "back.out(1.5)" },
          0.3
        );
      }

      if (serviceDistricts.length > 0) {
        tl.fromTo(
          serviceDistricts,
          { opacity: 0, y: 10 },
          { opacity: 1, y: 0, stagger: 0.03, duration: 0.45, ease: "power2.out" },
          0.4
        );
      }

      if (labGlow) {
        tl.fromTo(
          labGlow,
          { opacity: 0 },
          { opacity: 0.75, duration: 0.8, ease: "power2.out" },
          0.45
        );
      }

      // 3. Pins drop from above with small bounce
      const pins = svg.querySelectorAll(".lab-pin-marker");
      if (pins.length > 0) {
        tl.fromTo(
          pins,
          { opacity: 0, y: -24 },
          { opacity: 1, y: 0, stagger: 0.04, duration: 0.55, ease: "bounce.out" },
          0.5
        );
      }

      // 4. Leader lines draw with strokeDashoffset, then label chips pop in
      const leaderLines = svg.querySelectorAll(".lab-leader-line");
      const labelChips = svg.querySelectorAll(".lab-label-chip");

      if (leaderLines.length > 0) {
        tl.fromTo(
          leaderLines,
          { strokeDashoffset: 1 },
          { strokeDashoffset: 0, stagger: 0.03, duration: 0.35, ease: "power2.out" },
          0.7
        );
      }

      if (labelChips.length > 0) {
        tl.fromTo(
          labelChips,
          { opacity: 0, scale: 0.8, transformOrigin: "50% 50%" },
          { opacity: 1, scale: 1, stagger: 0.03, duration: 0.35, ease: "back.out(1.8)" },
          0.75
        );
      }
    },
    { scope: sectionRef, dependencies: [prefersReducedMotion] }
  );

  // Interaction handlers
  const handleLabHover = useCallback((labId: string | null) => {
    setActiveLabId(labId);
  }, []);

  const handleLabSelect = useCallback((lab: LabLocation) => {
    if (performance.now() < suppressClickUntilRef.current) return;
    setSelectedLab((prev) => (prev?.id === lab.id ? null : lab));
    setActiveLabId(lab.id);
  }, []);

  // Apply vector viewBox for mobile Ahilyanagar-centered pan & pinch-zoom
  const applyMobileViewBox = useCallback(() => {
    const viewport = viewportRef.current;
    const svg = svgRef.current;
    if (!viewport || !svg) return;

    if (!window.matchMedia("(max-width: 767px)").matches) {
      svg.setAttribute("viewBox", MAHARASHTRA_MAP_DATA.viewBox);
      return;
    }

    const rect = viewport.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const { cx, cy, zoom } = cameraRef.current;
    const vw = FULL_BOUNDS.width / zoom;
    const vh = vw * (rect.height / rect.width);
    const x = cx - vw / 2;
    const y = cy - vh / 2;
    svg.setAttribute("viewBox", `${x.toFixed(2)} ${y.toFixed(2)} ${vw.toFixed(2)} ${vh.toFixed(2)}`);
  }, []);

  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;

    const mql = window.matchMedia("(max-width: 767px)");
    const syncViewport = () => {
      if (mql.matches && cameraRef.current.zoom === MOBILE_DEFAULT_CAMERA.zoom &&
        cameraRef.current.cx === MOBILE_DEFAULT_CAMERA.cx) {
        cameraRef.current = { ...MOBILE_DEFAULT_CAMERA };
      }
      applyMobileViewBox();
    };

    syncViewport();
    const observer = new ResizeObserver(applyMobileViewBox);
    observer.observe(viewport);
    mql.addEventListener("change", syncViewport);

    return () => {
      observer.disconnect();
      mql.removeEventListener("change", syncViewport);
    };
  }, [applyMobileViewBox]);

  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;

    const handlePointerMove = (e: PointerEvent) => {
      if (!pointersRef.current.has(e.pointerId) || !window.matchMedia("(max-width: 767px)").matches) return;
      const rect = viewport.getBoundingClientRect();
      if (!rect.width || !rect.height) return;

      const prevPoints = new Map(pointersRef.current);
      pointersRef.current.set(e.pointerId, { x: e.clientX, y: e.clientY });

      if (pointersRef.current.size === 1) {
        const prev = prevPoints.get(e.pointerId);
        if (!prev) return;
        const dx = e.clientX - prev.x;
        const dy = e.clientY - prev.y;
        dragDistanceRef.current += Math.hypot(dx, dy);
        if (dragDistanceRef.current < 5) return;

        const { cx, cy, zoom } = cameraRef.current;
        const vw = FULL_BOUNDS.width / zoom;
        const vh = vw * (rect.height / rect.width);
        cameraRef.current = clampCamera(
          cx - dx * (vw / rect.width),
          cy - dy * (vh / rect.height),
          zoom
        );
        applyMobileViewBox();
      } else if (pointersRef.current.size === 2) {
        const ids = Array.from(pointersRef.current.keys());
        const prevA = prevPoints.get(ids[0]);
        const prevB = prevPoints.get(ids[1]);
        const nextA = pointersRef.current.get(ids[0]);
        const nextB = pointersRef.current.get(ids[1]);
        if (!prevA || !prevB || !nextA || !nextB) return;

        const prevDist = Math.hypot(prevB.x - prevA.x, prevB.y - prevA.y);
        const nextDist = Math.hypot(nextB.x - nextA.x, nextB.y - nextA.y);
        if (prevDist < 1) return;

        dragDistanceRef.current += 20;
        const prevMid = { x: (prevA.x + prevB.x) / 2, y: (prevA.y + prevB.y) / 2 };
        const nextMid = { x: (nextA.x + nextB.x) / 2, y: (nextA.y + nextB.y) / 2 };

        const { cx, cy, zoom } = cameraRef.current;
        const oldVw = FULL_BOUNDS.width / zoom;
        const oldVh = oldVw * (rect.height / rect.width);
        const worldFocusX = cx + ((prevMid.x - rect.left) / rect.width - 0.5) * oldVw;
        const worldFocusY = cy + ((prevMid.y - rect.top) / rect.height - 0.5) * oldVh;

        const nextZoom = Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, zoom * (nextDist / prevDist)));
        const nextVw = FULL_BOUNDS.width / nextZoom;
        const nextVh = nextVw * (rect.height / rect.width);

        const nextCx = worldFocusX - ((nextMid.x - rect.left) / rect.width - 0.5) * nextVw;
        const nextCy = worldFocusY - ((nextMid.y - rect.top) / rect.height - 0.5) * nextVh;

        cameraRef.current = clampCamera(nextCx, nextCy, nextZoom);
        applyMobileViewBox();
      }
    };

    const handlePointerEnd = (e: PointerEvent) => {
      if (!pointersRef.current.has(e.pointerId)) return;
      pointersRef.current.delete(e.pointerId);
      if (dragDistanceRef.current >= 6) {
        suppressClickUntilRef.current = performance.now() + 140;
      }
      if (pointersRef.current.size === 0) {
        dragDistanceRef.current = 0;
      }
    };

    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("pointerup", handlePointerEnd);
    window.addEventListener("pointercancel", handlePointerEnd);
    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerup", handlePointerEnd);
      window.removeEventListener("pointercancel", handlePointerEnd);
    };
  }, [applyMobileViewBox]);

  return (
    <section
      ref={sectionRef}
      id="our-labs"
      aria-labelledby="labs-heading"
      className="relative w-full overflow-hidden py-14 text-white sm:py-16"
      style={{ backgroundColor: "var(--brand-dark)" }}
    >
      {/* Background Subtle Isometric Grid Pattern */}
      <div
        className="pointer-events-none absolute inset-0 opacity-15"
        style={{
          backgroundImage: `radial-gradient(ellipse at 50% 50%, rgba(247, 146, 47, 0.15), transparent 70%), linear-gradient(30deg, rgba(255, 255, 255, 0.05) 1px, transparent 1px), linear-gradient(-30deg, rgba(255, 255, 255, 0.05) 1px, transparent 1px)`,
          backgroundSize: "100% 100%, 48px 28px, 48px 28px",
        }}
        aria-hidden="true"
      />

      <div className="relative mx-auto grid w-full max-w-[136rem] items-center gap-y-8 px-[clamp(1.25rem,3vw,4rem)] min-[900px]:grid-cols-[minmax(0,1fr)_minmax(0,2.15fr)] min-[900px]:gap-x-[3vw]">
        <motion.div
          className="min-w-0"
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={ARCH_VIEWPORT}
          transition={archTransition(0, 0.72)}
        >
          <h2
            id="labs-heading"
            className="font-display text-[clamp(2.75rem,4.5vw,6rem)] leading-[1.02] tracking-tight text-white"
          >
            Our Maharashtra Network
          </h2>

          <div className="mt-7 grid grid-cols-[repeat(auto-fit,minmax(min(100%,15rem),1fr))] gap-x-6 xl:mt-10">
            {networkGroups.map(({ type, count, label }) => (
              <div key={type} className="row-span-2 grid grid-rows-subgrid gap-y-3 border-t border-white/20 py-4">
                <button
                  type="button"
                  aria-pressed={filterType === type}
                  onClick={() => setFilterType(current => current === type ? "all" : type)}
                  className="group inline-flex cursor-pointer items-baseline self-start justify-self-start gap-3 rounded-sm text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
                >
                  <span className="font-display text-[clamp(2.75rem,3vw,4rem)] leading-none tabular-nums text-accent">{count}</span>
                  <span className="font-body text-[clamp(1.125rem,1.15vw,1.5rem)] font-semibold group-hover:text-accent group-aria-pressed:text-accent group-aria-pressed:underline group-aria-pressed:underline-offset-4">
                    {label}
                  </span>
                </button>
                <ul aria-label={label} className="grid content-start gap-y-1.5 font-body text-[clamp(1rem,1vw,1.25rem)] leading-snug text-white/85">
                  {labs.filter(lab => lab.type === type).map(lab => (
                    <li key={lab.id}>{lab.name}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </motion.div>

        {/* ==============================================================
            THE ISOMETRIC MAP CANVAS
        ============================================================== */}
        <div className="relative min-w-0 w-full">
          {/* Responsive map viewport: taller Ahilyanagar-focused canvas on mobile, exact aspect on desktop */}
          <div
            ref={viewportRef}
            data-lenis-prevent
            className="relative w-full h-[56svh] min-h-[410px] max-h-[540px] md:h-auto md:min-h-0 md:max-h-none md:[aspect-ratio:var(--map-aspect)] overflow-hidden rounded-2xl border border-white/15 bg-black/20 touch-none md:overflow-visible md:rounded-none md:border-0 md:bg-transparent md:touch-auto select-none"
            style={{
              "--map-aspect": `${MAHARASHTRA_MAP_DATA.viewBoxBounds.width} / ${MAHARASHTRA_MAP_DATA.viewBoxBounds.height}`,
            } as React.CSSProperties}
            onPointerDown={(e) => {
              if (!window.matchMedia("(max-width: 767px)").matches) return;
              if (pointersRef.current.size === 0) dragDistanceRef.current = 0;
              pointersRef.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
            }}
          >
            <svg
              ref={svgRef}
              viewBox={MAHARASHTRA_MAP_DATA.viewBox}
              role="img"
              aria-label="Map of Maharashtra showing 3 digital labs and 7 regional service delivery areas"
              className="w-full h-full overflow-visible"
            >
              <defs>
                {/* Standard non-lab districts */}
                <linearGradient id="iso-non-lab-grad" x1="0%" y1="100%" x2="0%" y2="0%">
                  <stop offset="0%" stopColor="var(--surface-alt)" />
                  <stop offset="100%" stopColor="var(--white)" />
                </linearGradient>

                {/* 3 Full Labs: Vibrant Primary Orange Gradient */}
                <linearGradient id="iso-lab-primary-grad" x1="0%" y1="100%" x2="0%" y2="0%">
                  <stop offset="0%" stopColor="var(--accent)" />
                  <stop offset="100%" stopColor="#FFA851" />
                </linearGradient>

                {/* 7 Service Areas: Warm Amber/Gold Network Gradient */}
                <linearGradient id="iso-service-area-grad" x1="0%" y1="100%" x2="0%" y2="0%">
                  <stop offset="0%" stopColor="#D97706" />
                  <stop offset="100%" stopColor="#FBBF24" />
                </linearGradient>

                {/* Diorama base plate slab */}
                <linearGradient id="iso-base-grad" x1="0%" y1="100%" x2="0%" y2="0%">
                  <stop offset="0%" stopColor="#221F20" />
                  <stop offset="100%" stopColor="#2E2A2B" />
                </linearGradient>

                {/* Hardware-accelerated radial gradient ground shadow (Zero blur filter cost) */}
                <radialGradient id="iso-ground-shadow-grad" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#000000" stopOpacity="0.55" />
                  <stop offset="60%" stopColor="#000000" stopOpacity="0.25" />
                  <stop offset="100%" stopColor="#000000" stopOpacity="0" />
                </radialGradient>

                {/* Lightweight blur glow filter */}
                <filter id="labs-glow-filter" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="6" result="blur" />
                </filter>
              </defs>

              {/* Master Diorama Group */}
              <g ref={mapGroupRef} id="iso-map-content">
                {/* 1. Ambient ground shadow (Radial gradient, 100% GPU accelerated) */}
                <ellipse
                  id="ground-shadow"
                  className="pointer-events-none"
                  cx={mapCenter.x}
                  cy={MAHARASHTRA_MAP_DATA.viewBoxBounds.minY + MAHARASHTRA_MAP_DATA.viewBoxBounds.height - 40}
                  rx={MAHARASHTRA_MAP_DATA.viewBoxBounds.width * 0.44}
                  ry={MAHARASHTRA_MAP_DATA.viewBoxBounds.height * 0.22}
                  fill="url(#iso-ground-shadow-grad)"
                />

                {/* 2. Extruded Base Plate Diorama Slab (Direct SVG elements, pointer-events-none) */}
                <g id="base-plate" className="pointer-events-none">
                  {MAHARASHTRA_MAP_DATA.basePlate.walls.map((w, idx) => (
                    <path
                      key={`base-wall-${idx}`}
                      d={w.d}
                      fill={w.orientation === "left" ? "#282425" : "#171415"}
                      stroke="var(--brand-dark)"
                      strokeWidth="0.5"
                    />
                  ))}
                  <path
                    d={MAHARASHTRA_MAP_DATA.basePlate.topPath}
                    fill="url(#iso-base-grad)"
                    stroke="rgba(255, 255, 255, 0.08)"
                    strokeWidth="1"
                  />
                </g>

                {/* 3. Unified Lab Glow Layer (Pointer-events-none) */}
                <g id="lab-unified-glow" className="pointer-events-none" filter="url(#labs-glow-filter)" opacity="0.75">
                  {MAHARASHTRA_MAP_DATA.districts
                    .filter((d) => d.isLab)
                    .map((d) => {
                      const lab = labByDistrictId.get(d.id);
                      const isFullLab = lab?.type === "lab";
                      return (
                        <path
                          key={`glow-${d.id}`}
                          d={d.topPath}
                          fill={isFullLab ? "var(--accent)" : "#F59E0B"}
                          opacity={isFullLab ? 0.9 : 0.6}
                        />
                      );
                    })}
                </g>

                {/* 4. Districts & Prisms in correct 3D depth order */}
                <g id="districts-container">
                  {MAHARASHTRA_MAP_DATA.districts.map((d) => {
                    const isMarked = d.isLab;
                    const matchingLab = isMarked ? labByDistrictId.get(d.id) : null;
                    const isFullLab = matchingLab?.type === "lab";
                    const isService = matchingLab?.type === "service";

                    // Check if dimmed by filter
                    const isDimmed =
                      filterType === "lab" ? !isFullLab : filterType === "service" ? !isService : false;

                    const isHighlighted = matchingLab ? activeLabId === matchingLab.id : false;

                    return (
                      <g
                        key={d.id}
                        id={`district-${d.id}`}
                        data-cx={d.centroid[0]}
                        data-cy={d.centroid[1]}
                        className={`${isMarked
                          ? isFullLab
                            ? "district-lab district-lab-primary cursor-pointer transition-transform duration-200 ease-out"
                            : "district-lab district-lab-service cursor-pointer transition-transform duration-200 ease-out"
                          : "district-non-lab pointer-events-none"
                          }`}
                        style={{
                          transform: isHighlighted ? "translateY(-6px)" : "translateY(0)",
                          opacity: isDimmed ? 0.35 : 1,
                          transition: "opacity 0.25s ease, transform 0.2s ease-out",
                        }}
                        onClick={() => matchingLab && handleLabSelect(matchingLab)}
                        onMouseEnter={() => matchingLab && handleLabHover(matchingLab.id)}
                        onMouseLeave={() => matchingLab && handleLabHover(null)}
                      >
                        {/* Extrusion side walls */}
                        {d.walls.map((w, wIdx) => {
                          let wallFill = "";
                          if (isFullLab) {
                            wallFill =
                              w.orientation === "left"
                                ? isHighlighted
                                  ? "#E87A18"
                                  : "var(--accent-deep)"
                                : isHighlighted
                                  ? "#B8560B"
                                  : "#8F3E04";
                          } else if (isService) {
                            wallFill =
                              w.orientation === "left"
                                ? isHighlighted
                                  ? "#F59E0B"
                                  : "#B45309"
                                : isHighlighted
                                  ? "#D97706"
                                  : "#78350F";
                          } else {
                            wallFill =
                              w.orientation === "left"
                                ? "rgba(224, 221, 218, 0.75)"
                                : "rgba(107, 102, 103, 0.6)";
                          }

                          return (
                            <path
                              key={`w-${d.id}-${wIdx}`}
                              d={w.d}
                              fill={wallFill}
                              stroke="rgba(0, 0, 0, 0.12)"
                              strokeWidth="0.5"
                            />
                          );
                        })}

                        {/* Top Face */}
                        <path
                          d={d.topPath}
                          fill={
                            isFullLab
                              ? isHighlighted
                                ? "#FFA851"
                                : "url(#iso-lab-primary-grad)"
                              : isService
                                ? isHighlighted
                                  ? "#FDE68A"
                                  : "url(#iso-service-area-grad)"
                                : "url(#iso-non-lab-grad)"
                          }
                          stroke={
                            isFullLab
                              ? "rgba(255, 255, 255, 0.95)"
                              : isService
                                ? "rgba(255, 255, 255, 0.75)"
                                : "rgba(255, 255, 255, 0.45)"
                          }
                          strokeWidth={isFullLab ? "1.25" : isService ? "1" : "0.75"}
                        />

                        {/* Distinct sheen highlight for the 3 labs */}
                        {isFullLab && (
                          <path
                            d={d.topPath}
                            fill="none"
                            stroke="rgba(255, 255, 255, 0.85)"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            opacity={isHighlighted ? "1" : "0.75"}
                          />
                        )}
                      </g>
                    );
                  })}
                </g>

                {/* 5. Pins, Ripple Rings, Leader Lines & Label Badges */}
                <g id="pins-and-labels-container">
                  {labs.map((lab) => {
                    const d = labDistrictMap.get(lab.districtId);
                    if (!d) return null;

                    const isFullLab = lab.type === "lab";
                    const isService = lab.type === "service";
                    const isDimmed = filterType === "lab" ? !isFullLab : filterType === "service" ? !isService : false;
                    const isHighlighted = activeLabId === lab.id;

                    const [tx, ty] = d.pin.top;
                    const [bx, by] = d.pin.base;
                    const pos = labelPositions[lab.id];
                    if (!pos) return null;
                    const badgeActive = isHighlighted || selectedLab?.id === lab.id;

                    const markerColor = isFullLab ? "var(--accent)" : "#F59E0B";

                    return (
                      <g
                        key={`pin-${lab.id}`}
                        id={`lab-pin-${lab.id}`}
                        className="cursor-pointer"
                        style={{
                          opacity: isDimmed ? 0.35 : 1,
                          transition: "opacity 0.25s ease",
                        }}
                        onMouseEnter={() => handleLabHover(lab.id)}
                        onMouseLeave={() => handleLabHover(null)}
                      >
                        {/* Ground Contact Shadow & Pulsing Ripple Ring */}
                        <ellipse
                          cx={bx}
                          cy={by}
                          rx={isHighlighted ? 18 : isFullLab ? 14 : 10}
                          ry={isHighlighted ? 10.4 : isFullLab ? 8.1 : 5.8}
                          fill="none"
                          stroke={markerColor}
                          strokeWidth={isFullLab ? "1.75" : "1.25"}
                          opacity={isHighlighted ? 0.95 : isFullLab ? 0.75 : 0.45}
                          className="transition-all duration-300"
                        />
                        <ellipse cx={bx} cy={by} rx="4" ry="2.3" fill="rgba(0, 0, 0, 0.5)" />

                        {/* Pin Stem */}
                        <line
                          x1={bx}
                          y1={by}
                          x2={tx}
                          y2={ty}
                          stroke="rgba(255, 255, 255, 0.75)"
                          strokeWidth={isFullLab ? "1.5" : "1"}
                          strokeDasharray={isFullLab ? "2 2" : "1.5 2"}
                        />

                        {/* 360-Degree Radial Leader line to Label Chip */}
                        <line
                          className="lab-leader-line transition-all duration-200"
                          x1={tx}
                          y1={ty - 12}
                          x2={pos.leaderX}
                          y2={pos.leaderY}
                          stroke={isHighlighted ? markerColor : "rgba(255, 255, 255, 0.65)"}
                          strokeWidth={isHighlighted ? 1.5 : 1}
                        />

                        {/* Accessible Focusable Pin Marker Head */}
                        <g
                          className="lab-pin-marker outline-none"
                          tabIndex={0}
                          role="button"
                          aria-label={`${isFullLab ? "Digital Precision Lab" : "Regional Service Area"}: ${lab.name}. Press Enter for details.`}
                          aria-expanded={selectedLab?.id === lab.id}
                          onClick={() => handleLabSelect(lab)}
                          onKeyDown={(e) => {
                            if (e.key === "Enter" || e.key === " ") {
                              e.preventDefault();
                              handleLabSelect(lab);
                            }
                          }}
                          onFocus={() => handleLabHover(lab.id)}
                          onBlur={() => handleLabHover(null)}
                        >
                          {/* Invisible expanded touch target (>= 44px) */}
                          <circle cx={tx} cy={ty - 12} r="24" fill="transparent" />

                          {/* Fast vector shadow (Zero filter cost) */}
                          <circle
                            cx={tx}
                            cy={ty - 10}
                            r={isHighlighted ? (isFullLab ? 10 : 8) : isFullLab ? 8.5 : 6.5}
                            fill="rgba(0, 0, 0, 0.35)"
                          />

                          {/* 3D Pin Head */}
                          <circle
                            cx={tx}
                            cy={ty - 12}
                            r={isHighlighted ? (isFullLab ? 10 : 8) : isFullLab ? 8.5 : 6.5}
                            fill={markerColor}
                            stroke="var(--white)"
                            strokeWidth={isFullLab ? "2.2" : "1.5"}
                            className="transition-transform duration-200"
                          />
                          <circle
                            cx={tx}
                            cy={ty - 12}
                            r={isHighlighted ? 3.5 : isFullLab ? 3 : 2}
                            fill="var(--white)"
                          />
                        </g>

                        <g className="lab-label-chip cursor-pointer" onClick={() => handleLabSelect(lab)}>
                          <rect
                            x={pos.chipX}
                            y={pos.chipY}
                            width={pos.chipW}
                            height={pos.chipH}
                            rx="5"
                            fill={isFullLab ? "var(--accent-soft)" : "var(--brand-dark)"}
                            stroke={badgeActive || isFullLab ? "var(--accent)" : "var(--brand-light)"}
                            strokeWidth={badgeActive ? 2 : 1}
                          />
                          <g pointerEvents="none" fontFamily="var(--font-body), sans-serif">
                            <text
                              x={pos.chipX + 9}
                              y={pos.chipY + 14}
                              fontSize="11"
                              fontWeight="700"
                              fill={isFullLab ? "var(--ink)" : "var(--white)"}
                            >
                              {lab.name}
                            </text>
                            <path
                              d={`M${pos.chipX + 10} ${pos.chipY + 24}h7`}
                              stroke={isFullLab ? "var(--accent-deep)" : markerColor}
                              strokeWidth="2"
                              strokeLinecap="round"
                            />
                            <text
                              x={pos.chipX + 21}
                              y={pos.chipY + 26.5}
                              fontSize="7.5"
                              fontWeight="500"
                              fill={isFullLab ? "var(--ink-muted)" : "var(--line)"}
                            >
                              {isFullLab ? "Digital lab" : "Service hub"}
                            </text>
                          </g>
                        </g>
                      </g>
                    );
                  })}
                </g>

                {/* 6. Isometric Compass & North Indicator (Pointer-events-none) */}
                <g id="iso-compass" className="pointer-events-none" transform="translate(290, -10)">
                  <ellipse
                    cx="0"
                    cy="0"
                    rx="22"
                    ry="12.7"
                    fill="rgba(30, 27, 28, 0.8)"
                    stroke="rgba(255, 255, 255, 0.2)"
                    strokeWidth="1"
                  />
                  <polygon points="0,-16 5,-3 -5,-3" fill="var(--accent)" />
                  <polygon points="0,16 5,3 -5,3" fill="rgba(255, 255, 255, 0.4)" />
                  <text
                    x="0"
                    y="-19"
                    fontFamily="var(--font-body), sans-serif"
                    fontSize="9"
                    fontWeight="700"
                    fill="var(--white)"
                    textAnchor="middle"
                  >
                    N
                  </text>
                </g>
              </g>
            </svg>
          </div>

          {/* Light faded blur behind floating desktop detail popup */}
          <AnimatePresence>
            {selectedLab && (
              <motion.div
                key="labs-card-backdrop"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={archTransition(0, 0.22)}
                onClick={() => setSelectedLab(null)}
                aria-hidden="true"
                className="hidden md:block absolute inset-0 z-10 rounded-2xl bg-brand-dark/35 backdrop-blur-[1px] cursor-pointer"
              />
            )}
          </AnimatePresence>

          {/* Interactive Detail Card (Docked cleanly below map on mobile, floating overlay on desktop) */}
          <AnimatePresence mode="wait">
            {selectedLab && (
              <motion.div
                key={selectedLab.id}
                ref={cardRef}
                role="dialog"
                aria-label={`Details for ${selectedLab.name}`}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 8 }}
                transition={archTransition(0, 0.25)}
                className="relative z-20 mt-4 w-full rounded-2xl border border-line bg-surface p-5 font-body text-ink shadow-card sm:p-6 md:absolute md:top-4 md:right-4 md:mt-0 md:max-w-[23rem]"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="mb-1.5 text-xs font-semibold text-accent-deep">
                      {selectedLab.type === "lab" ? "Digital dental lab" : "Service hub"}
                    </p>
                    <h3 className="font-display text-[1.875rem] leading-[1.08] tracking-tight">
                      {selectedLab.name}
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedLab(null)}
                    aria-label="Close details"
                    className="grid size-8 shrink-0 cursor-pointer place-items-center rounded-full text-ink-muted hover:bg-surface-alt hover:text-ink focus-visible:outline-2 focus-visible:outline-accent-deep"
                  >
                    <X size={18} aria-hidden="true" />
                  </button>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">{selectedLab.tagline}</p>

                <dl className="mt-4 grid grid-cols-[auto_minmax(0,1fr)] gap-x-4 gap-y-2 border-t border-line pt-4 text-sm leading-relaxed">
                  <dt className="text-ink-muted">Address</dt>
                  <dd>{selectedLab.address}</dd>
                  <dt className="text-ink-muted">Hours</dt>
                  <dd>{selectedLab.hours}</dd>
                </dl>

                {selectedLab.capabilities.length > 0 && (
                  <details className="group mt-4 border-y border-line text-sm">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-3 py-2.5 font-medium focus-visible:outline-2 focus-visible:outline-accent-deep [&::-webkit-details-marker]:hidden">
                      {selectedLab.type === "lab" ? "Lab capabilities" : "Hub services"}
                      <ChevronDown size={15} aria-hidden="true" className="group-open:rotate-180" />
                    </summary>
                    <ul className="grid gap-1 pb-3 text-ink-muted">
                      {selectedLab.capabilities.map(capability => <li key={capability}>{capability}</li>)}
                    </ul>
                  </details>
                )}
                <Link
                  href="/contact"
                  className="mt-4 inline-block text-sm font-semibold text-accent-deep underline decoration-1 underline-offset-4 hover:text-ink"
                >
                  Contact Us
                </Link>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

export default LabsMap;
