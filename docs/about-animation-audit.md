# `/about` Page — Animation Audit & Motion Architecture Draft

**Route audited:** `app/about/page.tsx` (`AboutHero`, `AboutFounders`, `AboutStoryBento`, `AboutTechBento`, `AboutValues`, `AboutNetwork`, `AboutCta`)  
**Engine inspected:** `lib/gsap.ts` (`gsap 3.15.0`, `@gsap/react`, `ScrollTrigger`, `SplitText`), `components/animations/*`, Tailwind CSS transitions

---

## 1. Current Animation Audit

### Section-by-Section Inventory

| Order | Component | File | Trigger & Library | Target & Motion | CSS Transitions | Reduced Motion |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | `AboutHero` | `components/sections/about/AboutHero.tsx` | `useGSAP` on mount (no `ScrollTrigger`) | `.apple-hero-anim` (`opacity: 0 -> 1`, `y: 30 -> 0`, `0.9s`, `stagger: 0.12`, `power3.out`) | Tailwind `animate-ping` on eyebrow dot | Checks `matchMedia`, returns early |
| 2 | `AboutFounders` | `components/sections/about/AboutFounders.tsx` | `useGSAP` + `ScrollTrigger` (`trigger: sectionRef`, `start: "top 80%"`, `once: true`) | `.founder-card-anim` (`opacity: 0 -> 1`, `y: 35 -> 0`, `0.8s`, `stagger: 0.18`) | Card: `hover:-translate-y-1 transition-all duration-300`; Portrait: `group-hover:scale-105 duration-700` | Checks `matchMedia`, returns early |
| 3 | `AboutStoryBento` | `components/sections/about/AboutStoryBento.tsx` | `useGSAP` + `ScrollTrigger` (`trigger: sectionRef`, `start: "top 78%"`, `once: true`) | `.founder-letter-anim` (`opacity: 0 -> 1`, `y: 35 -> 0`, `0.9s`, `stagger: 0.15` on 1 node) | None (`blur-[140px]` ambient circle) | Checks `matchMedia`, returns early |
| 4 | `AboutTechBento` | `components/sections/about/AboutTechBento.tsx` | `useGSAP` + `ScrollTrigger` (`trigger: sectionRef`, `start: "top 80%"`, `once: true`) | `.tech-bento-anim` (`opacity: 0 -> 1`, `y: 35 -> 0`, `0.8s`, `stagger: 0.15`) | Cards: `hover:shadow-float transition-all duration-300` (`blur-[120px]` ambient circle) | Checks `matchMedia`, returns early |
| 5 | `AboutValues` | `components/sections/about/AboutValues.tsx` | `useGSAP` + `ScrollTrigger` (`trigger: sectionRef`, `start: "top 80%"`, `once: true`) | `.value-card-anim` (`opacity: 0 -> 1`, `y: 30 -> 0`, `0.8s`, `stagger: 0.12`) | Card: `hover:-translate-y-1 transition-all duration-300`; Icon box: `group-hover:scale-105 transition-all` | Checks `matchMedia`, returns early |
| 6 | `AboutNetwork` | `components/sections/about/AboutNetwork.tsx` | `useGSAP` + `ScrollTrigger` (`trigger: sectionRef`, `start: "top 80%"`, `once: true`) | `.network-card-anim` (`opacity: 0 -> 1`, `y: 30 -> 0`, `0.8s`, `stagger: 0.12`) | Cards: `hover:-translate-y-1 transition-all duration-300`; City pills: `transition-colors` | Checks `matchMedia`, returns early |
| 7 | `AboutCta` | `components/sections/about/AboutCta.tsx` | `useGSAP` + `ScrollTrigger` (`trigger: sectionRef`, `start: "top 80%"`, `once: true`) | `.apple-cta-anim` (`opacity: 0 -> 1`, `y: 30 -> 0`, `0.8s`, `stagger: 0.14`) | Button wrapper hover shadows (`blur-[140px]` ambient circle) | Checks `matchMedia`, returns early |

> **Note on unused files:** `components/sections/about/` also contains 6 legacy unreferenced files (`AboutApproach.tsx`, `AboutClinicTech.tsx`, `AboutMissionValues.tsx`, `AboutStatsBand.tsx`, `AboutStory.tsx`, `AboutTeam.tsx`) that are not rendered by `app/about/page.tsx`.

---

## 2. Key Problems Found in the Audit

