# Homepage (`/`) Animation Plan — Everything After "Our Impact in Numbers"

**Companion Audit:** [about-animation-audit.md](file:///c:/proj/GuruOm_Dental/docs/about-animation-audit.md)  
**Scope:** Every section on `/` (`app/page.tsx` + `Footer` in `app/layout.tsx`) rendered after `<Stats />` ("Our Impact in Numbers"):
1. `GalleryStrip` — **Inside GuruOm Dental** (`components/sections/GalleryStrip.tsx`)
2. `GalleryStrip` — **Lab Photos / Ahilyanagar Lab pics** (`components/sections/GalleryStrip.tsx`)
3. `LabsMap` — **Our Maharashtra Network** (`components/sections/LabsMap.tsx`)
4. `Services` — **Our Services** (`components/sections/Services.tsx`)
5. `HomeDoctors` — **Meet our doctors.** (`components/sections/home/HomeDoctors.tsx`)
6. `LatestJournalClient` — **From our journal.** (`components/sections/home/LatestJournalClient.tsx`)
7. `HomeFaq` — **Common questions.** (`components/sections/home/HomeFaq.tsx` + `components/ui/Accordion.tsx`)
8. `HomeFinalCta` — **Ready for a calmer dental experience?** (`components/sections/home/HomeFinalCta.tsx`)
9. `Footer` — **Site Footer** (`components/layout/Footer.tsx`)

---

## 1. Guiding Architecture (From the `/about` Audit)

Applying every lesson from [about-animation-audit.md](file:///c:/proj/GuruOm_Dental/docs/about-animation-audit.md):
- **Cohesive Motion Signature:** Match `Hero.tsx` calm architectural easing `[0.22, 1, 0.36, 1]` (`0.65s–1.1s`) — measured, clinical, and unhurried rather than bouncy UI pops.
- **No Uniform Fade-Up Monotony:** Pair editorial motion primitives cleanly by role:
  - *Headings & Text:* short directional settle (`y: 14 -> 0`, `opacity: 0 -> 1`)
  - *Architectural Dividers & Progress:* `scaleX: 0 -> 1` hairline rule draws (`transformOrigin: "left"`)
  - *Portraits & Plates:* `clipPath` vertical/horizontal wipes (`inset(0 0 100% 0)` -> `inset(0 0 0 0)`) instead of generic whole-card bounce
  - *Tab Switches & Stateful Controls:* Framer Motion `layoutId` shared indicator + subtle `AnimatePresence` / opacity swap
- **Per-Element Viewport Triggers on Mobile (`440×956`):** Use Framer Motion `whileInView` with `viewport={{ once: true, amount: 0.2 }}` on individual stacked cards/rows so items below the fold never finish animating off-screen.
- **Zero `transition-all` Transform Conflicts:** Keep hover CSS strictly scoped (`transition-colors`, `transition-[border-color]`, or `transition-transform` on inner images only).
- **Zero FOUC & Zero Heavy Blurs:** Rely on SSR-safe Framer Motion `initial` (with `<MotionConfig reducedMotion="user">`) or `data-anim` rules, avoiding `useEffect` opacity resets and avoiding large `blur-[120px+]` GPU masks.

---

## 2. Section-by-Section Animation Blueprint

### 1 & 2. `GalleryStrip` (Inside GuruOm Dental & Ahilyanagar Lab Pics)
- **Current state:** Header (`eyebrow`, `title`, `subtitle`) and static grid (`<= 5` items on desktop) have zero scroll entrance; slider (`> 5` items or `> 1` on mobile) runs the Framer Motion `useMotionValue` + `useAnimationFrame` loop.
- **Planned animations:**
  - **Header Spread (`.clinic-gallery-head`):** Scroll-triggered left-to-right cadence (`viewport={{ once: true, amount: 0.35 }}`): kicker (`opacity: 0, y: 10 -> 1, 0`), `JUST Serif` display heading (`y: 16 -> 0`, `delay: 0.08s`), right summary column + controls (`y: 12 -> 0`, `delay: 0.16s`).
  - **Static Grid Plates (`.clinic-gallery-grid` — Lab Photos desktop):** Per-plate subtle staggered reveal (`opacity: 0, y: 18 -> 1, 0`, `stagger: 0.07s` on desktop row; per-plate `whileInView` on narrow views) + clean hairline border-top draw (`scaleX: 0 -> 1`).
  - **Slider Track Entry (`.clinic-gallery-slider`):** Gentle opacity + slight horizontal glide settle (`x: 24 -> 0`, `opacity: 0 -> 1`) without interrupting the continuous `useMotionValue` loop.
  - **Lightbox `<dialog>`:** Crisp entrance (`opacity: 0 -> 1`, `scale: 0.97 -> 1`, `0.24s`) when inspecting any photograph.

### 3. `LabsMap` (Our Maharashtra Network)
- **Current state:** GSAP ScrollTrigger choreographs diorama slab rise, 3 lab + 7 service district extrusions, glow fade-in, pin drops, radial leader lines draw, and chip pop-in; header and filter pills are static.
- **Planned additions (preserving all 3D SVG & mobile touch pan/zoom):**
  - **Section Header & Filter Bar:** Add subtle reveal (`y: 14 -> 0`, `opacity: 0 -> 1`) to `#labs-heading` and the filter toggle bar (`3 Working Centres & 10 Services Hubs`) ahead of the diorama rise (`0.1s` before `mapGroup`).
  - **Mobile Ahilyanagar Camera Accent:** On `< 768px`, gently settle the default zoomed view into `MOBILE_DEFAULT_CAMERA` (`zoom: 1.85 -> 2.05` micro zoom-in on first entry when `once: true` and `prefersReducedMotion` is false — only if user hasn't touched the map yet!).
  - **Selected Detail Card (`selectedLab`):** Consistent Framer Motion `AnimatePresence` entrance (`opacity: 0, y: 10 -> 1, 0`, `0.22s`) so tapping different pins feels tactile cleanly on both docked mobile (`mt-4`) and floating desktop (`top-4 right-4`).

### 4. `Services` (Our Services)
- **Current state:** `<SplitHeading>` animates `Our Services`, `<Reveal stagger={0.12}>` animates the 4 featured cards (with desktop `useGSAP` scroll parallax + hover arrow circle), and `<Reveal stagger={0.08}>` animates bottom specialty pills. However, subtitle/intro/CTA are static, and `<Reveal>` triggers all 4 mobile rows at once.
- **Planned refinements:**
  - **Header Split:** Animate the `content.title` subheading, intro paragraph, and `View All Services` button smoothly (`0.12s` and `0.2s` after `<SplitHeading>`), plus draw the `border-b` divider rule (`scaleX: 0 -> 1`, `0.7s`).
  - **Per-Item Trigger on Mobile (`< 768px`) Option A List Rows:** Replace the parent-level `<Reveal stagger={0.12}>` wrapper on mobile with per-row `motion.div` (`viewport={{ once: true, amount: 0.2 }}`) so each compact thumbnail row (`92×108`) glides in (`opacity: 0, x: -10 -> 1, 0` or `y: 12 -> 0`) precisely as it enters the mobile screen, plus tactile press scale (`whileTap={{ scale: 0.99 }}`) for touchscreens.
  - **Secondary Specialties Strip:** Sequential crisp chip fade-in (`stagger: 0.04s`) synchronized cleanly with section border rule draw.

### 5. `HomeDoctors` (Meet our doctors.)
- **Current state:** Server component with **zero animations** at all (`clinical-team-heading`, arched portraits, bio copy, and `Qualifications & specialties` accordion).
- **Planned animations (via a lightweight client wrapper preserving `doctorsData`):**
  - **Section Header:** `Meet our doctors.` + `Meet the full team` link fade/settle cleanly (`y: 16 -> 0`, `opacity: 0 -> 1`).
  - **Architectural Portrait Wipe:** Echoing `AboutFounders` plan and `AboutIntro`, reveal each doctor's arched `0 24% 0 0` portrait via `clipPath: "inset(100% 0% 0% 0%)" -> "inset(0% 0% 0% 0%)"` (`0.85s`, `[0.22, 1, 0.36, 1]`), followed by staggered role, `JUST Serif` name, bio, and experience year (`delay: 0.15s`).
  - **Accordion Details (`<details>`):** Animate the `Plus` icon rotation smoothly (`0.25s`) and subtle content reveal (`opacity` + smooth expand) when a visitor opens `Qualifications & specialties`.

### 6. `LatestJournalClient` (From our journal.)
- **Current state:** **Zero scroll-entry animations**; desktop uses CSS image hover zoom (`scale-105`), and new mobile tabs (`Articles` | `Featured Video`) toggle via conditional classes (`hidden lg:flex`).
- **Planned animations:**
  - **Header Spread:** `Clinical insights` kicker, `From our journal.`, and quick links settle sequentially (`y: 12 -> 0`, `opacity: 0 -> 1`).
  - **Mobile Tab Indicator (`layoutId="journal-mobile-tab"`):** Replace abrupt border swap on the active mobile tab underline (`border-accent`) with Framer Motion shared `layoutId` spring slide (`duration: 0.28s`) and subtle panel opacity settle (`opacity: 0 -> 1, y: 8 -> 0`) when toggling between `Articles` and `Featured Video`.
  - **Lead Article Plate:** Unobstructed `16:9` cover plate enters with `clipPath` wipe or clean scale settle (`scale: 1.04 -> 1`, `opacity: 0 -> 1`) paired with hairline bottom rule draw.
  - **Secondary Reading Rows & Featured Video Panel:** Individual row settle (`y: 12 -> 0`, `viewport={{ once: true, amount: 0.2 }}`) and dark cinema video card arrival (`y: 18 -> 0`, `opacity: 0 -> 1`), adding a subtle accent border highlight around the Play trigger inside `VideoFacade` hover/focus.

### 7. `HomeFaq` (Common questions.)
- **Current state:** Header (`Help & Answers`, `Common questions.`, subtitle) and `.bg-white` card container + footer assistance row have **zero scroll animations** (`Accordion` only animates height via GSAP when clicked).
- **Planned animations:**
  - **Header Group:** Clean centered reveal (`kicker`, `Common questions.`, `.text-body` intro, staggered by `0.08s`, `y: 14 -> 0`).
  - **White Rounded FAQ Container & Rows:** Softly elevate the `.bg-white` container (`opacity: 0, y: 16 -> 1, 0`), followed by a delicate sequential fade-in across the 5 FAQ question dividers (`stagger: 0.06s`), keeping focus strictly on calm legibility.
  - **Footer Assistance Line:** Final soft fade-in (`delay: 0.2s`) drawing subtle attention to `Contact our front desk ->`.

### 8. `HomeFinalCta` (Ready for a calmer dental experience?)
- **Current state:** Only `<SplitHeading>` animates (`Ready for a calmer dental experience?`). The `GuruOm Dental Sanctuary` `<figure>` plate, `Visit our clinic`, body copy, CTAs, and `trustChips` are static.
- **Planned animations:**
  - **Clinic Sanctuary Plate (First on Mobile, Right on Desktop):** `clipPath` architectural reveal (`inset(0% 0% 100% 0%) -> inset(0% 0% 0% 0%)`, `0.85s`) on the reception lounge image + `--accent` bottom border draw (`scaleX: 0 -> 1`), followed by the `<figcaption>` strip fading in (`opacity: 0 -> 1`, `delay: 0.35s`).
  - **Copy & Dual CTAs:** `Visit our clinic` + paragraph + full-width **Book an appointment** & phone buttons enter with staggered settle (`y: 12 -> 0`, `delay: 0.15s–0.3s`), with a subtle `whileTap={{ scale: 0.985 }}` tactile press on both buttons.
  - **Clinical Guarantees Strip:** Top hairline border draws left-to-right (`scaleX: 0 -> 1`) before the 3 `trustChips` fade in sequentially (`stagger: 0.08s`).

### 9. `Footer` (Global Bottom Masthead)
- **Current state:** Completely static editorial ledger (`bg-surface`).
- **Planned animations (Ultra-restrained architectural finish):**
  - Keep footer navigation immediately responsive and never trap links behind hidden `opacity: 0` if someone jumps straight to the bottom!
  - Use tiny, fast micro-entrances (`opacity: 0.3 -> 1`, `y: 8 -> 0`, `0.45s`, `viewport={{ once: true, amount: 0.1 }}`) on the Brand Masthead hairline + `Stay informed` card + `Open in Google Maps` pin micro-nudge on hover, plus `whileTap` tactile scale (`0.94`) on the 4 circular `44px` social buttons.
  - No looping footer ticker marquee (stays clean and calm).

---

## 3. Recommended Rollout Sequence

| Phase | Target Sections | Motion Tooling |
| :--- | :--- | :--- |
| **Phase 1 (Quick Wins & Consistency)** | `GalleryStrip`, `HomeDoctors`, `HomeFaq`, `HomeFinalCta` | `framer-motion` (`whileInView`, `clipPath`, `MotionConfig`) |
| **Phase 2 (Interactive & Responsive Fixes)** | `Services` (per-row mobile reveals + rule draw), `LatestJournalClient` (`layoutId` mobile tabs + panel crossfade) | `framer-motion` (`layoutId`, per-item `viewport`) |
| **Phase 3 (Spatial Polish)** | `LabsMap` (header reveal + `AnimatePresence` detail card), `Footer` subtle masthead & interactive polish | GSAP `ScrollTrigger` (existing diorama) + Framer Motion UI |