1. **Monotonous "Fade + Slide-Up" Everywhere (`opacity: 0, y: 30–35`)**
   - Every single section across the entire page uses an almost identical `gsap.fromTo` fade-up reveal. There is no visual distinction between editorial storytelling (`AboutStoryBento`), clinical precision equipment (`AboutTechBento`), leadership portraits (`AboutFounders`), and metrics (`2019`, `40+ team`, `30+ cities`).

2. **CSS `transition-all` Fighting GSAP Transforms**
   - `AboutFounders`, `AboutTechBento`, `AboutValues`, and `AboutNetwork` place Tailwind `transition-all duration-300` (and `hover:-translate-y-1`) on the exact DOM nodes GSAP animates with `y` (`transform`). During entrance, CSS transitions interpolate every GSAP frame update, causing subtle stutter/easing conflicts.

3. **Off-Screen Stagger Firing on Mobile (`trigger: sectionRef`)**
   - In stacked multi-card sections (`AboutTechBento`, `AboutValues`, `AboutNetwork`), the `ScrollTrigger` watches the **parent `<section>`** (`start: "top 80%"`). On `440×956` mobile viewports where cards stack vertically (~1,600–2,200px tall), cards 2, 3, and 4 animate and finish completely below the fold before the user scrolls to them.

4. **Hero Hydration Flash (FOUC)**
   - `AboutHero` renders `.apple-hero-anim` at `opacity: 1` during SSR. Once React hydrates and `useGSAP` runs, GSAP snaps all 3 hero elements back to `opacity: 0, y: 30` and animates them back in — causing a visible flicker on slower devices.

5. **Wasted `stagger` & Unanimated Sub-Blocks**
   - `AboutStoryBento` configures `stagger: 0.15` on `.founder-letter-anim`, but only a single `<article>` carries that class.
   - Section headings across sections 2–6 stay static while their child cards pop in underneath them.
   - The `Services Across Maharashtra` (`30+ Cities`) block in `AboutNetwork` has zero entrance or numeric emphasis.

6. **Heavy GPU Blur Layers & Unaligned UI Details**
   - Three full-section radial overlays use `blur-[140px]` / `blur-[120px]`, which increases mobile compositing cost alongside Lenis smooth scrolling.
   - During the code audit, `AboutCta.tsx` line 73 was also observed pointing `Book an Appointment` to `/appointment` (route does not exist in `app/`, whereas the clinic booking flow uses `/contact`).

---

## 3. Overall Animation Concept for `/about`

### Design Direction
Align `/about` with the calm architectural editorial motion language established on the homepage (`Hero`, `Stats`, `ClinicGallery`): **spend animation purposefully rather than fading up every box**. Motion should reinforce GuruOm Dental's two core themes:
- **Human Continuity & Growth** (the clinic's 2019 -> present evolution and founders)
- **Digital Micrometre Precision** (CAD/CAM tolerances, scanners, DMLS, statewide network)

Standardize `/about` on **Framer Motion** (`framer-motion`, matching `Hero.tsx` and `GalleryStrip.tsx`) or clean GSAP timelines with **zero** `transition-all` transform conflicts and **per-element** viewport triggers (`once: true, amount: 0.2`).

### Section-by-Section Motion Blueprint

1. **`AboutHero` — Measured Editorial Opening (No Flash)**
   - **Goal:** Eliminate the hydration flash and replace `animate-ping` dot clutter with calm cadence.
   - **Motion:** Use architectural easing `[0.22, 1, 0.36, 1]` (~`1.1s–1.35s`) matching the homepage Hero:
     - Kicker + `h1` headline settle gently (`y: 14 -> 0`), followed by subtitle (`delay: 0.2s`), paired with a crisp `1px` bottom hairline rule drawing outward (`scaleX: 0 -> 1`).
     - No blurred radial glow or flashing ping dot.

2. **`AboutFounders` — Portrait Clip-Path Reveal & Clean Hover**
   - **Goal:** Highlight Dr. Guruprasad Handal and Dr. Akshata Handal like printed monograph plates rather than bouncing SaaS cards.
   - **Motion:**
     - Portraits wipe cleanly into frame via `clipPath: "inset(0% 0% 100% 0%)"` -> `"inset(0% 0% 0% 0%)"` (`0.85s`, echoing `AboutIntro` / `Hero` architectural photography), while text columns settle quietly alongside (`opacity: 0 -> 1`).
     - Replace `transition-all hover:-translate-y-1` with crisp border-color refinement (`transition-colors`) + subtle inner image zoom (`transition-transform duration-500`), eliminating GSAP/CSS transform fights.

3. **`AboutStoryBento` — Scroll-Linked Journey Spine (`2019 → Today`)**
   - **Goal:** Transform a static wall of 6 paragraphs into an engaging vertical story readers feel advancing as they scroll.
   - **Motion:**
     - Replace the generic card fade-up with a sticky left margin rail (desktop) / compact milestone timeline strip showing the 4 turning points inside the letter:
       1. `2019` — First Intraoral Scanner in Ahilyanagar
       2. `7 → 40+` — Multidisciplinary Clinical & Lab Team
       3. `30+ Cities` — Regional Reach Across Maharashtra
       4. `DMLS` — In-House Digital Prosthetics & Implant Suites
     - Drive an `--accent` vertical progress line (`useScroll` + `useTransform` on the letter container `scaleY: 0 -> 1`) synced smoothly to reading scroll, subtly illuminating each milestone paragraph when in view.

4. **`AboutTechBento` — Per-Card Precision Metrics & Controlled Triggers**
   - **Goal:** Fix mobile off-screen firing and emphasize mechanical sub-micron precision.
   - **Motion:**
     - Trigger each Bento card individually (`viewport={{ once: true, amount: 0.22 }}`) so stacked mobile cards animate **when the user actually reaches them**, with tiny directional settle (`y: 16 -> 0`, `duration: 0.55s`) — crisp and snap-accurate rather than slow floaty `y: 35`.
     - Highlight technical figures (`10 μm fit`, `2019`, `5-Axis`, `100% Digital`) with an understated counter or hairline progress accent along the bottom border on card focus/hover (`transition-[border-color]`).
     - Remove `blur-[120px]` ambient blob.

5. **`AboutValues` — Interactive Pillar Focus (No Uniform Grid Bounce)**
   - **Goal:** Avoid "4 identical white/grey boxes floating up in a grid."
   - **Motion:**
     - Desktop & mobile: subtle staggered reveal per pillar (`y: 12 -> 0`), replacing `hover:-translate-y-1 transition-all` with clean border/accent underline transitions (`--accent` bar expanding across the top or left rule on active/hovered pillar).
     - Optional mobile ergonomics: keep cards scannable as a clean editorial stack (`1px` rules + crisp `JUST Serif` headings) rather than tall padded boxes.

6. **`AboutNetwork` — Animated Reach Figures + Calm City Ribbon**
   - **Goal:** Connect the `3 Working Centres` and `30+ Cities` visually instead of leaving the cities block un-animated.
   - **Motion:**
     - Animate key network numbers (`3` Working Centres, `800+` Partner Surgeons, `30+` Cities) using the shared `<Counter />` primitive on scroll entry.
     - Group city tags cleanly into one subtle staggered entrance or gentle continuous marquee/horizontal strip on mobile (`440px`) instead of 25 wrapped badges bloating mobile height.

7. **`AboutCta` — Grounded Dark Finale + Route Fix**
   - **Goal:** Match the redesigned `HomeFinalCta` dark architectural band without `blur-[140px]` overhead.
   - **Motion:** Clean staggered typographic entrance on CTA heading + hairline divider reveal on the 3-column Clinic Info strip (`Location`, `Hours`, `Desk`), and update the broken `/appointment` link to `/contact`.

---

## 4. Technical Rules for Implementation

- **No `transition-all` on JS-animated nodes:** Always specify `transition-colors` or `transition-[border-color,box-shadow]`.
- **No parent `sectionRef` staggers on tall mobile grids:** Trigger per item (`amount: 0.2`) so card #4 doesn't animate off-screen on `440×956` viewports.
- **Guard against FOUC cleanly:** Use Framer Motion `initial` props or CSS `@media (prefers-reduced-motion: no-preference)` rules rather than setting `opacity: 0` inside `useEffect`/`useGSAP` after hydration.
- **GPU Budget on Mobile:** Avoid `blur-[120px+]` full-viewport gradients inside scrolling containers; stick to lightweight hairline rules, `transform`, `opacity`, and `clip-path`.
- **Single Reduced-Motion Strategy:** Wrap client motion views cleanly with `useReducedMotion()` so OS-level accessibility preferences turn off transforms and auto-scrolls uniformly.
